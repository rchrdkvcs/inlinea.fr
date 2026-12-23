/**
 * Draws lit blocks with hairline edges, in the style of the hero. Every illustration shares one
 * WebGL context and is copied to its own plain 2D canvas: browsers limit the number of contexts,
 * and an on-screen WebGL layer makes iOS switch the display to EDR, which dims page whites.
 */
export type Color = readonly [red: number, green: number, blue: number];
export interface Block {
  /** Centre of the base. x goes right, z goes away from the viewer. */
  x: number; z: number; y?: number;
  w: number; d: number; h: number;
  color: Color;
  /** Rotation around the vertical axis, in radians. */
  turn?: number;
}
export interface View {
  yaw: number; pitch: number;
  /** World point placed at `anchor`, and how many units must fit in the frame. */
  center: [x: number, y: number, z: number];
  span: [width: number, height: number];
  /** Position in the frame, from the top left corner. Defaults to the middle. */
  anchor?: [x: number, y: number];
  /** Distances from the centre between which blocks dissolve into the background. */
  haze?: [from: number, to: number];
}
export interface Theme {
  background: Color;
  edge: Color;
  edgeStrength: number;
  /** Light on the top, left and right faces: positive mixes white in, negative black. */
  light: [top: number, left: number, right: number];
}

export const rgb = (hex: string): Color => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255) as unknown as Color;
export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
export const mixColor = (from: Color, to: Color, amount: number): Color => [mix(from[0], to[0], amount), mix(from[1], to[1], amount), mix(from[2], to[2], amount)];
export const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
export const smooth = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };
export const easeOut = (value: number) => 1 - Math.pow(1 - clamp(value), 4);

const FLOATS = 10;
const vertex = `#version 300 es
  in vec3 corner;
  in vec3 normal;
  in vec2 edge;
  in vec3 place;
  in vec4 size; // width, height, depth, turn
  in vec3 tint;
  uniform vec4 view;   // yaw, pitch, lens distance, depth range
  uniform vec3 center;
  uniform vec4 frame;  // scale, then offset
  uniform vec2 haze;
  uniform vec3 light;
  out vec2 grid;
  out vec3 fill;
  out float fog;
  vec2 rotate(vec2 p, float a) { return vec2(p.x * cos(a) - p.y * sin(a), p.x * sin(a) + p.y * cos(a)); }
  void main() {
    vec3 at = corner * size.xyz;
    at.xz = rotate(at.xz, size.w);
    at += place;
    fog = 1. - smoothstep(haze.x, haze.y, length(at.xz - center.xz));
    vec3 q = at - center;
    q.xz = rotate(q.xz, view.x);
    float up = q.y * cos(view.y) + q.z * sin(view.y);
    float away = q.z * cos(view.y) - q.y * sin(view.y);
    float w = 1. + away / view.z;
    gl_Position = vec4(vec2(q.x, up) * frame.xy + frame.zw * w, away / view.w + view.w / view.z, w);
    vec2 facing = rotate(rotate(normal.xz, size.w), view.x);
    float shade = normal.y > .5 ? light.x : mix(light.y, light.z, smoothstep(-.75, .75, facing.x));
    fill = shade > 0. ? mix(tint, vec3(1.), shade) : tint * (1. + shade);
    grid = edge;
  }`;
const fragment = `#version 300 es
  precision highp float;
  in vec2 grid;
  in vec3 fill;
  in float fog;
  uniform vec3 background;
  uniform vec4 ink;
  uniform float ratio;
  out vec4 color;
  void main() {
    vec2 pixel = fwidth(grid);
    vec2 near = min(grid, 1. - grid) / pixel / ratio;
    float line = 1. - smoothstep(.25, 1.1, min(near.x, near.y));
    line *= 1. - smoothstep(.2, .7, max(pixel.x, pixel.y));
    // White lines would vanish on white blocks: those take the background colour instead.
    vec3 stroke = mix(ink.rgb, min(ink.rgb, background), smoothstep(.7, .85, dot(fill, vec3(.3, .59, .11))));
    color = vec4(mix(background, mix(fill, stroke, line * ink.a), fog), 1.);
  }`;

function cube() {
  const faces: [normal: number[], corner: (u: number, v: number) => number[]][] = [
    [[0, 1, 0], (u, v) => [u - 0.5, 1, v - 0.5]],
    [[0, 0, -1], (u, v) => [u - 0.5, v, -0.5]],
    [[0, 0, 1], (u, v) => [u - 0.5, v, 0.5]],
    [[-1, 0, 0], (u, v) => [-0.5, v, u - 0.5]],
    [[1, 0, 0], (u, v) => [0.5, v, u - 0.5]],
  ];
  const quad = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
  return new Float32Array(faces.flatMap(([normal, corner]) => quad.flatMap(([u, v]) => [...corner(u, v), ...normal, u, v])));
}

function createRenderer() {
  const source = document.createElement("canvas");
  const gl = source.getContext("webgl2", { alpha: false, antialias: true, powerPreference: "low-power" });
  if (!gl) return null;
  // Mobile browsers drop contexts in the background: the next frame then builds a new one.
  source.addEventListener("webglcontextlost", () => { renderer = undefined; }, { once: true });
  const program = gl.createProgram()!;
  for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);

  const attribute = (name: string, size: number, stride: number, offset: number, divisor: number) => {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride * 4, offset * 4);
    gl.vertexAttribDivisor(location, divisor);
  };
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, cube(), gl.STATIC_DRAW);
  attribute("corner", 3, 8, 0, 0);
  attribute("normal", 3, 8, 3, 0);
  attribute("edge", 2, 8, 6, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  attribute("place", 3, FLOATS, 0, 1);
  attribute("size", 4, FLOATS, 3, 1);
  attribute("tint", 3, FLOATS, 7, 1);

  const names = ["view", "center", "frame", "haze", "light", "background", "ink", "ratio"] as const;
  const uniform = Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)])) as Record<(typeof names)[number], WebGLUniformLocation>;
  let data = new Float32Array(256 * FLOATS);

  return (target: HTMLCanvasElement, ratio: number, theme: Theme, view: View, blocks: Block[]) => {
    const context = target.getContext("2d", { alpha: false });
    const { width, height } = target;
    if (!context || !width || !height || gl.isContextLost()) return;
    // The shared surface only grows: resizing it for each illustration would stall the page.
    if (source.width < width) source.width = width;
    if (source.height < height) source.height = height;
    if (data.length < blocks.length * FLOATS) data = new Float32Array(blocks.length * FLOATS * 2);
    blocks.forEach(({ x, y = 0, z, w, h, d, turn = 0, color }, index) => data.set([x, y, z, w, h, d, turn, ...color], index * FLOATS));

    const unit = Math.min(width / view.span[0], height / view.span[1]);
    const [anchorX, anchorY] = view.anchor ?? [0.5, 0.5];
    const reach = Math.max(...view.span);
    gl.viewport(0, 0, width, height);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(0, 0, width, height);
    gl.clearColor(...theme.background, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(uniform.view, view.yaw, view.pitch, reach * 2.6, reach * 1.6);
    gl.uniform3f(uniform.center, ...view.center);
    gl.uniform4f(uniform.frame, (unit * 2) / width, (unit * 2) / height, anchorX * 2 - 1, 1 - anchorY * 2);
    gl.uniform2f(uniform.haze, ...(view.haze ?? [1e5, 1e6]));
    gl.uniform3f(uniform.light, ...theme.light);
    gl.uniform3f(uniform.background, ...theme.background);
    gl.uniform4f(uniform.ink, ...theme.edge, theme.edgeStrength);
    gl.uniform1f(uniform.ratio, ratio);
    gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, blocks.length * FLOATS), gl.DYNAMIC_DRAW);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 30, blocks.length);
    context.drawImage(source, 0, source.height - height, width, height, 0, 0, width, height);
  };
}

let renderer: ReturnType<typeof createRenderer> | undefined;
/** Null when WebGL is unavailable: the panel then keeps its plain background. */
export const getRenderer = () => (renderer === undefined ? (renderer = createRenderer()) : renderer);

/** Pointer position across the window, from -0.5 to 0.5, eased. Blocks lean towards it like the hero. */
let pointer = 0;
if (matchMedia("(hover: hover) and (pointer: fine)").matches)
  addEventListener("pointermove", (event) => { pointer = event.clientX / innerWidth - 0.5; }, { passive: true });
export const createLean = () => {
  let lean = 0;
  return () => (lean += (pointer - lean) * 0.05);
};

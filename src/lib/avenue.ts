import { token } from "./color";
import { easeOut } from "./math";
import { createDrawing, QUAD } from "./webgl";

const COLUMNS = 13;
const ROWS = 46;
/** Seconds the blocks take to rise. */
export const RISE = 2.2;

const vertex = `#version 300 es
  in vec3 corner; // 0..1 inside the block
  in vec3 face;   // u, v, shade
  in vec2 slot;   // signed column, row
  uniform vec2 size;
  uniform vec3 camera; // x, height, distance walked
  uniform float time;
  uniform float grow;
  uniform float horizon;
  uniform highp float ground;
  out vec2 grid;
  out float shade;
  out float depth;
  out float spark;
  const float STEP = 1.2;
  const float FAR = 54.;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec3 at;
    if (ground > .5) {
      at = vec3((corner.x - .5) * 60., 0., mix(.4, FAR, corner.z));
      grid = vec2(at.x, at.z + camera.z) / STEP;
      shade = 0.;
      spark = 0.;
    } else {
      float row = slot.y + floor(camera.z / STEP);
      float column = abs(slot.x) - 1.;
      float seed = hash(vec2(slot.x, mod(row, 512.)));
      float z = slot.y * STEP - mod(camera.z, STEP);
      // Low along the avenue, taller towards the sides: the middle stays clear for the title.
      float height = (.22 + column * column * .085) * (.3 + 1.35 * seed);
      height *= .86 + .14 * sin(time * .55 + seed * 40.);
      height *= smoothstep(0., 1., grow * 2. - z / FAR);
      at = vec3(sign(slot.x) * (2.9 + column * STEP + corner.x * .82), corner.y * height, z + corner.z * .82);
      grid = face.xy;
      shade = face.z;
      spark = step(.982, hash(vec2(row, slot.x + 7.))) * step(column, 7.);
    }
    depth = at.z;
    float focal = .6 * max(size.x, 760.);
    vec2 flat_ = vec2(at.x - camera.x, at.y - camera.y) * focal * 2. / size;
    gl_Position = vec4(flat_.x, flat_.y + horizon * at.z, 1.012 * at.z - .6, at.z);
  }`;
const fragment = `#version 300 es
  precision highp float;
  in vec2 grid;
  in float shade;
  in float depth;
  in float spark;
  uniform vec3 blue;
  uniform vec3 apricot;
  uniform float ground;
  uniform vec2 fade; // first and last pixel rows, from the bottom
  out vec4 color;
  void main() {
    vec2 pixel = fwidth(grid);
    vec2 cell = fract(grid);
    vec2 near = min(cell, 1. - cell) / pixel;
    float edge = 1. - smoothstep(.35, 1.35, min(near.x, near.y));
    edge *= 1. - smoothstep(.12, .5, max(pixel.x, pixel.y));
    vec3 fill = mix(mix(blue, vec3(1.), shade), apricot * (.8 + shade * 1.4), spark);
    vec3 ink = mix(fill, vec3(1.), edge * mix(mix(.26, .15, ground), .5, spark));
    float haze = 1. - smoothstep(9., 50., depth);
    haze *= smoothstep(0., 240., gl_FragCoord.y - fade.x) * smoothstep(0., 190., fade.y - gl_FragCoord.y);
    color = vec4(mix(blue, ink, haze), 1.);
  }`;

/** Only the three faces the walker can see: front, street side and top. */
const FACES: [shade: number, corner: (u: number, v: number) => number[]][] = [
  [0.05, (u, v) => [u, v, 0]],
  [0, (u, v) => [0, v, u]],
  [0.16, (u, v) => [u, 1, v]],
];

/** Draws a slow walk down an avenue of blocks: the two bars of the logo, repeated to the horizon. */
export const getAvenue = createDrawing(vertex, fragment, ({ gl, source, uniform, buffer, attribute }) => {
  buffer(
    new Float32Array(FACES.flatMap(([shade, corner]) => QUAD.flatMap(([u, v]) => [...corner(u, v), u, v, shade]))),
  );
  attribute("corner", 3, { stride: 6 });
  attribute("face", 3, { stride: 6, offset: 3 });
  const slots: number[] = [];
  for (let row = 0; row < ROWS; row++)
    for (let column = 1; column <= COLUMNS; column++) slots.push(-column, row, column, row);
  buffer(new Float32Array(slots));
  attribute("slot", 2, { stride: 2, instanced: true });

  const size = uniform("size");
  const camera = uniform("camera");
  const time = uniform("time");
  const grow = uniform("grow");
  const horizon = uniform("horizon");
  const ground = uniform("ground");
  const fade = uniform("fade");
  const blue = token("--accent");
  gl.uniform3f(uniform("blue"), ...blue);
  gl.uniform3f(uniform("apricot"), ...token("--spark"));
  gl.clearColor(...blue, 1);

  return (target: HTMLCanvasElement, seconds: number, lean: number) => {
    const context = target.getContext("2d", { alpha: false });
    const { width, height, clientWidth, clientHeight } = target;
    if (!context || !width || !height || gl.isContextLost()) return;
    if (source.width !== width) source.width = width;
    if (source.height !== height) source.height = height;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(size, clientWidth, clientHeight);
    gl.uniform2f(fade, 0, height);
    // The horizon sits under the title, at the same place whatever the height of the hero.
    gl.uniform1f(horizon, 1 - (2 * Math.min(clientHeight * 0.62, 560)) / clientHeight);
    gl.uniform3f(camera, lean, 1.75, seconds * 0.42);
    gl.uniform1f(time, seconds);
    gl.uniform1f(grow, easeOut(seconds / RISE));
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(ground, 1);
    gl.drawArraysInstanced(gl.TRIANGLES, 12, 6, 1);
    gl.uniform1f(ground, 0);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 18, slots.length / 2);
    context.drawImage(source, 0, 0);
  };
});

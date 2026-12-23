/**
 * WebGL is rendered on a detached canvas, then copied to a plain 2D canvas in the page:
 * an on-screen WebGL layer makes iOS switch the display to EDR, which dims page whites.
 */
export interface Program {
  gl: WebGL2RenderingContext;
  source: HTMLCanvasElement;
  uniform: (name: string) => WebGLUniformLocation | null;
  /** Creates a vertex buffer and binds it for the `attribute` calls that follow. */
  buffer: (data?: Float32Array) => void;
  /** Reads `size` floats per vertex, or per instance, from the bound buffer. */
  attribute: (name: string, size: number, layout: { stride: number; offset?: number; instanced?: boolean }) => void;
}

/** Two triangles covering a unit square. */
export const QUAD = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 0],
  [1, 1],
  [0, 1],
];
const FLOAT = Float32Array.BYTES_PER_ELEMENT;

function createProgram(vertex: string, fragment: string): Program | null {
  const source = document.createElement("canvas");
  const gl = source.getContext("webgl2", { alpha: false, antialias: true, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);

  return {
    gl,
    source,
    uniform: (name) => gl.getUniformLocation(program, name),
    buffer: (data) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      if (data) gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    },
    attribute: (name, size, { stride, offset = 0, instanced = false }) => {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride * FLOAT, offset * FLOAT);
      gl.vertexAttribDivisor(location, instanced ? 1 : 0);
    },
  };
}

/**
 * Prepares a drawing on first use and returns it on each call, or null without WebGL.
 * Mobile browsers drop contexts in the background: the next call then builds a new one.
 */
export function createDrawing<Draw>(vertex: string, fragment: string, setup: (program: Program) => Draw) {
  let drawing: Draw | null | undefined;
  return () => {
    if (drawing === undefined) {
      const program = createProgram(vertex, fragment);
      program?.source.addEventListener("webglcontextlost", () => (drawing = undefined), { once: true });
      drawing = program && setup(program);
    }
    return drawing;
  };
}

/** Keeps the bitmap at the size of the canvas on screen, with at most `maxRatio` pixels per CSS pixel. */
export function fitCanvas(canvas: HTMLCanvasElement, maxRatio: number, onResize: (ratio: number) => void) {
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, maxRatio);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    onResize(ratio);
  }).observe(canvas);
}

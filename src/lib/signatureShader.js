// Peacock colours folding into each other, with a soft light that follows the pointer.
// Worked out only at the corners of a grid: they are soft enough for the screen to blend in between.
const VERTEX = `precision highp float; attribute vec2 a; uniform vec2 r, m; uniform float t, l; varying vec3 v;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
void main() {
  vec2 s = vec2(r.x / r.y, 1.), p = (a - .5) * s, k = (m - .5) * s;
  vec2 q = p + .35 * vec2(n(p * 1.4 + t * .13), n(p * 1.4 + 9. - t * .11)) - .17;
  vec3 c = mix(vec3(.02, .27, .33), vec3(.03, .45, .50), smoothstep(-.5, .6, p.y + .3 * sin(t * .2 + p.x * 2.)));
  float b = t * .21;
  vec2 o = vec2(cos(b) * .55, .3 + sin(b * 1.3) * .2);
  float d = abs(length(q - o) - .42 - .08 * sin(t * .3));
  c = mix(c, vec3(.13, .22, .62), .85 * smoothstep(.75, .05, length(q - vec2(sin(b * .8) * .7, -.35 + cos(b) * .15))));
  c = mix(c, vec3(.01, .09, .13), .90 * smoothstep(.36, .0, d) * smoothstep(-.6, .5, q.y + .35));
  c = mix(c, vec3(.20, .78, .76), .42 * smoothstep(.42, .0, length(q - k)));
  v = mix(c, vec3(.04, .47, .53), l);
  gl_Position = vec4(a * 2. - 1., 0., 1.);
}`;

// Rounds each screen pixel up or down in a fixed fine pattern, so the steps between colours don't show as bands.
const FRAGMENT = `precision highp float; varying vec3 v;
void main() {
  float d = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  gl_FragColor = vec4(v + (d - .5) / 255., 1.);
}`;

const CELLS = 96; // along each side of the grid
const MAX_DENSITY = 3; // screen pixels per CSS pixel
const POINTER_EASE = 0.06;

const createGrid = () => {
  const side = CELLS + 1;
  const points = new Float32Array(side * side * 2);
  for (let i = 0; i < side * side; i += 1) points.set([(i % side) / CELLS, Math.floor(i / side) / CELLS], i * 2);

  const triangles = new Uint16Array(CELLS * CELLS * 6);
  for (let i = 0; i < CELLS * CELLS; i += 1) {
    const corner = i + Math.floor(i / CELLS);
    triangles.set([corner, corner + 1, corner + side, corner + 1, corner + side + 1, corner + side], i * 6);
  }
  return { points, triangles };
};

/**
 * `lightness` (0 to 1) evens out the dark folds towards plain peacock.
 * Returns `{ draw, point, dispose }`, or null where WebGL is not available.
 */
export const createSignatureField = (canvas, lightness) => {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const { points, triangles } = createGrid();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, triangles, gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const [resolution, pointer, clock] = ["r", "m", "t"].map((name) => gl.getUniformLocation(program, name));

  gl.uniform1f(gl.getUniformLocation(program, "l"), lightness);

  const target = { x: 0.7, y: 0.3 };
  const light = { ...target };

  return {
    point: (x, y) => Object.assign(target, { x, y }),
    draw: (seconds) => {
      const density = Math.min(window.devicePixelRatio, MAX_DENSITY);
      const width = Math.max(2, Math.round(canvas.clientWidth * density));
      const height = Math.max(2, Math.round(canvas.clientHeight * density));
      if (canvas.width !== width || canvas.height !== height) Object.assign(canvas, { width, height });
      light.x += (target.x - light.x) * POINTER_EASE;
      light.y += (target.y - light.y) * POINTER_EASE;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(resolution, width, height);
      gl.uniform2f(pointer, light.x, light.y);
      gl.uniform1f(clock, seconds);
      gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose: () => gl.deleteProgram(program),
  };
};

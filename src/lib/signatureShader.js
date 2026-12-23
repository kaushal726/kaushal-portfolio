const VERTEX = "attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }";

// Peacock colours folding into each other, with a soft light that follows the pointer.
const FRAGMENT = `precision highp float; uniform vec2 r, m; uniform float t, l;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
void main() {
  vec2 u = gl_FragCoord.xy / r, s = vec2(r.x / r.y, 1.), p = (u - .5) * s, k = (m - .5) * s;
  vec2 q = p + .35 * vec2(n(p * 1.4 + t * .13), n(p * 1.4 + 9. - t * .11)) - .17;
  vec3 c = mix(vec3(.02, .27, .33), vec3(.03, .45, .50), smoothstep(-.5, .6, p.y + .3 * sin(t * .2 + p.x * 2.)));
  float a = t * .21;
  vec2 o = vec2(cos(a) * .55, .3 + sin(a * 1.3) * .2);
  float d = abs(length(q - o) - .42 - .08 * sin(t * .3));
  c = mix(c, vec3(.13, .22, .62), .85 * smoothstep(.75, .05, length(q - vec2(sin(a * .8) * .7, -.35 + cos(a) * .15))));
  c = mix(c, vec3(.01, .09, .13), .90 * smoothstep(.36, .0, d) * smoothstep(-.6, .5, q.y + .35));
  c = mix(c, vec3(.20, .78, .76), .42 * smoothstep(.42, .0, length(q - k)));
  c = mix(c, vec3(.04, .47, .53), l);
  gl_FragColor = vec4(c + (h(gl_FragCoord.xy + t) - .5) / 90., 1.);
}`;

const SCALE = 4; // drawn at a quarter of the size; the colours are soft enough to stretch
const POINTER_EASE = 0.06;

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

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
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
      const width = Math.max(2, Math.floor(canvas.clientWidth / SCALE));
      const height = Math.max(2, Math.floor(canvas.clientHeight / SCALE));
      if (canvas.width !== width || canvas.height !== height) Object.assign(canvas, { width, height });
      light.x += (target.x - light.x) * POINTER_EASE;
      light.y += (target.y - light.y) * POINTER_EASE;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(resolution, width, height);
      gl.uniform2f(pointer, light.x, light.y);
      gl.uniform1f(clock, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose: () => gl.deleteProgram(program),
  };
};

// Dhurya's photo gathers out of coloured dust. Every grain takes its colour and its place from the real photo.
// const draw = birth(canvas, img); draw(p) with p from 0 (nothing) to 1 (complete). The canvas is twice the photo in both directions. null: no WebGL
const birth = (cv, img) => {
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true }); if (!gl) return null;
  const W = 250, H = Math.round(W * img.naturalHeight / img.naturalWidth), c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0, W, H); const px = x.getImageData(0, 0, W, H).data, v = []; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < W * H; i++) if (px[i * 4 + 3] > 60) v.push((i % W + 0.5) / W, (Math.floor(i / W) + 0.5) / H, px[i * 4] / 255, px[i * 4 + 1] / 255, px[i * 4 + 2] / 255, px[i * 4 + 3] / 255, rnd(), rnd(), rnd(), rnd());
  cv.width = 1000; cv.height = Math.round(1000 * H / W);
  const VERT = `attribute vec2 at; attribute vec4 tint, r; uniform float p, pitch, tall; varying vec4 c;
void main() {
  float d = r.x * .34 + .12 * at.y, e = smoothstep(d + .10, d + .64, p); e = e * e * (3. - 2. * e);
  float a = r.y * 6.2832 + p * (2.6 - r.z * 1.6), far = sqrt(r.w) * (.62 + .25 * p);
  vec2 cloud = vec2(.5) + vec2(cos(a), sin(a) / tall * .95) * far; cloud = mix(cloud, at, .46);
  vec2 q = mix(cloud, at, e) + (1. - e) * .035 * vec2(sin(p * 9. + r.z * 40.), cos(p * 8. + r.x * 40.));
  gl_Position = vec4((q.x - .5), -(q.y - .5), 0., 1.);
  gl_PointSize = pitch * mix(1.5 + r.z * 2.6, 1.65, e); vec3 g = vec3(dot(tint.rgb, vec3(.33))), rich = clamp(g + (tint.rgb - g) * 2.1 + .08, 0., 1.), wash = r.z < .16 ? vec3(.93, .68, .22) : mix(mix(vec3(.07, .52, .58), vec3(.16, .34, .78), smoothstep(.2, .7, at.x + (r.y - .5) * .6)), vec3(.88, .36, .56), smoothstep(.5, .95, at.y + (r.w - .5) * .5)); c = vec4(mix(mix(rich, wash, .75), tint.rgb, e), tint.a * smoothstep(0., .16, p - r.z * .12) * mix(.55, 1., e));
}`, FRAG = `precision mediump float; varying vec4 c; void main() { float k = 1. - smoothstep(.2, .5, length(gl_PointCoord - .5)); gl_FragColor = vec4(c.rgb, 1.) * c.a * k; }`;
  const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(sh)); return null; } gl.attachShader(pr, sh); }
  gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
  [['at', 2, 0], ['tint', 4, 8], ['r', 4, 24]].forEach(([n, size, off]) => { const l = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 40, off); });
  const u = (n) => gl.getUniformLocation(pr, n); gl.uniform1f(u('pitch'), cv.width / 2 / W); gl.uniform1f(u('tall'), H / W); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  return (p) => { gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(u('p'), p); gl.drawArrays(gl.POINTS, 0, v.length / 10); };
};

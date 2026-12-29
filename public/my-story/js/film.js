/* Mariam's story as one continuous 3D shot. mountFilm(canvas, {glb, walk}) -> {seek(t 0..100), resize(), render()} */
window.mountFilm = function (canvas, data) {
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
  const gl = new T.WebGLRenderer({canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true});
  gl.outputEncoding = T.sRGBEncoding; gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.12;
  gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, .05, 220);
  const lin = c => new T.Color(c).convertSRGBToLinear();
  const va0 = V(); let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* ---------- painted textures */
  const paint = (w, h, f, rx = 1, ry = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; };
  const speck = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() > .5 ? '255,240,220' : '40,20,8'},${a * rnd()})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); } };
  const wood = (base, lines, rx, ry, planks = 0) => paint(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < lines; i++) { const y = rnd() * h; g.strokeStyle = `rgba(${rnd() > .6 ? '255,205,150' : '30,12,4'},${.05 + rnd() * .12})`; g.lineWidth = .6 + rnd() * 2; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * .02 + i) * 4); g.stroke(); }
    if (planks) for (let i = 0; i < planks; i++) { const y = i * h / planks; g.fillStyle = `rgba(20,8,2,${.05 + rnd() * .16})`; g.fillRect(0, y, w, h / planks); g.fillStyle = 'rgba(15,6,2,.6)'; g.fillRect(0, y, w, 2); g.fillRect(((i * 197) % w), y, 2, h / planks); }
  }, rx, ry);
  const mat = (o) => new T.MeshStandardMaterial(Object.assign({roughness: .8, metalness: 0}, o, o.color ? {color: lin(o.color)} : {}));
  const M = {
    wall: mat({map: paint(512, 512, (g, w, h) => { g.fillStyle = '#c9ab82'; g.fillRect(0, 0, w, h); speck(g, w, h, 5000, .06); }, 3, 1.5), roughness: .95}),
    dado: mat({color: '#6f4a33', roughness: .7}), floor: mat({map: wood('#62391f', 160, 4, 4, 8), roughness: .5}),
    desk: mat({map: wood('#6e3a1c', 120, 1, 1), roughness: .42}), dark: mat({color: '#2c1c14', roughness: .5}), iron: mat({color: '#24211f', roughness: .45, metalness: .5}),
    door: mat({map: wood('#5f2f19', 140, 1, 2), roughness: .45}), brass: mat({color: '#c79a4a', roughness: .28, metalness: .9}),
    stone: mat({map: paint(512, 512, (g, w, h) => { g.fillStyle = '#e2cfae'; g.fillRect(0, 0, w, h); speck(g, w, h, 7000, .09); g.strokeStyle = 'rgba(120,85,50,.28)'; g.lineWidth = 2; for (let y = 0; y < 8; y++) { g.beginPath(); g.moveTo(0, y * 64); g.lineTo(w, y * 64); g.stroke(); for (let x = 0; x < 4; x++) { g.beginPath(); g.moveTo(x * 128 + (y % 2) * 64, y * 64); g.lineTo(x * 128 + (y % 2) * 64, y * 64 + 64); g.stroke(); } } }, 1, 1), roughness: .9}),
    trim: mat({color: '#9c4a34', roughness: .8}), white: mat({color: '#f3ead9', roughness: .85}), glass: mat({color: '#34525e', roughness: .15, metalness: .3}),
    path: mat({map: paint(512, 512, (g, w, h) => { g.fillStyle = '#c9ae88'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const s = rnd(); g.fillStyle = `rgba(${s > .5 ? '255,235,205' : '110,75,45'},${.08 + rnd() * .16})`; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 64 + 2, 60, 60); } g.strokeStyle = 'rgba(90,60,35,.35)'; for (let y = 0; y < 8; y++) { g.beginPath(); g.moveTo(0, y * 64); g.lineTo(w, y * 64); g.stroke(); } speck(g, w, h, 3000, .1); }, 14, 1.6), roughness: .95}),
    grass: mat({map: paint(512, 512, (g, w, h) => { g.fillStyle = '#6d8a3a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 14000; i++) { g.fillStyle = `hsla(${68 + rnd() * 34},${38 + rnd() * 25}%,${22 + rnd() * 28}%,.5)`; g.fillRect(rnd() * w, rnd() * h, 1.5, 3 + rnd() * 5); } }, 26, 26), roughness: 1}),
    paper: mat({color: '#f6efdf', roughness: .9, side: T.DoubleSide})
  };
  const world = new T.Group(); scene.add(world);
  const box = (w, h, d, m, x, y, z, p = world, cast = true) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; p.add(o); return o; };

  const dove = (g, x, y, s, f) => { g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth /= s; const c = (...a) => g.bezierCurveTo(...a);
    g.beginPath(); g.moveTo(74, -14); c(66, -26, 48, -28, 40, -14); c(30, 0, 8, 0, -16, 4); c(-34, 8, -50, 6, -72, 16); c(-58, 20, -48, 22, -40, 24); c(-14, 32, 24, 28, 42, 6); c(48, -2, 56, -8, 74, -14);
    g.moveTo(26, -2); c(22, -30 * f, 2, -62 * f, -34, -84 * f); c(-34, -56 * f, -30, -28 * f, -12, 3); g.moveTo(14, -1); c(8, -26 * f, -6, -48 * f, -28, -62 * f);
    g.moveTo(34, -6); c(40, -34 * f, 34, -66 * f, 14, -92 * f); c(4, -72 * f, 4, -58 * f, 8, -44 * f); g.stroke(); g.restore(); };

  /* ---------- classroom: x -5..4, z -4..4.6, door in the right wall at z 1.6 */
  const H = 3.3, DZ = 1.6, DW = 1.15, DH = 2.25, room = new T.Group(); world.add(room);
  box(9.2, .1, 8.8, M.floor, -.5, -.05, .3, room, false); box(9.4, .12, 9, M.white, -.5, H + .06, .3, room);
  box(9.2, H, .16, M.wall, -.5, H / 2, -4.08, room);
  const front = box(9.2, H, .16, M.wall, -.5, H / 2, 4.68, room);
  /* window wall */
  const wz = [-2.7, -.3, 2.1], ww = 1.55, wy0 = .95, wy1 = 2.75;
  box(.18, wy0, 8.8, M.wall, -5.09, wy0 / 2, .3, room); box(.18, H - wy1, 8.8, M.wall, -5.09, (H + wy1) / 2, .3, room);
  let e = -4.1; for (const z of [...wz, 99]) { const a = z === 99 ? 4.7 : z - ww / 2; if (a > e) box(.18, wy1 - wy0, a - e, M.wall, -5.09, (wy0 + wy1) / 2, (a + e) / 2, room); e = z + ww / 2; }
  for (const z of wz) { for (const s of [-1, 0, 1]) box(.09, wy1 - wy0, .06, M.dark, -5.05, (wy0 + wy1) / 2, z + s * ww / 2 * .98, room); for (let i = 0; i <= 6; i++) box(.05, .032, ww, M.dark, -5.05, wy0 + i * (wy1 - wy0) / 6, z, room); box(.34, .06, ww + .2, M.desk, -4.98, wy0 - .02, z, room); }
  /* door wall */
  box(.18, H, DZ - DW / 2 + 4.1, M.wall, 4.09, H / 2, (DZ - DW / 2 - 4.1) / 2, room); box(.18, H, 4.7 - DZ - DW / 2, M.wall, 4.09, H / 2, (4.7 + DZ + DW / 2) / 2, room); box(.18, H - DH, DW, M.wall, 4.09, (H + DH) / 2, DZ, room);
  for (const s of [-1, 1]) box(.26, DH + .08, .09, M.dark, 4.09, DH / 2, DZ + s * (DW / 2 + .02), room); box(.26, .1, DW + .2, M.dark, 4.09, DH + .05, DZ, room);
  const door = new T.Group(); door.position.set(4.1, 0, DZ - DW / 2); room.add(door);
  box(.055, DH - .02, DW - .03, M.door, 0, DH / 2, DW / 2, door); for (const y of [.62, 1.62]) box(.075, .78, DW - .36, M.door, 0, y, DW / 2, door);
  for (const s of [-1, 1]) { const k = new T.Mesh(new T.CylinderGeometry(.014, .014, .15, 12), M.brass); k.rotation.x = Math.PI / 2; k.position.set(s * .075, 1.03, DW - .16); door.add(k); box(.05, .02, .02, M.brass, s * .05, 1.03, DW - .1, door); }
  /* chalkboard with the bird, frame by frame */
  const board = paint(1400, 620, (g, w, h) => {
    g.fillStyle = '#1e4038'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(220,235,225,${rnd() * .03})`; g.fillRect(rnd() * w, rnd() * h, 90 + rnd() * 360, 10 + rnd() * 26); }
    g.strokeStyle = 'rgba(240,244,236,.88)'; g.lineWidth = 5; g.lineCap = g.lineJoin = 'round';
    const bird = (x, y, s, f) => dove(g, x, y, s, f);
    [1, .6, .12, -.42].forEach((f, i) => { bird(190 + i * 330, 190, 1.25, f); if (i < 3) { g.beginPath(); g.moveTo(320 + i * 330, 190); g.lineTo(372 + i * 330, 190); g.lineTo(358 + i * 330, 178); g.moveTo(372 + i * 330, 190); g.lineTo(358 + i * 330, 202); g.stroke(); } });
    g.lineWidth = 6; bird(700, 470, 2.1, .95);
  });
  box(3.7, 1.72, .07, M.dark, 1.1, 1.78, -3.97, room); const bd = new T.Mesh(new T.PlaneGeometry(3.52, 1.55), mat({map: board, roughness: .95})); bd.position.set(1.1, 1.78, -3.93); bd.receiveShadow = true; room.add(bd); box(3.6, .05, .12, M.desk, 1.1, .9, -3.9, room);
  /* desks and chairs */
  const seat = (x, z, mine) => { const g = new T.Group(); g.position.set(x, 0, z); room.add(g);
    box(1.12, .045, .56, M.desk, 0, .715, .47, g); box(1.02, .13, .035, M.desk, 0, .63, .72, g); for (const a of [-.5, .5]) for (const b of [.24, .7]) box(.035, .7, .035, M.iron, a, .35, b, g);
    const c = new T.Group(); g.add(c); box(.44, .04, .42, M.desk, 0, .425, -.06, c); box(.44, .2, .03, M.desk, 0, .80, -.27, c); for (const a of [-.19, .19]) { box(.03, .43, .03, M.iron, a, .21, .12, c); box(.03, .9, .03, M.iron, a, .45, -.26, c); } return c; };
  const myChair = seat(0, 0, 1); for (const [x, z] of [[-2, 0], [-2, -1.75], [0, -1.75], [2, -1.75], [-3.9, -1.75], [-3.9, 0]]) seat(x, z);
  /* notebook, pencil, books on her desk */
  const page = paint(512, 340, (g, w, h) => { g.fillStyle = '#f7f1e3'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(90,110,140,.22)'; for (let y = 34; y < h; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.fillStyle = 'rgba(60,40,20,.25)'; g.fillRect(w / 2 - 2, 0, 4, h); g.strokeStyle = '#4a4038'; g.lineWidth = 3; g.lineJoin = 'round'; dove(g, w * .73, h * .56, 1.15, .9); });
  const book = new T.Mesh(new T.BoxGeometry(.40, .012, .27), [M.paper, M.paper, mat({map: page, roughness: .95}), M.paper, M.paper, M.paper]); book.position.set(.02, .745, .56); book.rotation.y = Math.PI; book.castShadow = book.receiveShadow = true; room.add(book);
  box(.22, .035, .16, mat({color: '#3b4a78'}), -.42, .755, .6, room).rotation.y = .25; box(.20, .03, .15, mat({color: '#a8412f'}), -.42, .787, .6, room).rotation.y = -.1;
  const pencil = new T.Mesh(new T.CylinderGeometry(.0045, .0045, .16, 8), mat({color: '#d99a2b'})); pencil.rotation.set(Math.PI / 2, 0, .7); pencil.position.set(.3, .744, .52); pencil.castShadow = true; room.add(pencil);

  /* ---------- outside: path along +x to the gate at x 17, campus behind */
  const out = new T.Group(); world.add(out); const GX = 17;
  const ground = new T.Mesh(new T.PlaneGeometry(160, 120), M.grass); ground.rotation.x = -Math.PI / 2; ground.position.set(82.2, -.06, 0); ground.receiveShadow = true; out.add(ground);
  const way = new T.Mesh(new T.PlaneGeometry(44, 4.4), M.path); way.rotation.x = -Math.PI / 2; way.position.set(26.1, -.03, DZ); way.receiveShadow = true; out.add(way);
  for (const s of [-1, 1]) box(44, .12, .18, M.stone, 26.1, 0, DZ + s * 2.28, out);
  /* gate */
  const gate = new T.Group(); gate.position.set(GX, 0, DZ); out.add(gate);
  for (const s of [-1, 1]) { box(1.1, 3.7, 1.1, M.stone, 0, 1.85, s * 2.95, gate); box(1.32, .22, 1.32, M.trim, 0, 3.62, s * 2.95, gate); box(1.3, .3, 1.3, M.trim, 0, .15, s * 2.95, gate); box(1.1, 2.2, 7, M.stone, 0, 1.1, s * 7, gate); box(1.24, .14, 7.05, M.trim, 0, 2.26, s * 7, gate); }
  { const s = new T.Shape(), a0 = 3.5, w = 3.5; s.moveTo(-w, 3.7); s.absarc(0, 1.35, 3.72, Math.PI - .74, .74, true); s.lineTo(w, 3.7); s.lineTo(w, 4.1); s.absarc(0, 1.1, 4.62, .72, Math.PI - .72, false); s.lineTo(-w, 3.7);
    const g = new T.ExtrudeGeometry(s, {depth: .8, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 2, curveSegments: 40}); const m = mat({color: '#e6d3b2', roughness: .9}); const o = new T.Mesh(g, m); o.rotation.y = -Math.PI / 2; o.position.x = .4; o.castShadow = o.receiveShadow = true; gate.add(o); }
  { const word = 'VELS UNIVERSITY', R = 4.7, span = .92; [...word].forEach((ch, i) => { if (ch === ' ') return; const t = paint(128, 160, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#5c2416'; g.font = '700 132px Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, w / 2, h / 2 + 6); }); const p = new T.Mesh(new T.PlaneGeometry(.46, .575), new T.MeshStandardMaterial({map: t, transparent: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -2})); const a = Math.PI / 2 + span / 2 - span * i / (word.length - 1); const k = new T.Group(); k.rotation.y = -Math.PI / 2; p.position.set(Math.cos(a) * R, .72 + Math.sin(a) * R, .47); p.rotation.z = a - Math.PI / 2; k.add(p); gate.add(k); }); }
  /* campus building */
  const bl = new T.Group(); bl.position.set(47, 0, DZ); out.add(bl); box(9, 9.5, 34, M.white, 0, 4.75, 0, bl); box(10, .5, 35, M.trim, 0, 9.7, 0, bl); box(3, 11.5, 9, M.stone, -4, 5.75, 0, bl); box(3.5, .5, 9.6, M.trim, -4, 11.7, 0, bl);
  for (let f = 0; f < 3; f++) for (let i = -7; i <= 7; i++) if (Math.abs(i) > 2) box(.1, 1.7, 1.25, M.glass, -4.53, 1.8 + f * 2.9, i * 2.15, bl, false); for (let i = -1; i <= 1; i++) box(.1, 2.6, 1.7, M.glass, -5.53, 7.6, i * 2.6, bl, false); box(.12, 3.6, 3, M.dark, -5.52, 1.8, 0, bl, false); for (let i = -2; i <= 2; i++) if (i) box(.5, 4.4, .5, M.white, -7, 2.2, i * 1.9, bl); box(2.6, .4, 9, M.trim, -6.4, 4.5, 0, bl);
  for (let i = 0; i < 4; i++) box(1.2 + i * .7, .16, 8.5, M.stone, -7.2 + i * .1, .5 - i * .16, 0, bl);
  /* trees */
  const leafG = new T.IcosahedronGeometry(1, 3); { const a = leafG.attributes.position; for (let i = 0; i < a.count; i++) { va0.fromBufferAttribute(a, i); const k = 1 + .10 * Math.sin(va0.x * 7 + va0.y * 5) * Math.cos(va0.z * 8 - va0.y * 6) + .06 * Math.sin(va0.x * 17 + va0.z * 13); a.setXYZ(i, va0.x * k, va0.y * k, va0.z * k); } leafG.computeVertexNormals(); }
  const LN = 15, trunkG = new T.CylinderGeometry(.11, .19, 1, 8), spots = [];
  for (let x = 7; x < 44; x += 4.3) for (const s of [-1, 1]) { if (Math.abs(x - GX) < 2.2) continue; spots.push([x + rnd() * 1.4, DZ + s * (5 + rnd() * 1.6), 1 + rnd() * .35]); spots.push([x + rnd() * 2, DZ + s * (11 + rnd() * 5), 1.2 + rnd() * .6]); }
  const leaf = new T.InstancedMesh(leafG, mat({color: '#ffffff', roughness: 1, map: paint(256, 256, (g, w, h) => { g.fillStyle = '#c9c9c9'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 90 + rnd() * 165; g.fillStyle = `rgba(${v},${v},${v * .9},.75)`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 4, 1 + rnd() * 2, rnd() * 3, 0, 7); g.fill(); } }, 2, 2)}), spots.length * LN), trunk = new T.InstancedMesh(trunkG, mat({color: '#5b3d29'}), spots.length), D = new T.Object3D(); let li = 0;
  spots.forEach(([x, z, s], i) => { const h = 2.3 * s; D.rotation.set(0, 0, 0); D.position.set(x, h / 2, z); D.scale.set(s, h, s); D.updateMatrix(); trunk.setMatrixAt(i, D.matrix); for (let k = 0; k < LN; k++) { const a = k * 2.4, r = k ? (.62 + .5 * ((k * 7) % 5) / 5) * s * (1.25 - (k % 4) * .2) : 0; D.position.set(x + Math.cos(a) * r, h + .35 * s + (k % 4) * .52 * s, z + Math.sin(a) * r); const q = (.55 + rnd() * .36) * s; D.scale.set(q, q * .82, q); D.rotation.set(rnd() * 3, rnd() * 3, 0); D.updateMatrix(); leaf.setMatrixAt(li, D.matrix); leaf.setColorAt(li++, new T.Color().setHSL((66 + rnd() * 34) / 360, .4 + rnd() * .18, .27 + rnd() * .15).convertSRGBToLinear()); } });
  leaf.castShadow = trunk.castShadow = leaf.receiveShadow = true; out.add(leaf, trunk);

  /* ---------- light */
  const skyC = lin('#f3d9b0'), sky = new T.Mesh(new T.SphereGeometry(150, 32, 16), new T.ShaderMaterial({side: T.BackSide, depthWrite: false, uniforms: {a: {value: new T.Color('#5f93b5')}, b: {value: new T.Color('#ffe3b3')}}, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform vec3 a,b;void main(){float h=clamp(normalize(p).y*1.9+.06,0.,1.);gl_FragColor=vec4(mix(b,a,pow(h,.7)),1.);}'})); scene.add(sky);
  scene.fog = new T.Fog(new T.Color('#f0d7ae').convertSRGBToLinear(), 26, 110);
  const envS = new T.Scene(); envS.add(new T.Mesh(new T.SphereGeometry(10, 16, 8), new T.MeshBasicMaterial({color: '#5d4c40', side: T.BackSide}))); { const p = new T.Mesh(new T.PlaneGeometry(9, 7), new T.MeshBasicMaterial({color: new T.Color(7, 5.2, 3.4), side: T.DoubleSide})); p.position.set(-8, 3, 2); p.lookAt(0, 0, 0); envS.add(p); const q = new T.Mesh(new T.PlaneGeometry(7, 5), new T.MeshBasicMaterial({color: new T.Color(1.3, 1.6, 2.1), side: T.DoubleSide})); q.position.set(7, 3, 3); q.lookAt(0, 0, 0); envS.add(q); }
  const pm = new T.PMREMGenerator(gl); scene.environment = pm.fromScene(envS, .03).texture;
  const hemi = new T.HemisphereLight(lin('#ffe9cc'), lin('#7a5236'), .42); scene.add(hemi);
  const sun = new T.DirectionalLight(lin('#ffc98a'), 3.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; scene.add(sun, sun.target);
  const fill = new T.PointLight(lin('#ffdcb4'), .0, 9, 2); scene.add(fill);
  /* sunbeams through the windows */
  const beamM = new T.ShaderMaterial({transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: {k: {value: .1}}, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float k;void main(){float e=smoothstep(0.,.16,u.x)*smoothstep(1.,.84,u.x);gl_FragColor=vec4(vec3(1.,.78,.5)*k*e*pow(1.-u.y,1.4),1.);}'});
  const sd = V(1, -.62, -.18).normalize();
  for (const z of wz) for (let i = 0; i < 5; i++) { const g = new T.BufferGeometry(), y = wy0 + .15 + i * .36, L = 5.2, a = V(-5, y, z - ww / 2), b = V(-5, y, z + ww / 2), c = a.clone().addScaledVector(sd, L), d = b.clone().addScaledVector(sd, L); g.setAttribute('position', new T.Float32BufferAttribute([a, b, d, a, d, c].flatMap(v => [v.x, v.y, v.z]), 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2)); room.add(new T.Mesh(g, beamM)); }
  /* dust */
  scene.traverse(o => { if (o.isMesh && o.material.isMeshStandardMaterial) o.material.envMapIntensity = .42; });
  const dn = 260, dp = new Float32Array(dn * 3); for (let i = 0; i < dn; i++) { dp[i * 3] = -5 + rnd() * 8; dp[i * 3 + 1] = .3 + rnd() * 2.6; dp[i * 3 + 2] = -3.6 + rnd() * 7.6; } const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(dp, 3));
  const dot = paint(32, 32, g => { const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, '#fff'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); });
  const dust = new T.Points(dg, new T.PointsMaterial({map: dot, size: .016, color: lin('#ffdba6'), transparent: true, opacity: .65, depthWrite: false, blending: T.AdditiveBlending})); room.add(dust);

  /* ---------- the idea: her pencil bird folds itself into paper and flies */
  const tri = p => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p.flat(), 3)); g.computeVertexNormals(); return g; };
  const pap = new T.MeshStandardMaterial({color: lin('#ffd48a'), emissive: lin('#ff9a2e'), emissiveIntensity: .8, side: T.DoubleSide, flatShading: true, roughness: .7});
  const bird = new T.Group(), n0 = [.62, .1, 0], be = [0, -.3, 0], l1 = [.1, .1, .13], r1 = [.1, .1, -.13], bk = [-.42, .06, 0], tl = [-1.05, .34, 0];
  bird.add(new T.Mesh(tri([n0, l1, be, n0, be, r1, bk, be, l1, bk, r1, be, n0, r1, l1, l1, r1, bk]), pap), new T.Mesh(tri([bk, tl, [-.36, -.1, .05], bk, [-.36, -.1, -.05], tl]), pap), new T.Mesh(tri([[.42, .1, .05], [.86, .5, 0], [.62, .06, 0], [.42, .1, -.05], [.62, .06, 0], [.86, .5, 0], [.86, .5, 0], [1.12, .4, 0], [.8, .38, .03]]), pap));
  const wing = d => { const w = new T.Group(); w.add(new T.Mesh(tri([[.34, 0, 0], [-.34, 0, 0], [-.12, .05, .72 * d], [.34, 0, 0], [-.12, .05, .72 * d], [.2, .02, .78 * d], [.2, .02, .78 * d], [-.12, .05, .72 * d], [-.3, .1, 1.45 * d]]), pap)); w.position.y = .1; bird.add(w); return w; }, wl = wing(1), wr = wing(-1); bird.traverse(o => o.castShadow = true); scene.add(bird);
  const glow = new T.Sprite(new T.SpriteMaterial({map: dot, color: lin('#ffb14d'), transparent: true, opacity: .5, blending: T.AdditiveBlending, depthWrite: false})); scene.add(glow); const lamp = new T.PointLight(lin('#ffb45a'), 0, 3.2, 2); scene.add(lamp);
  const flight = new T.CatmullRomCurve3([V(-.08, .76, .56), V(-.04, .98, .62), V(.30, 1.22, .60), V(.42, 1.52, .15), V(-.02, 1.72, -.22), V(-.46, 1.58, .18), V(-.10, 1.50, .72), V(.62, 1.62, .95), V(1.7, 1.75, 1.35), V(2.9, 1.78, 1.6), V(3.75, 1.72, 1.6), V(5.2, 1.85, 1.7), V(8, 2.1, 1.2), V(11.5, 2.4, 2.1), V(15, 2.7, 1.5), V(18.5, 3.1, 1.9), V(24, 4.4, 1.2), V(32, 7, 2.4)]);
  /* trail of the bird */
  const TN = 70, tg = new T.BufferGeometry(); tg.setAttribute('position', new T.BufferAttribute(new Float32Array(TN * 3), 3)); const trail = new T.Points(tg, new T.PointsMaterial({map: dot, size: .05, color: lin('#ffb95c'), transparent: true, opacity: .75, depthWrite: false, blending: T.AdditiveBlending})); trail.frustumCulled = false; scene.add(trail);

  /* ---------- Mariam */
  const girl = new T.Group(); scene.add(girl); const B = {}, R = {}; let ready = false, morph = [];
  const order = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head']; for (const s of ['Left', 'Right']) order.push(s + 'Shoulder', s + 'Arm', s + 'ForeArm', s + 'Hand', s + 'UpLeg', s + 'Leg', s + 'Foot'); const FING = [];
  const next = {Hips: 'Spine', Spine: 'Spine1', Spine1: 'Spine2', Spine2: 'Neck', Neck: 'Head'}; for (const s of ['Left', 'Right']) Object.assign(next, {[s + 'Shoulder']: s + 'Arm', [s + 'Arm']: s + 'ForeArm', [s + 'ForeArm']: s + 'Hand', [s + 'Hand']: s + 'HandMiddle1', [s + 'UpLeg']: s + 'Leg', [s + 'Leg']: s + 'Foot', [s + 'Foot']: s + 'ToeBase'});
  const bin = Uint8Array.from(atob(data.glb), c => c.charCodeAt(0)).buffer;
  const loaded = new Promise((ok, no) => new T.GLTFLoader().parse(bin, '', g => {
    girl.add(g.scene); g.scene.updateMatrixWorld(true);
    g.scene.traverse(o => { if (o.isBone) B[o.name.replace(/^mixamorig:?/, '')] = o; if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; if (o.morphTargetDictionary) morph.push(o); const m = o.material; m.envMapIntensity = .9; if (/hair/.test(m.name)) { m.alphaTest = .5; m.transparent = false; m.depthWrite = true; m.side = T.DoubleSide; m.envMapIntensity = .5; } if (m.map) m.map.anisotropy = 8; if (/eye/.test(m.name)) { m.envMapIntensity = 1.1; m.emissive = lin('#ffffff'); m.emissiveMap = m.map; m.emissiveIntensity = .10; } if (/skin/.test(m.name)) { m.emissive = lin('#5a1c0c'); m.emissiveIntensity = .10; } } });
    for (const k in B) { const p = V(), q = new T.Quaternion(), s = V(); B[k].matrixWorld.decompose(p, q, s); R[k] = {p, q}; }
    for (const k of order) if (next[k]) R[k].d = R[next[k]].p.clone().sub(R[k].p).normalize(); R.Head.d = V(0, 1, 0);
    for (const s of ['Left', 'Right']) for (const f of ['Index', 'Middle', 'Ring', 'Pinky', 'Thumb']) for (let i = 1; i < 4; i++) { const n = s + 'Hand' + f + i; if (B[n]) FING.push([B[n], B[n].quaternion.clone(), s, f, i]); }
    ready = true; ok();
  }, no));

  const n3 = a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); };
  /* poses: where every limb points. x = her left, y = up, z = ahead */
  const both = o => { const r = {}; for (const k in o) { if (o[k] === null) continue; if (['UpLeg', 'Leg', 'Arm', 'ForeArm', 'Hand', 'Shoulder'].includes(k)) { r['Left' + k] = o[k]; r['Right' + k] = [-o[k][0], o[k][1], o[k][2]]; } else r[k] = o[k]; } return r; };
  const POSE = {
    stand: both({hx: [1, 0, 0], sx: [1, 0, 0], Hips: [0, 1, 0], Spine: [0, 1, 0], Spine1: [0, 1, .005], Spine2: [0, 1, .01], Neck: [0, 1, .02], Head: [0, 1, .02], Shoulder: [1, -.06, 0], Arm: [.26, -.96, -.04], ForeArm: [.14, -.96, .22], Hand: [.05, -.97, .2], UpLeg: [.06, -1, .02], Leg: [.03, -1, -.05], Foot: null}),
    sit: both({hx: [1, 0, 0], sx: [1, 0, 0], Hips: [0, 1, .06], Spine: [0, 1, .10], Spine1: [0, 1, .10], Spine2: [0, 1, .09], Neck: [0, 1, .06], Head: [0, 1, .02], Shoulder: [1, -.05, .1], Arm: [.26, -.72, .62], ForeArm: [-.62, -.10, .74], Hand: [-.80, -.10, .55], UpLeg: [.10, -.12, 1], Leg: [.04, -1, .12], Foot: null}),
    draw: {Neck: [0, 1, .20], Head: [.02, .95, .36], Spine2: [0, 1, .15], RightArm: [-.24, -.72, .64], RightForeArm: [.36, -.12, .90], RightHand: [.30, -.30, .85]},
    wave: {RightShoulder: [-1, .10, .05], RightArm: [-.80, -.42, .30], RightForeArm: [-.20, .95, .26], RightHand: [-.04, .98, .14]},
    think: {RightArm: [-.02, -.62, .78], RightForeArm: [.20, .88, -.42], RightHand: [.30, .90, -.20], Neck: [.04, 1, .05], Head: [.12, 1, -.14], Spine2: [0, 1, .14]},
    up: {Neck: [.03, 1, 0], Head: [.05, 1, -.22]},
    lean: {Hips: [0, 1, .34], Spine: [0, 1, .42], Spine1: [0, 1, .40], Spine2: [0, 1, .34], LeftArm: [.3, -.86, .40], RightArm: [-.3, -.86, .40], LeftForeArm: [.05, -.72, .7], RightForeArm: [-.05, -.72, .7], LeftHand: [.1, -.6, .8], RightHand: [-.1, -.6, .8]},
    reach: {RightShoulder: [-1, -.02, .18], RightArm: [-.30, -.52, .80], RightForeArm: [-.02, .06, 1], RightHand: [.05, -.05, 1]}
  };
  const q1 = new T.Quaternion(), q2 = new T.Quaternion(), va = V(), vb = V(), m4 = new T.Matrix4(), Q = {};
  const basis = (up, x) => { const y = va.set(...n3(up)).clone(), z = vb.set(...n3(x)).cross(y).normalize().clone(), xx = y.clone().cross(z); m4.makeBasis(xx, y, z); return new T.Quaternion().setFromRotationMatrix(m4); };
  const blend = (p, name, w) => { if (w <= 0) return; const o = POSE[name] || name; for (const k in o) { if (!o[k]) continue; const a = p[k] ? n3(p[k]) : o[k], b = n3(o[k]); p[k] = a.map((v, i) => mix(v, b[i], w)); } };
  const walkAt = ph => { const W = data.walk, f = ((ph % 1) + 1) % 1 * W.length, i = Math.floor(f), t = f - i, a = W[i % W.length], b = W[(i + 1) % W.length], r = {}; for (const k in a) if (k[0] !== '_') r[k] = a[k].map((v, j) => mix(v, b[k][j], t)); r.hx = a._hipx.map((v, j) => mix(v, b._hipx[j], t)); r.sx = a._shx.map((v, j) => mix(v, b._shx[j], t)); r.Hips = [r.Hips[0] * .6, 1, .03]; r.LeftHand = r.LeftForeArm; r.RightHand = r.RightForeArm; r.Head = [0, 1, .02]; r.Neck = [0, 1, .03]; for (const k of ['Spine', 'Spine1', 'Spine2']) r[k] = [r[k][0] * .7, 1, .02]; return r; };
  const applyPose = (p, twist = {}, curl = {Left: .35, Right: .35}, yaw = 0, pitch = 0) => {
    const hipQ = basis(p.Hips, p.hx || [1, 0, 0]), shQ = basis(p.Spine2, p.sx || [1, 0, 0]);
    for (const k of order) {
      const b = B[k], r = R[k]; let w;
      if (k === 'Hips') w = hipQ.clone().multiply(r.q);
      else if (/^Spine/.test(k)) { const t = {Spine: .33, Spine1: .66, Spine2: 1}[k]; w = basis(p[k], n3(p.hx.map((v, i) => mix(v, p.sx[i], t)))).multiply(r.q); }
      else if (k === 'Neck' || k === 'Head') { const f = k === 'Neck' ? .4 : 1; q1.setFromAxisAngle(va.set(0, 1, 0), yaw * f); q2.setFromUnitVectors(vb.set(0, 1, 0), va.set(...n3(p[k]))); w = q1.clone().multiply(q2).multiply(r.q); if (k === 'Head' && pitch) w = new T.Quaternion().setFromAxisAngle(va.set(1, 0, 0).applyQuaternion(q1), pitch).multiply(w); }
      else if (p[k]) { va.set(...n3(p[k])); w = new T.Quaternion().setFromUnitVectors(r.d, va).multiply(r.q); if (twist[k]) w = new T.Quaternion().setFromAxisAngle(va, twist[k]).multiply(w); }
      else { const par = B[k].parent.name.replace(/^mixamorig:?/, ''); w = /Foot/.test(k) ? q1.setFromUnitVectors(r.d, va.copy(r.d)).clone().multiply(r.q) : Q[par].clone().multiply(R[par].q.clone().invert()).multiply(r.q); }
      Q[k] = w; const pk = b.parent && b.parent.isBone ? b.parent.name.replace(/^mixamorig:?/, '') : null, pq = pk ? Q[pk] : girl.children[0].getObjectByProperty('isBone', true).parent.getWorldQuaternion(new T.Quaternion()).premultiply(girl.getWorldQuaternion(new T.Quaternion()).invert());
      b.quaternion.copy(pq.clone().invert().multiply(w));
    }
    for (const [b, q, s, f, i] of FING) { const c = curl[s] * (f === 'Thumb' ? .35 : 1); b.quaternion.copy(q).multiply(q1.setFromAxisAngle(va.set(1, 0, 0), c * (i === 1 ? .7 : .9))); }
  };
  const face = (n, v) => morph.forEach(o => { const i = o.morphTargetDictionary[n]; if (i !== undefined) o.morphTargetInfluences[i] = v; });

  /* ---------- her route on the floor */
  const route = new T.CatmullRomCurve3([V(.02, 0, .02), V(.72, 0, .06), V(1.35, 0, .55), V(2.1, 0, 1.28), V(3.05, 0, DZ), V(4.1, 0, DZ), V(6, 0, DZ), V(11, 0, DZ), V(17, 0, DZ), V(24, 0, DZ), V(30, 0, DZ)], false, 'centripetal'); route.arcLengthDivisions = 800; const RL = route.getLength(), STEP = 1.16;
  /* metres walked at each moment of the story */
  const key = (t, K) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const [a, x] = K[i], [b, y] = K[i + 1], f = clamp((t - a) / (b - a)); return Array.isArray(x) ? x.map((v, j) => mix(v, y[j], f * f * (3 - 2 * f))) : mix(x, y, f); };
  const uDoor = (() => { for (let u = 0; u < 1; u += .001) if (route.getPointAt(u).x > 3.22) return u * RL; return 4; })();
  const walked = t => t < 45 ? 0 : t < 58 ? uDoor * (() => { const f = (t - 45) / 13; return f < .12 ? f * f / .24 / .94 : f > .88 ? 1 - (1 - f) ** 2 / .24 / .94 * 1 : (f - .06) / .88; })() : t < 62 ? uDoor : uDoor + (t - 62) / 38 * (RL * .86 - uDoor) * ss(61.5, 64, t);

  /* ---------- the camera: one unbroken move. [time, position, look at, lens] ; from 62 on it rides with her */
  const CAM = [[0, [.55, 1.22, 2.15, .02, 1.04, .1, 32]], [10, [.42, 1.20, 1.95, .02, 1.05, .1, 32]], [18, [1.35, 1.30, 1.45, .02, .98, .25, 33]], [25, [1.30, 1.18, 1.05, .05, 1.10, .28, 34]], [32, [.95, 1.12, 1.75, .02, 1.30, .1, 38]], [39, [.6, 1.35, 3.1, .15, 1.15, 0, 38]], [46, [2.3, 1.45, 3.45, .7, 1.1, .3, 40]], [53, [.75, 1.62, 2.6, 2.5, 1.12, 1.25, 42]], [58, [1.35, 1.58, 1.45, 3.9, 1.22, 1.62, 44]], [63, [1.6, 1.55, 1.75, 5, 1.3, 1.6, 45]]];
  const RIDE = [[63, [-1.7, 1.55, .15, 1.6, 1.3, 0, 45]], [69, [-2.4, 1.6, .5, 2.2, 1.35, 0, 46]], [74, [.9, 1.30, 3.0, .45, 1.0, 0, 40]], [79, [3.2, 1.35, 1.35, .1, 1.12, 0, 36]], [85, [-1.7, .62, 1.75, 1.7, 2.0, -.25, 54]], [90, [-3.6, 1.1, .7, 3, 2.25, 0, 54]], [96, [-5.2, 2.3, 0, 5, 2.4, 0, 48]], [100, [-7.5, 3.6, 0, 7, 2.6, 0, 46]]];

  const pos = V(), dir = V(), look = V(), cp = V(); let W = 0, Hh = 0, clock = 0, cur = 0;
  const seek = (t, time = clock) => {
    if (!ready) return; cur = t; clock = time;
    /* body */
    const s = walked(t), moving = t > 45 && t < 58 || t > 62, u = clamp(s / RL), rise = ss(35, 43, t);
    route.getPointAt(u, pos); route.getTangentAt(Math.max(u, .0005), dir); const yawWalk = Math.atan2(dir.x, dir.z);
    const turn = ss(42, 47, t), stepIn = ss(45, 46.4, t) * (1 - ss(57, 58, t)) + ss(62, 63.2, t);
    const P = {}; blend(P, 'sit', 1);
    const wv = ss(1.5, 4, t) * (1 - ss(9.5, 12.5, t)), dr = ss(11.5, 14, t) * (1 - ss(18, 20.5, t)), th = ss(18.5, 21.5, t) * (1 - ss(29.5, 32.5, t)), idea = ss(24.5, 27.5, t);
    blend(P, 'draw', dr); blend(P, 'think', th); blend(P, 'wave', wv); blend(P, 'up', idea * (1 - ss(34, 37, t)) * .8);
    const ln = Math.sin(Math.PI * ss(34, 42, t)); blend(P, 'stand', rise); blend(P, 'lean', ln * .85);
    const wk = walkAt(s / STEP + .12); blend(P, wk, stepIn); const rc = ss(56.5, 59, t) * (1 - ss(63, 66, t)); blend(P, 'reach', rc);
    if (wv > 0) { const a = Math.sin(t * 3.4) * .30 * wv; P.RightForeArm = n3([P.RightForeArm[0] + a, P.RightForeArm[1], P.RightForeArm[2]]); P.RightHand = n3([P.RightHand[0] + a * 1.5, P.RightHand[1], P.RightHand[2]]); }
    if (dr > 0) { P.RightHand[0] += Math.sin(t * 9) * .10 * dr; P.RightForeArm[0] += Math.sin(t * 9) * .03 * dr; }
    const breathe = Math.sin(clock * 1.6) * .006; P.Spine2[2] += breathe;
    /* eyes and head follow the bird, the page, or us */
    const headYaw = .23 * (1 - ss(11, 14, t)) + th * -.10 + idea * (1 - ss(31, 36, t)) * .22 - ss(36, 41, t) * 0 + ss(39, 43, t) * (1 - turn) * .45 + ss(82, 86, t) * (1 - ss(93, 97, t)) * .12;
    const pitch = ss(83, 87, t) * (1 - ss(95, 99, t)) * -.16 + dr * .04;
    girl.rotation.y = mix(0, yawWalk, turn);
    applyPose(P, {RightHand: -1.35 * wv, RightForeArm: -.7 * wv, LeftHand: 0}, {Left: .30, Right: mix(mix(.32, .06, wv), .85, Math.max(th, rc * .7, dr))}, headYaw, pitch);
    /* feet on the floor, or hips on the chair */
    girl.position.set(pos.x, 0, pos.z); girl.updateMatrixWorld(true);
    let low = 9; for (const k of ['LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase']) { B[k].getWorldPosition(va); low = Math.min(low, va.y - R[k].p.y); }
    B.Hips.getWorldPosition(vb); const sitY = .545 - vb.y, standY = -low; girl.position.y = mix(sitY, standY, ss(34.5, 40, t)); girl.position.z += mix(-.10, 0, rise);
    /* face */
    const bl = Math.max(0, 1 - Math.abs(((clock + .7) % 3.7) - .09) / .09), sm = Math.max(1 - ss(11, 14, t), idea * (1 - ss(46, 52, t) * .6), ss(82, 87, t));
    face('blink', Math.max(bl, dr * .32)); face('smile', sm * .85); face('brows', Math.max(idea * (1 - ss(33, 38, t)), th * .35) * .8);
    /* chair slides back, door swings out */
    myChair.position.z = -.30 * ss(35, 41, t); door.rotation.y = ss(59, 63, t) * 1.72;
    /* bird */
    const bu = t < 24 ? 0 : key(t, [[24, 0], [27, .055], [34, .36], [45, .42], [52, .50], [60, .56], [66, .64], [75, .72], [84, .80], [92, .88], [100, .985]]), born = ss(23.4, 26.5, t);
    flight.getPoint(bu, bird.position); const ah = flight.getPoint(Math.min(1, bu + .012)); bird.position.y += Math.sin(clock * 2.1) * .02 * born; dir.copy(ah).sub(flight.getPoint(bu)); if (dir.lengthSq() > 1e-7) bird.rotation.set(0, Math.atan2(-dir.z, dir.x), clamp(dir.y / Math.max(.001, dir.length()), -.6, .6) * .6, 'YXZ');
    const bs = born * mix(.085, .22, ss(58, 75, t)); bird.scale.set(bs, bs, bs); bird.visible = glow.visible = trail.visible = born > .01; const flap = Math.sin(clock * 9 + t * 2.2) * .55 + .2; wl.rotation.x = -flap; wr.rotation.x = flap;
    glow.position.copy(bird.position); glow.scale.setScalar(bs * 6.5); glow.material.opacity = .42 * born * (1 - ss(60, 66, t) * .75); lamp.position.copy(bird.position); lamp.intensity = 1.5 * born * (1 - ss(60, 66, t)); pap.emissiveIntensity = mix(.95, .25, ss(60, 68, t));
    const ta = tg.attributes.position; for (let i = 0; i < TN; i++) { const v = flight.getPoint(Math.max(0, bu - i * .0017 * (1 + bu))); ta.setXYZ(i, v.x + Math.sin(i * 12.9) * .02 * (1 + i * .03), v.y + Math.sin(i * 7.3) * .02 * (1 + i * .03), v.z + Math.cos(i * 5.1) * .02 * (1 + i * .03)); } ta.needsUpdate = true; trail.material.size = mix(.028, .07, ss(58, 72, t)); trail.material.opacity = .7 * born;
    /* light: warm window sun inside, open sun outside */
    const o = ss(60, 66, t); sun.target.position.set(mix(-.6, girl.position.x + 2, o), 0, mix(0, DZ, o)); sun.position.copy(sun.target.position).addScaledVector(o < .5 ? sd : V(.52, -.72, -.46).normalize(), -14); const sc = sun.shadow.camera, z = mix(6.2, 9, o); if (sc.right !== z) { sc.left = -z; sc.right = z; sc.top = z; sc.bottom = -z; sc.near = 1; sc.far = 40; sc.updateProjectionMatrix(); }
    sun.intensity = o < .5 ? 7.0 * (1 - ss(.38, .5, o)) + 1 : mix(1, 3.3, ss(.5, .7, o)); hemi.intensity = mix(.30, .62, o); gl.toneMappingExposure = mix(.74, .66, ss(61, 69, t)); fill.position.set(cam.position.x * .5, 1.9, 1.9); fill.intensity = 1.15 * (1 - o); beamM.uniforms.k.value = .13 * (1 - o); front.visible = cam.position.z < 4.5; scene.fog.near = mix(14, 24, o);
    /* camera */
    if (t < 63) { const c = key(t, CAM); cp.set(c[0], c[1], c[2]); look.set(c[3], c[4], c[5]); cam.fov = c[6]; } else { const c = key(t, RIDE), gx = girl.position.x, gz = girl.position.z; cp.set(gx + c[0], c[1], gz + c[2]); look.set(gx + c[3], c[4], gz + c[5]); cam.fov = c[6]; const w = ss(63, 67, t); if (w < 1) { const k = CAM[CAM.length - 1][1]; cp.lerp(va.set(k[0], k[1], k[2]), 1 - w); look.lerp(va.set(k[3], k[4], k[5]), 1 - w); cam.fov = mix(k[6], cam.fov, w); } }
    if (cam.aspect < 1) { const g = cam.aspect < .7 ? 1 : .6; cam.fov *= 1 + .42 * g; }
    cp.x += Math.sin(clock * .5) * .006; cp.y += Math.sin(clock * .7) * .005; cam.position.copy(cp); cam.lookAt(look); cam.updateProjectionMatrix();
  };
  const resize = () => { W = canvas.clientWidth || 1440; Hh = canvas.clientHeight || 810; gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75)); gl.setSize(W, Hh, false); cam.aspect = W / Hh; cam.updateProjectionMatrix(); };
  resize();
  return {loaded, seek, resize, render: () => gl.render(scene, cam), dispose: () => gl.dispose(), debug: {B, R, girl, cam, scene}};
};

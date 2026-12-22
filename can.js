// The can: the real flat label on a real 3D can. If anything here fails, the flat label image stays visible instead.
const canvas = document.querySelector('#can'), pin = document.querySelector('#can-pin');

const start = async () => {
  const THREE = await import('three');
  const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js');
  const blob = await (await fetch('img/label-3d.webp')).blob();
  const bmp = await createImageBitmap(blob, { imageOrientation: 'flipY' });

  const gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  gl.setPixelRatio(Math.min(devicePixelRatio, 2));
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, .1, 50);
  scene.environment = new THREE.PMREMGenerator(gl).fromScene(new RoomEnvironment(), .04).texture;

  const map = new THREE.Texture(bmp); map.flipY = false; map.colorSpace = THREE.SRGBColorSpace; map.wrapS = THREE.RepeatWrapping;
  map.anisotropy = gl.capabilities.getMaxAnisotropy(); map.needsUpdate = true;
  const paint = new THREE.MeshPhysicalMaterial({ map, metalness: .35, roughness: .34, clearcoat: .7, clearcoatRoughness: .18 });
  const metal = new THREE.MeshStandardMaterial({ color: 0xd9dce4, metalness: 1, roughness: .24, side: THREE.DoubleSide });

  const can = new THREE.Group(), h = 2.63, y = h / 2;
  can.add(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, h, 160, 1, true), paint));
  const lathe = pts => new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 160), metal);
  can.add(lathe([[1, y], [.985, y + .05], [.93, y + .14], [.86, y + .23], [.84, y + .27], [.87, y + .3], [.885, y + .33], [.87, y + .355], [.84, y + .35], [.82, y + .3], [.8, y + .25], [.74, y + .24], [0, y + .24]]));
  can.add(lathe([[1, -y], [.985, -y - .05], [.9, -y - .15], [.8, -y - .2], [.77, -y - .2], [.72, -y - .14], [0, -y - .04]]));
  const tab = new THREE.Mesh(new THREE.TorusGeometry(.17, .05, 12, 40), metal); tab.rotation.x = Math.PI / 2; tab.scale.set(1, 1.5, 1); tab.position.set(0, y + .28, .12); can.add(tab);
  const tilt = new THREE.Group(); tilt.add(can); scene.add(tilt);

  const blue = new THREE.DirectionalLight(0x2b3bf2, 9); blue.position.set(-5, 1, -2.5); scene.add(blue);
  const blue2 = new THREE.DirectionalLight(0x4a58ff, 6); blue2.position.set(5, -1, -3); scene.add(blue2);
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(2, 3, 6); scene.add(key);

  const size = () => {
    const w = pin.clientWidth, hh = pin.clientHeight; gl.setSize(w, hh, false);
    cam.aspect = w / hh; cam.position.z = w / hh < .8 ? 11.8 : 8.2; cam.updateProjectionMatrix();
  };
  size(); addEventListener('resize', size);
  pin.classList.add('has3d');

  const mix = (a, b, t) => a + (b - a) * t, e = t => t * t * (3 - 2 * t), seg = (p, a, b) => e(Math.min(1, Math.max(0, (p - a) / (b - a))));
  // logo faces front for beat one, nutrition table for beat two, logo again for beat three
  const keys = [[0, -2.5], [.2, 1.07], [.5, 9.42], [.85, 11.5], [1, 12.3]];
  const turn = p => { const i = Math.max(1, keys.findIndex(k => k[0] >= p)), [a, x] = keys[i - 1], [b, y2] = keys[i]; return mix(x, y2, seg(p, a, b)); };
  const loop = now => {
    requestAnimationFrame(loop);
    const s = window.canScene; if (!s || !s.on) return;
    const p = s.p, wide = cam.aspect > .8;
    const land = seg(p, 0, .16), beat2 = seg(p, .34, .48), beat3 = seg(p, .64, .8);
    can.rotation.y = turn(p) + Math.sin(now * .0006) * .12 + s.mx * .8;
    tilt.position.set(wide ? mix(mix(0, -.9, beat2), .9, beat3) : 0, mix(-3.4, wide ? .05 : -.12, land) + Math.sin(now * .0011) * .05, mix(-2, 0, land) + beat2 * .7 - beat3 * .7);
    tilt.rotation.set(mix(1.2, .16, land) + mix(0, .34, beat3) + s.my * .25, 0, mix(-1.1, -.2, land) + mix(0, .38, beat2) - mix(0, .36, beat3));
    gl.render(scene, cam);
  };
  requestAnimationFrame(loop);
};

window.startCan = () => start().catch(err => console.warn('3D can unavailable, showing the flat label instead:', err.message));
if (document.documentElement.classList.contains('fx')) window.startCan();

/* ============================================================
   ISHAN DASGUPTA PORTFOLIO — three-bg.js
   Three.js animated 3D background with particles & geometry
   ============================================================ */

(function () {
  'use strict';

  const canvas = document.getElementById('three-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  /* ---------- RENDERER ---------- */
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  /* ---------- SCENE & CAMERA ---------- */
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 0, 30);

  /* ---------- COLOURS ---------- */
  const C = {
    cyan:   new THREE.Color(0x00f5ff),
    purple: new THREE.Color(0xa855f7),
    pink:   new THREE.Color(0xff0090),
    dark:   new THREE.Color(0x020818)
  };

  /* ---------- STAR FIELD ---------- */
  const starCount = 1400;
  const starGeo   = new THREE.BufferGeometry();
  const starPos   = new Float32Array(starCount * 3);
  const starColor = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount; i++) {
    const i3 = i * 3;
    starPos[i3]     = (Math.random() - 0.5) * 400;
    starPos[i3 + 1] = (Math.random() - 0.5) * 400;
    starPos[i3 + 2] = (Math.random() - 0.5) * 200;

    const t = Math.random();
    const col = t < 0.4  ? C.cyan
              : t < 0.7  ? C.purple
              : t < 0.88 ? C.pink
                         : new THREE.Color(0xffffff);
    starColor[i3]     = col.r;
    starColor[i3 + 1] = col.g;
    starColor[i3 + 2] = col.b;
  }

  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos,   3));
  starGeo.setAttribute('color',    new THREE.BufferAttribute(starColor, 3));

  const starMat = new THREE.PointsMaterial({
    size:         0.28,
    vertexColors: true,
    transparent:  true,
    opacity:      0.75,
    sizeAttenuation: true
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  /* ---------- PARTICLE FIELD ---------- */
  const particleCount = window.innerWidth < 768 ? 400 : 900;
  const partGeo  = new THREE.BufferGeometry();
  const partPos  = new Float32Array(particleCount * 3);
  const partVel  = new Float32Array(particleCount * 3);
  const partCol  = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    partPos[i3]     = (Math.random() - 0.5) * 80;
    partPos[i3 + 1] = (Math.random() - 0.5) * 60;
    partPos[i3 + 2] = (Math.random() - 0.5) * 40;

    partVel[i3]     = (Math.random() - 0.5) * 0.008;
    partVel[i3 + 1] = (Math.random() - 0.5) * 0.006;
    partVel[i3 + 2] = (Math.random() - 0.5) * 0.005;

    const r = Math.random();
    const c = r < 0.5 ? C.cyan : r < 0.78 ? C.purple : C.pink;
    partCol[i3]     = c.r;
    partCol[i3 + 1] = c.g;
    partCol[i3 + 2] = c.b;
  }

  partGeo.setAttribute('position', new THREE.BufferAttribute(partPos, 3));
  partGeo.setAttribute('color',    new THREE.BufferAttribute(partCol, 3));

  const partMat = new THREE.PointsMaterial({
    size:         0.18,
    vertexColors: true,
    transparent:  true,
    opacity:      0.55,
    sizeAttenuation: true
  });
  const particles = new THREE.Points(partGeo, partMat);
  scene.add(particles);

  /* ---------- FLOATING WIREFRAME GEOMETRIES ---------- */
  const wireframeMaterial = (color, opacity = 0.18) =>
    new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity });

  const geos = [
    { geo: new THREE.IcosahedronGeometry(4.5, 1),  mat: wireframeMaterial(0x00f5ff, 0.14), pos: [-22, 8, -10],  rot: [0.3, 0.2, 0] },
    { geo: new THREE.OctahedronGeometry(3.2, 0),   mat: wireframeMaterial(0xa855f7, 0.13), pos: [20, -6, -8],   rot: [0.5, 0.1, 0.2] },
    { geo: new THREE.TorusGeometry(4, 0.8, 8, 16), mat: wireframeMaterial(0xff0090, 0.1),  pos: [0, 18, -14],   rot: [1.2, 0, 0.5] },
    { geo: new THREE.DodecahedronGeometry(3, 0),   mat: wireframeMaterial(0x00f5ff, 0.1),  pos: [26, 12, -12],  rot: [0.1, 0.4, 0.1] },
    { geo: new THREE.TetrahedronGeometry(3, 0),    mat: wireframeMaterial(0xa855f7, 0.12), pos: [-24, -14, -10], rot: [0.2, 0.3, 0.6] },
    { geo: new THREE.OctahedronGeometry(2.5, 0),   mat: wireframeMaterial(0xff0090, 0.11), pos: [14, -16, -8],  rot: [0.4, 0.6, 0.1] }
  ];

  const meshes = geos.map(({ geo, mat, pos, rot }) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    mesh.userData.rotSpeed = {
      x: (Math.random() - 0.5) * 0.0035,
      y: (Math.random() - 0.5) * 0.005,
      z: (Math.random() - 0.5) * 0.003
    };
    mesh.userData.floatOffset = Math.random() * Math.PI * 2;
    scene.add(mesh);
    return mesh;
  });

  /* ---------- CONNECTING LINES (NETWORK EFFECT) ---------- */
  const lineGroup = new THREE.Group();
  scene.add(lineGroup);

  function buildNetworkLines() {
    lineGroup.clear();
    const positions = [];
    const sampleCount = Math.min(particleCount, 60);
    for (let i = 0; i < sampleCount; i++) {
      positions.push(new THREE.Vector3(
        partPos[i * 3], partPos[i * 3 + 1], partPos[i * 3 + 2]
      ));
    }

    const linePositions = [];
    const dist = 12;
    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        if (positions[i].distanceTo(positions[j]) < dist) {
          linePositions.push(
            positions[i].x, positions[i].y, positions[i].z,
            positions[j].x, positions[j].y, positions[j].z
          );
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x00f5ff, transparent: true, opacity: 0.06
    });
    lineGroup.add(new THREE.LineSegments(lineGeo, lineMat));
  }
  buildNetworkLines();

  /* ---------- MOUSE PARALLAX ---------- */
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

  document.addEventListener('mousemove', e => {
    mouse.targetX = (e.clientX / window.innerWidth  - 0.5) * 2;
    mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  /* ---------- SCROLL ---------- */
  let scrollY = 0;
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  }, { passive: true });

  /* ---------- ANIMATION LOOP ---------- */
  const clock = new THREE.Clock();
  let frameCount = 0;

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();
    frameCount++;

    /* Smooth mouse */
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    /* Camera gentle parallax */
    camera.position.x += (mouse.x * 2.5 - camera.position.x) * 0.02;
    camera.position.y += (-mouse.y * 2 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);

    /* Scroll parallax */
    const scrollFactor = scrollY * 0.0012;
    stars.rotation.y = elapsed * 0.006 + scrollFactor;
    stars.rotation.x = elapsed * 0.003;

    /* Particles drift */
    const posAttr = particles.geometry.attributes.position;
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      partPos[i3]     += partVel[i3];
      partPos[i3 + 1] += partVel[i3 + 1];
      partPos[i3 + 2] += partVel[i3 + 2];

      if (Math.abs(partPos[i3])     > 40) partVel[i3]     *= -1;
      if (Math.abs(partPos[i3 + 1]) > 30) partVel[i3 + 1] *= -1;
      if (Math.abs(partPos[i3 + 2]) > 20) partVel[i3 + 2] *= -1;
    }
    posAttr.needsUpdate = true;

    /* Geometry rotation & float */
    meshes.forEach((mesh, idx) => {
      mesh.rotation.x += mesh.userData.rotSpeed.x;
      mesh.rotation.y += mesh.userData.rotSpeed.y;
      mesh.rotation.z += mesh.userData.rotSpeed.z;
      mesh.position.y += Math.sin(elapsed * 0.4 + mesh.userData.floatOffset) * 0.007;
    });

    /* Rebuild network lines every 120 frames */
    if (frameCount % 120 === 0) buildNetworkLines();

    renderer.render(scene, camera);
  }
  animate();

  /* ---------- RESIZE ---------- */
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }, 150);
  });

  /* ---------- VISIBILITY ---------- */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clock.stop(); else clock.start();
  });

})();

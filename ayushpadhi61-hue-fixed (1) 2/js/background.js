/**
 * ═══════════════════════════════════════════════════════════
 *  BACKGROUND.JS — Three.js Animated Night Sky
 * ═══════════════════════════════════════════════════════════
 */

const Background = (() => {
  let scene, camera, renderer;
  let stars = [], shootingStars = [];
  let particles, particlePositions, particleSpeeds;
  let moonMesh;
  let fogPlanes = [];
  let mouseX = 0, mouseY = 0;
  let animationId;
  let clock;

  function init() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    clock = new THREE.Clock();

    // Scene
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x09090b, 0.0008);

    // Camera
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 2000);
    camera.position.z = 500;

    // Renderer
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x09090b, 1);

    createStars();
    createFloatingParticles();
    createMoon();
    createClouds();

    // Mouse parallax
    document.addEventListener('mousemove', Utils.throttle((e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, 16));

    // Resize
    window.addEventListener('resize', Utils.debounce(onResize, 200));

    animate();
  }

  function createStars() {
    const geometry = new THREE.BufferGeometry();
    const count = 300;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2000;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 1200;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1000;
      sizes[i] = Math.random() * 2 + 0.5;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 2,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const starField = new THREE.Points(geometry, material);
    scene.add(starField);
    stars.push(starField);

    // Brighter accent stars
    const accentGeo = new THREE.BufferGeometry();
    const accentCount = 50;
    const accentPos = new Float32Array(accentCount * 3);
    for (let i = 0; i < accentCount; i++) {
      accentPos[i * 3] = (Math.random() - 0.5) * 1800;
      accentPos[i * 3 + 1] = (Math.random() - 0.5) * 1000;
      accentPos[i * 3 + 2] = (Math.random() - 0.5) * 800;
    }
    accentGeo.setAttribute('position', new THREE.BufferAttribute(accentPos, 3));

    const accentMat = new THREE.PointsMaterial({
      color: 0xffc0cb,
      size: 3,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    const accentStars = new THREE.Points(accentGeo, accentMat);
    scene.add(accentStars);
    stars.push(accentStars);
  }

  function createFloatingParticles() {
    const count = 80;
    const geometry = new THREE.BufferGeometry();
    particlePositions = new Float32Array(count * 3);
    particleSpeeds = [];

    for (let i = 0; i < count; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 1500;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 800;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 600;
      particleSpeeds.push({
        x: (Math.random() - 0.5) * 0.3,
        y: (Math.random() - 0.5) * 0.2,
        z: (Math.random() - 0.5) * 0.1,
      });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xe11d48,
      size: 1.5,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);
  }

  function createMoon() {
    const geometry = new THREE.SphereGeometry(40, 32, 32);
    const material = new THREE.MeshBasicMaterial({
      color: 0xf5f5dc,
      transparent: true,
      opacity: 0.15,
    });

    moonMesh = new THREE.Mesh(geometry, material);
    moonMesh.position.set(400, 250, -300);
    scene.add(moonMesh);

    // Moon glow
    const glowGeo = new THREE.SphereGeometry(55, 32, 32);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xfff8e7,
      transparent: true,
      opacity: 0.05,
    });
    const glow = new THREE.Mesh(glowGeo, glowMat);
    glow.position.copy(moonMesh.position);
    scene.add(glow);
  }

  function createClouds() {
    const cloudMaterial = new THREE.MeshBasicMaterial({
      color: 0x1a1a2e,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
    });

    for (let i = 0; i < 5; i++) {
      const geometry = new THREE.PlaneGeometry(
        Math.random() * 400 + 200,
        Math.random() * 80 + 40
      );
      const cloud = new THREE.Mesh(geometry, cloudMaterial.clone());
      cloud.position.set(
        (Math.random() - 0.5) * 1500,
        Math.random() * 200 + 100,
        -(Math.random() * 300 + 200)
      );
      cloud.rotation.z = (Math.random() - 0.5) * 0.2;
      scene.add(cloud);
      fogPlanes.push(cloud);
    }
  }

  function createShootingStar() {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(6); // 2 points (line)
    const startX = (Math.random() - 0.3) * 1000;
    const startY = Math.random() * 400 + 100;
    const startZ = -(Math.random() * 200);

    positions[0] = startX;
    positions[1] = startY;
    positions[2] = startZ;
    positions[3] = startX;
    positions[4] = startY;
    positions[5] = startZ;

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.8,
    });

    const line = new THREE.Line(geometry, material);
    scene.add(line);

    const speed = Math.random() * 5 + 3;
    const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.3;

    shootingStars.push({
      mesh: line,
      positions,
      speed,
      angle,
      life: 0,
      maxLife: 60 + Math.random() * 40,
      startX,
      startY,
    });
  }

  function animate() {
    animationId = requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    // Parallax camera
    camera.position.x += (mouseX * 30 - camera.position.x) * 0.02;
    camera.position.y += (-mouseY * 20 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    // Rotate star fields slowly
    stars.forEach((s, i) => {
      s.rotation.y = elapsed * 0.005 * (i + 1) * 0.5;
      s.rotation.x = elapsed * 0.002;
    });

    // Float particles
    if (particles && particlePositions) {
      for (let i = 0; i < particleSpeeds.length; i++) {
        particlePositions[i * 3] += particleSpeeds[i].x;
        particlePositions[i * 3 + 1] += particleSpeeds[i].y;
        particlePositions[i * 3 + 2] += particleSpeeds[i].z;

        // Wrap around
        if (Math.abs(particlePositions[i * 3]) > 800) particleSpeeds[i].x *= -1;
        if (Math.abs(particlePositions[i * 3 + 1]) > 400) particleSpeeds[i].y *= -1;
        if (Math.abs(particlePositions[i * 3 + 2]) > 300) particleSpeeds[i].z *= -1;
      }
      particles.geometry.attributes.position.needsUpdate = true;
      particles.material.opacity = 0.3 + Math.sin(elapsed * 0.5) * 0.1;
    }

    // Moon subtle pulse
    if (moonMesh) {
      moonMesh.material.opacity = 0.12 + Math.sin(elapsed * 0.3) * 0.03;
    }

    // Move clouds
    fogPlanes.forEach((cloud, i) => {
      cloud.position.x += 0.1 * (i % 2 === 0 ? 1 : -1);
      if (cloud.position.x > 900) cloud.position.x = -900;
      if (cloud.position.x < -900) cloud.position.x = 900;
    });

    // Shooting stars
    if (Math.random() < 0.005 && shootingStars.length < 3) {
      createShootingStar();
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const ss = shootingStars[i];
      ss.life++;

      const progress = ss.life * ss.speed;
      const tailLen = 80;

      ss.positions[0] = ss.startX + Math.cos(ss.angle) * progress;
      ss.positions[1] = ss.startY - Math.sin(ss.angle) * progress;
      ss.positions[3] = ss.startX + Math.cos(ss.angle) * Math.max(0, progress - tailLen);
      ss.positions[4] = ss.startY - Math.sin(ss.angle) * Math.max(0, progress - tailLen);

      ss.mesh.geometry.attributes.position.needsUpdate = true;
      ss.mesh.material.opacity = 1 - (ss.life / ss.maxLife);

      if (ss.life >= ss.maxLife) {
        scene.remove(ss.mesh);
        ss.mesh.geometry.dispose();
        ss.mesh.material.dispose();
        shootingStars.splice(i, 1);
      }
    }

    renderer.render(scene, camera);
  }

  function onResize() {
    if (!camera || !renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function destroy() {
    cancelAnimationFrame(animationId);
  }

  return { init, destroy };
})();

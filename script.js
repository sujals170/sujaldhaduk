const menuButton = document.querySelector('.menu');
const navigation = document.querySelector('#site-navigation');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    menuButton.textContent = isOpen ? 'Close' : 'Menu';
  });

  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    menuButton.textContent = 'Menu';
  }));
}

document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', e => {
  const target = document.querySelector(link.getAttribute('href'));
  if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
}));

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add('in-view');
}), { threshold: .15 });
document.querySelectorAll('.project, .about-grid, .tools, .skills-section .section-top, .skill-grid article, .contact > *').forEach(el => observer.observe(el));

// Hero 3D scene — an abstract developer's "idea in motion".
const mount = document.getElementById('three-canvas');
if (mount && window.THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  mount.appendChild(renderer.domElement);

  const group = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.25, 2),
    new THREE.MeshBasicMaterial({ color: 0xc8ff45, wireframe: true, transparent: true, opacity: 0.94 })
  );
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(1.72, 0.022, 8, 90),
    new THREE.MeshBasicMaterial({ color: 0xf15d43 })
  );
  halo.rotation.x = 1.15;
  group.add(core, halo);
  scene.add(group);

  let pointerX = 0, pointerY = 0;
  window.addEventListener('pointermove', event => {
    pointerX = (event.clientX / window.innerWidth - .5) * .8;
    pointerY = (event.clientY / window.innerHeight - .5) * .5;
  });

  function resize() {
    const { width, height } = mount.getBoundingClientRect();
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(mount);
  resize();

  function animate() {
    group.rotation.y += .004;
    core.rotation.x += .002;
    group.rotation.x += (pointerY - group.rotation.x) * .025;
    group.rotation.z += (pointerX - group.rotation.z) * .018;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
}

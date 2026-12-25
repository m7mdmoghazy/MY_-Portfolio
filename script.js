const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loaderBar');
const loaderPercent = document.getElementById('loaderPercent');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let progress = 0;
const loaderInterval = setInterval(() => {
  progress += Math.random() * 10 + 4;
  if (progress >= 100) {
    progress = 100;
    clearInterval(loaderInterval);
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      document.body.classList.add('ready');
      initAnimations();
      setTimeout(() => {
        loader.style.display = 'none';
      }, 650);
    }, 280);
  }
  loaderBar.style.width = progress + '%';
  loaderPercent.textContent = Math.floor(progress) + '%';
}, 50);

document.body.style.overflow = 'hidden';

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const roles = [
  'Software Engineer',
  'Laravel Backend Developer',
  'SaaS Platform Builder',
  'Full-Stack Developer',
];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const typingEl = document.getElementById('typingText');

function typeRole() {
  const current = roles[roleIndex];
  if (!deleting) {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex += 1;
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeRole, 1700);
      return;
    }
  } else {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex -= 1;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 45 : 80);
}

function initAnimations() {
  typeRole();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || '0', 10);
        setTimeout(() => entry.target.classList.add('aos-visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('[data-aos]').forEach((el) => observer.observe(el));
}

const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 140) current = section.id;
  });
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !subject || !message) return;

  const mailto = `mailto:mohammedmoghazy4000@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
  window.location.href = mailto;

  const btn = document.getElementById('submitBtn');
  btn.innerHTML = '<i class="fas fa-check"></i> Opening email...';
});

const heroImg = document.getElementById('heroImg');
heroImg.addEventListener('error', () => {
  heroImg.style.display = 'none';
});

function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || prefersReducedMotion) return;
  window.addEventListener('pointermove', (event) => {
    glow.style.left = event.clientX + 'px';
    glow.style.top = event.clientY + 'px';
  });
}

function initPortraitTilt() {
  const card = document.getElementById('portraitCard');
  const stage = document.getElementById('portraitStage');
  if (!card || !stage || prefersReducedMotion) return;

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
  });

  stage.addEventListener('pointerleave', () => {
    card.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

function initCardTilt() {
  if (prefersReducedMotion || window.matchMedia('(max-width: 700px)').matches) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

function initThreeScene() {
  const canvas = document.getElementById('scene3d');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 18;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  const particleCount = window.innerWidth < 700 ? 420 : 900;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 40;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 28;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 24;
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.045,
      transparent: true,
      opacity: 0.75,
    })
  );
  scene.add(particles);

  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(2.1, 0.42, 140, 18),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    })
  );
  knot.position.set(9.4, 1.6, -4);
  scene.add(knot);

  const icosahedron = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.35, 0),
    new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    })
  );
  icosahedron.position.set(-9.2, -3.4, -3);
  scene.add(icosahedron);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.4, 0.015, 12, 80),
    new THREE.MeshBasicMaterial({ color: 0xd4b06a, transparent: true, opacity: 0.28 })
  );
  ring.rotation.x = Math.PI / 2.6;
  scene.add(ring);

  const pointer = { x: 0, y: 0 };
  window.addEventListener('pointermove', (event) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
  });

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', onResize);

  const clock = new THREE.Clock();
  function animate() {
    const elapsed = clock.getElapsedTime();
    if (!prefersReducedMotion) {
      particles.rotation.y = elapsed * 0.03;
      particles.rotation.x = elapsed * 0.01;
      knot.rotation.x = elapsed * 0.18;
      knot.rotation.y = elapsed * 0.24;
      icosahedron.rotation.x = elapsed * 0.22;
      icosahedron.rotation.y = elapsed * 0.16;
      ring.rotation.z = elapsed * 0.12;
      camera.position.x += (pointer.x * 0.8 - camera.position.x) * 0.04;
      camera.position.y += (pointer.y * 0.5 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
    }
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
}

initCursorGlow();
initPortraitTilt();
initCardTilt();
initThreeScene();

// Dynamic Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Animated PCB Circuit Background Canvas
(function initPcbCanvas() {
  const canvas = document.getElementById('pcb-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height, nodes;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(48, Math.floor((width * height) / 28000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      orange: Math.random() > 0.78
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 155) {
          ctx.strokeStyle = a.orange
            ? `rgba(255, 107, 0, ${(1 - dist / 155) * 0.28})`
            : `rgba(14, 165, 233, ${(1 - dist / 155) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.orange ? '#ff6b00' : '#0ea5e9';
      ctx.beginPath();
      ctx.arc(a.x, a.y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
})();

// Hero Showcase Slider
(function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dotsWrap = document.getElementById('hero-dots');
  const captionEl = document.getElementById('hero-caption');
  if (!slides.length) return;

  let current = 0;
  let timer;

  slides.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (idx === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Show slide ${idx + 1}`);
    dot.addEventListener('click', () => {
      goTo(idx);
      resetTimer();
    });
    dotsWrap.appendChild(dot);
  });

  const dots = dotsWrap.querySelectorAll('.slider-dot');

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    captionEl.textContent = slides[current].dataset.caption;
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 4200);
  }

  resetTimer();
})();

// Application Prove-Out Switcher
const appData = {
  welding: {
    img: 'photos/4.jpeg',
    alt: 'Automated cylindrical shaft welding station with HMI panel',
    badge: 'PROVE-OUT // WELDING CELL',
    code: 'APP_SPEC // WLD-01',
    title: 'Precision MIG, TIG & Rotary Fixture Welding',
    desc: 'Full weld-path programming, wire-feeder synchronization, arc-on time optimization, and spatter-free seam validation on automotive frames, shafts, and cylindrical assemblies.',
    metrics: [
      { label: 'Repeatability', val: '±0.04 mm' },
      { label: 'Synchronization', val: 'Dual-Axis' },
      { label: 'Interface', val: 'HMI + PLC' }
    ],
    list: [
      'Touch-sensing & seam tracking parameter setup',
      'Custom pneumatic clamping & rotary indexing fixtures',
      'Automated torch cleaning & wire-cut station integration'
    ]
  },
  handling: {
    img: 'photos/9.jpeg',
    alt: '3D vision-guided yellow industrial robot picking forged components',
    badge: 'PROVE-OUT // VISION & HANDLING',
    code: 'APP_SPEC // HND-02',
    title: '3D Vision Bin Picking & Machine Tending',
    desc: 'High-speed pick-and-place automation for CNC machine tending, press feeding, and laser-scanned random bin picking with custom pneumatic or servo grippers.',
    metrics: [
      { label: 'Vision Guidance', val: '3D Laser' },
      { label: 'Gripper Logic', val: 'Dual-Servo' },
      { label: 'Uptime Target', val: '99.4%' }
    ],
    list: [
      '3D camera calibration & collision-free path planning',
      'Dual-arm conveyor synchronization & part orientation',
      'Interlocked CNC door & chuck status handshaking'
    ]
  },
  palletising: {
    img: 'photos/2.jpeg',
    alt: 'Automated conveyor line with robotic box palletising arms',
    badge: 'PROVE-OUT // PALLETISING LINE',
    code: 'APP_SPEC // PAL-03',
    title: 'End-of-Line Conveyor & Carton Palletising',
    desc: 'Multi-SKU palletising pattern programming, curved roller conveyor tracking, vacuum/fork EOAT integration, and high-throughput case handling.',
    metrics: [
      { label: 'Throughput', val: 'High-Cycle' },
      { label: 'Pattern Recipes', val: 'Multi-SKU' },
      { label: 'Safety Zone', val: 'Light Curtain' }
    ],
    list: [
      'Dynamic layer & slip-sheet placement recipes via HMI',
      'Conveyor encoder tracking & barcode scanner sync',
      'Compact cell footprint optimization for shopfloors'
    ]
  }
};

document.querySelectorAll('.app-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.app-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');

    const d = appData[tab.dataset.tab];
    const img = document.getElementById('app-img');
    img.src = d.img;
    img.alt = d.alt;
    document.getElementById('app-badge').textContent = d.badge;
    document.getElementById('app-code').textContent = d.code;
    document.getElementById('app-title').textContent = d.title;
    document.getElementById('app-desc').textContent = d.desc;

    document.getElementById('app-metrics').innerHTML = d.metrics
      .map(m => `<div class="metric-box"><span class="m-label">${m.label}</span><span class="m-val">${m.val}</span></div>`)
      .join('');

    document.getElementById('app-list').innerHTML = d.list
      .map(item => `<li>${item}</li>`)
      .join('');
  });
});

// Service Specifications Modal
const serviceSpecs = [
  {
    code: 'CH-01 // ROBOT INTEGRATION',
    title: 'Turnkey Robot Integration',
    desc: 'Complete mechanical, electrical, and PLC/robotic controller integration tailored to your production line.',
    bullets: [
      '6-Axis & 7th-Axis Linear Track (RTU) sizing and integration',
      'Safety PLC, light curtains, area scanners, and E-stop loop wiring',
      'Profinet / EtherNet-IP / Modbus fieldbus communication setup',
      'Custom End-of-Arm Tooling (EOAT) & dress-pack routing'
    ]
  },
  {
    code: 'CH-02 // INSTALLATION & COMMISSIONING',
    title: 'Installation & Commissioning',
    desc: 'End-to-end site erection, electrical power-up, mastering, and production prove-out at your facility.',
    bullets: [
      'Baseplate leveling, chemical anchoring, and robot mounting',
      'Control cabinet wiring, earthing verification, and I/O mapping',
      'Tool Center Point (TCP) & User Frame calibration',
      'Cycle-time optimization and operator handover training'
    ]
  },
  {
    code: 'CH-03 // APPLICATION PROVE OUT',
    title: 'Application Prove Out (Welding, Handling & Palletising)',
    desc: 'Hands-on process engineering to guarantee weld quality, pick accuracy, and cycle-time targets before full production.',
    bullets: [
      'MIG / TIG / Spot Welding parameter optimization & fixture sync',
      'Vision-guided bin picking & CNC machine tending prove-out',
      'Multi-SKU carton & bag palletising recipe validation',
      'Full 8-hour endurance run & quality sign-off'
    ]
  },
  {
    code: 'CH-04 // PERIODIC MAINTENANCE',
    title: 'Robot Service & Periodic Maintenance',
    desc: 'Scheduled preventive health checks to avoid catastrophic gearbox or servo failures.',
    bullets: [
      'OEM-grade grease & oil replacement across all 6 axes',
      'Absolute encoder backup battery replacement & zero-mastering',
      'Internal dress-pack, cooling fan, and filter inspection',
      'Detailed health report with predictive wear recommendations'
    ]
  },
  {
    code: 'CH-05 // BREAKDOWN SERVICE',
    title: 'Breakdown Service (Motor, Gearbox & Control Panel Level)',
    desc: 'Rapid emergency dispatch in Chennai and Tamil Nadu to isolate faults and restore production.',
    bullets: [
      'Motor Level: Megger testing, brake coil repair, encoder alignment',
      'Gearbox Level: RV & harmonic drive overhaul, seal & bearing replacement',
      'Control Panel Level: Servo drive, VFD, PLC I/O, safety relay & pendant repair',
      '24/7 hotline support: +91 87784 74470'
    ]
  }
];

const serviceModal = document.getElementById('service-modal');
function openServiceModal(idx) {
  const s = serviceSpecs[idx];
  document.getElementById('modal-code').textContent = s.code;
  document.getElementById('modal-title').textContent = s.title;
  document.getElementById('modal-desc').textContent = s.desc;
  document.getElementById('modal-list').innerHTML = s.bullets.map(b => `<li>${b}</li>`).join('');
  serviceModal.classList.add('open');
  serviceModal.setAttribute('aria-hidden', 'false');
}
function closeServiceModal() {
  serviceModal.classList.remove('open');
  serviceModal.setAttribute('aria-hidden', 'true');
}
document.getElementById('service-modal-close').addEventListener('click', closeServiceModal);
serviceModal.addEventListener('click', e => { if (e.target === serviceModal) closeServiceModal(); });

// Gallery Filter & Lightbox
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('hidden', !match);
    });
  });
});

const lightbox = document.getElementById('lightbox');
galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    document.getElementById('lightbox-img').src = img.src;
    document.getElementById('lightbox-img').alt = img.alt;
    document.getElementById('lightbox-title').textContent = item.dataset.title;
    document.getElementById('lightbox-desc').textContent = item.dataset.desc;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}
document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeServiceModal();
  }
});

// Service Dispatch Form
document.getElementById('service-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('client-name').value.trim();
  const phone = document.getElementById('client-phone').value.trim();
  const service = document.getElementById('service-type').value;
  const message = document.getElementById('client-msg').value.trim();

  const subject = encodeURIComponent(`[AADITYA TECH] ${service} Request — ${name}`);
  const body = encodeURIComponent(
    `Client / Company: ${name}\nPhone: ${phone}\nService Required: ${service}\n\nDetails:\n${message || 'N/A'}\n\n---\nSent via AADITYA TECH Web Portal`
  );

  document.getElementById('form-status').textContent =
    `✓ Request prepared for ${service}. Opening email client to aadityatech123@gmail.com...`;
  window.location.href = `mailto:aadityatech123@gmail.com?subject=${subject}&body=${body}`;
});

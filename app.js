// Animated Cyberverse Canvas (respects prefers-reduced-motion)
(function () {
  const canvas = document.getElementById('cyberBg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, particles = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    particles = Array.from({ length: reduced ? 12 : 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 1
    }));
  }
  window.addEventListener('resize', resize);
  resize();

  function render(t) {
    ctx.clearRect(0, 0, w, h);
    const phase = reduced ? 0 : t * 0.00035;

    const g1 = ctx.createRadialGradient(
      w * (0.5 + 0.14 * Math.cos(phase)), h * 0.22, 0,
      w * 0.5, h * 0.22, w * 0.72
    );
    g1.addColorStop(0, 'rgba(56, 189, 248, 0.15)');
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);

    const g2 = ctx.createRadialGradient(
      w * (0.8 - 0.1 * Math.sin(phase)), h * 0.78, 0,
      w * 0.8, h * 0.78, w * 0.6
    );
    g2.addColorStop(0, 'rgba(139, 92, 246, 0.11)');
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h);

    if (!reduced) {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
        ctx.fillStyle = 'rgba(103, 232, 249, 0.42)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / 130) * 0.13})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(render);
    }
  }
  requestAnimationFrame(render);
})();

// Mobile Drawer Toggle
const menuBtn = document.getElementById('menuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
if (menuBtn && mobileDrawer) {
  menuBtn.addEventListener('click', () => mobileDrawer.classList.toggle('open'));
  mobileDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileDrawer.classList.remove('open')));
}

// Package Category Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-tab');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.pkg-list').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const el = document.getElementById('tab-' + target);
    if (el) el.classList.add('active');
  });
});

// FAQ Accordion & Search
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', () => item.classList.toggle('open'));
});

const faqSearch = document.getElementById('faqSearch');
if (faqSearch) {
  faqSearch.addEventListener('input', () => {
    const q = faqSearch.value.trim().toLowerCase();
    document.querySelectorAll('.faq-item').forEach(item => {
      const txt = item.textContent.toLowerCase();
      item.style.display = (!q || txt.includes(q)) ? 'block' : 'none';
    });
  });
}

// Privacy / Terms Modal
function openLegalModal(title, body) {
  const modal = document.getElementById('legalModal');
  if (!modal) return;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').textContent = body;
  modal.classList.add('open');
}
function closeLegalModal() {
  const modal = document.getElementById('legalModal');
  if (modal) modal.classList.remove('open');
}
window.openLegalModal = openLegalModal;
window.closeLegalModal = closeLegalModal;

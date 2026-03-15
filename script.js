/* ── animated particle background ── */
(function () {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], lines = [];
 
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
 
  const N = 55;
  for (let i = 0; i < N; i++) {
    particles.push({
      x: Math.random() * 2000,
      y: Math.random() * 2000,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.2 + 0.3,
      alpha: Math.random() * 0.35 + 0.05
    });
  }
 
  function draw() {
    ctx.clearRect(0, 0, W, H);
 
    // subtle radial glow in center
    const grd = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, W * 0.55);
    grd.addColorStop(0, 'rgba(201,169,110,0.05)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, W, H);
 
    // lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p = particles[i], q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 160) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(201,169,110,${0.07 * (1 - dist/160)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
 
    // dots
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201,169,110,${p.alpha})`;
      ctx.fill();
 
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    });
 
    requestAnimationFrame(draw);
  }
  draw();
})();
 
/* ── login interaction ── */
const btn = document.getElementById('login-btn');
const emailEl = document.getElementById('email');
const passEl  = document.getElementById('password');
 
btn.addEventListener('click', () => {
  const email = emailEl.value.trim();
  const pass  = passEl.value;
 
  if (!email || !pass) {
    const card = document.querySelector('.card');
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
 
    if (!email) { emailEl.focus(); emailEl.style.borderColor = 'rgba(220,80,80,0.5)'; }
    if (!pass)  { if(email) passEl.focus(); passEl.style.borderColor = 'rgba(220,80,80,0.5)'; }
    setTimeout(() => {
      emailEl.style.borderColor = '';
      passEl.style.borderColor  = '';
    }, 1200);
    return;
  }
 
  btn.classList.add('loading');
  btn.disabled = true;
 
  // Simulate auth
  setTimeout(() => {
    btn.classList.remove('loading');
    btn.disabled = false;
    btn.querySelector('.btn-text span').textContent = '✓ Signed in';
    btn.style.borderColor = 'rgba(80,200,120,0.5)';
    btn.style.color = '#6dcf8e';
  }, 1800);
});
 
[emailEl, passEl].forEach(el => {
    el.addEventListener('input', () => { el.style.borderColor = ''; });
});
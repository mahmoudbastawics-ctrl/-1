/* Custom cursor + ambient mouse glow + magnetic buttons */
(function () {
  const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (isCoarse) return;

  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const glow = document.getElementById('mouseGlow');

  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  let ringX = mouseX, ringY = mouseY;
  let glowX = mouseX, glowY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (dot) {
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
    }
  });

  function raf() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    glowX += (mouseX - glowX) * 0.09;
    glowY += (mouseY - glowY) * 0.09;

    if (ring) ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
    if (glow) glow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%,-50%)`;

    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  document.querySelectorAll('[data-cursor="link"]').forEach((el) => {
    el.addEventListener('mouseenter', () => ring && ring.classList.add('is-active'));
    el.addEventListener('mouseleave', () => ring && ring.classList.remove('is-active'));
  });

  // Magnetic buttons
  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0,0)';
    });
  });
})();

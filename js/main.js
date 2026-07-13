/* ================================================
   INIT
   ================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initAOS();
  initNavbar();
  initPortfolioFilter();
  initSmoothScroll();
});

/* ── AOS (Animate On Scroll) ── */
function initAOS() {
  AOS.init({
    duration: 680,
    easing:   'ease-out-cubic',
    once:     true,
    offset:   50,
  });
}

/* ── Navbar: transparente → oscuro al scroll ──
   Misma lógica que Yan Holtz
*/
function initNavbar() {
  const nav = document.getElementById('mainNav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // Cerrar menú mobile al hacer clic en un link
  document.querySelectorAll('#navbarNav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const collapse = document.getElementById('navbarNav');
      const bsCollapse = bootstrap.Collapse.getInstance(collapse);
      if (bsCollapse) bsCollapse.hide();
    });
  });
}

/* ── Filtro de portafolio — igual que Yan Holtz ── */
function initPortfolioFilter() {
  const btns  = document.querySelectorAll('.pf-btn');
  const items = document.querySelectorAll('.pf-item');

  btns.forEach(btn => {
    btn.addEventListener('click', function () {
      btns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const filter = this.dataset.filter;

      items.forEach(item => {
        const visible = filter === 'all' || item.classList.contains(filter);
        item.style.transition = 'opacity 0.35s ease';
        if (visible) {
          item.style.display = 'block';
          requestAnimationFrame(() => (item.style.opacity = '1'));
        } else {
          item.style.opacity = '0';
          setTimeout(() => (item.style.display = 'none'), 350);
        }
      });
    });
  });
}

/* ── Smooth scroll con offset para la navbar fija ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH   = document.getElementById('mainNav').offsetHeight;
      const top    = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}
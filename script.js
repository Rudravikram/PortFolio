
document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Smooth scrolling for internal navbar links ---------- */
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
      // Only handle internal hash links like href="#about"
      if (this.hash && this.hash.startsWith('#')) {
        const target = document.querySelector(this.hash);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          // Update URL hash without jumping
          history.pushState(null, '', this.hash);
        }
      }
      // External links (full URLs) behave normally
    });
  });

  /* ---------- Highlight active navbar link while scrolling ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const offset = 90; // adjust based on navbar height
    const scrollPos = window.scrollY + offset;

    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${section.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }

  // Run on load and while scrolling
  updateActiveNav();
  window.addEventListener('scroll', updateActiveNav);

  /* ---------- Contact links (no alerts, direct navigation) ---------- */
  const emailLink = document.querySelector('a[href^="mailto:"]');
  const linkedinLink = document.getElementById('linkedin-link');
  const githubLink = document.getElementById('github-link');

  // No extra JS needed here — links open normally
  // (kept for structure if you want to extend functionality later)
});









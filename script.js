// Smooth scroll for nav menu and anchor links
document.querySelectorAll('nav a, .project-grid a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Fade-in effect for sections on scroll
function revealSections() {
  document.querySelectorAll('.fade-in').forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 30) {
      section.style.opacity = 1;
      section.style.transform = 'none';
    }
  });
}
window.addEventListener('scroll', revealSections);
window.addEventListener('DOMContentLoaded', revealSections);


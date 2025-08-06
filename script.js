// Smooth scroll behavior (if not native)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target?.scrollIntoView({ behavior: 'smooth' });
  });
});

// Form handler
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert('✅ Thank you! Your message has been sent.');
  e.target.reset();
});

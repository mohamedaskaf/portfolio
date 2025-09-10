// Smooth scroll for links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Animated glow for skills
window.addEventListener('load', () => {
  document.querySelectorAll('.skill-card').forEach((card, index) => {
    setTimeout(() => {
      card.style.boxShadow = "0 0 25px #ff4081, 0 0 40px #00e5ff";
      setTimeout(() => {
        card.style.boxShadow = "0 0 15px rgba(0,229,255,0.4)";
      }, 600);
    }, index * 500);
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.reveal-up');
  if (!items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('show');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.14 });

  items.forEach((el) => io.observe(el));
});

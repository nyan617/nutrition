document.addEventListener('DOMContentLoaded', () => {
  // Reveal animation
  const revealItems = document.querySelectorAll('.reveal-up');
  if (revealItems.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('show');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.14 });
    revealItems.forEach((el) => io.observe(el));
  }

  // Service category filter
  const tabs = Array.from(document.querySelectorAll('.service-tab'));
  const cards = Array.from(document.querySelectorAll('.service-card'));
  if (!tabs.length || !cards.length) return;

  function applyFilter(filter) {
    cards.forEach((card) => {
      const category = card.getAttribute('data-category');
      const visible = filter === 'all' || category === filter;
      card.classList.toggle('is-hidden', !visible);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      applyFilter(tab.getAttribute('data-filter') || 'all');
    });
  });
});

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    entry.target.classList.toggle('is-visible', entry.isIntersecting);
  }
}, { root: document.querySelector('.feed'), threshold: 0.6 });

document.querySelectorAll('.feed div').forEach((item) => observer.observe(item));

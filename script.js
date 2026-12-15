const state = document.querySelector('#state');

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('Hello from blog.zimin.dev!');
    state.textContent = 'Copied. Paste it somewhere.';
  } catch {
    state.textContent = 'The browser did not allow copying.';
  }
});

document.querySelector('#share').addEventListener('click', async () => {
  if (!navigator.share) {
    state.textContent = 'This browser cannot share. Offer copying instead.';
    return;
  }
  try {
    await navigator.share({ title: 'My blog', url: 'https://blog.zimin.dev/' });
    state.textContent = 'Thank you!';
  } catch {
    state.textContent = 'Cancelled.';
  }
});

document.querySelector('#full').addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    state.textContent = 'Full screen is not available here.';
  }
});

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    entry.target.classList.toggle('is-visible', entry.isIntersecting);
  }
}, { root: document.querySelector('.feed'), threshold: 0.6 });

document.querySelectorAll('.feed div').forEach((item) => observer.observe(item));

const showNetwork = () => {
  document.querySelector('#network').textContent = navigator.onLine ? 'online' : 'offline';
};

window.addEventListener('online', showNetwork);
window.addEventListener('offline', showNetwork);
showNetwork();

const state = document.querySelector('#state');

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('Hello from blog.zimin.dev!');
    state.textContent = 'Copied. Paste it somewhere.';
  } catch {
    state.textContent = 'The browser did not allow copying.';
  }
});

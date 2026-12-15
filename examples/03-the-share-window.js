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

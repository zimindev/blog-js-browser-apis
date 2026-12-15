document.querySelector('#full').addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    state.textContent = 'Full screen is not available here.';
  }
});

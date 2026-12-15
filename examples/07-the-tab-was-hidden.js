document.addEventListener('visibilitychange', () => {
  if (document.hidden) video.pause();
});

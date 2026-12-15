const showNetwork = () => {
  document.querySelector('#network').textContent = navigator.onLine ? 'online' : 'offline';
};

window.addEventListener('online', showNetwork);
window.addEventListener('offline', showNetwork);
showNetwork();

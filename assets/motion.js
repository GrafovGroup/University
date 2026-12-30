const stage = document.querySelector('.stage');

document.addEventListener('keydown', event => {
  if (event.code !== 'Space' || event.target !== document.body ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.repeat || document.documentElement.scrollHeight > window.innerHeight) return;
  event.preventDefault();
  stage.classList.toggle('paused');
});

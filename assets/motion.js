const stage=document.querySelector('.stage');
const control=document.querySelector('.motion');
const labels=stage.dataset;
let paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const render=()=>{stage.classList.toggle('paused',paused);control.setAttribute('aria-pressed',String(paused));control.querySelector('.motion-label').textContent=paused?labels.play:labels.pause;control.querySelector('svg').innerHTML=paused?'<path d="M5 2l10 6-10 6z"/>':'<path d="M4 2h3v12H4zM10 2h3v12h-3z"/>';};
control.addEventListener('click',()=>{paused=!paused;stage.classList.toggle('motion-enabled',!paused);render()});
render();

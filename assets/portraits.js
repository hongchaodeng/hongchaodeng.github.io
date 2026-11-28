const frame = document.querySelector('.portrait-frame');
const toggle = document.querySelector('.portrait-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const original = frame.querySelector('img');
let current = original;
let paused = false;
let timer;

function showPortrait(next) {
  if (next === current) return;
  frame.querySelector('.is-previous')?.classList.remove('is-previous');
  current.classList.replace('is-current', 'is-previous');
  next.classList.add('is-current');
  current = next;
}

function advancePortrait() {
  const ready = [...frame.querySelectorAll('img')].filter(img => img.complete && img.naturalWidth);
  if (ready.length) showPortrait(ready[(ready.indexOf(current) + 1) % ready.length]);
}

function updateRotation() {
  clearInterval(timer);
  toggle.hidden = reducedMotion.matches;
  if (reducedMotion.matches) {
    showPortrait(original);
    return;
  }
  if (document.hidden || paused) return;

  // The template keeps alternate portraits off the network until rotation starts.
  const template = frame.querySelector('template');
  if (template) template.replaceWith(template.content);
  timer = setInterval(advancePortrait, 4000);
}

toggle.addEventListener('click', () => {
  paused = !paused;
  toggle.classList.toggle('is-paused', paused);
  toggle.title = paused ? 'Resume portrait rotation' : 'Pause portrait rotation';
  toggle.setAttribute('aria-label', toggle.title);
  updateRotation();
});

document.addEventListener('visibilitychange', updateRotation);
reducedMotion.addEventListener('change', updateRotation);
updateRotation();

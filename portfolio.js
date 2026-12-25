const navigation = document.querySelector('.ir-nav');
const menuButton = navigation.querySelector('.ir-menu-btn');

function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

const trace = document.querySelector('#trace');
const stages = [
  'Auth0 identifies the vendor. FastAPI checks that their role permits a submission.',
  'GuardDuty scans the uploaded proposal document before it becomes available for review.',
  'An authorized reviewer can now access the checked document in the proposal workspace.'
];
function showStage() {
  const index = Number(trace.value) - 1;
  document.querySelector('#step-number').value = '0' + trace.value + ' / 03';
  document.querySelector('#trace-description').textContent = stages[index];
  trace.setAttribute('aria-valuetext', ['Confirm role', 'Scan document', 'Release to reviewer'][index]);
}
trace.addEventListener('input', showStage);
showStage();

const preference = matchMedia('(prefers-reduced-motion: reduce)');
const pause = document.querySelector('#pause');
let paused = preference.matches;
function syncMotion() {
  document.body.classList.toggle('motion-paused', paused);
  for (const svg of document.querySelectorAll('svg.ir-art')) {
    if (paused) svg.pauseAnimations?.();
    else svg.unpauseAnimations?.();
  }
  pause.hidden = preference.matches;
  pause.setAttribute('aria-pressed', String(paused));
}
pause.addEventListener('click', () => {
  paused = !paused;
  syncMotion();
});
preference.addEventListener('change', () => {
  paused = preference.matches;
  syncMotion();
});
syncMotion();

for (const lane of document.querySelectorAll('.flow-lane')) {
  const steps = [...lane.querySelectorAll('li')];
  const sheet = lane.closest('.system-sheet');
  const drawingStages = sheet?.querySelector('.flow-lane') === lane
    ? [...sheet.querySelectorAll('.machine-route li')]
    : [];
  const traceButton = document.createElement('button');
  traceButton.type = 'button';
  traceButton.className = 'ir-btn ir-btn--line ir-btn--sm';
  traceButton.textContent = 'Trace flow';
  traceButton.setAttribute('aria-label', 'Trace ' + lane.querySelector('h4').textContent);
  lane.append(traceButton);
  let timer;
  function show(index) {
    drawingStages.forEach((stage, position) => {
      stage.classList.toggle('is-traced', position === index);
    });
    steps.forEach((step, position) => {
      if (position === index) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    if (index < steps.length - 1 && !preference.matches && !paused) {
      timer = setTimeout(() => show(index + 1), 750);
    } else {
      traceButton.textContent = 'Replay flow';
    }
  }
  traceButton.addEventListener('click', () => {
    clearTimeout(timer);
    show(preference.matches || paused ? steps.length - 1 : 0);
  });
}

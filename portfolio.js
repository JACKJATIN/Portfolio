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

const proposalSteps = [
  'Auth0 identifies the vendor. FastAPI and application roles authorize the submission.',
  'The vendor uploads a proposal. GuardDuty scans the submitted document before review.',
  'After the scan, role checks release the document to an authorized reviewer.'
];
const proposalTabs = [...document.querySelectorAll('[data-flow-step]')];
const proposalPrevious = document.querySelector('#trace-previous');
const proposalNext = document.querySelector('#trace-next');
let activeProposalStep = 0;
function showProposalStep(index) {
  activeProposalStep = Math.max(0, Math.min(proposalSteps.length - 1, index));
  proposalTabs.forEach((button, position) => {
    const current = position === activeProposalStep;
    button.classList.toggle('is-current', current);
    if (current) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  document.querySelector('#step-number').textContent = `${String(activeProposalStep + 1).padStart(2, '0')} / 03`;
  document.querySelector('#trace-description').textContent = proposalSteps[activeProposalStep];
  proposalPrevious.disabled = activeProposalStep === 0;
  proposalNext.disabled = activeProposalStep === proposalSteps.length - 1;
  proposalNext.textContent = activeProposalStep === proposalSteps.length - 1 ? 'Review complete' : 'Next step →';
}
proposalTabs.forEach(button => button.addEventListener('click', () => showProposalStep(Number(button.dataset.flowStep))));
proposalPrevious.addEventListener('click', () => showProposalStep(activeProposalStep - 1));
proposalNext.addEventListener('click', () => showProposalStep(activeProposalStep + 1));
showProposalStep(0);

const preference = matchMedia('(prefers-reduced-motion: reduce)');

for (const lane of document.querySelectorAll('.flow-lane')) {
  const steps = [...lane.querySelectorAll('li')];
  const sheet = lane.closest('.system-sheet');
  const drawingStages = lane.previousElementSibling?.classList.contains('lane-map')
    ? [...lane.previousElementSibling.querySelectorAll('.machine-route li')]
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
    if (index < steps.length - 1 && !preference.matches) {
      timer = setTimeout(() => show(index + 1), 750);
    } else {
      traceButton.textContent = 'Replay flow';
    }
  }
  traceButton.addEventListener('click', () => {
    clearTimeout(timer);
    show(preference.matches ? steps.length - 1 : 0);
  });
}

const sampleRange = document.querySelector('#sample-range');
if (sampleRange) {
  sampleRange.addEventListener('input', () => {
    document.querySelector('#range-output').value = Number(sampleRange.value).toLocaleString();
  });
}

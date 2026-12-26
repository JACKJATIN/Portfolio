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
  'The vendor signs in with Auth0. FastAPI checks whether their role allows them to submit a proposal.',
  'The vendor uploads a proposal to S3. GuardDuty scans the document before it reaches review.',
  'Once the scan clears, only a reviewer with the right role can open the proposal.'
];
const proposalTabs = [...document.querySelectorAll('[data-flow-step]')];
const proposalPrevious = document.querySelector('#trace-previous');
const proposalNext = document.querySelector('#trace-next');
const proposalComplete = document.querySelector('#proposal-complete');
let activeProposalStep = 0;
let reviewCompleted = false;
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
  if (activeProposalStep < proposalSteps.length - 1) {
    reviewCompleted = false;
    proposalComplete.hidden = true;
    proposalNext.textContent = 'Next step →';
    proposalNext.setAttribute('aria-pressed', 'false');
  } else {
    proposalNext.textContent = reviewCompleted ? 'Walkthrough complete ✓' : 'Finish walkthrough';
    proposalNext.setAttribute('aria-pressed', String(reviewCompleted));
  }
}
proposalTabs.forEach(button => button.addEventListener('click', () => showProposalStep(Number(button.dataset.flowStep))));
proposalPrevious.addEventListener('click', () => showProposalStep(activeProposalStep - 1));
proposalNext.addEventListener('click', () => {
  if (activeProposalStep < proposalSteps.length - 1) {
    showProposalStep(activeProposalStep + 1);
    return;
  }
  reviewCompleted = true;
  proposalComplete.hidden = false;
  proposalNext.textContent = 'Walkthrough complete ✓';
  proposalNext.setAttribute('aria-pressed', 'true');
});
showProposalStep(0);

const preference = matchMedia('(prefers-reduced-motion: reduce)');

for (const lane of document.querySelectorAll('.flow-lane')) {
  const route = lane.querySelector('.lane-map .machine-route');
  if (!route) continue;
  const steps = [...route.querySelectorAll(':scope > li')];
  const drawingStages = steps;
  const flowName = lane.querySelector('.lane-map figcaption')?.textContent.trim() || 'architecture';
  const traceButton = document.createElement('button');
  traceButton.type = 'button';
  traceButton.className = 'ir-btn ir-btn--line ir-btn--sm';
  traceButton.textContent = 'Trace flow';
  traceButton.setAttribute('aria-label', 'Trace ' + flowName);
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

const themeToggle = document.querySelector('.theme-toggle');
let savedTheme = null;
try { savedTheme = localStorage.getItem('portfolio-theme'); } catch { /* Storage may be unavailable for local files. */ }
let themeMode = ['auto', 'day', 'night'].includes(savedTheme) ? savedTheme : 'auto';
function indiaTheme() {
  const hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', hourCycle: 'h23' }).format(new Date()));
  return hour >= 6 && hour < 18 ? 'day' : 'night';
}
function setTheme(mode) {
  themeMode = mode;
  const theme = mode === 'auto' ? indiaTheme() : mode;
  const night = theme === 'night';
  document.body.dataset.theme = theme;
  document.body.dataset.themeMode = mode;
  themeToggle.setAttribute('aria-pressed', String(mode !== 'auto'));
  themeToggle.setAttribute('aria-label', mode === 'auto' ? 'Theme is automatic by India time. Activate to choose a mode.' : `Theme is ${mode}. Activate to change mode.`);
  themeToggle.querySelector('[aria-hidden="true"]').textContent = mode === 'auto' ? '◷' : night ? '☀' : '☾';
  themeToggle.querySelector('.theme-toggle__text').textContent = mode === 'auto' ? 'Auto' : night ? 'Night' : 'Day';
  document.querySelector('.security-pulse').setAttribute('data-mode', theme);
}
setTheme(themeMode);
setInterval(() => { if (themeMode === 'auto') setTheme('auto'); }, 60_000);
themeToggle.addEventListener('click', () => {
  const next = themeMode === 'auto' ? 'day' : themeMode === 'day' ? 'night' : 'auto';
  try { localStorage.setItem('portfolio-theme', next); } catch { /* Theme still applies for this page view. */ }
  setTheme(next);
});

if (!preference.matches && 'IntersectionObserver' in window) {
  const revealItems = document.querySelectorAll('.ir-head, .project-card, .system-sheet, .proposal-walkthrough, .career li, .security-journey, .credential');
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
  revealItems.forEach((item, index) => {
    item.classList.add('scroll-reveal');
    item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`);
    revealObserver.observe(item);
  });
}

const sampleRange = document.querySelector('#sample-range');
if (sampleRange) {
  sampleRange.addEventListener('input', () => {
    document.querySelector('#range-output').value = Number(sampleRange.value).toLocaleString();
  });
}

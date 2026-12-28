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

const primaryLinks = [...navigation.querySelectorAll('.ir-nav__links a[href^="#"]')];
const navigationSections = primaryLinks.map(link => ({
  link,
  section: document.getElementById(link.hash.slice(1))
})).filter(({ section }) => section);

document.addEventListener('click', event => {
  if (!navigation.contains(event.target)) setMenu(false);
});

let navigationFrame = 0;
let currentSectionLink;
function updateNavigation() {
  navigationFrame = 0;
  const readingLine = navigation.offsetHeight + 72;
  let current;
  for (const { link, section } of navigationSections) {
    if (section.getBoundingClientRect().top <= readingLine) current = link;
  }
  const pageHeight = document.documentElement.scrollHeight;
  const scrollRange = pageHeight - window.innerHeight;
  if (scrollRange > 0 && window.scrollY >= scrollRange - 2) {
    current = navigationSections.at(-1)?.link;
  }
  if (currentSectionLink !== current) {
    currentSectionLink?.removeAttribute('aria-current');
    current?.setAttribute('aria-current', 'location');
    currentSectionLink = current;
  }
}
function scheduleNavigationUpdate() {
  if (!navigationFrame) navigationFrame = requestAnimationFrame(updateNavigation);
}
window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
window.addEventListener('resize', scheduleNavigationUpdate);
window.addEventListener('load', scheduleNavigationUpdate, { once: true });
scheduleNavigationUpdate();

const proposalSteps = [
  'The vendor signs in with Auth0. FastAPI checks whether their role allows them to submit a proposal.',
  'The vendor uploads the proposal to S3 quarantine. GuardDuty scans the document before it reaches review.',
  'After a clean scan, EventBridge triggers Lambda to move the file into the S3 review area. FastAPI checks the reviewer’s role before granting access.'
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
  if (!steps.length) continue;
  const flowName = lane.querySelector('.lane-map figcaption')?.textContent.trim() || 'architecture';
  const traceButton = document.createElement('button');
  traceButton.type = 'button';
  traceButton.className = 'ir-btn ir-btn--line ir-btn--sm';
  traceButton.textContent = 'Trace flow';
  traceButton.title = flowName;
  const status = document.createElement('span');
  status.className = 'flow-trace-status';
  status.setAttribute('role', 'status');
  lane.append(traceButton, status);

  let timer;
  let activeStep = -1;
  function showStep(index) {
    activeStep = index;
    steps.forEach((step, position) => {
      const current = position === index;
      step.classList.toggle('is-traced', current);
      if (current) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });

    const stage = steps[index].querySelector('strong').textContent.trim();
    status.textContent = `${index + 1} of ${steps.length} · ${stage}`;
    if (index === steps.length - 1) {
      traceButton.textContent = 'Replay flow';
      return;
    }

    if (preference.matches) {
      traceButton.textContent = 'Next stage';
    } else {
      traceButton.textContent = 'Restart flow';
      timer = setTimeout(() => showStep(index + 1), 1000);
    }
  }

  traceButton.addEventListener('click', () => {
    clearTimeout(timer);
    const next = preference.matches ? (activeStep + 1) % steps.length : 0;
    showStep(next);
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

if ('IntersectionObserver' in window) {
  const motionObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      target.classList.toggle('ambient-active', isIntersecting);
    }
  }, { rootMargin: '80px 0px' });
  document.querySelectorAll('.ir-hero__art, .ir-close__art, .mini-route, .machine-route')
    .forEach(scene => {
      scene.classList.add('ambient-scene');
      motionObserver.observe(scene);
    });
}

const sampleRange = document.querySelector('#sample-range');
if (sampleRange) {
  sampleRange.addEventListener('input', () => {
    document.querySelector('#range-output').value = Number(sampleRange.value).toLocaleString();
  });
}

// Keep confirmed biographical details together so they are simple to edit.
const milestonesData = [
  {
    kicker: '01 — SCHOOL JOURNEY', year: '2000',
    title: 'Where the Journey Began',
    copy: 'Every meaningful journey begins with a foundation. At Ramakrishna Mission School, Lakshmi began her educational journey, marking the first chapter of a path shaped by learning and personal growth.',
    detail: 'RAMAKRISHNA MISSION SCHOOL'
  },
  {
    kicker: '02 — INTERMEDIATE JOURNEY', year: '2002',
    title: 'A New Chapter of Learning',
    copy: 'Continuing her education at Sri Chaitanya, Lakshmi moved into another important stage of academic learning and development.',
    detail: 'SRI CHAITANYA'
  },
  {
    kicker: '03 — DEGREE JOURNEY', year: '2005',
    title: 'Building Academic Foundations',
    copy: 'Completing her degree in 2005 marked another important milestone in Lakshmi’s educational journey and continued academic development.',
    detail: '[INSTITUTION NAME TO BE CONFIRMED]'
  },
  {
    kicker: '04 — MBA JOURNEY', year: 'YEAR NOT PROVIDED',
    title: 'Moving Towards Professional Growth',
    copy: 'Completing an MBA at VIPs represents an important stage in Lakshmi’s academic journey and her continued development.',
    detail: 'VIPs · MBA'
  },
  {
    kicker: '05 — PROFESSIONAL JOURNEY', year: 'FIVE YEARS',
    title: 'Five Years of People-Focused Experience',
    copy: 'With five years of experience as a Gram Volunteer, Lakshmi brings exposure to people-focused and community-oriented work. This experience forms an important chapter of her professional journey.',
    detail: 'GRAM VOLUNTEER · FIVE YEARS'
  }
];

const milestoneButtons = [...document.querySelectorAll('.milestone')];
const selectedCard = document.querySelector('.selected-card');
const panelKicker = document.querySelector('#panel-kicker');
const panelYear = document.querySelector('#panel-year');
const panelTitle = document.querySelector('#panel-title');
const panelCopy = document.querySelector('#panel-copy');
const panelDetail = document.querySelector('#panel-detail');
let changeTimer;

function selectMilestone(index) {
  const item = milestonesData[index];
  if (!item) return;
  milestoneButtons.forEach((button, buttonIndex) => {
    const selected = buttonIndex === index;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  selectedCard.classList.add('changing');
  window.clearTimeout(changeTimer);
  changeTimer = window.setTimeout(() => {
    panelKicker.textContent = item.kicker;
    panelYear.textContent = item.year;
    panelTitle.textContent = item.title;
    panelCopy.textContent = item.copy;
    panelDetail.textContent = item.detail;
    selectedCard.classList.remove('changing');
  }, 180);
}

milestoneButtons.forEach((button, index) => {
  button.addEventListener('click', () => selectMilestone(index));
  button.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault(); milestoneButtons[(index + 1) % milestoneButtons.length].focus();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault(); milestoneButtons[(index - 1 + milestoneButtons.length) % milestoneButtons.length].focus();
    }
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mainNav.classList.toggle('open', open);
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  mainNav.classList.remove('open');
}));

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else revealItems.forEach(item => item.classList.add('visible'));

const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
const pageSections = [...document.querySelectorAll('main section[id]')];
const progressBar = document.querySelector('.scroll-progress span');
const journeySection = document.querySelector('#journey');
let ticking = false;
function updateScrollState() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pageProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  progressBar.style.transform = `scaleX(${pageProgress})`;

  const activePosition = window.scrollY + window.innerHeight * 0.36;
  let activeId = 'home';
  pageSections.forEach(section => { if (section.offsetTop <= activePosition) activeId = section.id; });
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`));

  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { window.requestAnimationFrame(updateScrollState); ticking = true; }
}, { passive: true });
window.addEventListener('resize', updateScrollState);
if ('IntersectionObserver' in window && !reducedMotion) {
  const journeyObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      journeySection.classList.add('is-visible');
      journeyObserver.unobserve(journeySection);
    }
  }), { threshold: 0.12 });
  journeyObserver.observe(journeySection);
} else journeySection.classList.add('is-visible');
updateScrollState();

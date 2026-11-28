// Keep the current section visible in the navigation as readers scroll.
const sectionLinks = Array.from(document.querySelectorAll('.site-header nav a[href*="#"]'));
const header = document.querySelector('.site-header');
const sections = sectionLinks.map(link => document.getElementById(link.hash.slice(1)));

function markCurrentSection() {
  const top = header.getBoundingClientRect().bottom + 32;
  let current = 0;
  for (const [index, section] of sections.entries()) {
    if (section.getBoundingClientRect().top <= top) current = index;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = sections.length - 1;
  }
  sectionLinks.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

markCurrentSection();
window.addEventListener('scroll', markCurrentSection, { passive: true });
window.addEventListener('resize', markCurrentSection);
window.addEventListener('pageshow', markCurrentSection);

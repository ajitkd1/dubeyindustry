const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle?.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

mainNav?.querySelectorAll('a')?.forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
  });
});

const pageHitKey = 'dubeyIndustryPageHits';
const pageHitElement = document.getElementById('pageHits');
const startingHits = 110920;

if (pageHitElement) {
  const storedHits = parseInt(localStorage.getItem(pageHitKey) ?? '', 10);
  const currentHits = Number.isInteger(storedHits) && storedHits >= startingHits ? storedHits + 1 : startingHits;
  localStorage.setItem(pageHitKey, String(currentHits));
  pageHitElement.textContent = String(currentHits);
}

const animatedSections = document.querySelectorAll('.animated-section');
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

animatedSections.forEach((section) => revealObserver.observe(section));

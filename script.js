const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

menuToggle?.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

mainNav?.querySelectorAll('a')?.forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
  });
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const message = document.getElementById('message')?.value.trim();

  if (!name || !email || !message) {
    formNote.textContent = 'Please fill out all fields before sending.';
    formNote.style.color = '#d32f2f';
    return;
  }

  formNote.textContent = 'Thank you, your message is ready to send. Please contact us directly using WhatsApp or email for the fastest response.';
  formNote.style.color = '#004db3';
  contactForm.reset();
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

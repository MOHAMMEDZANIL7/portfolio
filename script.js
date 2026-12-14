const toggle = document.getElementById('theme-toggle');

toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});
const targets = document.querySelectorAll(
  '#hero .hero-photo, #hero h1, #hero p, .hero-buttons, section h2, section > h3, section > p, .card, .skill-list li, .edu-list li, .contact-form'
);

targets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  let i = 0;
  entries.forEach(entry => {
    const el = entry.target;
    if (entry.isIntersecting) {
      el.style.transitionDelay = `${Math.min(i * 0.12, 0.8)}s`;
      el.classList.remove('above');
      el.classList.add('visible');
      i++;
    } else {
      el.style.transitionDelay = '0s';
      el.classList.remove('visible');
      // Items leaving at the top will flow back in from above
      el.classList.toggle('above', entry.boundingClientRect.top < 0);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

targets.forEach(el => observer.observe(el));
document.querySelectorAll('.gallery').forEach(gallery => {
  const slides = gallery.querySelectorAll('a');
  let current = 0;

  const prev = document.createElement('button');
  prev.className = 'slide-btn prev';
  prev.textContent = '‹';
  prev.setAttribute('aria-label', 'Previous photo');

  const next = document.createElement('button');
  next.className = 'slide-btn next';
  next.textContent = '›';
  next.setAttribute('aria-label', 'Next photo');

  function show(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
  }

  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));

  gallery.append(prev, next);
  show(0);
});
const progressBar = document.getElementById('progress-bar');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrollTop / height) * 100 + '%';
  backToTop.classList.toggle('show', scrollTop > 400);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
const typingEl = document.getElementById('typing');
const roles = ['Technical Support', 'System Administration', 'Cloud Computing'];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    charIndex--;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, deleting ? 50 : 100);
}

if (typingEl) typeEffect();
document.querySelectorAll('.gallery').forEach(gallery => {
  const nextBtn = gallery.querySelector('.slide-btn.next');
  let paused = false;

  gallery.addEventListener('mouseenter', () => paused = true);
  gallery.addEventListener('mouseleave', () => paused = false);

  setInterval(() => {
    if (!paused && nextBtn) nextBtn.click();
  }, 4000);
});
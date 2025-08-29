// Basic interactivity: theme toggle, mobile nav, typing effect, contact form placeholder

// THEME: remember preference in localStorage
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? '' : 'dark';
  if (next) document.documentElement.setAttribute('data-theme', next);
  else document.documentElement.removeAttribute('data-theme');
  localStorage.setItem('theme', next);
});

// MOBILE NAV
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
navToggle.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
});

// TYPING EFFECT
const typingEl = document.getElementById('typing');
const phrases = [
  'Front-End Developer',
  'React & JavaScript Lover',
  'Building Responsive UI',
  'Hackathon Participant'
];
let pIndex = 0, cIndex = 0, deleting = false;

function typeLoop() {
  const full = phrases[pIndex];
  if (!deleting) {
    typingEl.textContent = full.slice(0, cIndex + 1);
    cIndex++;
    if (cIndex === full.length) { deleting = true; setTimeout(typeLoop, 1200); return; }
  } else {
    typingEl.textContent = full.slice(0, cIndex - 1);
    cIndex--;
    if (cIndex === 0) { deleting = false; pIndex = (pIndex + 1) % phrases.length; }
  }
  setTimeout(typeLoop, deleting ? 80 : 120);
}
typeLoop();

// CONTACT FORM (frontend only)
const form = document.getElementById('contact-form');
const sendBtn = document.getElementById('send-btn');
const msg = document.getElementById('contact-msg');

sendBtn.addEventListener('click', () => {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email || !message) {
    msg.textContent = 'Please fill all fields.';
    msg.style.color = 'crimson';
    return;
  }
  // Example: frontend-only "sent" simulation
  msg.style.color = 'green';
  msg.textContent = 'Message sent! (This is a frontend demo — connect a backend to actually send emails.)';
  // reset after short delay
  setTimeout(() => { form.reset(); msg.textContent = ''; }, 3000);
});

// set copyright year
document.getElementById('year').textContent = new Date().getFullYear();

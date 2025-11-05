// Mobile nav toggle
// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}
// Parallax for hero photo
const parallaxEl = document.querySelector('[data-parallax]');
window.addEventListener('mousemove', (e) => {
  if(!parallaxEl) return;
  const x = (e.clientX - window.innerWidth/2) / 60;
  const y = (e.clientY - window.innerHeight/2) / 60;
  parallaxEl.style.transform = `translate(${x}px, ${y}px)`;
});

// Fade-up reveal
const reveal = () => {
  document.querySelectorAll('.fade-up').forEach(el=>{
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 80) el.classList.add('show');
  });
};
window.addEventListener('scroll', reveal);
window.addEventListener('load', ()=>{ reveal(); document.body.classList.add('loaded'); });

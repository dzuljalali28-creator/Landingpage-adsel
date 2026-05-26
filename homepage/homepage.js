
const menuToggle = document.getElementById('menu-toggle');
const navbarMenu = document.getElementById('navbar-menu');
const searchToggle = document.getElementById('search-toggle');
const searchMobile = document.getElementById('search-mobile');
const searchInputMobile = document.getElementById('search-input-mobile');

menuToggle.addEventListener('click', function (e) {
  const isOpen = navbarMenu.classList.contains('active');
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  e.stopPropagation();
  navbarMenu.classList.toggle('active');
  searchMobile.classList.remove('active');
});

searchToggle.addEventListener('click', function (e) {
  const form = searchMobile.querySelector('form');
  if (form && !searchMobile.classList.contains('active')) {
    e.preventDefault();
  }
  e.stopPropagation();
  searchMobile.classList.toggle('active');
  navbarMenu.classList.remove('active');
  if (searchMobile.classList.contains('active')) {
    searchInputMobile.focus();
  }
});

document.addEventListener('click', function () {
  navbarMenu.classList.remove('active');
  searchMobile.classList.remove('active');
});

document.querySelector('.navbar-logo').addEventListener('click', function (e) {
  e.stopPropagation();
});
// Intersection Observer for scroll-triggered card animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card-inner').forEach((el, i) => {
  el.style.animationDelay = (0.08 * i + 0.1) + 's';
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});


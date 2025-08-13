const menuIcon = document.getElementById('menu-icon');
const navbar = document.getElementById('navbar');
const headerButtons = document.querySelector('.header-buttons');

menuIcon.addEventListener('click', () => {
  navbar.classList.toggle('active');
  headerButtons.classList.toggle('active');
});

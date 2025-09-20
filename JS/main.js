const burger = document.querySelector('.burger');
const menu = document.querySelector('.header-list');

burger.addEventListener('click', () => {
  menu.classList.toggle('active');
});
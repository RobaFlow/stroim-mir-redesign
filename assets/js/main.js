/* Строим мир — лёгкий интерактив для демо */
(function () {
  // Мобильное меню
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      nav.classList.toggle('is-open');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('is-open'); });
    });
  }

  // Подсветка активного пункта меню по имени файла
  var path = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('is-active');
  });

  // Год в подвале
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

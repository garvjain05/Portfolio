// Shared sidebar / top bar for every page. To add a page, add it to this list.
(function () {
  var pages = [
    ['index.html', 'Home'],
    ['about.html', 'About'],
    ['skills.html', 'Skills'],
    ['projects.html', 'Projects'],
    ['experience.html', 'Experience'],
    ['connect.html', 'Connect']
  ];

  var here = location.pathname.split('/').pop() || 'index.html';
  if (here.indexOf('.') === -1) here += '.html';

  var links = pages.map(function (p, i) {
    var num = (i + 1 < 10 ? '0' : '') + (i + 1);
    return '<a href="' + p[0] + '"' + (p[0] === here ? ' class="active" aria-current="page"' : '') +
      '><i>' + num + '</i>' + p[1] + '</a>';
  }).join('');

  document.getElementById('shell').innerHTML =
    '<a class="me" href="index.html">' +
      '<img src="images/garvit.webp" alt="">' +
      '<span><strong>Garvit Jain</strong><small>Software Developer</small></span>' +
    '</a>' +
    '<button class="menu" type="button" aria-label="Open menu" aria-expanded="false">☰</button>' +
    '<nav aria-label="Pages">' + links + '</nav>' +
    '<div class="shell-foot">' +
      '<span class="status">Open to internships</span>' +
      '<span>Pune · Jaipur, India</span>' +
    '</div>';

  document.addEventListener('click', function (e) {
    var menu = e.target.closest('.menu');
    if (menu) {
      var open = document.body.classList.toggle('menu-open');
      menu.setAttribute('aria-expanded', open);
      menu.textContent = open ? '✕' : '☰';
      return;
    }

    var copy = e.target.closest('[data-copy]');
    if (copy) {
      var label = copy.textContent;
      navigator.clipboard.writeText(copy.getAttribute('data-copy')).then(function () {
        copy.textContent = 'Copied ✓';
        setTimeout(function () { copy.textContent = label; }, 1600);
      });
    }
  });
})();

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

  document.addEventListener('DOMContentLoaded', function () {
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var gate = document.getElementById('gate');
    var doorsShown = gate && getComputedStyle(gate).display !== 'none';

    // Clicking the doors jumps to the moment they start to open.
    if (gate) gate.addEventListener('click', function () {
      gate.getAnimations({ subtree: true }).forEach(function (a) {
        if (a.currentTime < 1200) a.currentTime = 1200;
      });
    });

    if (still) return;

    // Home page: type out each line in turn.
    var typed = document.getElementById('typed');
    if (typed) {
      var lines = ['Software Developer', 'C++ and Python', 'DSA on LeetCode', 'Web and AI projects'];
      var line = 0, n = lines[0].length, dir = -1;
      var tick = function () {
        n += dir;
        typed.textContent = lines[line].slice(0, n);
        var wait = dir > 0 ? 70 : 35;
        if (dir > 0 && n === lines[line].length) { dir = -1; wait = 1800; }
        else if (dir < 0 && n === 0) { dir = 1; line = (line + 1) % lines.length; wait = 300; }
        setTimeout(tick, wait);
      };
      setTimeout(tick, doorsShown ? 4200 : 1800);
    }

    // Cards and timeline entries below the fold rise in as they are reached.
    if (!('IntersectionObserver' in window)) return;
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        seen.unobserve(e.target);
        e.target.classList.add('in');
        setTimeout(function () { e.target.classList.remove('reveal', 'in'); }, 600);
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.card, .timeline > li, .stats').forEach(function (el) {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('reveal');
      seen.observe(el);
    });
  });
})();

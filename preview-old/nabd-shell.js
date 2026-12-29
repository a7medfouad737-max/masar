/* مسار · «نبض» — البار السفلي الموحّد للصفحات القديمة اللي ملهاش بار
   بيتبني بس لو الصفحة مفيهاش #nh-dock (يعني مفيش سكربت نبض خاص بيها). */
(function () {
  'use strict';
  if (window.MASAR_LOOK === 'paper') return;

  var ICON = {
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg>',
    books: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg>',
    chat: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 14a3 3 0 0 1-3 3H8l-4 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z"/></svg>',
    cup: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 4h10v4a5 5 0 0 1-10 0Z"/><path d="M17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8"/></svg>',
    me: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>'
  };

  /* الصفحة الحالية → التاب النشط */
  var MAP = {
    home: 'home', catalog: 'catalog', subject: 'catalog', lesson: 'catalog', quiz: 'catalog',
    flashcards: 'catalog', mmap: 'catalog', 'mind-map': 'catalog', summaries: 'catalog', glossary: 'catalog',
    search: 'catalog', exam: 'catalog', exams: 'catalog', mistakes: 'catalog', notes: 'catalog',
    chat: 'chat', competitions: 'competitions', leaderboard: 'competitions', board: 'competitions',
    account: 'account', progress: 'account'
  };

  function build() {
    if (document.getElementById('nh-dock')) return;
    var page = document.body ? (document.body.getAttribute('data-page') || '') : '';
    if (page === 'admin') return;
    var on = MAP[page] || '';
    var d = document.createElement('nav');
    d.id = 'nh-dock';
    d.innerHTML =
      '<a' + (on === 'home' ? ' class="on"' : '') + ' href="index.html">' + ICON.home + 'الرئيسية</a>'
      + '<a' + (on === 'catalog' ? ' class="on"' : '') + ' href="catalog.html">' + ICON.books + 'المواد</a>'
      + '<a' + (on === 'chat' ? ' class="on"' : '') + ' href="chat.html">' + ICON.chat + 'الشات</a>'
      + '<a' + (on === 'competitions' ? ' class="on"' : '') + ' href="competitions.html">' + ICON.cup + 'مسابقات</a>'
      + '<a' + (on === 'account' ? ' class="on"' : '') + ' href="account.html">' + ICON.me + 'حسابي</a>';
    document.documentElement.appendChild(d);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(build, 500); });
  else setTimeout(build, 500);
})();

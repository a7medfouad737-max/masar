/* مسار · الأيقونات — مصدر واحد. كل أيقونة SVG 24×24 stroke=currentColor */
(function () {
  var P = {
    home: 'M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z',
    book: 'M4 5h7v15H4zM13 5h7v15h-7z',
    chart: 'M4 19h16M7 19v-6M12 19V7M17 19v-9',
    cup: 'M7 4h10v4a5 5 0 0 1-10 0ZM17 5h2a2 2 0 0 1 0 4h-1M7 5H5a2 2 0 0 0 0 4h1M9 17h6M12 13v4M8 21h8',
    user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21a8 8 0 0 1 16 0',
    bell: 'M18 15V10a6 6 0 1 0-12 0v5l-1.5 2.5h15ZM10 20a2 2 0 0 0 4 0',
    menu: 'M4 7h16M12 12h8M4 17h16',
    close: 'M6 6l12 12M18 6L6 18',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',
    mic: 'M12 4a3 3 0 0 1 3 3v4a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3ZM5 11a7 7 0 0 0 14 0M12 18v3',
    card: 'M4 7h16v10H4zM4 11h16',
    ask: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.4M12 17h.01',
    spark: 'M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3ZM17.5 15.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z',
    map: 'M4 6.5 9 4l6 2.5L20 4v13.5L15 20l-6-2.5L4 20ZM9 4v13.5M15 6.5V20',
    clock: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM12 8v4l3 2'
  };
  function svg(name, size) {
    var d = P[name] || P.spark;
    var s = size || 24;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" '
      + 'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>';
  }
  window.MasarIcons = { get: svg, names: Object.keys(P) };
})();

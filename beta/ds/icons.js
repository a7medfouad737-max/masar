/* مسار · الأيقونات — مصدر واحد. وزن واحد للخطوط (1.9–2.4) ووزن واحد للمملوء.
   MasarIcons.get(name, size)  → أيقونة خطية 24×24 بـ currentColor
   MasarIcons.clay(name, size) → أيقونة مملوءة (شريط التنقّل السفلي بس) */
(function () {
  var P = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    back: '<path d="M9 5l7 7-7 7"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    bell: '<path d="M6.5 9a5.5 5.5 0 1111 0c0 4 1.5 5.5 1.5 5.5H5S6.5 13 6.5 9z"/><path d="M10 18a2 2 0 004 0"/>',
    play: '<path d="M8 5.5l10 6.5-10 6.5z"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    doc: '<path d="M6 3.5h8l4 4V20a1.5 1.5 0 01-1.5 1.5h-10A1.5 1.5 0 015 20V5A1.5 1.5 0 016.5 3.5z"/><path d="M14 3.5V8h4"/>',
    file: '<path d="M6 3.5h8l4 4V20a1.5 1.5 0 01-1.5 1.5h-10A1.5 1.5 0 015 20V5A1.5 1.5 0 016.5 3.5z"/><path d="M9 12h6M9 16h4"/>',
    cards: '<rect x="3" y="6" width="13" height="14" rx="3"/><path d="M7 3.5h11A2.5 2.5 0 0120.5 6v11"/>',
    card: '<rect x="3" y="6" width="13" height="14" rx="3"/><path d="M7 3.5h11A2.5 2.5 0 0120.5 6v11"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z"/><path d="M4 20.5A2.5 2.5 0 016.5 18H20v3H6.5"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 01-8 0z"/><path d="M8 5.5H5.5A2.5 2.5 0 008 10M16 5.5h2.5A2.5 2.5 0 0116 10"/><path d="M12 13v4M9 20h6"/>',
    cup: '<path d="M8 4h8v5a4 4 0 01-8 0z"/><path d="M8 5.5H5.5A2.5 2.5 0 008 10M16 5.5h2.5A2.5 2.5 0 0116 10"/><path d="M12 13v4M9 20h6"/>',
    chat: '<path d="M4 6.8A2.8 2.8 0 016.8 4h10.4A2.8 2.8 0 0120 6.8v6.6a2.8 2.8 0 01-2.8 2.8H9.4L4.6 19.8v-3.6H6.8A2.8 2.8 0 014 13.4z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    mic: '<rect x="9" y="2.8" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v2.6M12 18.4V21M4.2 7.5l2.2 1.3M17.6 15.2l2.2 1.3M4.2 16.5l2.2-1.3M17.6 8.8l2.2-1.3"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/>',
    logout: '<path d="M15 4.5h3.5A1.5 1.5 0 0120 6v12a1.5 1.5 0 01-1.5 1.5H15"/><path d="M10 8l-4 4 4 4M6 12h9"/>',
    download: '<path d="M12 4v11M8 11l4 4 4-4M5 20h14"/>',
    flame: '<path d="M12 3s5 4.5 5 9a5 5 0 01-10 0c0-2 1-3.5 2-4.5.5 1.5 1.5 2 2.5 2C12.5 8 11 6 12 3z"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    refresh: '<path d="M4 12a8 8 0 0113.7-5.7L20 8M20 4v4h-4"/><path d="M20 12a8 8 0 01-13.7 5.7L4 16M4 20v-4h4"/>',
    star: '<path d="M12 4l2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8z"/>',
    chevL: '<path d="M15 5l-7 7 7 7"/>',
    map: '<path d="M4 6.5 9 4l6 2.5L20 4v13.5L15 20l-6-2.5L4 20ZM9 4v13.5M15 6.5V20"/>',
    ask: '<circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.4M12 17h.01"/>'
  };
  /* مملوء — للشريط السفلي بس */
  var CLAY = {
    home: '<path d="M3.8 10.6c0-1.1.5-1.8 1.4-2.5l5-3.9a3 3 0 013.6 0l5 3.9c.9.7 1.4 1.4 1.4 2.5V18a2.6 2.6 0 01-2.6 2.6h-3.1V15a2.6 2.6 0 00-5.2 0v5.6H6.4A2.6 2.6 0 013.8 18z" fill="currentColor"/><ellipse cx="9.4" cy="10.6" rx="2.4" ry="1.3" fill="#fff" opacity=".34"/>',
    book: '<path d="M12 6.4C10.2 5.2 8 4.6 5.7 4.6c-.9 0-1.5.6-1.5 1.5v10.6c0 .9.6 1.5 1.5 1.5 2.3 0 4.5.6 6.3 1.8 1.8-1.2 4-1.8 6.3-1.8.9 0 1.5-.6 1.5-1.5V6.1c0-.9-.6-1.5-1.5-1.5-2.3 0-4.5.6-6.3 1.8z" fill="currentColor"/><path d="M12 7.2v12.4" stroke="#fff" stroke-opacity=".75" stroke-width="1.6" stroke-linecap="round"/>',
    trophy: '<path d="M8 3.6h8v5.2a4 4 0 01-8 0z" fill="currentColor"/><path d="M12 12.8v3.4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><rect x="8.2" y="17.6" width="7.6" height="2.8" rx="1.4" fill="currentColor"/><path d="M8 5.2H5.4A2.6 2.6 0 008 10.2M16 5.2h2.6A2.6 2.6 0 0116 10.2" stroke="currentColor" stroke-width="2.1" fill="none" stroke-linecap="round"/><ellipse cx="10.4" cy="5.9" rx="1.4" ry=".9" fill="#fff" opacity=".34"/>',
    chat: '<path d="M3.8 8.6A3.8 3.8 0 017.6 4.8h8.8a3.8 3.8 0 013.8 3.8v4.6a3.8 3.8 0 01-3.8 3.8h-5.6l-4.4 3.2v-3.5a3.8 3.8 0 01-2.6-3.5z" fill="currentColor"/><circle cx="8.6" cy="11" r="1.2" fill="#fff" opacity=".7"/><circle cx="12" cy="11" r="1.2" fill="#fff" opacity=".7"/><circle cx="15.4" cy="11" r="1.2" fill="#fff" opacity=".7"/>',
    user: '<circle cx="12" cy="8.2" r="3.9" fill="currentColor"/><path d="M4.4 20.4c0-3.7 3.4-5.6 7.6-5.6s7.6 1.9 7.6 5.6z" fill="currentColor"/><ellipse cx="10.4" cy="6.9" rx="1.4" ry=".9" fill="#fff" opacity=".36"/>'
  };
  function svg(name, size) {
    var d = P[name] || P.spark;
    var s = size || 24;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" '
      + 'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + d + '</svg>';
  }
  function clay(name, size) {
    var d = CLAY[name] || CLAY.home;
    var s = size || 21;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true" focusable="false">' + d + '</svg>';
  }
  window.MasarIcons = { get: svg, clay: clay, names: Object.keys(P), clayNames: Object.keys(CLAY) };
})();

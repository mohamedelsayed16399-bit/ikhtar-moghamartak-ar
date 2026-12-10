/* أيقونات SVG داخلية — مستقلة عن خط الجهاز، مفيش إيموجي في الواجهة */
(function () {
  'use strict';

  /* كل الأيقونات على شبكة 24×24، خطوط بس، بتاخد لون النص الحالي */
  const P = {
    home: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
    back: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12H9',
    restart: 'M21 12a9 9 0 1 1-3-6.7M21 3v6h-6',
    undo: 'M9 10L4 15l5 5M20 4v7a4 4 0 0 1-4 4H4',
    down: 'M12 4v14M6 12l6 6 6-6',
    play: 'M8 5l12 7-12 7z',
    close: 'M6 6l12 12M18 6L6 18',
    check: 'M5 12l5 5 9-11',
    plus: 'M12 5v14M5 12h14',

    sound: 'M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13',
    mute: 'M11 5L6 9H3v6h3l5 4zM17 9l4 6M21 9l-4 6',
    music: 'M9 18V5l10-2v13M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    pause: 'M9 5v14M15 5v14',

    clipboard: 'M9 4H6v17h12V4h-3M9 4V3h6v1zM9 10h6M9 14h6',
    help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.7.3-.9.8-.9 1.5v.4M12 17h.01',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5h.01',
    keyboard: 'M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10',
    save: 'M5 3h11l3 3v15H5zM8 3v6h7V3M8 21v-6h8v6',
    trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
    image: 'M3 18l5.5-7 4 5 3-3.5L21 18zM7 6.5a1.6 1.6 0 1 0 0-.1z',
    download: 'M12 3v11M7.5 10l4.5 4.5L16.5 10M4 20h16',
    phone: 'M7 2h10v20H7zM11 18h2',
    share: 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4',
    megaphone: 'M3 11v3l14 6V5zM7 13v5M19 9a3 3 0 0 1 0 6',
    puzzle: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
    die: 'M4 4h16v16H4zM8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01',

    lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
    unlock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 7-2.6',
    key: 'M8 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h9M18 12v3M15 12v2',
    shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',
    sword: 'M14 4l6 6-9 9H7v-4zM5 19l-2 2',
    scales: 'M12 3v18M4 8h16M8 8l-3 7a3 3 0 0 0 6 0zM16 8l-3 7a3 3 0 0 0 6 0z',

    trophy: 'M8 4h8v4a4 4 0 0 1-8 0zM8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3M12 12v4M8 20h8',
    medal: 'M12 19a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM8 3l2 6M16 3l-2 6',
    star: 'M12 3l2.9 5.9 6.1.9-4.5 4.3 1.1 6.2L12 17.9 6.4 20.3l1.1-6.2L3 9.8l6.1-.9z',
    flag: 'M5 3v18M5 4h11l-2 3 2 3H5',
    skull: 'M6 11a6 6 0 1 1 12 0v3a2 2 0 0 1-2 2h-1l-1 3h-4l-1-3H8a2 2 0 0 1-2-2zM9.5 11h.01M14.5 11h.01',
    heart: 'M12 20s-7-4.5-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.5-7 9-7 9z',
    fire: 'M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2-5 .5 1.5 1.5 2 2 1 .3-.7 1-2 1-5z',
    archive: 'M3 5h18v4H3zM5 9v11h14V9M10 13h4',
    bookOpen: 'M12 6.5C10.5 5 8.5 4.5 4 4.5v13c4.5 0 6.5.5 8 2 1.5-1.5 3.5-2 8-2v-13c-4.5 0-6.5.5-8 2zM12 6.5V19.5',
    coin: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 8v8M9.5 10.5h4a2 2 0 0 1 0 4h-4',
    scroll: 'M6 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1 0-4h2M8 4a2 2 0 0 0 0 4M11 9h4M11 13h4',
    book: 'M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2zM8 3v18',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4.3-4.3',
    brain: 'M10 4a3 3 0 0 0-3 3 3 3 0 0 0 0 6 3 3 0 0 0 3 3h1V4zM14 4a3 3 0 0 1 3 3 3 3 0 0 1 0 6 3 3 0 0 1-3 3h-1V4z',
    trust: 'M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM15 20a5 5 0 0 1 7-4.6',

    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    hourglass: 'M7 3h10M7 21h10M8 3v4l4 4 4-4V3M8 21v-4l4-4 4 4v4',
    drop: 'M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z',
    fuel: 'M4 4h9v16H4zM13 8h3l3 3v6a2 2 0 0 1-4 0M7 8h3',
    smile: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 14a4 4 0 0 0 7 0M9 10h.01M15 10h.01',
    battery: 'M2 8h18v9H2zM22 11v3M5 11v3M9 11v3',
    snow: 'M12 2v20M2 12h20M5 5l14 14M19 5L5 19',
    signal: 'M4 20l6-6M9 9a6 6 0 0 1 6 6M9 3a12 12 0 0 1 12 12',
    sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19',
    moon: 'M20 14a8 8 0 1 1-9-11 7 7 0 0 0 9 11z',
    fog: 'M4 8h16M6 12h12M8 16h8',
    wave: 'M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0M2 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0',
    mountain: 'M3 20l7-12 4 6 3-4 4 10z',
    leaf: 'M20 4C10 4 4 10 4 20c10 0 16-6 16-16zM4 20L14 10',
    sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z',
    compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z',
    target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
    eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    door: 'M6 3h12v18H6zM14 12h.01',
    package: 'M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10',
    ticket: 'M3 9V6h18v3a3 3 0 0 0 0 6v3H3v-3a3 3 0 0 0 0-6zM12 7v10',
    cup: 'M5 8h10v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM15 9h2a2 2 0 0 1 0 4h-2M5 21h10',
    calendar: 'M3 5h18v16H3zM8 3v4M16 3v4M3 10h18',
    chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1',
    mail: 'M3 5h18v14H3zM3 7l9 6 9-6',
    pin: 'M12 21s7-6.5 7-11a7 7 0 1 0-14 0c0 4.5 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    walk: 'M13 4a2 2 0 1 0 0-.1zM11 21l1-5 2 2v3M8 12l3-3 3 1 2 3',
    car: 'M4 16v-3l2-5h12l2 5v3M2 16h20M7 19a2 2 0 1 0 0-.1zM17 19a2 2 0 1 0 0-.1z',
    camp: 'M12 4L3 20h18zM12 4v16',
    new: 'M4 4h16v16H4zM12 8v8M8 12h8',
    game: 'M2 8h20v9H2zM7 11v3M5.5 12.5h3M16 11h.01M18.5 14h.01',
    flask: 'M9 3h6M10 3v5L5 20h14L14 8V3',
    syringe: 'M17 3l4 4M14 6l4 4M8 12l6-6 4 4-6 6zM9 15l-5 5M6 14l4 4',
    wrench: 'M15 3a5 5 0 0 0-4.6 7L3 17.4V21h3.6l7.4-7.4A5 5 0 0 0 21 9l-3 1-2-2z',
    plug: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
    crown: 'M4 18l-1-9 5 4 4-7 4 7 5-4-1 9z',
    users: 'M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM15 20a5 5 0 0 1 7-4.6',
    list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
    folder: 'M3 6h6l2 2h10v12H3z',
    file: 'M6 3h8l4 4v14H6zM14 3v4h4',
    box: 'M3 7h18v14H3zM3 7l3-4h12l3 4M12 7v14',
    bed: 'M3 18v-8h18v8M3 18h18M7 10V7h6v3',
    bell: 'M18 16V11a6 6 0 1 0-12 0v5l-2 2h16zM10 20a2 2 0 0 0 4 0',
    radio: 'M4 9h16v11H4zM8 14h.01M12 14h.01M4 9l12-5',
    arrowUp: 'M12 20V6M6 12l6-6 6 6'
  };

  /* إيموجي → اسم أيقونة (للواجهة بس، مش لنصوص القصص) */
  const EMOJI = {
    '🏠': 'home', '🏡': 'home', '↩': 'back', '↻': 'restart', '⤵': 'undo', '⬇': 'down', '⤓': 'down',
    '▶': 'play', '▶️': 'play', '✖': 'close', '✕': 'close', '✚': 'plus', '✓': 'check', '✅': 'check',
    '🔊': 'sound', '🔇': 'mute', '🎵': 'music', '🎶': 'music', '⏸': 'pause',
    '📋': 'clipboard', '❓': 'help', '❔': 'help', 'ℹ': 'info', 'ℹ️': 'info', '⌨': 'keyboard', '⌨️': 'keyboard',
    '💾': 'save', '🗑': 'trash', '🖼': 'image', '🖼️': 'image', '📱': 'download', '📤': 'share', '📣': 'megaphone',
    '🧩': 'puzzle', '✍': 'pen', '✍️': 'pen', '🎲': 'die',
    '🔒': 'lock', '🔐': 'lock', '🗝': 'key', '🗝️': 'key', '🔑': 'key', '🛡': 'shield', '🛡️': 'shield',
    '⚔': 'sword', '⚔️': 'sword', '⚖': 'scales', '⚖️': 'scales',
    '🏆': 'trophy', '🏅': 'medal', '🥇': 'medal', '🎖': 'medal', '🎖️': 'medal', '⭐': 'star', '🌟': 'star',
    '🏁': 'flag', '💀': 'skull', '❤': 'heart', '❤️': 'heart', '🔥': 'fire', '💰': 'coin', '🪙': 'coin',
    '📜': 'scroll', '📖': 'book', '📚': 'bookOpen', '📖': 'bookOpen', '📓': 'bookOpen', '🔍': 'search', '🔎': 'search', '🧠': 'brain',
    '🤝': 'trust', '👥': 'users', '📝': 'pen', '🗂': 'folder', '📁': 'folder', '📄': 'file', '📃': 'file',
    '⏳': 'hourglass', '⏱': 'clock', '⏱️': 'clock', '⏰': 'clock', '🕰': 'clock', '🕰️': 'clock',
    '💧': 'drop', '⛽': 'fuel', '🙂': 'smile', '😞': 'smile', '🔋': 'battery', '🧊': 'snow',
    '📡': 'signal', '🛰': 'signal', '🛰️': 'signal', '📶': 'signal', '📶️': 'signal', '☀': 'sun', '☀️': 'sun', '🌅': 'sun', '🌄': 'sun',
    '🌙': 'moon', '🌫': 'fog', '🌫️': 'fog', '🌊': 'wave', '⛰': 'mountain', '⛰️': 'mountain', '🌿': 'leaf',
    '✨': 'sparkle', '🧭': 'compass', '🗺': 'compass', '🗺️': 'compass', '🎯': 'target', '👁': 'eye', '👁️': 'eye',
    '🚪': 'door', '📦': 'package', '🎫': 'ticket', '☕': 'cup', '📅': 'calendar', '📊': 'chart', '📈': 'chart',
    '⚙': 'gear', '⚙️': 'gear', '✉': 'mail', '✉️': 'mail', '📨': 'mail', '📍': 'pin', '🚶': 'walk', '🚐': 'car',
    '🏕': 'camp', '🏕️': 'camp', '🆕': 'new', '🎮': 'game', '🔬': 'flask', '💉': 'syringe', '🔧': 'wrench',
    '🔌': 'plug', '👑': 'crown', '🛏': 'bed', '🛏️': 'bed', '🔔': 'bell', '📻': 'radio', '🗄': 'box', '🗄️': 'box',
    '⚠': 'bell', '⚠️': 'bell',
    '🗞': 'archive', '🗞️': 'archive', '📰': 'archive', '🗂': 'archive', '🗄': 'archive', '📥': 'archive', '🏺': 'crown', '💊': 'syringe',
    '🛵': 'car', '🖋': 'pen', '🖋️': 'pen', '🖊': 'pen', '🖊️': 'pen'
  };

  /* مفاتيح المؤشرات في القصص → أيقونة مناسبة */
  const STAT = {
    hp: 'heart', health: 'heart', water: 'drop', food: 'package', gold: 'coin', money: 'coin', cash: 'coin',
    wisdom: 'scroll', knowledge: 'scroll', clues: 'search', secrets: 'search', evidence: 'search',
    courage: 'sword', honor: 'shield', trust: 'trust', reputation: 'trust', respect: 'trust',
    mind: 'brain', nerve: 'snow', wits: 'brain', understanding: 'signal', power: 'battery', energy: 'battery',
    time: 'hourglass', hours: 'clock', oil: 'fuel', fuel: 'fuel', med: 'syringe', supplies: 'package',
    soldiers: 'users', fitness: 'walk', spirit: 'fire', tactics: 'brain', crowd: 'megaphone', will: 'fire',
    mood: 'smile', sanity: 'brain', luck: 'sparkle', light: 'sun', heat: 'fire'
  };

  const SVG_OPEN = '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">';

  function svg(name) {
    const d = P[name];
    if (!d) return '';
    return SVG_OPEN + '<path d="' + d + '"/></svg>';
  }

  /* يحوّل إيموجي الواجهة لأيقونة؛ أي حاجة مش معروفة بتفضل زي ما هي */
  function forEmoji(ch) {
    const n = EMOJI[ch] || EMOJI[ch + '\uFE0F'];
    return n ? svg(n) : ch;
  }

  /* يحوّل كل إيموجي واجهة في نص لعناصر SVG */
  function inText(s) {
    if (!s || typeof s !== 'string') return s;
    return s.replace(/[\u2190-\u21FF\u2300-\u23FF\u25A0-\u27BF\u2900-\u297F\u2B00-\u2BFF\u2139\u2328]|[\uD83C-\uD83E][\uDC00-\uDFFF]|\uFE0F/g, m => {
      const r = forEmoji(m);
      return r === m ? m : r;
    });
  }

  /* يمسح الواجهة كلها مرة واحدة: أي عنصر فيه data-i أو نص فيه إيموجي واجهة */
  function sweep(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-i]').forEach(el => {
      if (el.dataset.done === '1') return;
      el.innerHTML = svg(el.dataset.i) || el.innerHTML;
      el.dataset.done = '1';
    });
  }

  function statIcon(key, fallback) {
    const n = STAT[key] || EMOJI[fallback] || EMOJI[(fallback || '') + '\uFE0F'];
    return n ? svg(n) : (fallback || svg('target'));
  }

  window.Icon = { svg, inText, sweep, statIcon, names: P, emoji: EMOJI };
})();

/* ---- طبقة تلقائية: أي إيموجي واجهة في الصفحة يتحوّل لأيقونة SVG ---- */
(function () {
  'use strict';
  const SKIP = '#scene-text,.scene-text,#ending-text,.ending-text,#detail-desc,.story-desc,.daily-txt p,#archive-sub,textarea,input,.choice,.choice-list';
  const RX = /[\u2190-\u21FF\u2300-\u23FF\u25A0-\u27BF\u2900-\u297F\u2B00-\u2BFF\u2139\u2328]|[\uD83C-\uD83E][\uDC00-\uDFFF]\uFE0F?|[\uD83C-\uD83E][\uDC00-\uDFFF]/g;

  function skipped(node) {
    let el = node.parentElement;
    while (el && el !== document.body) {
      if (el.matches && el.matches(SKIP)) return true;
      el = el.parentElement;
    }
    return false;
  }

  function fixNode(node) {
    const t = node.nodeValue;
    if (!t || !RX.test(t)) { RX.lastIndex = 0; return; }
    RX.lastIndex = 0;
    if (skipped(node)) return;
    const frag = document.createDocumentFragment();
    let last = 0, m;
    RX.lastIndex = 0;
    while ((m = RX.exec(t))) {
      const html = window.Icon.inText(m[0]);
      if (html === m[0]) continue; // إيموجي مش في خريطة الواجهة: سيبيه زي ما هو
      if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      const span = document.createElement('span');
      span.className = 'i-wrap';
      span.innerHTML = html;
      frag.appendChild(span);
      last = m.index + m[0].length;
    }
    if (last === 0) return;
    if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    if (node.parentNode) node.parentNode.replaceChild(frag, node);
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { fixNode(root); return; }
    if (root.nodeType !== 1) return;
    if (root.tagName === 'SCRIPT' || root.tagName === 'STYLE' || root.tagName === 'svg') return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const list = [];
    let n;
    while ((n = tw.nextNode())) list.push(n);
    list.forEach(fixNode);
  }

  function boot() {
    window.Icon.sweep(document);
    walk(document.body);
    const mo = new MutationObserver(muts => {
      muts.forEach(mu => {
        if (mu.type === 'characterData') { fixNode(mu.target); return; }
        mu.addedNodes.forEach(nd => walk(nd));
      });
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* مقاسات الأيقونات: حد أدنى مقروء، ومفيش أيقونة بتتضخم لمقاس الصفحة */
(function(){try{var st=document.createElement('style');st.textContent="svg.i,svg.ic{width:1.2em;height:1.2em;min-width:16px;min-height:16px;vertical-align:-.18em}.i-wrap{display:inline-flex;align-items:center;justify-content:center;line-height:1}.story-cover .i-wrap svg,.story-cover svg.i,.daily-emoji .i-wrap svg{width:44px;height:44px;min-width:44px;min-height:44px}button svg.i,button svg.ic,.btn svg.i,.btn svg.ic,[role=button] svg.i,.story-card svg.i,.story-card svg.ic{width:20px;height:20px;min-width:20px;min-height:20px}h1 svg.i,h1 svg.ic{width:24px;height:24px;min-width:24px;min-height:24px}";document.head.appendChild(st);}catch(e){}})();

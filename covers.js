/* أغلفة مرسومة بالكود (SVG) لكل قصة — خفيفة، بدون صور خارجية */
(function () {
  'use strict';
  const V = 'viewBox="0 0 400 110" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"';
  const stars = (pts, c) => pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2] || 1}" fill="${c || '#f5ead6'}" opacity="${p[3] || .55}"/>`).join('');
  const C = {};

  /* 1) كنز الفرعون — أهرامات وقمر */
  C['pharaoh-tomb'] = `<svg ${V}>
    <defs><linearGradient id="pSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16283a"/><stop offset="1" stop-color="#0a1118"/></linearGradient>
    <linearGradient id="pSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2c1c"/><stop offset="1" stop-color="#1a1208"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#pSky)"/>
    ${stars([[30,18,1.2],[70,32,1],[120,14,1.4],[300,20,1.1],[350,30,1],[380,12,1.3],[250,40,1]])}
    <circle cx="322" cy="30" r="17" fill="#f2e3b6" opacity=".92"/>
    <circle cx="316" cy="26" r="15" fill="#16283a" opacity=".55"/>
    <path d="M40 92 L120 26 L200 92 Z" fill="#241a10"/>
    <path d="M150 92 L230 38 L310 92 Z" fill="#1b130b"/>
    <path d="M270 92 L340 52 L400 92 Z" fill="#140e08"/>
    <path d="M0 88 Q100 74 200 86 T400 80 L400 110 L0 110 Z" fill="url(#pSand)"/>
    <path d="M0 96 Q120 88 240 96 T400 92" stroke="#5a4326" stroke-width="1" fill="none" opacity=".5"/>
  </svg>`;

  /* 2) سفينة الضباب — سفينة في الضباب */
  C['fog-ship'] = `<svg ${V}>
    <defs><linearGradient id="fSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#243a42"/><stop offset="1" stop-color="#0a1114"/></linearGradient>
    <linearGradient id="fSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2f36"/><stop offset="1" stop-color="#08100f"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#fSky)"/>
    <circle cx="316" cy="26" r="20" fill="#dbe6dd" opacity=".18"/>
    <circle cx="316" cy="26" r="10" fill="#eef4ec" opacity=".8"/>
    <rect x="0" y="84" width="400" height="26" fill="url(#fSea)"/>
    <g fill="#050a0b">
      <rect x="150" y="22" width="7" height="62"/>
      <rect x="196" y="30" width="16" height="30" rx="3"/>
      <rect x="199" y="20" width="10" height="12"/>
      <path d="M104 84 L292 84 L268 100 L126 100 Z"/>
      <rect x="142" y="60" width="76" height="12" rx="2"/>
    </g>
    <g fill="#0b1416" stroke="#3d565a" stroke-width="1" opacity=".9">
      <rect x="158" y="46" width="12" height="9" rx="1"/>
      <rect x="176" y="46" width="12" height="9" rx="1"/>
      <rect x="194" y="46" width="12" height="9" rx="1"/>
      <rect x="212" y="46" width="12" height="9" rx="1"/>
    </g>
    <circle cx="164" cy="50" r="1.6" fill="#e8b34b"/><circle cx="182" cy="50" r="1.6" fill="#e8b34b"/>
    <circle cx="200" cy="50" r="1.6" fill="#e8b34b"/><circle cx="218" cy="50" r="1.6" fill="#e8b34b"/>
    <ellipse cx="200" cy="74" rx="132" ry="10" fill="#cfe0d8" opacity=".16"/>
    <ellipse cx="126" cy="92" rx="104" ry="8" fill="#cfe0d8" opacity=".12"/>
    <ellipse cx="300" cy="62" rx="96" ry="7" fill="#cfe0d8" opacity=".1"/>
    <path d="M0 100 H400" stroke="#20343a" stroke-width="2"/>
  </svg>`;

  /* 3) آخر حارس — سور المدينة والمشعل */
  C['last-guard'] = `<svg ${V}>
    <defs><linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2038"/><stop offset="1" stop-color="#0b0b14"/></linearGradient>
    <radialGradient id="gFire" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffc06a" stop-opacity=".9"/><stop offset="1" stop-color="#ffc06a" stop-opacity="0"/></radialGradient>
    <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a4c"/><stop offset="1" stop-color="#191a26"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#gSky)"/>
    ${stars([[40,20,1],[90,12,1.2],[150,24,1],[250,16,1.1],[330,22,1.2],[380,34,1]])}
    <circle cx="300" cy="42" r="46" fill="url(#gFire)"/>
    <rect x="0" y="60" width="400" height="50" fill="url(#gWall)"/>
    ${[0,44,88,132,176,220,264,308,352].map(x => `<rect x="${x}" y="52" width="26" height="12" rx="1" fill="#3f4054"/>`).join('')}
    <rect x="284" y="20" width="32" height="52" fill="#2b2c3d"/>
    <rect x="280" y="14" width="40" height="9" rx="1" fill="#4a4b62"/>
    <path d="M300 14 q-7 -12 0 -18 q7 9 0 18" fill="#ffc46e"/>
    <rect x="0" y="86" width="400" height="4" fill="#0e0e18" opacity=".7"/>
    <path d="M120 60 v26 M180 60 v26 M240 60 v26" stroke="#15161f" stroke-width="2" opacity=".8"/>
  </svg>`;

  /* 4) قطار الليل — نفق وقضبان */
  C['night-train'] = `<svg ${V}>
    <defs><radialGradient id="tGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff0c0" stop-opacity=".98"/><stop offset=".45" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    <linearGradient id="tWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1016"/><stop offset="1" stop-color="#04070a"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#tWall)"/>
    <path d="M0 0 H400 V110 H0 Z" fill="#0a0d12"/>
    <path d="M0 0 L150 0 Q200 46 250 0 L400 0 L400 110 L0 110 Z" fill="#0d1117"/>
    <path d="M0 110 L150 0 M400 110 L250 0" stroke="#232a33" stroke-width="2" opacity=".8"/>
    <ellipse cx="200" cy="62" rx="46" ry="34" fill="url(#tGlow)"/>
    <circle cx="200" cy="62" r="9" fill="#fff4d0"/>
    <path d="M40 110 L196 64" stroke="#4a5462" stroke-width="3.5"/>
    <path d="M360 110 L204 64" stroke="#4a5462" stroke-width="3.5"/>
    <path d="M40 110 L196 64" stroke="#7d8a99" stroke-width="1" opacity=".8"/>
    <path d="M360 110 L204 64" stroke="#7d8a99" stroke-width="1" opacity=".8"/>
    ${[0,1,2,3,4,5].map(i => { const t = i/6; const y = 110 - t*46; const half = 160*(1-t)+20; return `<path d="M${200-half} ${y} H${200+half}" stroke="#3a414d" stroke-width="${1.6}" opacity="${.55 - t*.3}"/>`; }).join('')}
    <circle cx="300" cy="34" r="4" fill="#e05555"/>
    <circle cx="300" cy="34" r="8" fill="#e05555" opacity=".18"/>
  </svg>`;

  /* 5) مدينة الرمل — كثبان ومئذنة مدفونة */
  C['sand-city'] = `<svg ${V}>
    <defs><linearGradient id="sSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a2f36"/><stop offset=".55" stop-color="#a05a34"/><stop offset="1" stop-color="#d9a05c"/></linearGradient>
    <linearGradient id="sDune" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99456"/><stop offset="1" stop-color="#7a5228"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#sSky)"/>
    <circle cx="110" cy="46" r="26" fill="#f6d79a" opacity=".8"/>
    <path d="M0 78 Q90 58 180 74 T400 66 L400 110 L0 110 Z" fill="url(#sDune)"/>
    <path d="M0 92 Q120 78 240 92 T400 86 L400 110 L0 110 Z" fill="#8a5f30"/>
    <g fill="#5b3c1e">
      <rect x="250" y="44" width="12" height="40"/>
      <rect x="246" y="38" width="20" height="7"/>
      <path d="M252 38 q4 -10 8 0 z"/>
      <path d="M276 58 a14 14 0 0 1 28 0 z"/>
      <rect x="286" y="58" width="8" height="22"/>
      <path d="M310 66 a10 10 0 0 1 20 0 z"/>
    </g>
    <path d="M0 100 Q140 88 280 100 T400 96" stroke="#6d4a24" stroke-width="1" fill="none" opacity=".6"/>
  </svg>`;

  /* 6) رسالة من الأندلس — قوس وكتاب */
  C['andalus-letter'] = `<svg ${V}>
    <defs><linearGradient id="aSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1e33"/><stop offset="1" stop-color="#120c17"/></linearGradient>
    <linearGradient id="aGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8b34b"/><stop offset="1" stop-color="#a3752a"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#aSky)"/>
    ${stars([[60,18,1],[120,30,1.1],[330,16,1],[370,28,1.2],[250,14,1]])}
    <path d="M318 24 a12 12 0 1 0 6 22 a10 10 0 1 1 -6 -22" fill="#f0dfb4" opacity=".9"/>
    <path d="M96 104 V58 a52 52 0 0 1 104 0 V104" fill="none" stroke="url(#aGold)" stroke-width="4" opacity=".9"/>
    <path d="M112 104 V60 a36 36 0 0 1 72 0 V104" fill="#1a1220" stroke="#7a5a26" stroke-width="1.5"/>
    <rect x="168" y="72" width="44" height="26" rx="2" fill="#e8dcc0" opacity=".92"/>
    <path d="M190 72 V98" stroke="#a08a5e" stroke-width="1"/>
    <path d="M176 80 h10 M176 86 h10 M194 80 h10 M194 86 h10" stroke="#8a7346" stroke-width="1.4"/>
    <path d="M0 104 H400" stroke="#241a2c" stroke-width="3"/>
  </svg>`;

  /* 7) ليلة في المتحف — أعمدة وقناع وكاميرا */
  C['museum-night'] = `<svg ${V}>
    <defs><linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2c3c"/><stop offset="1" stop-color="#060b11"/></linearGradient>
    <linearGradient id="mMask" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6da8c"/><stop offset="1" stop-color="#b0822f"/></linearGradient>
    <linearGradient id="mCase" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16242f"/><stop offset="1" stop-color="#0a1119"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#mSky)"/>
    ${stars([[40,16,1],[100,26,1.1],[340,20,1],[300,34,1]])}
    ${[36,86,314,364].map(x => `<rect x="${x}" y="24" width="20" height="72" fill="#1b2937"/><rect x="${x-5}" y="16" width="30" height="9" fill="#233343"/>`).join('')}
    <rect x="0" y="94" width="400" height="16" fill="#0c141c"/>
    <rect x="142" y="18" width="116" height="78" rx="4" fill="url(#mCase)" stroke="#2b3d4d" stroke-width="1.5"/>
    <path d="M200 30 q-16 0 -18 12 q-2 10 4 14 q-8 4 -6 16 q2 12 20 12 q18 0 20 -12 q2 -12 -6 -16 q6 -4 4 -14 q-2 -12 -18 -12 z" fill="url(#mMask)"/>
    <path d="M182 30 q18 -10 36 0 l-4 8 q-14 -6 -28 0 z" fill="#1d2c3c" opacity=".55"/>
    <path d="M186 50 h10 M204 50 h10" stroke="#2a1e08" stroke-width="3" stroke-linecap="round"/>
    <path d="M200 54 v10" stroke="#8a6a24" stroke-width="1.6"/>
    <path d="M193 76 q7 5 14 0" stroke="#2a1e08" stroke-width="2.4" fill="none"/>
    <path d="M192 88 h16" stroke="#8a6a24" stroke-width="2"/>
    <rect x="140" y="8" width="30" height="12" rx="3" fill="#1b2937"/>
    <circle cx="164" cy="14" r="2.6" fill="#e05555"/>
    <path d="M164 14 L214 40" stroke="#e05555" stroke-width="1" opacity=".3"/>
  </svg>`;

  /* 8) الملف 23 — مكتب محقق وماكينة طباعة */
  C['case-23'] = `<svg ${V}>
    <defs><linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#233330"/><stop offset="1" stop-color="#070d0c"/></linearGradient>
    <linearGradient id="cLamp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".62"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="0"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#cSky)"/>
    <path d="M0 92 H400 V110 H0 Z" fill="#0a1211"/>
    <path d="M234 14 L182 92 L326 92 Z" fill="url(#cLamp)"/>
    <rect x="226" y="6" width="28" height="10" rx="4" fill="#33463f"/>
    <rect x="238" y="0" width="3" height="8" fill="#33463f"/>
    <g fill="#15211e">
      <rect x="192" y="60" width="100" height="32" rx="3"/>
      <rect x="202" y="48" width="80" height="13" rx="3"/>
      <rect x="212" y="38" width="60" height="11" rx="3"/>
    </g>
    <g stroke="#4b6a5f" stroke-width="2"><path d="M206 68 h70"/><path d="M206 76 h58"/></g>
    <rect x="248" y="66" width="22" height="24" rx="2" fill="#f0d089"/>
    <text x="259" y="83" font-size="13" text-anchor="middle" fill="#1a2a24" font-family="Cairo,sans-serif" font-weight="700">23</text>
    <g opacity=".95">
      <rect x="42" y="70" width="46" height="28" rx="2" fill="#e6dcc2"/>
      <rect x="49" y="77" width="32" height="2" fill="#9c8a63"/>
      <rect x="49" y="83" width="24" height="2" fill="#9c8a63"/>
      <rect x="49" y="89" width="28" height="2" fill="#9c8a63"/>
    </g>
    <path d="M100 92 q12 -24 0 -36 q-9 -11 2 -20" stroke="#a8c2b6" stroke-width="1.8" fill="none" opacity=".55"/>
    <circle cx="334" cy="22" r="3" fill="#e05555"/>
  </svg>`;

  /* 9) الإشارة الأخيرة — طبق ومدار */
  C['last-signal'] = `<svg ${V}>
    <defs><linearGradient id="iSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1a2b"/><stop offset="1" stop-color="#04080d"/></linearGradient>
    <radialGradient id="iGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7fd3ff" stop-opacity=".55"/><stop offset="1" stop-color="#7fd3ff" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="110" fill="url(#iSky)"/>
    ${stars([[30,20,1],[70,34,1.1],[140,16,1],[240,24,1.2],[300,14,1],[360,30,1.1],[196,10,1]])}
    <circle cx="300" cy="40" r="30" fill="url(#iGlow)"/>
    <g transform="translate(300 40)">
      <circle r="4" fill="#bfe9ff"/>
      <circle r="10" fill="none" stroke="#7fd3ff" stroke-width="1.2" opacity=".8"/>
      <circle r="17" fill="none" stroke="#7fd3ff" stroke-width="1" opacity=".45"/>
      <circle r="25" fill="none" stroke="#7fd3ff" stroke-width=".8" opacity=".22"/>
    </g>
    <path d="M0 84 Q90 74 180 84 T400 78 L400 110 L0 110 Z" fill="#1a2430"/>
    <path d="M0 94 Q120 86 240 94 T400 90 L400 110 L0 110 Z" fill="#0f1720"/>
    <g stroke="#3d5566" stroke-width="2" fill="none">
      <path d="M110 84 L110 62"/>
      <path d="M96 60 Q110 40 124 60"/>
      <path d="M110 52 L110 40"/>
    </g>
    <path d="M124 58 L132 50" stroke="#e8b34b" stroke-width="1.4"/>
    <rect x="104" y="84" width="14" height="6" rx="1" fill="#3d5566"/>
    <circle cx="110" cy="38" r="1.8" fill="#e05555"/>
    <g fill="#26343f"><rect x="196" y="70" width="52" height="20" rx="2"/><rect x="204" y="62" width="36" height="8" rx="1"/></g>
    <rect x="212" y="76" width="8" height="8" fill="#e8b34b" opacity=".8"/>
  </svg>`;

  /* 10) قافلة الملح — غروب في الصحراء الكبرى وقافلة على حرف الكثيب */
  const camelAt = (x, y, sc, c) => `<g transform="translate(${x} ${y}) scale(${sc})" fill="${c}">
      <ellipse cx="0" cy="0" rx="9" ry="4.2"/>
      <path d="M-4 -3 q4 -5.5 8 0 z"/>
      <rect x="-7.6" y="2" width="1.5" height="8.5"/>
      <rect x="-2" y="2" width="1.5" height="8.5"/>
      <rect x="3.4" y="2" width="1.5" height="8.5"/>
      <path d="M7.6 -2 q4 -1 5 -8.5 h2 q-1 8.5 -4 10.5 z"/>
      <circle cx="14.6" cy="-11" r="2.1"/>
    </g>`;
  C['salt-caravan'] = `<svg ${V}>
    <defs><linearGradient id="sSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d1f0c"/><stop offset=".55" stop-color="#8a4a1c"/><stop offset="1" stop-color="#d08a3a"/></linearGradient>
    <radialGradient id="sSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd98a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="110" fill="url(#sSky)"/>
    ${stars([[36,14,1],[92,24,1.1],[160,12,1],[228,20,1.2],[352,16,1]])}
    <circle cx="296" cy="66" r="46" fill="url(#sSun)"/>
    <circle cx="296" cy="66" r="22" fill="#ffcf78" opacity=".92"/>
    <path d="M0 70 Q70 52 150 68 T300 62 T400 70 L400 110 L0 110 Z" fill="#6b3a16"/>
    <path d="M0 80 Q90 66 190 80 T400 76 L400 110 L0 110 Z" fill="#43230d"/>
    <path d="M0 92 Q120 82 250 94 T400 90 L400 110 L0 110 Z" fill="#26140a"/>
    <g opacity=".96">
      ${camelAt(78, 84, .82, '#120a04')}
      ${camelAt(120, 86, .74, '#120a04')}
      ${camelAt(158, 87, .68, '#140b04')}
      ${camelAt(192, 88, .62, '#150c05')}
      ${camelAt(222, 89, .56, '#160c05')}
    </g>
    <g fill="#120a04">
      <circle cx="52" cy="76" r="2.2"/>
      <rect x="51" y="78" width="2" height="8"/>
      <path d="M53 80 L60 72" stroke="#120a04" stroke-width="1.4"/>
    </g>
    <path d="M0 100 Q100 94 210 100 T400 97" stroke="#5a3418" stroke-width="1" fill="none" opacity=".45"/>
  </svg>`;

  /* 12) منارة رأس الغراب — منارة في عاصفة */
  C['lighthouse-storm'] = `<svg ${V}>
    <defs><linearGradient id="lSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16293c"/><stop offset="1" stop-color="#070d14"/></linearGradient>
    <linearGradient id="lSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b3448"/><stop offset="1" stop-color="#050b10"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#lSky)"/>
    ${stars([[40,20,1.1],[90,34,1],[140,16,1.2],[250,22,1],[330,14,1.1],[370,32,1]])}
    <rect x="0" y="82" width="400" height="28" fill="url(#lSea)"/>
    <path d="M0 84 Q60 78 120 84 T240 82 T400 86 L400 92 L0 92 Z" fill="#0b1a24" opacity=".8"/>
    <path d="M196 84 L204 34 L216 34 L224 84 Z" fill="#2b3a44"/>
    <path d="M198 66 L222 66 L220 60 L200 60 Z" fill="#3a4b56"/>
    <rect x="200" y="28" width="20" height="8" rx="2" fill="#e8b34b"/>
    <path d="M220 30 L300 12 L300 46 Z" fill="#f2d489" opacity=".22"/>
    <path d="M200 30 L120 12 L120 46 Z" fill="#f2d489" opacity=".12"/>
    <circle cx="210" cy="32" r="4" fill="#fff3c9"/>
    <path d="M0 100 Q80 94 160 100 T320 98 T400 102" stroke="#3d6d86" stroke-width="1" fill="none" opacity=".5"/>
  </svg>`;

  /* 13) طبيب الحجر — حارة ومصباح وبرميل ماء */
  C['cholera-doctor'] = `<svg ${V}>
    <defs><linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3a3a"/><stop offset="1" stop-color="#070f10"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#cSky)"/>
    ${stars([[40,18,1.1],[120,12,1],[300,16,1.2],[360,28,1]])}
    <path d="M0 110 L0 52 L70 44 L70 110 Z" fill="#0d1a1c"/>
    <path d="M400 110 L400 46 L330 38 L330 110 Z" fill="#0b1618"/>
    <path d="M70 110 L70 60 L330 60 L330 110 Z" fill="#0a1416"/>
    <rect x="186" y="24" width="3" height="26" fill="#2b3a3c"/>
    <circle cx="187" cy="22" r="6" fill="#f2d489" opacity=".85"/>
    <circle cx="187" cy="22" r="13" fill="#f2d489" opacity=".16"/>
    <rect x="150" y="70" width="34" height="40" rx="4" fill="#1b2b2e" stroke="#3a5558" stroke-width="1.5"/>
    <rect x="150" y="78" width="34" height="4" fill="#3a5558"/>
    <path d="M167 64 L167 70" stroke="#3a5558" stroke-width="2"/>
    <rect x="216" y="76" width="40" height="34" rx="4" fill="#17262a" stroke="#2f4a4d" stroke-width="1.5"/>
    <ellipse cx="236" cy="76" rx="20" ry="4" fill="#22403f"/>
    <path d="M236 84 q6 8 0 14 q-6 -6 0 -14" fill="#5aa9e6" opacity=".8"/>
    <path d="M0 104 Q100 98 200 104 T400 100" stroke="#1e3a3a" stroke-width="1" fill="none" opacity=".7"/>
  </svg>`;

  /* 14) دوري الأحياء — ملعب ترابي وكأس */
  C['neighborhood-cup'] = `<svg ${V}>
    <defs><linearGradient id="kSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f3a24"/><stop offset="1" stop-color="#070f09"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#kSky)"/>
    ${stars([[60,16,1],[140,10,1.1],[300,18,1],[360,26,1]])}
    <rect x="0" y="72" width="400" height="38" fill="#14240f"/>
    <path d="M0 72 Q100 66 200 72 T400 68" stroke="#2c4a24" stroke-width="1" fill="none" opacity=".8"/>
    <rect x="150" y="52" width="100" height="4" rx="2" fill="#cfd8c4" opacity=".35"/>
    <rect x="150" y="52" width="4" height="22" fill="#cfd8c4" opacity=".35"/>
    <rect x="246" y="52" width="4" height="22" fill="#cfd8c4" opacity=".35"/>
    <circle cx="200" cy="86" r="9" fill="#f3f1e6"/>
    <path d="M200 77 l4 6 -4 6 -4 -6 z" fill="#1f3a24"/>
    <path d="M191 86 l6 3 6 -3" stroke="#1f3a24" stroke-width="1.2" fill="none"/>
    <path d="M209 86 l-6 3 -6 -3" stroke="#1f3a24" stroke-width="1.2" fill="none"/>
    <g fill="#0f1a0b"><rect x="24" y="40" width="8" height="32"/><rect x="368" y="44" width="8" height="28"/></g>
    <g fill="#e8b34b" opacity=".85"><circle cx="28" cy="38" r="6"/><circle cx="372" cy="42" r="5"/></g>
  </svg>`;

  /* 18) دكان الأمنيات — دكان في زقاق، وبرطمانات على الرفوف */
  C['wishshop'] = `<svg ${V}>
    <defs><linearGradient id="wSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1f3a"/><stop offset="1" stop-color="#0a0710"/></linearGradient>
    <radialGradient id="wGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="110" fill="url(#wSky)"/>
    ${stars([[34,18,1],[86,30,1.1],[132,12,1],[256,20,1.2],[330,14,1],[382,28,1.1]])}
    <circle cx="200" cy="56" r="76" fill="url(#wGlow)"/>
    <rect x="148" y="24" width="104" height="78" rx="7" fill="#160f22" stroke="#4a3558" stroke-width="1.6"/>
    <rect x="158" y="34" width="84" height="58" rx="3" fill="#0d0916"/>
    <path d="M158 52 H242 M158 70 H242" stroke="#4a3558" stroke-width="1.3"/>
    <g fill="#c9a2e8" opacity=".85"><rect x="166" y="41" width="8" height="11" rx="3"/><rect x="180" y="43" width="7" height="9" rx="3"/><rect x="194" y="40" width="9" height="12" rx="3"/><rect x="210" y="44" width="7" height="8" rx="3"/><rect x="224" y="42" width="8" height="10" rx="3"/></g>
    <g fill="#e8b34b" opacity=".8"><rect x="168" y="59" width="7" height="11" rx="3"/><rect x="184" y="61" width="8" height="9" rx="3"/><rect x="200" y="58" width="7" height="12" rx="3"/><rect x="218" y="60" width="8" height="10" rx="3"/></g>
    <g fill="#7fd8c0" opacity=".7"><rect x="174" y="77" width="8" height="9" rx="3"/><rect x="198" y="76" width="9" height="10" rx="3"/><rect x="220" y="78" width="7" height="8" rx="3"/></g>
    <path d="M200 0 V13" stroke="#4a3558" stroke-width="1.3"/>
    <circle cx="200" cy="20" r="6" fill="#ffcf7a"/><circle cx="200" cy="20" r="15" fill="url(#wGlow)"/>
    <path d="M0 102 H400" stroke="#241a30" stroke-width="2"/>
  </svg>`;

  /* 19) سوق السمك قبل الفجر — لمبات معلّقة وصناديق على البلاط */
  C['fishmarket'] = `<svg ${V}>
    <defs><linearGradient id="fsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12303a"/><stop offset="1" stop-color="#050d10"/></linearGradient>
    <radialGradient id="fsLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="110" fill="url(#fsSky)"/>
    <path d="M0 16 Q200 36 400 14" stroke="#2c4a52" stroke-width="1.2" fill="none"/>
    <g><circle cx="92" cy="27" r="20" fill="url(#fsLamp)"/><circle cx="92" cy="27" r="4.4" fill="#ffd27a"/>
       <circle cx="200" cy="31" r="24" fill="url(#fsLamp)"/><circle cx="200" cy="31" r="5" fill="#ffd27a"/>
       <circle cx="308" cy="26" r="20" fill="url(#fsLamp)"/><circle cx="308" cy="26" r="4.4" fill="#ffd27a"/></g>
    <g fill="#0c1a1f" stroke="#2c4a52" stroke-width="1.2">
      <rect x="36" y="64" width="86" height="36" rx="3"/>
      <rect x="140" y="72" width="72" height="28" rx="3"/>
      <rect x="230" y="62" width="94" height="38" rx="3"/>
    </g>
    <path d="M36 76 H122 M140 82 H212 M230 74 H324" stroke="#2c4a52" stroke-width="1" opacity=".7"/>
    <g fill="#8fb8c4" opacity=".9"><path d="M262 48 q17 -11 32 0 q-15 11 -32 0 Z"/><path d="M294 48 l11 -8 v16 Z"/></g>
    <g fill="#cfe6ea" opacity=".55"><circle cx="176" cy="66" r="1.5"/><circle cx="190" cy="68" r="1.2"/><circle cx="206" cy="65" r="1.4"/></g>
    <path d="M0 102 H400" stroke="#1b333a" stroke-width="2"/>
  </svg>`;

  /* 20) ميكروباص الساعة 8 — شارع القاهرة ليلًا */
  C['microbus'] = `<svg ${V}>
    <defs><linearGradient id="mbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2230"/><stop offset="1" stop-color="#080b11"/></linearGradient>
    <linearGradient id="mbBeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".5"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#mbSky)"/>
    <g fill="#0d1219"><rect x="10" y="30" width="60" height="54"/><rect x="82" y="18" width="46" height="66"/><rect x="290" y="26" width="52" height="58"/><rect x="352" y="38" width="42" height="46"/></g>
    <g fill="#e8b34b" opacity=".5"><rect x="20" y="40" width="7" height="9"/><rect x="34" y="40" width="7" height="9"/><rect x="94" y="30" width="7" height="9"/><rect x="110" y="30" width="7" height="9"/><rect x="300" y="36" width="7" height="9"/><rect x="316" y="36" width="7" height="9"/><rect x="362" y="48" width="7" height="9"/></g>
    <path d="M0 84 H400" stroke="#20262f" stroke-width="2"/>
    <g fill="#151d26" stroke="#3a4a5a" stroke-width="1.4"><path d="M120 84 L128 52 H232 L246 84 Z"/><rect x="246" y="60" width="44" height="24" rx="4"/></g>
    <g fill="#8fb6d6" opacity=".8"><rect x="132" y="58" width="30" height="14" rx="2"/><rect x="168" y="58" width="30" height="14" rx="2"/><rect x="204" y="58" width="22" height="14" rx="2"/></g>
    <path d="M290 72 L400 60 V88 L290 80 Z" fill="url(#mbBeam)"/>
    <circle cx="126" cy="86" r="6" fill="#0a0d12" stroke="#3a4a5a"/><circle cx="272" cy="86" r="6" fill="#0a0d12" stroke="#3a4a5a"/>
  </svg>`;

  /* 21) وصية العمّة — بيت العيلة قبل ما يتهدّ */
  C['wasseyah'] = `<svg ${V}>
    <defs><linearGradient id="wsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2418"/><stop offset="1" stop-color="#0c0a07"/></linearGradient>
    <radialGradient id="wsWin" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".45"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="110" fill="url(#wsSky)"/>
    <rect x="248" y="16" width="112" height="64" rx="4" fill="#0a0806" stroke="#4a3c26" stroke-width="1.6"/>
    <circle cx="304" cy="48" r="58" fill="url(#wsWin)"/>
    <path d="M304 16 V80 M248 48 H360" stroke="#4a3c26" stroke-width="1.4"/>
    <path d="M0 96 H400" stroke="#241d12" stroke-width="2"/>
    <path d="M60 96 H230 L212 82 H78 Z" fill="#1a140c"/>
    <g><rect x="118" y="58" width="54" height="26" rx="2" fill="#e8dcc0" transform="rotate(-6 145 71)"/>
       <path d="M120 72 L172 64" stroke="#c9b48c" stroke-width="1"/>
       <circle cx="145" cy="72" r="4" fill="#a8402f"/></g>
    <g><rect x="76" y="62" width="8" height="20" rx="2" fill="#e8dcc0"/><path d="M80 62 q-7 -12 0 -14 q7 2 0 14" fill="#ffcf7a"/><circle cx="80" cy="52" r="16" fill="url(#wsWin)"/></g>
  </svg>`;

  /* 22) الخزنة — باب خزنة حديد في حيطة قديمة */
  C['khazna'] = `<svg ${V}>
    <defs><linearGradient id="khWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232a34"/><stop offset="1" stop-color="#0a0d12"/></linearGradient>
    <radialGradient id="khLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".4"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="110" fill="url(#khWall)"/>
    <g stroke="#2f3946" stroke-width="1" opacity=".45"><path d="M0 26 H400 M0 56 H400 M0 86 H400"/><path d="M60 0 V110 M140 0 V110 M260 0 V110 M340 0 V110"/></g>
    <circle cx="200" cy="28" r="34" fill="url(#khLamp)"/>
    <path d="M200 0 V16" stroke="#3a4552" stroke-width="1.4"/>
    <circle cx="200" cy="21" r="5" fill="#ffd27a"/>
    <circle cx="200" cy="66" r="29" fill="#161c24" stroke="#5a6a7a" stroke-width="2.2"/>
    <circle cx="200" cy="66" r="19" fill="none" stroke="#46525f" stroke-width="1.3"/>
    <g stroke="#7d8fa0" stroke-width="2.2" stroke-linecap="round"><path d="M200 47 V85"/><path d="M181 66 H219"/><path d="M187 53 L213 79"/></g>
    <circle cx="200" cy="66" r="4.2" fill="#e8b34b"/>
    <path d="M0 101 H400" stroke="#161c24" stroke-width="2"/>
  </svg>`;

  /* غلاف ليلة الامتحان — مكتب بالليل، ورقة، ولمبة، وشباك الفجر */
  C['emtehan'] = `<svg ${V}>
    <defs><linearGradient id="emRoom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241c2e"/><stop offset="1" stop-color="#0b0a12"/></linearGradient>
    <radialGradient id="emLamp" cx=".5" cy=".18" r=".82"><stop offset="0" stop-color="#ffd27a" stop-opacity=".42"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    <linearGradient id="emDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3a5a"/><stop offset="1" stop-color="#e8a86b"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#emRoom)"/>
    <rect x="104" y="14" width="78" height="50" rx="3" fill="url(#emDawn)" opacity=".85"/>
    <path d="M143 14 V64 M104 39 H182" stroke="#0b0a12" stroke-width="3" opacity=".8"/>
    <circle cx="167" cy="27" r="6" fill="#ffe6b8" opacity=".5"/>
    <path d="M300 6 L264 76 L352 76 Z" fill="url(#emLamp)"/>
    <path d="M291 3 h20 l-4 10 h-12 z" fill="#3a3145"/>
    <circle cx="301" cy="15" r="4" fill="#ffd27a"/>
    <path d="M0 78 H400 V110 H0 Z" fill="#17121d"/>
    <path d="M0 78 H400" stroke="#4a3f56" stroke-width="1.4"/>
    <g><rect x="66" y="72" width="46" height="6" rx="1.5" fill="#5a4a6a"/><rect x="70" y="66" width="38" height="6" rx="1.5" fill="#6b5a7a"/><rect x="74" y="60" width="30" height="6" rx="1.5" fill="#4d3f5c"/></g>
    <g transform="rotate(-6 196 82)"><rect x="160" y="64" width="74" height="30" rx="2" fill="#efe6d2" opacity=".94"/><g stroke="#b9ab8e" stroke-width="1"><path d="M168 72 H222 M168 78 H216 M168 84 H206"/></g></g>
    <g transform="rotate(5 246 84)"><rect x="222" y="68" width="62" height="26" rx="2" fill="#e3d8c2" opacity=".85"/><g stroke="#b9ab8e" stroke-width="1"><path d="M229 76 H276 M229 82 H268"/></g></g>
    <g transform="rotate(-16 300 88)"><rect x="286" y="86" width="32" height="4" rx="2" fill="#e8b34b"/><path d="M318 86 h6 l-6 4 z" fill="#e8b34b"/></g>
  </svg>`;

  /* غلاف ليلة الفرح — بلكونة بالليل، زينة نور، وسقف مدينة */
  C['farah'] = `<svg ${V}>
    <defs><linearGradient id="frSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1c2e"/><stop offset="1" stop-color="#0d0810"/></linearGradient>
    <radialGradient id="frGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd98a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="110" fill="url(#frSky)"/>
    <circle cx="332" cy="22" r="12" fill="#f2e3b6" opacity=".85"/>
    <path d="M0 76 h30 v-14 h22 v14 h28 v-20 h24 v20 h34 v-10 h24 v10 h40 v-16 h22 v16 h30 v-8 h26 v8 h40 v-12 h20 v12 h30 V110 H0 Z" fill="#170f1a"/>
    <path d="M104 12 Q202 36 300 14" stroke="#3f2c40" stroke-width="1" fill="none"/>
    <g fill="#ffd98a">
      <circle cx="120" cy="17" r="3.2"/><circle cx="150" cy="23" r="3.4"/><circle cx="182" cy="28" r="3.2"/>
      <circle cx="216" cy="29" r="3.4"/><circle cx="250" cy="26" r="3.2"/><circle cx="282" cy="19" r="3.4"/>
    </g>
    <g fill="url(#frGlow)"><circle cx="150" cy="23" r="12"/><circle cx="216" cy="29" r="12"/><circle cx="282" cy="19" r="12"/></g>
    <path d="M0 88 H400" stroke="#4a3550" stroke-width="3"/>
    <g stroke="#3a2a3a" stroke-width="2" opacity=".9">
      <path d="M24 88 V110"/><path d="M72 88 V110"/><path d="M120 88 V110"/><path d="M168 88 V110"/>
      <path d="M216 88 V110"/><path d="M264 88 V110"/><path d="M312 88 V110"/><path d="M360 88 V110"/>
    </g>
    <g fill="none" stroke="#e8b34b" stroke-width="1.6" opacity=".95">
      <path d="M330 86 l-5 -12 h10 z" stroke-linejoin="round"/>
      <path d="M330 86 v10 M324 96 h12"/>
      <path d="M348 86 l-4 -10 h8 z" stroke-linejoin="round"/>
      <path d="M348 86 v10 M343 96 h10"/>
    </g>
  </svg>`;

  /* 23) قاعة 3 — منصة القاضي وميزان وحجرة محكمة */
  C['court'] = `<svg ${V}>
    <defs><linearGradient id="ctBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2530"/><stop offset="1" stop-color="#0b0910"/></linearGradient>
    <linearGradient id="ctWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3524"/><stop offset="1" stop-color="#1d1510"/></linearGradient>
    <linearGradient id="ctGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8b34b" stop-opacity=".22"/><stop offset="1" stop-color="#e8b34b" stop-opacity="0"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#ctBg)"/>
    <path d="M0 0 h400 v54 H0 z" fill="url(#ctGlow)"/>
    <rect x="126" y="6" width="148" height="40" fill="#16202c" opacity=".75"/>
    <g stroke="#33465c" stroke-width="1.4" opacity=".65" fill="none"><path d="M163 6v40M200 6v40M237 6v40M126 26h148"/></g>
    <path d="M0 74 Q200 60 400 74 L400 110 L0 110 Z" fill="url(#ctWood)"/>
    <rect x="146" y="34" width="108" height="30" rx="5" fill="#241a12" stroke="#5a422c" stroke-width="1.4"/>
    <g stroke="#e8b34b" stroke-width="2" fill="none" stroke-linecap="round">
      <path d="M200 44v-16"/><path d="M183 28h34"/>
      <path d="M183 28l-8 10M183 28l8 10M217 28l-8 10M217 28l8 10"/>
    </g>
    <path d="M168 39a7.5 5 0 0 0 15 0z" fill="#e8b34b" opacity=".85"/>
    <path d="M209 39a7.5 5 0 0 0 15 0z" fill="#e8b34b" opacity=".85"/>
    <g stroke="#c9a273" stroke-width="2.6" stroke-linecap="round" opacity=".9">
      <path d="M272 66l14-11"/>
    </g>
    <rect x="262" y="62" width="13" height="9" rx="2.5" transform="rotate(-38 268 66)" fill="#c9a273" opacity=".9"/>
    <path d="M0 96h400v14H0z" fill="#08060b" opacity=".85"/>
    <path d="M22 96h96v14H22zM152 96h96v14h-96zM282 96h96v14h-96z" fill="#120d12" opacity=".9"/>
    <circle cx="70" cy="24" r="1.2" fill="#f5ead6" opacity=".5"/><circle cx="330" cy="18" r="1" fill="#f5ead6" opacity=".45"/>
  </svg>`;

  /* 24) عنبر 7 — ممر مستشفى بالليل وباب مضيء في آخره */
  C['ward7'] = `<svg ${V}>
    <defs><linearGradient id="wdBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2a34"/><stop offset="1" stop-color="#060a0d"/></linearGradient>
    <linearGradient id="wdFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22303a"/><stop offset="1" stop-color="#0a1014"/></linearGradient>
    <linearGradient id="wdDoor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8f4ff" stop-opacity=".85"/><stop offset="1" stop-color="#8fb8e8" stop-opacity=".35"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#wdBg)"/>
    <path d="M0 78 L200 62 L400 78 L400 110 L0 110 Z" fill="url(#wdFloor)"/>
    <path d="M0 0 L150 24 L150 76 L0 96 Z" fill="#16212a" opacity=".9"/>
    <path d="M400 0 L250 24 L250 76 L400 96 Z" fill="#16212a" opacity=".9"/>
    <rect x="176" y="34" width="48" height="42" rx="3" fill="url(#wdDoor)"/>
    <rect x="176" y="34" width="48" height="42" rx="3" fill="none" stroke="#cfe6ff" stroke-width="1.2" opacity=".7"/>
    <path d="M200 34v42" stroke="#0a1014" stroke-width="1.2" opacity=".6"/>
    <g stroke="#2c3f4c" stroke-width="1.4" opacity=".8" fill="none">
      <path d="M60 26v46M96 30v44M132 34v42M268 34v42M304 30v44M340 26v46"/>
    </g>
    <rect x="52" y="46" width="18" height="10" rx="2" fill="#3a4f5e" opacity=".8"/>
    <rect x="88" y="50" width="18" height="10" rx="2" fill="#3a4f5e" opacity=".8"/>
    <rect x="288" y="50" width="18" height="10" rx="2" fill="#3a4f5e" opacity=".8"/>
    <rect x="324" y="46" width="18" height="10" rx="2" fill="#3a4f5e" opacity=".8"/>
    <g stroke="#8fb8e8" stroke-width="1.6" opacity=".55" fill="none"><path d="M200 8v14"/><circle cx="200" cy="6" r="2.6" fill="#cfe6ff" opacity=".9"/></g>
    <path d="M0 78 L200 62 L400 78" stroke="#3a4f5e" stroke-width="1.2" fill="none" opacity=".7"/>
  </svg>`;

  /* غلاف القصة العشوائية */
  C['__random'] = `<svg ${V}>
    <defs><linearGradient id="rBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3a4a"/><stop offset="1" stop-color="#0d1420"/></linearGradient></defs>
    <rect width="400" height="110" fill="url(#rBg)"/>
    ${stars([[60,24,1],[120,40,1.2],[300,30,1],[350,50,1.1],[200,20,1]])}
    <g fill="none" stroke="#e8b34b" stroke-width="3" opacity=".85">
      <rect x="176" y="34" width="48" height="48" rx="10"/>
      <circle cx="188" cy="48" r="3.4" fill="#e8b34b"/><circle cx="212" cy="48" r="3.4" fill="#e8b34b"/>
      <circle cx="188" cy="68" r="3.4" fill="#e8b34b"/><circle cx="212" cy="68" r="3.4" fill="#e8b34b"/>
      <circle cx="200" cy="58" r="3.4" fill="#e8b34b"/>
    </g>
  </svg>`;

  window.IMA_COVERS = C;
  window.IMA_coverArt = function (story) {
    const svg = C[story && story.id];
    if (svg) return svg;
    return '<span>' + ((story && story.cover && story.cover.emoji) || '📖') + '</span>';
  };
})();

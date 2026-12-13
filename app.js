(function () {
  'use strict';

  const WA_NUMBER = '584243023768';
  const BCV_RATE = 938.40;
  const CART_KEY = 'yougurt_cart_v4';

  /* ===== CENTRALIZED MEDIA PATHS (Replace with your real photos in seconds) ===== */
  const PHOTOS = {
    hero: './assets/hero_parfait.webp',
    blankCup: './assets/parfait_blank.webp',
    pistacho: './assets/pistacho_star.webp',
    predilectasPortal: './assets/predilectas_portal.webp',
    scheduleShowcase: './assets/dark_kitchen_real.webp',
    clasico: './assets/combo_clasico.webp',
    bosqueMora: './assets/combo_bosque_mora.webp',
    chocoAlmendra: './assets/combo_choco_almendra.webp',
    brisaParchita: './assets/combo_brisa_parchita.webp',
    manzanaNuez: './assets/combo_manzana_nuez.webp',
    size10: './assets/combo_bosque_mora.webp',
    size14: './assets/combo_clasico.webp',
    size24: './assets/combo_choco_almendra.webp'
  };

  const SIZES = [
    { id: '10oz', label: '10 oz', name: 'Parfait 10 oz', price: 5 },
    { id: '14oz', label: '14 oz', name: 'Parfait 14 oz', price: 6 },
    { id: '24oz', label: '24 oz', name: 'Parfait 24 oz', price: 12 }
  ];

  /* Fixed Melados ONLY (Seasonal flavors hidden per directive #5) */
  const MELADOS = [
    { name: 'Sin melado', color: '#E5DDD6', shine: '#FFFFFF', seeds: false, none: true },
    { name: 'Fresa', color: '#C8194B', shine: '#FF8BA4', seeds: true },
    { name: 'Piña', color: '#E5A00D', shine: '#FDE68A', seeds: false },
    { name: 'Durazno', color: '#EA7324', shine: '#FDBA74', seeds: false },
    { name: 'Mora', color: '#5B1A6E', shine: '#C084FC', seeds: true },
    { name: 'Ciruelas pasas', color: '#4A1228', shine: '#9D4D6B', seeds: false },
    { name: 'Parchita', color: '#D99B06', shine: '#FEF08A', seeds: true }
  ];

  const CEREALS = [
    { name: 'Sin cereal', c1: '#E5DDD6', c2: '#D5CBC2', none: true },
    { name: 'Granola', c1: '#A87439', c2: '#D4A564' },
    { name: 'Zucaritas', c1: '#E0A326', c2: '#F8D479' },
    { name: 'Chocozucaritas', c1: '#4A2511', c2: '#754124' },
    { name: 'Cornflakes', c1: '#D99F38', c2: '#F5CE69' }
  ];

  /* 9 Fruits — Rule: "Uva" CANNOT go alone as the only fruit! */
  const FRUITS = [
    { name: 'Fresa', color: '#DC2626', accent: '#FCA5A5', type: 'strawberry' },
    { name: 'Kiwi', color: '#65A30D', accent: '#D9F99D', type: 'kiwi' },
    { name: 'Durazno', color: '#F97316', accent: '#FED7AA', type: 'peach' },
    { name: 'Uva', color: '#7E22CE', accent: '#D8B4FE', type: 'grape', noAlone: true },
    { name: 'Piña', color: '#EAB308', accent: '#FEF08A', type: 'pineapple' },
    { name: 'Manzana verde', color: '#65A30D', accent: '#ECFCCB', type: 'appleGreen' },
    { name: 'Manzana amarilla', color: '#CA8A04', accent: '#FEF9C3', type: 'appleYellow' },
    { name: 'Manzana roja', color: '#B91C1C', accent: '#FEE2E2', type: 'appleRed' },
    { name: 'Cambur', color: '#FDE047', accent: '#FEF9C3', type: 'banana' }
  ];

  const TOPPINGS = [
    { name: 'Arándanos', price: 1, kind: 'extra', color: '#312E81', accent: '#818CF8', type: 'blueberry' },
    { name: 'Nueces', price: 1, kind: 'extra', color: '#92400E', accent: '#D97706', type: 'walnut' },
    { name: 'Almendras', price: 1, kind: 'extra', color: '#D6B183', accent: '#78350F', type: 'almond' },
    { name: 'Chocolate', price: 1, kind: 'extra', color: '#3E1F14', accent: '#78350F', type: 'chocoDark' },
    { name: 'Chocolate blanco', price: 1, kind: 'extra', color: '#F5ECD7', accent: '#D6C7A9', type: 'chocoWhite' },
    { name: 'Ciruelas pasas', price: 1, kind: 'extra', color: '#3B0D22', accent: '#831843', type: 'prune' },
    { name: 'Crema de pistacho', price: 2, kind: 'premium', color: '#6E8F2C', accent: '#A3C454', type: 'pistachio' }
  ];

  /* Signature Combinations — ONLY "Más vendido" & "Edición Limitada" carry redesigned badges; NO seasonal jams */
  const SIGNATURE_COMBOS = [
    {
      id: 'clasico-yougurt',
      name: 'Clásico Yougurt',
      specialBadge: 'bestseller',
      img: PHOTOS.clasico,
      fruits: ['Fresa', 'Kiwi', 'Durazno'],
      cereal: 'Granola',
      melado: 'Fresa',
      toppings: [],
      desc: 'Fresa, kiwi y durazno recién picados con granola crocante y melado artesanal de fresa.'
    },
    {
      id: 'bosque-mora',
      name: 'Bosque & Mora',
      specialBadge: null,
      img: PHOTOS.bosqueMora,
      fruits: ['Fresa', 'Uva', 'Cambur'],
      cereal: 'Granola',
      melado: 'Mora',
      toppings: ['Arándanos'],
      desc: 'Fresa, uva y cambur con melado de mora, granola dorada y topping de arándanos (+$1).'
    },
    {
      id: 'choco-almendra',
      name: 'Choco Almendra',
      specialBadge: null,
      img: PHOTOS.chocoAlmendra,
      fruits: ['Fresa', 'Cambur'],
      cereal: 'Chocozucaritas',
      melado: 'Sin melado',
      toppings: ['Chocolate', 'Almendras'],
      desc: 'Fresa y cambur con chocozucaritas crujientes, chocolate (+$1) y almendras laminadas (+$1).'
    },
    {
      id: 'brisa-parchita',
      name: 'Brisa de Parchita',
      specialBadge: null,
      img: PHOTOS.brisaParchita,
      fruits: ['Piña', 'Durazno', 'Manzana verde'],
      cereal: 'Granola',
      melado: 'Parchita',
      toppings: [],
      desc: 'Piña jugosa, durazno y manzana verde con granola y melado cítrico de parchita.'
    },
    {
      id: 'manzana-nuez',
      name: 'Manzana & Nuez',
      specialBadge: null,
      img: PHOTOS.manzanaNuez,
      fruits: ['Manzana roja', 'Manzana verde', 'Cambur'],
      cereal: 'Granola',
      melado: 'Durazno',
      toppings: ['Nueces'],
      desc: 'Doble manzana y cambur con granola, melado de durazno y topping de nueces (+$1).'
    },
    {
      id: 'pistacho-reserve',
      name: 'Pistacho Reserve',
      specialBadge: 'limited',
      img: PHOTOS.pistacho,
      fruits: ['Fresa', 'Kiwi'],
      cereal: 'Granola',
      melado: 'Sin melado',
      toppings: ['Almendras', 'Arándanos', 'Crema de pistacho'],
      desc: 'Edición limitada: fresa, kiwi, granola, almendras (+$1), arándanos (+$1) y crema de pistacho (+$2).'
    }
  ];

  function fmtUsd(v) { return '$' + v.toFixed(2).replace('.', ','); }
  function fmtBs(u) { return 'Bs. ' + (u * BCV_RATE).toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function getSizeObj(id) { return SIZES.find(function (s) { return s.id === id; }) || SIZES[1]; }
  function getToppingObj(name) { return TOPPINGS.find(function (t) { return t.name === name; }); }
  function calcToppingsPrice(names) {
    return names.reduce(function (sum, n) {
      const obj = getToppingObj(n);
      return sum + (obj ? obj.price : 0);
    }, 0);
  }

  /* ===== VISUAL MINI-THUMBNAILS (Mykonos-inspired visual ingredient tiles) ===== */
  function thumbMelado(m) {
    if (m.none) {
      return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17" fill="#F5F0EC" stroke="#D6C5CB" stroke-width="2" stroke-dasharray="4 3"/><path d="M16 32 32 16" stroke="#B59FA7" stroke-width="2.2" stroke-linecap="round"/></svg>';
    }
    const dots = m.seeds
      ? '<circle cx="20" cy="26" r="1.4" fill="rgba(22,4,10,0.45)"/><circle cx="27" cy="29" r="1.3" fill="rgba(22,4,10,0.45)"/><circle cx="25" cy="20" r="1.2" fill="rgba(22,4,10,0.40)"/>'
      : '';
    return '<svg viewBox="0 0 48 48" aria-hidden="true">' +
      '<circle cx="24" cy="24" r="18" fill="' + m.color + '"/>' +
      '<ellipse cx="18" cy="17" rx="6" ry="3.5" transform="rotate(-28 18 17)" fill="' + m.shine + '" opacity="0.55"/>' +
      dots +
      '<circle cx="24" cy="24" r="18" fill="none" stroke="rgba(22,4,10,0.12)" stroke-width="1.5"/>' +
    '</svg>';
  }

  function thumbCereal(c) {
    if (c.none) {
      return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17" fill="#F5F0EC" stroke="#D6C5CB" stroke-width="2" stroke-dasharray="4 3"/><path d="M16 32 32 16" stroke="#B59FA7" stroke-width="2.2" stroke-linecap="round"/></svg>';
    }
    return '<svg viewBox="0 0 48 48" aria-hidden="true">' +
      '<circle cx="24" cy="24" r="18" fill="#FAF4EE" stroke="#E9DFE3" stroke-width="1.5"/>' +
      '<ellipse cx="18" cy="22" rx="6" ry="4" transform="rotate(-18 18 22)" fill="' + c.c1 + '"/>' +
      '<ellipse cx="29" cy="20" rx="6.5" ry="4" transform="rotate(20 29 20)" fill="' + c.c2 + '"/>' +
      '<ellipse cx="23" cy="29" rx="7" ry="4.2" transform="rotate(-6 23 29)" fill="' + c.c1 + '"/>' +
      '<ellipse cx="31" cy="28" rx="5" ry="3.4" transform="rotate(14 31 28)" fill="' + c.c2 + '"/>' +
      '<circle cx="16" cy="29" r="3" fill="' + c.c2 + '"/>' +
      '<circle cx="23" cy="17" r="2.6" fill="' + c.c1 + '"/>' +
    '</svg>';
  }

  function thumbFruit(f) {
    switch (f.type) {
      case 'strawberry':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 40C15 36 10 25 12 17c1.5-5 6-7 12-7s10.5 2 12 7c2 8-3 19-12 23Z" fill="#DC2626"/><path d="M24 35c-5-3-8-10-7-15 1-3 3.5-4.5 7-4.5s6 1.5 7 4.5c1 5-2 12-7 15Z" fill="#FCA5A5" opacity="0.65"/><path d="M18 12c2-3 4-4 6-2 2-2 4-1 6 2-3 1-5 1-6 3-1-2-3-2-6-3Z" fill="#15803D"/><circle cx="18" cy="24" r="1.1" fill="#FEF08A"/><circle cx="30" cy="24" r="1.1" fill="#FEF08A"/><circle cx="24" cy="31" r="1.1" fill="#FEF08A"/></svg>';
      case 'kiwi':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="18" fill="#65A30D"/><circle cx="24" cy="24" r="15.5" fill="#84CC16"/><ellipse cx="24" cy="24" rx="5.5" ry="6.5" fill="#ECFCCB"/><g fill="#1A2E05"><circle cx="24" cy="14" r="1.4"/><circle cx="31" cy="17" r="1.4"/><circle cx="34" cy="24" r="1.4"/><circle cx="31" cy="31" r="1.4"/><circle cx="24" cy="34" r="1.4"/><circle cx="17" cy="31" r="1.4"/><circle cx="14" cy="24" r="1.4"/><circle cx="17" cy="17" r="1.4"/></g></svg>';
      case 'peach':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 29c0-11 7-18 18-17 4 .4 7 4 6 9-1 9-8 16-18 16-4 0-6-3.5-6-8Z" fill="#FB923C"/><path d="M16 28c0-7 5-12 13-11.5 1 6-3 13-10 14-2 0-3-1-3-2.5Z" fill="#FDE68A" opacity="0.8"/><path d="M12 29c1 5 4 8 8 8 8 0 15-6 16-15" fill="none" stroke="#EA580C" stroke-width="2.5" stroke-linecap="round"/></svg>';
      case 'grape':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="19" cy="19" r="6.5" fill="#7E22CE"/><circle cx="29" cy="19" r="6.5" fill="#6B21A8"/><circle cx="24" cy="27" r="6.5" fill="#9333EA"/><circle cx="17" cy="28" r="5.5" fill="#6B21A8"/><circle cx="31" cy="28" r="5.5" fill="#7E22CE"/><circle cx="24" cy="34" r="5.5" fill="#581C87"/><circle cx="17" cy="17" r="2" fill="#E9D5FF" opacity="0.65"/><circle cx="27" cy="17" r="2" fill="#E9D5FF" opacity="0.55"/><path d="M24 12V8" stroke="#15803D" stroke-width="2.5" stroke-linecap="round"/></svg>';
      case 'pineapple':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 31 24 10l12 21c-4 5-20 5-24 0Z" fill="#FACC15" stroke="#CA8A04" stroke-width="1.8"/><path d="M18 29 24 16l6 13" fill="none" stroke="#FEF9C3" stroke-width="2" stroke-linecap="round"/></svg>';
      case 'appleGreen':
      case 'appleYellow':
      case 'appleRed':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 24c0-9 7-15 15-14 6 .7 10 5 10 12 0 10-8 17-16 17-5 0-9-5-9-15Z" fill="' + f.color + '"/><path d="M16 24c0-7 5-11 11-10.5 4 .4 6.5 3.5 6.5 8.5 0 7-5.5 12-11.5 12-3.5 0-6-3.5-6-10Z" fill="' + f.accent + '"/><circle cx="23" cy="24" r="1.5" fill="#451A03"/></svg>';
      case 'banana':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="20" cy="22" r="11" fill="#FDE047" stroke="#EAB308" stroke-width="1.6"/><circle cx="20" cy="22" r="8.5" fill="#FEF9C3"/><circle cx="29" cy="28" r="10.5" fill="#FDE047" stroke="#EAB308" stroke-width="1.6"/><circle cx="29" cy="28" r="8" fill="#FEF9C3"/><circle cx="29" cy="28" r="1.2" fill="#CA8A04" opacity="0.5"/></svg>';
      default:
        return '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="16" fill="' + f.color + '"/></svg>';
    }
  }

  function thumbTopping(t) {
    switch (t.type) {
      case 'blueberry':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="19" cy="21" r="8" fill="#312E81"/><circle cx="30" cy="23" r="8" fill="#1E1B4B"/><circle cx="23" cy="31" r="8" fill="#3730A3"/><circle cx="17" cy="18" r="2.2" fill="#A5B4FC" opacity="0.65"/><circle cx="28" cy="20" r="2.2" fill="#A5B4FC" opacity="0.55"/></svg>';
      case 'walnut':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M13 24c0-8 5-13 11-13s11 5 11 13-5 13-11 13-11-5-11-13Z" fill="#92400E"/><path d="M24 13v22M17 19c3 1 5 3 7 3s4-2 7-3M17 29c3-1 5-3 7-3s4 2 7 3" stroke="#FDE68A" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.65"/></svg>';
      case 'almond':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="20" cy="23" rx="7" ry="12" transform="rotate(-24 20 23)" fill="#F3DEC2" stroke="#92400E" stroke-width="2"/><ellipse cx="29" cy="26" rx="6.5" ry="11" transform="rotate(20 29 26)" fill="#FAF0E1" stroke="#78350F" stroke-width="2"/></svg>';
      case 'chocoDark':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 33c0-8 5-14 10-20 5 6 10 12 10 20 0 4-4 6-10 6s-10-2-10-6Z" fill="#3E1F14"/><path d="M19 31c0-4 2.5-8 5-11" stroke="#8D5B4C" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
      case 'chocoWhite':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 33c0-8 5-14 10-20 5 6 10 12 10 20 0 4-4 6-10 6s-10-2-10-6Z" fill="#F7EFE0" stroke="#D6C4A5" stroke-width="1.8"/><path d="M19 31c0-4 2.5-8 5-11" stroke="#FFFFFF" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
      case 'prune':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="20" cy="25" rx="9" ry="12" transform="rotate(-14 20 25)" fill="#3B0D22"/><ellipse cx="30" cy="24" rx="8" ry="11" transform="rotate(18 30 24)" fill="#521431"/><path d="M17 19c2 3 2 7 0 11" stroke="#9D4D6B" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>';
      case 'pistachio':
        return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="18" fill="#6E8F2C"/><path d="M14 24c3-7 13-9 19-3 3 3 2 9-3 11-6 2-14 0-16-8Z" fill="#8FB339" opacity="0.65"/><ellipse cx="19" cy="17" rx="5.5" ry="3" transform="rotate(-24 19 17)" fill="#DDF7C6" opacity="0.7"/></svg>';
      default:
        return '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="16" fill="' + t.color + '"/></svg>';
    }
  }

  /* ===== ANIMATED LAYERED PARFAIT SVG OVERLAY ON BLANK YOGURT CUP PHOTO ===== */
  /* Glass coordinates inside 300x400 viewBox matching parfait_blank.webp exactly:
     Glass inner left=84, right=216, topRim=116, bottomYogurt=320 */
  function buildParfaitOverlaySVG(state) {
    const meladoObj = MELADOS.find(function (m) { return m.name === state.melado; }) || MELADOS[0];
    const cerealObj = CEREALS.find(function (c) { return c.name === state.cereal; }) || CEREALS[0];

    let layers = '';

    /* Clip path to exact interior of glass cup */
    layers += '<defs>' +
      '<clipPath id="cupInnerClip">' +
        '<path d="M84,116 L216,116 L211,318 Q150,332 89,318 Z"/>' +
      '</clipPath>' +
    '</defs>';

    /* 1. MELADO LAYER (Pours down from rim & pools along inner glass walls) */
    if (!meladoObj.none) {
      layers += '<g class="anim-syrup" clip-path="url(#cupInnerClip)">' +
        '<path d="M82,116 Q114,132 150,126 Q186,120 218,116 L218,148 ' +
          'C206,154 202,188 194,188 C186,188 184,148 172,150 ' +
          'C160,152 158,205 148,205 C138,205 137,154 124,154 ' +
          'C112,154 110,178 102,178 C94,178 92,150 82,148 Z" ' +
          'fill="' + meladoObj.color + '" opacity="0.88"/>' +
        '<path d="M86,294 Q150,308 214,294 L214,324 Q150,334 86,324 Z" fill="' + meladoObj.color + '" opacity="0.72"/>' +
        '<ellipse cx="118" cy="134" rx="14" ry="4" fill="' + meladoObj.shine + '" opacity="0.45"/>' +
        '<ellipse cx="182" cy="136" rx="12" ry="3.5" fill="' + meladoObj.shine + '" opacity="0.40"/>' +
      '</g>';
    }

    /* 2. CEREAL O CENTRO LAYER (Crunchy heart layer right in the middle of the cup) */
    if (!cerealObj.none) {
      let grains = '';
      const xs = [94, 108, 122, 136, 150, 164, 178, 192, 205];
      xs.forEach(function (x, i) {
        const y1 = 216 + (i % 3) * 7;
        const y2 = 232 + ((i + 1) % 3) * 6;
        grains += '<ellipse cx="' + x + '" cy="' + y1 + '" rx="9" ry="5" transform="rotate(' + ((i * 23) % 40 - 20) + ' ' + x + ' ' + y1 + ')" fill="' + (i % 2 === 0 ? cerealObj.c1 : cerealObj.c2) + '"/>';
        grains += '<ellipse cx="' + (x - 3) + '" cy="' + y2 + '" rx="8" ry="4.6" transform="rotate(' + ((i * 19) % 36 - 18) + ' ' + (x - 3) + ' ' + y2 + ')" fill="' + (i % 2 === 1 ? cerealObj.c1 : cerealObj.c2) + '"/>';
      });
      layers += '<g class="anim-cereal" clip-path="url(#cupInnerClip)">' +
        '<rect x="82" y="210" width="136" height="36" fill="' + cerealObj.c1 + '" opacity="0.28"/>' +
        grains +
      '</g>';
    }

    /* 3. FRUTAS LAYER (Fresh sliced fruit pieces pressed against glass layers + peeking on rim) */
    if (state.fruits.length > 0) {
      const slots = [
        { x: 106, y: 176, s: 0.92, r: -14 },
        { x: 150, y: 184, s: 0.96, r: 8 },
        { x: 192, y: 174, s: 0.92, r: 16 },
        { x: 112, y: 274, s: 0.94, r: 12 },
        { x: 154, y: 280, s: 0.96, r: -10 },
        { x: 192, y: 272, s: 0.90, r: -16 }
      ];
      const topSlots = [
        { x: 116, y: 118, s: 0.88, r: -18 },
        { x: 150, y: 110, s: 0.95, r: 4 },
        { x: 184, y: 118, s: 0.88, r: 20 }
      ];

      let innerFruits = '';
      slots.forEach(function (sl, idx) {
        const fname = state.fruits[idx % state.fruits.length];
        const fObj = FRUITS.find(function (x) { return x.name === fname; });
        if (!fObj) return;
        innerFruits += '<g transform="translate(' + (sl.x - 24 * sl.s) + ',' + (sl.y - 24 * sl.s) + ') rotate(' + sl.r + ' ' + (24 * sl.s) + ' ' + (24 * sl.s) + ') scale(' + sl.s + ')">' +
          thumbFruit(fObj).replace(/<\/?svg[^>]*>/g, '') +
        '</g>';
      });

      let rimFruits = '';
      topSlots.forEach(function (sl, idx) {
        const fname = state.fruits[idx % state.fruits.length];
        const fObj = FRUITS.find(function (x) { return x.name === fname; });
        if (!fObj) return;
        rimFruits += '<g transform="translate(' + (sl.x - 24 * sl.s) + ',' + (sl.y - 24 * sl.s) + ') rotate(' + sl.r + ' ' + (24 * sl.s) + ' ' + (24 * sl.s) + ') scale(' + sl.s + ')">' +
          thumbFruit(fObj).replace(/<\/?svg[^>]*>/g, '') +
        '</g>';
      });

      layers += '<g class="anim-fruit" clip-path="url(#cupInnerClip)">' + innerFruits + '</g>';
      layers += '<g class="anim-fruit">' + rimFruits + '</g>';
    }

    /* 4. TOPPING LAYER (Extras crown the top + Pistacho emerald drizzle!) */
    if (state.toppings.length > 0) {
      let topPieces = '';
      const hasPistacho = state.toppings.indexOf('Crema de pistacho') !== -1;

      if (hasPistacho) {
        topPieces += '<g class="anim-syrup">' +
          '<path d="M96,120 Q124,104 150,114 Q176,104 204,120 ' +
            'C208,136 202,162 195,162 C188,162 188,134 176,134 ' +
            'C164,134 164,174 155,174 C146,174 146,134 132,134 ' +
            'C118,134 116,158 109,158 C102,158 100,136 96,120 Z" ' +
            'fill="#6E8F2C" opacity="0.94"/>' +
          '<path d="M110,118 Q134,111 154,119" stroke="#C6E48B" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>' +
        '</g>';
      }

      const crownItems = state.toppings.filter(function (n) { return n !== 'Crema de pistacho'; });
      const crownCoords = [
        { x: 126, y: 102, s: 0.68, r: -12 },
        { x: 152, y: 96, s: 0.72, r: 6 },
        { x: 176, y: 104, s: 0.68, r: 15 },
        { x: 140, y: 112, s: 0.62, r: -8 },
        { x: 164, y: 112, s: 0.62, r: 10 },
        { x: 114, y: 110, s: 0.60, r: -20 }
      ];
      crownItems.forEach(function (name, idx) {
        const tObj = getToppingObj(name);
        if (!tObj) return;
        const pos = crownCoords[idx % crownCoords.length];
        topPieces += '<g class="anim-topping" transform="translate(' + (pos.x - 24 * pos.s) + ',' + (pos.y - 24 * pos.s) + ') rotate(' + pos.r + ' ' + (24 * pos.s) + ' ' + (24 * pos.s) + ') scale(' + pos.s + ')">' +
          thumbTopping(tObj).replace(/<\/?svg[^>]*>/g, '') +
        '</g>';
      });

      layers += topPieces;
    }

    return '<svg class="cup-overlay-svg" viewBox="0 0 300 400" aria-hidden="true">' + layers + '</svg>';
  }

  /* ===== SHARED CART PERSISTENCE + INPUT/QTY SANITIZATION ===== */
  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeCartItem(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const qty = Math.min(20, Math.max(1, Math.floor(Number(raw.qty) || 1)));
    const unitPrice = Math.max(0, Number(raw.unitPrice) || 0);
    return {
      uid: raw.uid || (Date.now() + Math.random()),
      name: String(raw.name || 'Parfait Yougurt').slice(0, 120),
      unitPrice: unitPrice,
      qty: qty,
      melado: String(raw.melado || 'Sin melado').slice(0, 60),
      cereal: String(raw.cereal || 'Sin cereal').slice(0, 60),
      fruits: Array.isArray(raw.fruits) ? raw.fruits.slice(0, 4).map(function (x) { return String(x).slice(0, 40); }) : [],
      toppings: Array.isArray(raw.toppings) ? raw.toppings.slice(0, 10).map(function (x) { return String(x).slice(0, 40); }) : [],
      notes: String(raw.notes || '').trim().slice(0, 160)
    };
  }

  let cart = [];
  let deliveryMode = 'Delivery en Barinas';
  try {
    const saved = localStorage.getItem(CART_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        cart = parsed.map(sanitizeCartItem).filter(Boolean);
      }
    }
  } catch (e) { cart = []; }

  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  function addToCart(entry) {
    const clean = sanitizeCartItem(entry);
    if (!clean) return;
    cart.push(clean);
    saveCart();
    updateCartUI();
    const navCartBtn = document.getElementById('navCartBtn');
    if (navCartBtn) {
      navCartBtn.classList.remove('pop');
      void navCartBtn.offsetWidth;
      navCartBtn.classList.add('pop');
    }
    showToast('Agregado: ' + clean.qty + '× ' + clean.name + ' (' + fmtUsd(clean.unitPrice * clean.qty) + ')');
  }

  /* ===== LIVE CARACAS SCHEDULE (LUN–SÁB · DOMINGO CERRADO) ===== */
  const DAYS_ES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const DISPLAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

  function initSchedule() {
    const now = new Date();
    const caracasStr = now.toLocaleString('en-US', { timeZone: 'America/Caracas' });
    const cDate = new Date(caracasStr);
    const h = cDate.getHours();
    const dayIdx = cDate.getDay();
    const isSunday = dayIdx === 0;
    const isOpen = !isSunday && h >= 9 && h < 20;

    const navDot = document.getElementById('navStatusDot');
    const navText = document.getElementById('navStatusText');
    const mobDot = document.getElementById('mobStatusDot');
    const mobText = document.getElementById('mobStatusText');

    [navDot, mobDot].forEach(function (d) {
      if (!d) return;
      d.classList.remove('closed', 'sunday');
      if (isSunday) d.classList.add('sunday');
      else if (!isOpen) d.classList.add('closed');
    });

    if (isSunday) {
      if (navText) navText.textContent = 'CERRADO HOY · LUN 9:00 AM';
      if (mobText) mobText.textContent = 'Domingo cerrado · Abrimos lunes 9:00 a. m.';
    } else if (isOpen) {
      if (navText) navText.textContent = 'ABIERTO HASTA 8:00 PM';
      if (mobText) mobText.textContent = 'Abiertos ahora · Hoy hasta las 8:00 p. m.';
    } else {
      const nextLabel = (dayIdx === 6 && h >= 20) ? 'LUN 9:00 AM' : '9:00 AM';
      if (navText) navText.textContent = 'ABRIMOS ' + nextLabel;
      if (mobText) mobText.textContent = 'Abrimos ' + (nextLabel === '9:00 AM' ? 'a las 9:00 a. m.' : 'el lunes a las 9:00 a. m.');
    }

    const list = document.getElementById('hoursList');
    if (list) {
      list.innerHTML = DISPLAY_ORDER.map(function (idx) {
        const isToday = idx === dayIdx;
        const isDom = idx === 0;
        const cls = 'hours-row' + (isToday ? ' is-today' : '') + (isDom ? ' is-closed' : '');
        const rightSide = isDom ? '<span class="closed-badge">Cerrado</span>' : '<span>9:00 am – 8:00 pm</span>';
        return '<li class="' + cls + '"><span>' + DAYS_ES[idx] + (isToday ? '<span class="hoy-badge">HOY</span>' : '') + '</span>' + rightSide + '</li>';
      }).join('');
    }
  }

  /* ===== SHARED SHELL: HEADER SCROLL, MOBILE NAV, CART DRAWER & LEGAL MODALS ===== */
  function initSharedShell() {
    document.querySelectorAll('img[data-photo]').forEach(function (img) {
      const src = PHOTOS[img.dataset.photo];
      if (src) img.setAttribute('src', src);
    });

    const siteHeader = document.getElementById('siteHeader');
    if (siteHeader && !siteHeader.classList.contains('header-light')) {
      const onScroll = function () { siteHeader.classList.toggle('scrolled', window.scrollY > 40); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const menuToggle = document.getElementById('menuToggle');
    const mobileNavPanel = document.getElementById('mobileNavPanel');
    if (menuToggle && mobileNavPanel) {
      menuToggle.addEventListener('click', function () {
        const open = mobileNavPanel.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(open));
      });
      mobileNavPanel.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobileNavPanel.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
      const mqDesktop = window.matchMedia('(min-width: 961px)');
      const closeOnDesktop = function (e) {
        if (e.matches) {
          mobileNavPanel.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      };
      if (mqDesktop.addEventListener) mqDesktop.addEventListener('change', closeOnDesktop);
    }

    const heroEl = document.getElementById('inicio');
    if (heroEl && 'IntersectionObserver' in window) {
      const heroObs = new IntersectionObserver(function (entries) {
        const bar = document.getElementById('mobileStickyBar');
        if (!bar) return;
        bar.classList.toggle('sticky-visible', !entries[0].isIntersecting);
      }, { threshold: 0.08 });
      heroObs.observe(heroEl);
    }

    /* Magnetic Buttons (Desktop) */
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.magnetic').forEach(function (btn) {
        const label = btn.querySelector('.btn-label');
        btn.addEventListener('mousemove', function (e) {
          const rect = btn.getBoundingClientRect();
          const dx = e.clientX - (rect.left + rect.width / 2);
          const dy = e.clientY - (rect.top + rect.height / 2);
          btn.style.transform = 'translate(' + (dx * 0.22).toFixed(1) + 'px, ' + (dy * 0.22).toFixed(1) + 'px)';
          if (label) label.style.transform = 'translate(' + (dx * 0.08).toFixed(1) + 'px, ' + (dy * 0.08).toFixed(1) + 'px)';
        });
        btn.addEventListener('mouseleave', function () {
          btn.style.transform = '';
          if (label) label.style.transform = '';
        });
      });
    }

    /* Inject shared Cart Drawer, Legal Modal, Floating Pill, Mobile Bar & Toast once */
    if (!document.getElementById('cartModal')) {
      const shell = document.createElement('div');
      shell.innerHTML =
        '<button type="button" class="floating-cart-pill hidden" id="floatingCartPill" aria-label="Abrir carrito de pedido">' +
          '<span class="pill-qty-badge nums" id="pillCartQty">0</span>' +
          '<span>Ir al carrito</span><span class="nums" id="pillCartTotal">$0,00</span><span aria-hidden="true">→</span>' +
        '</button>' +
        '<div class="mobile-sticky-bar" id="mobileStickyBar"></div>' +
        '<dialog class="cart-drawer" id="cartModal" aria-labelledby="cartTitle">' +
          '<div class="modal-head"><h3 id="cartTitle">Tu pedido</h3><button type="button" class="modal-close" id="cartClose" aria-label="Cerrar carrito">×</button></div>' +
          '<div class="modal-scroll">' +
            '<div id="cartItemsList" style="display:grid; gap:10px;"></div>' +
            '<button type="button" class="hold-clear-btn hidden" id="holdClearBtn"><span>Mantén para vaciar carrito</span></button>' +
            '<div id="cartCheckoutWrap" class="hidden" style="display:grid; gap:16px;">' +
              '<div><label style="font-size:12.5px; font-weight:800; color:var(--ink); display:block; margin-bottom:8px;">Modalidad de entrega</label>' +
                '<div class="delivery-switch" role="group" aria-label="Modalidad de entrega">' +
                  '<button type="button" class="active" id="modeDelivery" data-mode="Delivery en Barinas">Delivery en Barinas</button>' +
                  '<button type="button" id="modePickup" data-mode="Retiro coordinado (Dark Kitchen)">Retiro coordinado</button>' +
                '</div>' +
              '</div>' +
              '<div class="checkout-fields">' +
                '<div><label for="custName">Tu nombre</label><input type="text" class="checkout-input" id="custName" placeholder="Ej. María González"></div>' +
                '<div id="custAddrWrap"><label for="custAddr">Dirección / sector en Barinas</label><input type="text" class="checkout-input" id="custAddr" placeholder="Ej. Urb. Alto Barinas, calle 4…"></div>' +
              '</div>' +
              '<div class="cart-summary nums">' +
                '<div><span style="font-size:12px; color:var(--muted); font-weight:700; display:block;">Subtotal estimado</span><strong id="cartTotalUsd">$0,00</strong></div>' +
                '<div><small id="cartTotalBs">Bs. 0,00 (ref. BCV)</small><small>Se prepara al confirmar pago</small></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="modal-foot" id="cartFoot">' +
            '<button type="button" class="btn btn-wa" id="cartSendWa" style="width:100%;">' +
              '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.93 9.93 0 0 0-8.48 15.14L2 22l5-1.31A9.94 9.94 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.42 1.3-1.97 1.38-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.6-1.21-3.06 0-1.45.76-2.17 1.03-2.46.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.29.15.46.12.64-.07.17-.2.74-.86.93-1.16.2-.29.39-.24.67-.15.27.1 1.73.82 2.02.97.3.15.49.22.57.34.07.12.07.7-.17 1.38Z"/></svg>' +
              'Enviar pedido por WhatsApp →' +
            '</button>' +
          '</div>' +
        '</dialog>' +
        '<dialog class="legal-modal" id="legalModal" aria-labelledby="legalTitle">' +
          '<div class="modal-head"><h3 id="legalTitle">Aviso Legal</h3><button type="button" class="modal-close" id="legalClose" aria-label="Cerrar">×</button></div>' +
          '<div class="modal-scroll" id="legalBody" style="font-size:14px; color:var(--ink-2); line-height:1.65;"></div>' +
        '</dialog>' +
        '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
      document.body.appendChild(shell);
    }

    const cartModal = document.getElementById('cartModal');
    const navCartBtn = document.getElementById('navCartBtn');
    const floatingCartPill = document.getElementById('floatingCartPill');
    const openCart = function () { updateCartUI(); cartModal.showModal(); };
    if (navCartBtn) navCartBtn.addEventListener('click', openCart);
    floatingCartPill.addEventListener('click', openCart);
    document.getElementById('cartClose').addEventListener('click', function () { cartModal.close(); });
    cartModal.addEventListener('click', function (e) { if (e.target === cartModal) cartModal.close(); });

    const cartItemsList = document.getElementById('cartItemsList');
    cartItemsList.addEventListener('click', function (e) {
      const rem = e.target.closest('[data-remove]');
      const dec = e.target.closest('[data-dec]');
      const inc = e.target.closest('[data-inc]');
      if (rem) { cart.splice(Number(rem.dataset.remove), 1); saveCart(); updateCartUI(); }
      else if (dec) {
        const i = Number(dec.dataset.dec);
        if (cart[i].qty > 1) cart[i].qty--;
        else cart.splice(i, 1);
        saveCart(); updateCartUI();
      } else if (inc) {
        const i = Number(inc.dataset.inc);
        if (cart[i].qty < 20) cart[i].qty++;
        saveCart(); updateCartUI();
      }
    });

    /* Hold to clear */
    const holdClearBtn = document.getElementById('holdClearBtn');
    let holdTimer = null;
    holdClearBtn.addEventListener('pointerdown', function () {
      holdClearBtn.classList.add('holding');
      holdTimer = setTimeout(function () {
        cart = [];
        saveCart();
        holdClearBtn.classList.remove('holding');
        updateCartUI();
        showToast('Carrito vaciado');
      }, 700);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
      holdClearBtn.addEventListener(ev, function () {
        clearTimeout(holdTimer);
        holdClearBtn.classList.remove('holding');
      });
    });

    const modeDelivery = document.getElementById('modeDelivery');
    const modePickup = document.getElementById('modePickup');
    const custAddrWrap = document.getElementById('custAddrWrap');
    [modeDelivery, modePickup].forEach(function (btn) {
      btn.addEventListener('click', function () {
        deliveryMode = btn.dataset.mode;
        modeDelivery.classList.toggle('active', btn === modeDelivery);
        modePickup.classList.toggle('active', btn === modePickup);
        custAddrWrap.classList.toggle('hidden', btn === modePickup);
      });
    });

    document.getElementById('cartSendWa').addEventListener('click', function () {
      if (cart.length === 0) return;
      const name = document.getElementById('custName').value.trim();
      const addr = document.getElementById('custAddr').value.trim();
      const totalUsd = cart.reduce(function (s, i) { return s + i.unitPrice * i.qty; }, 0);
      const lines = ['Hola Yougurt Venezuela, quiero confirmar este pedido:', ''];
      cart.forEach(function (item, idx) {
        lines.push((idx + 1) + '. ' + item.qty + 'x ' + item.name + ' — ' + fmtUsd(item.unitPrice * item.qty));
        if (item.melado && item.melado !== 'Sin melado') lines.push('   • Melado: ' + item.melado);
        if (item.cereal && item.cereal !== 'Sin cereal') lines.push('   • Cereal: ' + item.cereal);
        if (item.fruits && item.fruits.length) lines.push('   • Frutas: ' + item.fruits.join(', '));
        if (item.toppings && item.toppings.length) lines.push('   • Toppings: ' + item.toppings.join(', '));
        if (item.notes) lines.push('   • Nota: ' + item.notes);
      });
      lines.push('');
      lines.push('Total estimado: ' + fmtUsd(totalUsd) + ' (' + fmtBs(totalUsd) + ' ref. BCV)');
      lines.push('Modalidad: ' + deliveryMode);
      if (name) lines.push('Nombre: ' + name);
      if (deliveryMode.indexOf('Delivery') !== -1 && addr) lines.push('Dirección: ' + addr);
      lines.push('Quedo atento para confirmar el pago.');
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener,noreferrer');
    });

    /* Legal docs (NO Zelle!) */
    const LEGAL_DOCS = {
      terms: {
        title: 'Términos y Condiciones',
        html: '<p><strong>1. Operación Dark Kitchen:</strong> Yougurt Venezuela opera bajo la modalidad de cocina oculta (sin salón de consumo al público) en Barinas, Venezuela, de lunes a sábado entre las 9:00 a. m. y las 8:00 p. m. Los domingos permanecemos cerrados.</p>' +
              '<p><strong>2. Preparación bajo pedido confirmado:</strong> Todos los parfaits se preparan frescos al momento únicamente después de verificarse el pago correspondiente por WhatsApp (+58 424-3023768).</p>' +
              '<p><strong>3. Disponibilidad y precios:</strong> Los precios están expresados en USD y pueden abonarse en bolívares a la tasa oficial vigente del Banco Central de Venezuela (BCV), sujetos a disponibilidad diaria de fruta fresca.</p>' +
              '<p><strong>4. Propiedad intelectual:</strong> La marca Yougurt Venezuela (@yougurtvzla), sus logotipos, recetas y contenidos visuales pertenecen a sus respectivos titulares.</p>'
      },
      privacy: {
        title: 'Política de Privacidad y Datos',
        html: '<p><strong>1. Uso exclusivo de datos:</strong> Esta página no almacena cookies publicitarias ni recopila datos bancarios en servidores externos. La información que ingresas se utiliza únicamente para generar tu pedido por WhatsApp.</p>' +
              '<p><strong>2. Confidencialidad:</strong> Tu número de teléfono y dirección de entrega se emplean exclusivamente para la logística del pedido y nunca se comparten ni venden a terceros.</p>' +
              '<p><strong>3. Contacto:</strong> Para solicitar la eliminación de datos de entrega previos, escríbenos a nuestro WhatsApp oficial +58 424-3023768.</p>'
      },
      allergens: {
        title: 'Información de Alérgenos',
        html: '<p><strong>Lácteos:</strong> Todos nuestros parfaits se elaboran con base de yogurt lácteo (contiene lactosa y proteína de leche).</p>' +
              '<p><strong>Frutos secos:</strong> Utilizamos crema de pistacho, almendras y nueces en la misma cocina; todos los productos pueden contener trazas de frutos secos y maní.</p>' +
              '<p><strong>Gluten y soya:</strong> La granola, Zucaritas, Chocozucaritas, Cornflakes y coberturas de chocolate pueden contener gluten y lecitina de soya.</p>' +
              '<p>Si tienes alguna alergia o intolerancia alimentaria, indícalo en el campo de notas antes de confirmar tu pago.</p>'
      },
      payments: {
        title: 'Pagos, Entregas y Reembolsos',
        html: '<p><strong>1. Métodos aceptados:</strong> Pago Móvil (tasa oficial BCV del día), Efectivo USD y Binance.</p>' +
              '<p><strong>2. Delivery y retiro coordinado:</strong> El costo de envío por delivery depende de la zona dentro de Barinas y se confirma al cerrar el pedido por WhatsApp.</p>' +
              '<p><strong>3. Cancelaciones e incidencias:</strong> Al tratarse de alimentos frescos perecederos preparados al instante, no se aceptan cancelaciones una vez iniciada la preparación. Ante cualquier incidencia atribuible al empaque o error en tu pedido, notifícanos dentro de los 30 minutos posteriores a la entrega con foto del producto para resolverlo de inmediato.</p>'
      }
    };

    const legalModal = document.getElementById('legalModal');
    document.querySelectorAll('[data-legal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const doc = LEGAL_DOCS[btn.dataset.legal];
        if (!doc) return;
        document.getElementById('legalTitle').textContent = doc.title;
        document.getElementById('legalBody').innerHTML = doc.html;
        legalModal.showModal();
      });
    });
    document.getElementById('legalClose').addEventListener('click', function () { legalModal.close(); });
    legalModal.addEventListener('click', function (e) { if (e.target === legalModal) legalModal.close(); });
  }

  function updateCartUI() {
    const totalQty = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    const totalUsd = cart.reduce(function (s, i) { return s + i.unitPrice * i.qty; }, 0);

    const navCartCount = document.getElementById('navCartCount');
    const floatingCartPill = document.getElementById('floatingCartPill');
    const pillCartQty = document.getElementById('pillCartQty');
    const pillCartTotal = document.getElementById('pillCartTotal');
    const mobileStickyBar = document.getElementById('mobileStickyBar');
    const cartItemsList = document.getElementById('cartItemsList');
    const holdClearBtn = document.getElementById('holdClearBtn');
    const cartCheckoutWrap = document.getElementById('cartCheckoutWrap');
    const cartFoot = document.getElementById('cartFoot');

    if (navCartCount) navCartCount.textContent = String(totalQty);
    if (pillCartQty) pillCartQty.textContent = String(totalQty);
    if (pillCartTotal) pillCartTotal.textContent = fmtUsd(totalUsd);
    if (floatingCartPill) floatingCartPill.classList.toggle('hidden', totalQty === 0);

    if (mobileStickyBar) {
      if (totalQty > 0) {
        mobileStickyBar.innerHTML =
          '<button type="button" class="btn btn-berry" id="mobOpenCart" style="width:100%; justify-content:space-between;">' +
            '<span>Ver tu pedido (' + totalQty + ')</span><span class="nums">' + fmtUsd(totalUsd) + ' →</span>' +
          '</button>';
        document.getElementById('mobOpenCart').addEventListener('click', function () {
          document.getElementById('cartModal').showModal();
        });
      } else {
        mobileStickyBar.innerHTML =
          '<a href="menu.html" class="btn btn-white" style="flex:1; min-height:44px; padding:8px 14px; font-size:13.5px;">Armar Parfait</a>' +
          '<a href="https://wa.me/' + WA_NUMBER + '?text=Hola%20Yougurt%2C%20quiero%20hacer%20un%20pedido." target="_blank" rel="noopener noreferrer" class="btn btn-wa" style="flex:1; min-height:44px; padding:8px 14px; font-size:13.5px;">WhatsApp</a>';
      }
    }

    if (!cartItemsList) return;
    if (cart.length === 0) {
      cartItemsList.innerHTML =
        '<div class="cart-empty">' +
          '<strong style="display:block; color:var(--ink); font-size:16px; margin-bottom:6px;">Tu carrito está vacío</strong>' +
          '<p style="margin:0 0 18px; font-size:14px;">Explora Las Predilectas o arma tu parfait en Nuestro Menú.</p>' +
          '<a href="menu.html" class="btn btn-berry btn-sm">Ir a Nuestro Menú</a>' +
        '</div>';
      holdClearBtn.classList.add('hidden');
      cartCheckoutWrap.classList.add('hidden');
      cartFoot.classList.add('hidden');
      return;
    }

    holdClearBtn.classList.remove('hidden');
    cartCheckoutWrap.classList.remove('hidden');
    cartFoot.classList.remove('hidden');
    document.getElementById('cartTotalUsd').textContent = fmtUsd(totalUsd);
    document.getElementById('cartTotalBs').textContent = fmtBs(totalUsd) + ' (ref. BCV)';

    cartItemsList.innerHTML = cart.map(function (item, idx) {
      const parts = [];
      if (item.melado && item.melado !== 'Sin melado') parts.push('Melado: ' + escHtml(item.melado));
      if (item.cereal && item.cereal !== 'Sin cereal') parts.push('Cereal: ' + escHtml(item.cereal));
      if (item.fruits && item.fruits.length) parts.push('Frutas: ' + item.fruits.map(escHtml).join(', '));
      if (item.toppings && item.toppings.length) parts.push('Toppings: ' + item.toppings.map(escHtml).join(', '));
      if (item.notes) parts.push('Nota: ' + escHtml(item.notes));

      return '<div class="cart-item">' +
        '<div class="cart-item-top"><strong>' + item.qty + '× ' + escHtml(item.name) + '</strong><strong class="nums" style="color:var(--berry);">' + fmtUsd(item.unitPrice * item.qty) + '</strong></div>' +
        '<div class="cart-item-details">' + parts.join(' · ') + '</div>' +
        '<div class="cart-item-actions">' +
          '<button type="button" class="cart-remove-btn" data-remove="' + idx + '">Eliminar</button>' +
          '<div class="stepper"><button type="button" data-dec="' + idx + '" aria-label="Restar">−</button><span class="nums">' + item.qty + '</span><button type="button" data-inc="' + idx + '" aria-label="Sumar">+</button></div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  /* ===== PAGE 1: HOME (Pistacho Limited Edition + Manifesto Scroll Highlight) ===== */
  function initHomePage() {
    const ledger = document.getElementById('pistachoLedger');
    const sizeBar = document.getElementById('pistachoSizeBar');
    const addBtn = document.getElementById('pistachoAddBtn');
    if (ledger && sizeBar && addBtn) {
      let pSize = '14oz';
      const renderP = function () {
        const sz = getSizeObj(pSize);
        const total = sz.price + 4;
        ledger.innerHTML =
          '<div class="ledger-row"><span>Base Parfait ' + sz.label + ' + Fresa, Kiwi y Granola</span><strong>' + fmtUsd(sz.price) + '</strong></div>' +
          '<div class="ledger-row"><span>Crema de pistacho artesanal (Premium)</span><strong>+$2,00</strong></div>' +
          '<div class="ledger-row"><span>Almendras laminadas + Arándanos frescos</span><strong>+$2,00</strong></div>' +
          '<div class="ledger-row"><span>Total Edición Limitada (' + fmtBs(total) + ')</span><strong class="inc">' + fmtUsd(total) + '</strong></div>';
        const lbl = addBtn.querySelector('.btn-label');
        if (lbl) lbl.textContent = 'Agregar Pistacho · ' + fmtUsd(total) + ' →';
      };
      sizeBar.addEventListener('click', function (e) {
        const b = e.target.closest('[data-psize]');
        if (!b) return;
        pSize = b.dataset.psize;
        sizeBar.querySelectorAll('button').forEach(function (x) { x.classList.toggle('active', x === b); });
        renderP();
      });
      addBtn.addEventListener('click', function () {
        const sz = getSizeObj(pSize);
        addToCart({
          uid: Date.now() + Math.random(),
          name: 'Pistacho Reserve · Edición Limitada (' + sz.label + ')',
          unitPrice: sz.price + 4,
          qty: 1,
          melado: 'Sin melado',
          cereal: 'Granola',
          fruits: ['Fresa', 'Kiwi'],
          toppings: ['Almendras', 'Arándanos', 'Crema de pistacho'],
          notes: 'Receta Edición Limitada Pistacho'
        });
      });
      renderP();
    }

    const manifestoEl = document.getElementById('filosofia');
    if (manifestoEl) {
      const hlPhrases = Array.from(manifestoEl.querySelectorAll('.hl-phrase'));
      const onScroll = function () {
        const rect = manifestoEl.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const progress = Math.min(1, Math.max(0, (vh * 0.82 - rect.top) / (vh * 0.58)));
        const litCount = Math.max(1, Math.ceil(progress * hlPhrases.length));
        hlPhrases.forEach(function (el, idx) { el.classList.toggle('lit', idx < litCount); });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  /* ===== PAGE 2: PREDILECTAS (predilectas.html) ===== */
  function initPredilectasPage() {
    const grid = document.getElementById('combosGrid');
    if (!grid) return;

    const selectedSizes = {};
    SIGNATURE_COMBOS.forEach(function (c) { selectedSizes[c.id] = '14oz'; });

    function renderGrid() {
      grid.innerHTML = SIGNATURE_COMBOS.map(function (c) {
        const sid = selectedSizes[c.id];
        const sz = getSizeObj(sid);
        const total = sz.price + calcToppingsPrice(c.toppings);

        /* ONLY Más vendido and Edición Limitada carry their completely redesigned badges */
        let badgeHtml = '';
        if (c.specialBadge === 'bestseller') {
          badgeHtml = '<span class="ribbon-bestseller">★ Más vendido</span>';
        } else if (c.specialBadge === 'limited') {
          badgeHtml = '<span class="stamp-limited">✦ Edición Limitada</span>';
        }

        return '<article class="combo-card">' +
          '<div class="combo-media">' + badgeHtml +
            '<img src="' + c.img + '" alt="' + c.name + ' — Yougurt Venezuela" width="960" height="720" loading="lazy">' +
          '</div>' +
          '<div class="combo-body">' +
            '<div class="combo-top">' +
              '<h3>' + c.name + '</h3>' +
              '<div class="combo-price-wrap nums"><span class="combo-usd">' + fmtUsd(total) + '</span><span class="combo-bs">' + fmtBs(total) + '</span></div>' +
            '</div>' +
            '<p class="combo-recipe">' + c.desc + '</p>' +
            '<div class="size-switch nums" role="group" aria-label="Tamaño para ' + c.name + '">' +
              SIZES.map(function (s) {
                return '<button type="button" class="' + (s.id === sid ? 'active' : '') + '" data-csize="' + c.id + ':' + s.id + '">' + s.label + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="combo-actions">' +
            '<button type="button" class="combo-add-btn nums" data-cadd="' + c.id + '">Agregar · ' + fmtUsd(total) + '</button>' +
            '<a class="combo-edit-btn" href="menu.html?combo=' + encodeURIComponent(c.id) + '&size=' + encodeURIComponent(sid) + '">Ajustar</a>' +
          '</div>' +
        '</article>';
      }).join('');

      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        grid.querySelectorAll('.combo-card').forEach(function (card) {
          card.addEventListener('mousemove', function (e) {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            card.style.setProperty('--my', (e.clientY - r.top) + 'px');
            const rx = ((e.clientY - r.top) / r.height - 0.5) * -4;
            const ry = ((e.clientX - r.left) / r.width - 0.5) * 4;
            card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-3px)';
          });
          card.addEventListener('mouseleave', function () { card.style.transform = ''; });
        });
      }
    }

    grid.addEventListener('click', function (e) {
      const sb = e.target.closest('[data-csize]');
      if (sb) {
        const parts = sb.dataset.csize.split(':');
        selectedSizes[parts[0]] = parts[1];
        renderGrid();
        return;
      }
      const ab = e.target.closest('[data-cadd]');
      if (ab) {
        const c = SIGNATURE_COMBOS.find(function (x) { return x.id === ab.dataset.cadd; });
        if (!c) return;
        const sz = getSizeObj(selectedSizes[c.id]);
        addToCart({
          uid: Date.now() + Math.random(),
          name: c.name + ' (' + sz.label + ')',
          unitPrice: sz.price + calcToppingsPrice(c.toppings),
          qty: 1,
          melado: c.melado,
          cereal: c.cereal,
          fruits: c.fruits.slice(),
          toppings: c.toppings.slice(),
          notes: ''
        });
      }
    });
    renderGrid();
  }

  /* ===== PAGE 3: NUESTRO MENÚ INTERACTIVO CON VASO ANIMADO EN CAPAS (menu.html) ===== */
  function initMenuBuilderPage() {
    const builderRoot = document.getElementById('parfaitBuilderRoot');
    if (!builderRoot) return;

    /* Starts COMPLETELY BLANK (only white yogurt inside the glass!) unless ?combo= is passed */
    const state = {
      sizeId: '14oz',
      melado: 'Sin melado',
      cereal: 'Sin cereal',
      fruits: [],
      toppings: [],
      qty: 1
    };

    const params = new URLSearchParams(window.location.search);
    const presetComboId = params.get('combo');
    const presetSize = params.get('size');
    if (presetSize && SIZES.some(function (s) { return s.id === presetSize; })) state.sizeId = presetSize;
    if (presetComboId) {
      const c = SIGNATURE_COMBOS.find(function (x) { return x.id === presetComboId; });
      if (c) {
        state.melado = c.melado;
        state.cereal = c.cereal;
        state.fruits = c.fruits.slice();
        state.toppings = c.toppings.slice();
      }
    }

    const cupCanvas = document.getElementById('cupCanvas');
    const stageSizePill = document.getElementById('stageSizePill');
    const stageLegend = document.getElementById('stageLegend');
    const uvaWarn = document.getElementById('uvaWarning');
    const comandaUsd = document.getElementById('comandaUsd');
    const comandaBs = document.getElementById('comandaBs');
    const qtyVal = document.getElementById('builderQtyVal');
    const addBtn = document.getElementById('builderAddBtn');
    const notesInput = document.getElementById('builderNotes');

    const sizeSwitchEl = document.getElementById('builderSizeSwitch');
    const meladoGrid = document.getElementById('meladoGrid');
    const cerealGrid = document.getElementById('cerealGrid');
    const fruitsGrid = document.getElementById('fruitsGrid');
    const toppingsGrid = document.getElementById('toppingsGrid');
    const fruitRulePill = document.getElementById('fruitRulePill');
    const toppingRulePill = document.getElementById('toppingRulePill');

    function renderBuilder() {
      const sz = getSizeObj(state.sizeId);
      const topCost = calcToppingsPrice(state.toppings);
      const unit = sz.price + topCost;
      const lineTotal = unit * state.qty;
      const fCount = state.fruits.length;
      const isGrapeAlone = fCount === 1 && state.fruits[0] === 'Uva';

      /* 1. Animated Cup Canvas (Blank yogurt base + animated layers in exact order) */
      cupCanvas.dataset.scale = state.sizeId;
      stageSizePill.textContent = sz.label + ' · ' + fmtUsd(sz.price);
      cupCanvas.innerHTML =
        '<img class="cup-base-img" src="' + PHOTOS.blankCup + '" alt="Vaso de yogurt blanco Yougurt Venezuela armándose en vivo" width="720" height="960">' +
        buildParfaitOverlaySVG(state);

      /* Legend chips under cup */
      const chips = [];
      if (state.melado !== 'Sin melado') chips.push('Melado: ' + state.melado);
      if (state.cereal !== 'Sin cereal') chips.push('Centro: ' + state.cereal);
      state.fruits.forEach(function (f) { chips.push(f); });
      state.toppings.forEach(function (t) { chips.push(t); });
      stageLegend.innerHTML = chips.length
        ? chips.map(function (c) { return '<span class="legend-chip">' + c + '</span>'; }).join('')
        : '<span class="legend-chip">Solo yogurt blanco · empieza eligiendo tus ingredientes</span>';

      /* 2. Unified Size Pill Switch (identical to Predilectas — image_7.png) */
      sizeSwitchEl.innerHTML = SIZES.map(function (s) {
        return '<button type="button" class="' + (s.id === state.sizeId ? 'active' : '') + '" data-bsize="' + s.id + '">' + s.label + ' · ' + fmtUsd(s.price) + '</button>';
      }).join('');

      /* 3. Melado Grid (ONLY fixed flavors — seasonal hidden) */
      meladoGrid.innerHTML = MELADOS.map(function (m) {
        const picked = state.melado === m.name;
        return '<button type="button" class="ing-tile' + (picked ? ' picked' : '') + '" data-bmelado="' + m.name + '">' +
          '<span class="ing-tile-check">✓</span>' +
          '<span class="ing-thumb">' + thumbMelado(m) + '</span>' +
          '<span class="ing-name">' + m.name + '</span>' +
          '<span class="ing-price-tag inc">' + (m.none ? 'Opcional' : 'Incluido') + '</span>' +
        '</button>';
      }).join('');

      /* 4. Cereal o centro Grid */
      cerealGrid.innerHTML = CEREALS.map(function (c) {
        const picked = state.cereal === c.name;
        return '<button type="button" class="ing-tile' + (picked ? ' picked' : '') + '" data-bcereal="' + c.name + '">' +
          '<span class="ing-tile-check">✓</span>' +
          '<span class="ing-thumb">' + thumbCereal(c) + '</span>' +
          '<span class="ing-name">' + c.name + '</span>' +
          '<span class="ing-price-tag inc">' + (c.none ? 'Opcional' : 'Incluido') + '</span>' +
        '</button>';
      }).join('');

      /* 5. Fruits Grid (1–4 included · Grape CANNOT go alone!) */
      fruitRulePill.textContent = fCount + ' / 4 · ' + (isGrapeAlone ? 'Acompaña la uva' : (fCount >= 1 ? 'Listo' : 'Obligatorio'));
      fruitRulePill.className = 'step-rule-pill nums ' + (fCount >= 1 && !isGrapeAlone ? 'ok' : 'need');

      fruitsGrid.innerHTML = FRUITS.map(function (f) {
        const picked = state.fruits.indexOf(f.name) !== -1;
        const dis = !picked && fCount >= 4;
        return '<button type="button" class="ing-tile' + (picked ? ' picked' : '') + '" data-bfruit="' + f.name + '"' + (dis ? ' disabled' : '') + '>' +
          '<span class="ing-tile-check">✓</span>' +
          '<span class="ing-thumb">' + thumbFruit(f) + '</span>' +
          '<span class="ing-name">' + f.name + '</span>' +
          '<span class="ing-price-tag inc">' + (f.noAlone ? 'Combinada' : 'Incluida') + '</span>' +
        '</button>';
      }).join('');

      /* 6. Topping Grid (Extras +$1 & Crema de pistacho +$2) */
      toppingRulePill.textContent = topCost > 0 ? '+' + fmtUsd(topCost) : 'Extras +$1 · Pistacho +$2';
      toppingRulePill.className = 'step-rule-pill nums' + (topCost > 0 ? ' ok' : '');

      toppingsGrid.innerHTML = TOPPINGS.map(function (t) {
        const picked = state.toppings.indexOf(t.name) !== -1;
        return '<button type="button" class="ing-tile' + (picked ? ' picked' : '') + '" data-btopping="' + t.name + '">' +
          '<span class="ing-tile-check">✓</span>' +
          '<span class="ing-thumb">' + thumbTopping(t) + '</span>' +
          '<span class="ing-name">' + t.name + '</span>' +
          '<span class="ing-price-tag nums">+' + fmtUsd(t.price) + '</span>' +
        '</button>';
      }).join('');

      /* 7. Comanda Totals & Grape-Alone Validation */
      uvaWarn.classList.toggle('hidden', !isGrapeAlone);
      comandaUsd.textContent = fmtUsd(lineTotal);
      comandaBs.textContent = fmtBs(lineTotal) + ' (ref. BCV)';
      qtyVal.textContent = String(state.qty);

      if (fCount === 0) {
        addBtn.disabled = true;
        addBtn.textContent = 'Elige al menos 1 fruta';
      } else if (isGrapeAlone) {
        addBtn.disabled = true;
        addBtn.textContent = 'Agrega otra fruta con la uva';
      } else {
        addBtn.disabled = false;
        addBtn.textContent = 'Agregar · ' + fmtUsd(lineTotal);
      }
    }

    builderRoot.addEventListener('click', function (e) {
      const sb = e.target.closest('[data-bsize]');
      if (sb) { state.sizeId = sb.dataset.bsize; renderBuilder(); return; }

      const mb = e.target.closest('[data-bmelado]');
      if (mb) { state.melado = mb.dataset.bmelado; renderBuilder(); return; }

      const cb = e.target.closest('[data-bcereal]');
      if (cb) { state.cereal = cb.dataset.bcereal; renderBuilder(); return; }

      const fb = e.target.closest('[data-bfruit]');
      if (fb) {
        const name = fb.dataset.bfruit;
        const idx = state.fruits.indexOf(name);
        if (idx !== -1) state.fruits.splice(idx, 1);
        else if (state.fruits.length < 4) state.fruits.push(name);
        renderBuilder();
        return;
      }

      const tb = e.target.closest('[data-btopping]');
      if (tb) {
        const name = tb.dataset.btopping;
        const idx = state.toppings.indexOf(name);
        if (idx !== -1) state.toppings.splice(idx, 1);
        else state.toppings.push(name);
        renderBuilder();
      }
    });

    document.getElementById('stageResetBtn').addEventListener('click', function () {
      state.melado = 'Sin melado';
      state.cereal = 'Sin cereal';
      state.fruits = [];
      state.toppings = [];
      state.qty = 1;
      notesInput.value = '';
      renderBuilder();
      showToast('Vaso reiniciado en blanco');
    });

    document.getElementById('builderQtyMinus').addEventListener('click', function () {
      if (state.qty > 1) { state.qty--; renderBuilder(); }
    });
    document.getElementById('builderQtyPlus').addEventListener('click', function () {
      if (state.qty < 20) { state.qty++; renderBuilder(); }
    });

    addBtn.addEventListener('click', function () {
      if (addBtn.disabled) return;
      const sz = getSizeObj(state.sizeId);
      const unit = sz.price + calcToppingsPrice(state.toppings);
      addToCart({
        uid: Date.now() + Math.random(),
        name: sz.name + ' (Personalizado)',
        unitPrice: unit,
        qty: state.qty,
        melado: state.melado,
        cereal: state.cereal,
        fruits: state.fruits.slice(),
        toppings: state.toppings.slice(),
        notes: notesInput.value.trim()
      });
      state.qty = 1;
      notesInput.value = '';
      renderBuilder();
    });

    renderBuilder();
  }

  /* ===== BOOTSTRAP ===== */
  initSharedShell();
  initSchedule();
  updateCartUI();
  initHomePage();
  initPredilectasPage();
  initMenuBuilderPage();
})();

(function () {
  'use strict';

  const WA_NUMBER = '584243023768';
  const BCV_RATE = 938.40;
  const CART_KEY = 'yougurt_cart_v4';

  /* ===== CENTRALIZED MEDIA PATHS (Replace with your real photos in seconds) ===== */
  const PHOTOS = {
    hero: './assets/hero_parfait.webp',
    blankCup: './assets/builder/cups/cup_14oz.webp',
    pistacho: './assets/pistacho_star.webp',
    size10: './assets/parfait_10oz.webp',
    size14: './assets/parfait_14oz.webp',
    size24: './assets/parfait_24oz.webp',
    comboClasico: './assets/combo_clasico.webp',
    comboBosque: './assets/combo_bosque.webp',
    comboChoco: './assets/combo_choco.webp',
    comboParchita: './assets/combo_parchita.webp',
    comboManzana: './assets/combo_manzana.webp',
    cups: {
      '10oz': './assets/builder/cups/cup_10oz.webp',
      '14oz': './assets/builder/cups/cup_14oz.webp',
      '24oz': './assets/builder/cups/cup_24oz.webp'
    },
    stickers: {
      '10oz': './assets/builder/cups/sticker_10oz.webp',
      '14oz': './assets/builder/cups/sticker_14oz.webp',
      '24oz': './assets/builder/cups/sticker_24oz.webp'
    },
    melados: {
      sin_melado: { thumb: './assets/builder/melados/thumb_sin_melado.webp' },
      fresa: { thumb: './assets/builder/melados/thumb_fresa.webp', layer: './assets/builder/melados/layer_fresa.webp' },
      pina: { thumb: './assets/builder/melados/thumb_pina.webp', layer: './assets/builder/melados/layer_pina.webp' },
      durazno: { thumb: './assets/builder/melados/thumb_durazno.webp', layer: './assets/builder/melados/layer_durazno.webp' },
      mora: { thumb: './assets/builder/melados/thumb_mora.webp', layer: './assets/builder/melados/layer_mora.webp' },
      ciruelas_pasas: { thumb: './assets/builder/melados/thumb_ciruelas_pasas.webp', layer: './assets/builder/melados/layer_ciruelas_pasas.webp' },
      parchita: { thumb: './assets/builder/melados/thumb_parchita.webp', layer: './assets/builder/melados/layer_parchita.webp' }
    },
    cereals: {
      sin_cereal: { thumb: './assets/builder/melados/thumb_sin_melado.webp' },
      granola: { thumb: './assets/builder/cereals/thumb_granola.webp', layer: './assets/builder/cereals/layer_granola.webp' },
      zucaritas: { thumb: './assets/builder/cereals/thumb_zucaritas.webp', layer: './assets/builder/cereals/layer_zucaritas.webp' },
      chocozucaritas: { thumb: './assets/builder/cereals/thumb_chocozucaritas.webp', layer: './assets/builder/cereals/layer_chocozucaritas.webp' },
      cornflakes: { thumb: './assets/builder/cereals/thumb_cornflakes.webp', layer: './assets/builder/cereals/layer_cornflakes.webp' }
    },
    fruits: {
      fresa: { thumb: './assets/builder/fruits/thumb_fresa.webp', sprite: './assets/builder/fruits/fresa.webp' },
      kiwi: { thumb: './assets/builder/fruits/thumb_kiwi.webp', sprite: './assets/builder/fruits/kiwi.webp' },
      durazno: { thumb: './assets/builder/fruits/thumb_durazno.webp', sprite: './assets/builder/fruits/durazno.webp' },
      uva: { thumb: './assets/builder/fruits/thumb_uva.webp', sprite: './assets/builder/fruits/uva.webp' },
      pina: { thumb: './assets/builder/fruits/thumb_pina.webp', sprite: './assets/builder/fruits/pina.webp' },
      manzana_verde: { thumb: './assets/builder/fruits/thumb_manzana_verde.webp', sprite: './assets/builder/fruits/manzana_verde.webp' },
      manzana_amarilla: { thumb: './assets/builder/fruits/thumb_manzana_amarilla.webp', sprite: './assets/builder/fruits/manzana_amarilla.webp' },
      manzana_roja: { thumb: './assets/builder/fruits/thumb_manzana_roja.webp', sprite: './assets/builder/fruits/manzana_roja.webp' },
      cambur: { thumb: './assets/builder/fruits/thumb_cambur.webp', sprite: './assets/builder/fruits/cambur.webp' }
    },
    toppings: {
      arandanos: { thumb: './assets/builder/toppings/thumb_arandanos.webp', sprite: './assets/builder/toppings/arandanos.webp' },
      nueces: { thumb: './assets/builder/toppings/thumb_nueces.webp', sprite: './assets/builder/toppings/nueces.webp' },
      almendras: { thumb: './assets/builder/toppings/thumb_almendras.webp', sprite: './assets/builder/toppings/almendras.webp' },
      chocolate: { thumb: './assets/builder/toppings/thumb_chocolate.webp', sprite: './assets/builder/toppings/chocolate.webp' },
      chocolate_blanco: { thumb: './assets/builder/toppings/thumb_chocolate_blanco.webp', sprite: './assets/builder/toppings/chocolate_blanco.webp' },
      ciruelas_pasas: { thumb: './assets/builder/toppings/thumb_ciruelas_pasas.webp', sprite: './assets/builder/toppings/ciruelas_pasas.webp' },
      crema_pistacho: { thumb: './assets/builder/toppings/thumb_crema_pistacho.webp', sprite: './assets/builder/toppings/crema_pistacho.webp' }
    }
  };

  const SIZES = [
    { id: '10oz', label: '10 oz', name: 'Parfait 10 oz', price: 5 },
    { id: '14oz', label: '14 oz', name: 'Parfait 14 oz', price: 6 },
    { id: '24oz', label: '24 oz', name: 'Parfait 24 oz', price: 12 }
  ];

  /* Exact interior masks aligned strictly inside cup_10oz.webp, cup_14oz.webp & cup_24oz.webp (600x760) */
  const CUP_GEOMETRY = {
    '10oz': {
      meladoClip: 'polygon(32.8% 72.8%, 38% 74.0%, 44% 74.7%, 50% 75.0%, 56% 74.7%, 62% 74.0%, 67.0% 72.8%, 65.0% 85.0%, 64.4% 88.6%, 58% 89.6%, 50% 90.0%, 42% 89.6%, 35.6% 88.6%, 35.0% 85.0%)',
      cerealClip: 'polygon(29.0% 48.8%, 36% 50.0%, 43% 50.7%, 50% 51.0%, 57% 50.7%, 64% 50.0%, 70.8% 48.8%, 68.5% 61.2%, 62% 62.4%, 56% 63.0%, 50% 63.2%, 44% 63.0%, 38% 62.4%, 31.2% 61.2%)',
      sheenClip: 'polygon(27.5% 43%, 72.2% 43%, 64.4% 88.8%, 35.6% 88.8%)',
      rimY: 35.0,
      rimLeft: 25,
      rimRight: 75
    },
    '14oz': {
      meladoClip: 'polygon(31.6% 72.4%, 37% 73.7%, 44% 74.5%, 50% 74.8%, 56% 74.5%, 63% 73.7%, 68.4% 72.4%, 66.0% 85.0%, 64.7% 88.6%, 58% 89.6%, 50% 90.0%, 42% 89.6%, 35.3% 88.6%, 34.0% 85.0%)',
      cerealClip: 'polygon(27.2% 47.8%, 35% 49.1%, 43% 49.9%, 50% 50.2%, 57% 49.9%, 65% 49.1%, 72.8% 47.8%, 70.1% 61.2%, 63% 62.4%, 56% 63.0%, 50% 63.2%, 44% 63.0%, 37% 62.4%, 29.8% 61.2%)',
      sheenClip: 'polygon(25.2% 43%, 74.8% 43%, 64.7% 88.8%, 35.3% 88.8%)',
      rimY: 32.8,
      rimLeft: 22,
      rimRight: 78
    },
    '24oz': {
      meladoClip: 'polygon(29.8% 72.6%, 37% 73.9%, 44% 74.7%, 51.8% 75.0%, 59% 74.7%, 66% 73.9%, 73.4% 72.6%, 71.6% 82.0%, 70.4% 85.2%, 68.6% 87.2%, 65.5% 88.8%, 58% 89.6%, 51.8% 89.9%, 45% 89.6%, 37.8% 88.8%, 34.6% 87.2%, 32.8% 85.2%, 31.4% 82.0%)',
      cerealClip: 'polygon(25.6% 47.6%, 34% 49.0%, 43% 49.8%, 51.5% 50.1%, 60% 49.8%, 69% 49.0%, 76.8% 47.6%, 75.5% 60.8%, 68% 62.0%, 60% 62.7%, 51.5% 62.9%, 43% 62.7%, 35% 62.0%, 27.3% 60.8%)',
      sheenClip: 'polygon(24.6% 43%, 77.8% 43%, 69.0% 87.0%, 66.2% 88.8%, 37.4% 88.8%, 34.2% 87.0%)',
      rimY: 31.6,
      rimLeft: 20,
      rimRight: 80
    }
  };

  /* Fixed Melados ONLY (Seasonal flavors hidden per directive #5) */
  const MELADOS = [
    { name: 'Sin melado', slug: 'sin_melado', thumb: PHOTOS.melados.sin_melado.thumb, color: '#E5DDD6', none: true },
    { name: 'Fresa', slug: 'fresa', thumb: PHOTOS.melados.fresa.thumb, layer: PHOTOS.melados.fresa.layer, color: '#C8194B' },
    { name: 'Piña', slug: 'pina', thumb: PHOTOS.melados.pina.thumb, layer: PHOTOS.melados.pina.layer, color: '#E5A00D' },
    { name: 'Durazno', slug: 'durazno', thumb: PHOTOS.melados.durazno.thumb, layer: PHOTOS.melados.durazno.layer, color: '#EA7324' },
    { name: 'Mora', slug: 'mora', thumb: PHOTOS.melados.mora.thumb, layer: PHOTOS.melados.mora.layer, color: '#5B1A6E' },
    { name: 'Ciruelas pasas', slug: 'ciruelas_pasas', thumb: PHOTOS.melados.ciruelas_pasas.thumb, layer: PHOTOS.melados.ciruelas_pasas.layer, color: '#4A1228' },
    { name: 'Parchita', slug: 'parchita', thumb: PHOTOS.melados.parchita.thumb, layer: PHOTOS.melados.parchita.layer, color: '#D99B06' }
  ];

  const CEREALS = [
    { name: 'Sin cereal', slug: 'sin_cereal', thumb: PHOTOS.cereals.sin_cereal.thumb, none: true },
    { name: 'Granola', slug: 'granola', thumb: PHOTOS.cereals.granola.thumb, layer: PHOTOS.cereals.granola.layer },
    { name: 'Zucaritas', slug: 'zucaritas', thumb: PHOTOS.cereals.zucaritas.thumb, layer: PHOTOS.cereals.zucaritas.layer },
    { name: 'Chocozucaritas', slug: 'chocozucaritas', thumb: PHOTOS.cereals.chocozucaritas.thumb, layer: PHOTOS.cereals.chocozucaritas.layer },
    { name: 'Cornflakes', slug: 'cornflakes', thumb: PHOTOS.cereals.cornflakes.thumb, layer: PHOTOS.cereals.cornflakes.layer }
  ];

  /* 9 Fruits — Rule: "Uva" CANNOT go alone as the only fruit! */
  const FRUITS = [
    { name: 'Fresa', slug: 'fresa', thumb: PHOTOS.fruits.fresa.thumb, sprite: PHOTOS.fruits.fresa.sprite },
    { name: 'Kiwi', slug: 'kiwi', thumb: PHOTOS.fruits.kiwi.thumb, sprite: PHOTOS.fruits.kiwi.sprite },
    { name: 'Durazno', slug: 'durazno', thumb: PHOTOS.fruits.durazno.thumb, sprite: PHOTOS.fruits.durazno.sprite },
    { name: 'Uva', slug: 'uva', thumb: PHOTOS.fruits.uva.thumb, sprite: PHOTOS.fruits.uva.sprite, noAlone: true },
    { name: 'Piña', slug: 'pina', thumb: PHOTOS.fruits.pina.thumb, sprite: PHOTOS.fruits.pina.sprite },
    { name: 'Manzana verde', slug: 'manzana_verde', thumb: PHOTOS.fruits.manzana_verde.thumb, sprite: PHOTOS.fruits.manzana_verde.sprite },
    { name: 'Manzana amarilla', slug: 'manzana_amarilla', thumb: PHOTOS.fruits.manzana_amarilla.thumb, sprite: PHOTOS.fruits.manzana_amarilla.sprite },
    { name: 'Manzana roja', slug: 'manzana_roja', thumb: PHOTOS.fruits.manzana_roja.thumb, sprite: PHOTOS.fruits.manzana_roja.sprite },
    { name: 'Cambur', slug: 'cambur', thumb: PHOTOS.fruits.cambur.thumb, sprite: PHOTOS.fruits.cambur.sprite }
  ];

  const TOPPINGS = [
    { name: 'Arándanos', slug: 'arandanos', price: 1, kind: 'extra', thumb: PHOTOS.toppings.arandanos.thumb, sprite: PHOTOS.toppings.arandanos.sprite },
    { name: 'Nueces', slug: 'nueces', price: 1, kind: 'extra', thumb: PHOTOS.toppings.nueces.thumb, sprite: PHOTOS.toppings.nueces.sprite },
    { name: 'Almendras', slug: 'almendras', price: 1, kind: 'extra', thumb: PHOTOS.toppings.almendras.thumb, sprite: PHOTOS.toppings.almendras.sprite },
    { name: 'Chocolate', slug: 'chocolate', price: 1, kind: 'extra', thumb: PHOTOS.toppings.chocolate.thumb, sprite: PHOTOS.toppings.chocolate.sprite },
    { name: 'Chocolate blanco', slug: 'chocolate_blanco', price: 1, kind: 'extra', thumb: PHOTOS.toppings.chocolate_blanco.thumb, sprite: PHOTOS.toppings.chocolate_blanco.sprite },
    { name: 'Ciruelas pasas', slug: 'ciruelas_pasas', price: 1, kind: 'extra', thumb: PHOTOS.toppings.ciruelas_pasas.thumb, sprite: PHOTOS.toppings.ciruelas_pasas.sprite },
    { name: 'Crema de pistacho', slug: 'crema_pistacho', price: 2, kind: 'premium', thumb: PHOTOS.toppings.crema_pistacho.thumb, sprite: PHOTOS.toppings.crema_pistacho.sprite }
  ];

  /* Signature Combinations — ONLY "Más vendido" & "Edición Limitada" carry redesigned badges; NO seasonal jams */
  const SIGNATURE_COMBOS = [
    {
      id: 'clasico-yougurt',
      name: 'Clásico Yougurt',
      specialBadge: 'bestseller',
      img: PHOTOS.comboClasico,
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
      img: PHOTOS.comboBosque,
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
      img: PHOTOS.comboChoco,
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
      img: PHOTOS.comboParchita,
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
      img: PHOTOS.comboManzana,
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

  /* ===== PHOTOREALISTIC INGREDIENT THUMBS & LAYERED CUP COMPOSITOR ===== */
  function renderIngThumb(src) {
    return '<img class="ing-photo-thumb" src="' + escHtml(src) + '" alt="" width="56" height="56" loading="lazy" decoding="async">';
  }

  function createCupStage(cupCanvas) {
    cupCanvas.innerHTML =
      '<div class="cup-stage-real">' +
        '<img class="cup-layer cup-base-photo" src="' + escHtml(PHOTOS.cups['14oz']) + '" alt="Vaso de yogurt blanco Yougurt Venezuela 14 oz armándose en vivo" width="600" height="760">' +
        '<div class="cup-layer cup-melado-slot" aria-hidden="true"></div>' +
        '<div class="cup-layer cup-cereal-slot" aria-hidden="true"></div>' +
        '<div class="cup-layer cup-plastic-sheen" aria-hidden="true"></div>' +
        '<img class="cup-layer cup-sticker-front" src="' + escHtml(PHOTOS.stickers['14oz']) + '" alt="" width="600" height="760" aria-hidden="true">' +
        '<div class="cup-layer cup-fruits-crown" aria-hidden="true"></div>' +
        '<div class="cup-layer cup-toppings-crown" aria-hidden="true"></div>' +
      '</div>';

    const basePhoto = cupCanvas.querySelector('.cup-base-photo');
    const meladoSlot = cupCanvas.querySelector('.cup-melado-slot');
    const cerealSlot = cupCanvas.querySelector('.cup-cereal-slot');
    const sheenSlot = cupCanvas.querySelector('.cup-plastic-sheen');
    const stickerFront = cupCanvas.querySelector('.cup-sticker-front');
    const fruitsCrown = cupCanvas.querySelector('.cup-fruits-crown');
    const toppingsCrown = cupCanvas.querySelector('.cup-toppings-crown');

    const prev = { sizeId: null, melado: null, cereal: null, fruitsKey: null, toppingsKey: null };

    function update(state) {
      const geom = CUP_GEOMETRY[state.sizeId] || CUP_GEOMETRY['14oz'];
      const sizeChanged = prev.sizeId !== state.sizeId;

      if (sizeChanged) {
        const szObj = getSizeObj(state.sizeId);
        cupCanvas.dataset.scale = state.sizeId;
        basePhoto.src = PHOTOS.cups[state.sizeId] || PHOTOS.cups['14oz'];
        basePhoto.alt = 'Vaso de yogurt blanco Yougurt Venezuela ' + szObj.label + ' armándose en vivo';
        stickerFront.src = PHOTOS.stickers[state.sizeId] || PHOTOS.stickers['14oz'];
        meladoSlot.style.clipPath = geom.meladoClip;
        cerealSlot.style.clipPath = geom.cerealClip;
        sheenSlot.style.clipPath = geom.sheenClip;
        prev.sizeId = state.sizeId;
      }

      if (prev.melado !== state.melado) {
        const mObj = MELADOS.find(function (m) { return m.name === state.melado; }) || MELADOS[0];
        if (!mObj.none && mObj.layer) {
          meladoSlot.style.backgroundImage = 'url("' + mObj.layer + '")';
          meladoSlot.classList.add('is-visible');
        } else {
          meladoSlot.classList.remove('is-visible');
        }
        prev.melado = state.melado;
      }

      if (prev.cereal !== state.cereal) {
        const cObj = CEREALS.find(function (c) { return c.name === state.cereal; }) || CEREALS[0];
        if (!cObj.none && cObj.layer) {
          cerealSlot.style.backgroundImage = 'url("' + cObj.layer + '")';
          cerealSlot.classList.add('is-visible');
        } else {
          cerealSlot.classList.remove('is-visible');
        }
        prev.cereal = state.cereal;
      }

      const rw = geom.rimRight - geom.rimLeft;
      const fruitsKey = state.fruits.join('|');
      if (sizeChanged || prev.fruitsKey !== fruitsKey) {
        if (!state.fruits.length) {
          fruitsCrown.replaceChildren();
        } else {
          const fruitSlots = [
            { px: 0.27, dy: -3.6, w: 0.30, rot: -16, z: 1 },
            { px: 0.65, dy: -3.8, w: 0.30, rot: 16, z: 1 },
            { px: 0.17, dy: -0.6, w: 0.31, rot: -22, z: 2 },
            { px: 0.50, dy: -1.6, w: 0.33, rot: 5, z: 3 },
            { px: 0.81, dy: -0.4, w: 0.31, rot: 20, z: 2 }
          ];
          fruitsCrown.innerHTML = fruitSlots.map(function (sl, idx) {
            const fname = state.fruits[idx % state.fruits.length];
            const fObj = FRUITS.find(function (f) { return f.name === fname; });
            if (!fObj || !fObj.sprite) return '';
            const leftPct = (geom.rimLeft + rw * sl.px).toFixed(2);
            const topPct = (geom.rimY + sl.dy).toFixed(2);
            const widthPct = (rw * sl.w).toFixed(2);
            return '<img class="cup-fruit-piece cup-piece-enter" src="' + escHtml(fObj.sprite) + '" alt="" style="left:' + leftPct + '%;top:' + topPct + '%;width:' + widthPct + '%;z-index:' + sl.z + ';--rot:' + sl.rot + 'deg;transform:translate(-50%,-50%) rotate(' + sl.rot + 'deg);">';
          }).join('');
        }
        prev.fruitsKey = fruitsKey;
      }

      const toppingsKey = state.toppings.join('|');
      if (sizeChanged || prev.toppingsKey !== toppingsKey) {
        if (!state.toppings.length) {
          toppingsCrown.replaceChildren();
        } else {
          let html = '';
          if (state.toppings.indexOf('Crema de pistacho') !== -1) {
            html += '<img class="cup-pistacho-ribbon cup-piece-enter" src="' + escHtml(PHOTOS.toppings.crema_pistacho.sprite) + '" alt="" style="left:50%;top:' + (geom.rimY + 1.0).toFixed(2) + '%;width:' + (rw * 0.94).toFixed(2) + '%;--rot:0deg;transform:translate(-50%,-50%);">';
          }
          const extras = state.toppings.filter(function (n) { return n !== 'Crema de pistacho'; });
          if (extras.length) {
            const topSlots = [
              { px: 0.36, dy: -5.2, w: 0.22, rot: -14, z: 3 },
              { px: 0.56, dy: -5.8, w: 0.23, rot: 8, z: 4 },
              { px: 0.72, dy: -4.2, w: 0.21, rot: 18, z: 3 },
              { px: 0.24, dy: -3.2, w: 0.20, rot: -20, z: 3 },
              { px: 0.46, dy: -2.4, w: 0.21, rot: -6, z: 4 },
              { px: 0.68, dy: -1.8, w: 0.20, rot: 12, z: 4 }
            ];
            const pieceCount = Math.min(6, Math.max(3, extras.length * 2));
            for (let idx = 0; idx < pieceCount; idx++) {
              const tname = extras[idx % extras.length];
              const tObj = getToppingObj(tname);
              const sl = topSlots[idx];
              if (!tObj || !tObj.sprite) continue;
              const leftPct = (geom.rimLeft + rw * sl.px).toFixed(2);
              const topPct = (geom.rimY + sl.dy).toFixed(2);
              const widthPct = (rw * sl.w).toFixed(2);
              html += '<img class="cup-topping-piece cup-piece-enter" src="' + escHtml(tObj.sprite) + '" alt="" style="left:' + leftPct + '%;top:' + topPct + '%;width:' + widthPct + '%;z-index:' + sl.z + ';--rot:' + sl.rot + 'deg;transform:translate(-50%,-50%) rotate(' + sl.rot + 'deg);">';
            }
          }
          toppingsCrown.innerHTML = html;
        }
        prev.toppingsKey = toppingsKey;
      }
    }

    return { update: update };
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
      window.matchMedia('(min-width: 961px)').addEventListener('change', function (mq) {
        if (mq.matches) {
          mobileNavPanel.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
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
        '<dialog class="legal-modal" id="legalModal" closedby="any" aria-labelledby="legalTitle">' +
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
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      cartModal.addEventListener('click', function (e) { if (e.target === cartModal) cartModal.close(); });
    }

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
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      legalModal.addEventListener('click', function (e) { if (e.target === legalModal) legalModal.close(); });
    }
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
            '<img src="' + c.img + '" alt="' + c.name + ' — Yougurt Venezuela" width="800" height="600" loading="lazy">' +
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

    const cupStage = createCupStage(cupCanvas);

    sizeSwitchEl.innerHTML = SIZES.map(function (s) {
      return '<button type="button" data-bsize="' + escHtml(s.id) + '">' + escHtml(s.label) + ' · ' + escHtml(fmtUsd(s.price)) + '</button>';
    }).join('');

    meladoGrid.innerHTML = MELADOS.map(function (m) {
      return '<button type="button" class="ing-tile" data-bmelado="' + escHtml(m.name) + '">' +
        '<span class="ing-tile-check">✓</span>' +
        '<span class="ing-thumb">' + renderIngThumb(m.thumb) + '</span>' +
        '<span class="ing-name">' + escHtml(m.name) + '</span>' +
        '<span class="ing-price-tag inc">' + (m.none ? 'Opcional' : 'Incluido') + '</span>' +
      '</button>';
    }).join('');

    cerealGrid.innerHTML = CEREALS.map(function (c) {
      return '<button type="button" class="ing-tile" data-bcereal="' + escHtml(c.name) + '">' +
        '<span class="ing-tile-check">✓</span>' +
        '<span class="ing-thumb">' + renderIngThumb(c.thumb) + '</span>' +
        '<span class="ing-name">' + escHtml(c.name) + '</span>' +
        '<span class="ing-price-tag inc">' + (c.none ? 'Opcional' : 'Incluido') + '</span>' +
      '</button>';
    }).join('');

    fruitsGrid.innerHTML = FRUITS.map(function (f) {
      return '<button type="button" class="ing-tile" data-bfruit="' + escHtml(f.name) + '">' +
        '<span class="ing-tile-check">✓</span>' +
        '<span class="ing-thumb">' + renderIngThumb(f.thumb) + '</span>' +
        '<span class="ing-name">' + escHtml(f.name) + '</span>' +
        '<span class="ing-price-tag inc">' + (f.noAlone ? 'Combinada' : 'Incluida') + '</span>' +
      '</button>';
    }).join('');

    toppingsGrid.innerHTML = TOPPINGS.map(function (t) {
      return '<button type="button" class="ing-tile" data-btopping="' + escHtml(t.name) + '">' +
        '<span class="ing-tile-check">✓</span>' +
        '<span class="ing-thumb">' + renderIngThumb(t.thumb) + '</span>' +
        '<span class="ing-name">' + escHtml(t.name) + '</span>' +
        '<span class="ing-price-tag nums">+' + escHtml(fmtUsd(t.price)) + '</span>' +
      '</button>';
    }).join('');

    function renderBuilder() {
      const sz = getSizeObj(state.sizeId);
      const topCost = calcToppingsPrice(state.toppings);
      const unit = sz.price + topCost;
      const lineTotal = unit * state.qty;
      const fCount = state.fruits.length;
      const isGrapeAlone = fCount === 1 && state.fruits[0] === 'Uva';

      /* 1. Photorealistic Cup Compositor (real 10/14/24oz cups + melado bottom + cereal center + fruits/toppings) */
      stageSizePill.textContent = sz.label + ' · ' + fmtUsd(sz.price);
      cupStage.update(state);

      /* Legend chips under cup */
      const chips = [];
      if (state.melado !== 'Sin melado') chips.push('Melado: ' + state.melado);
      if (state.cereal !== 'Sin cereal') chips.push('Centro: ' + state.cereal);
      state.fruits.forEach(function (f) { chips.push(f); });
      state.toppings.forEach(function (t) { chips.push(t); });
      stageLegend.innerHTML = chips.length
        ? chips.map(function (c) { return '<span class="legend-chip">' + escHtml(c) + '</span>'; }).join('')
        : '<span class="legend-chip">Solo yogurt blanco · empieza eligiendo tus ingredientes</span>';

      /* 2. Unified Size Pill Switch */
      sizeSwitchEl.querySelectorAll('[data-bsize]').forEach(function (btn) {
        btn.classList.toggle('active', btn.dataset.bsize === state.sizeId);
      });

      /* 3. Melado Grid active states */
      meladoGrid.querySelectorAll('[data-bmelado]').forEach(function (btn) {
        btn.classList.toggle('picked', btn.dataset.bmelado === state.melado);
      });

      /* 4. Cereal o centro Grid active states */
      cerealGrid.querySelectorAll('[data-bcereal]').forEach(function (btn) {
        btn.classList.toggle('picked', btn.dataset.bcereal === state.cereal);
      });

      /* 5. Fruits Grid active/disabled states (1–4 included · Grape CANNOT go alone!) */
      fruitRulePill.textContent = fCount + ' / 4 · ' + (isGrapeAlone ? 'Acompaña la uva' : (fCount >= 1 ? 'Listo' : 'Obligatorio'));
      fruitRulePill.className = 'step-rule-pill nums ' + (fCount >= 1 && !isGrapeAlone ? 'ok' : 'need');

      fruitsGrid.querySelectorAll('[data-bfruit]').forEach(function (btn) {
        const picked = state.fruits.indexOf(btn.dataset.bfruit) !== -1;
        btn.classList.toggle('picked', picked);
        btn.disabled = !picked && fCount >= 4;
      });

      /* 6. Topping Grid active states (Extras +$1 & Crema de pistacho +$2) */
      toppingRulePill.textContent = topCost > 0 ? '+' + fmtUsd(topCost) : 'Extras +$1 · Pistacho +$2';
      toppingRulePill.className = 'step-rule-pill nums' + (topCost > 0 ? ' ok' : '');

      toppingsGrid.querySelectorAll('[data-btopping]').forEach(function (btn) {
        btn.classList.toggle('picked', state.toppings.indexOf(btn.dataset.btopping) !== -1);
      });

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

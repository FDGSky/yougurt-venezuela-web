(function () {
  'use strict';

  const WA_NUMBER = '584243023768';
  const BCV_RATE = 938.40;
  const CART_KEY = 'yougurt_cart_v4';

  /* ===== CENTRALIZED MEDIA PATHS (Replace with your real photos in seconds) ===== */
  const TRANSPARENT_PX = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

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
    lips: {
      '10oz': './assets/builder/cups/lip_10oz.webp?v=20261214f',
      '14oz': './assets/builder/cups/lip_14oz.webp?v=20261214f',
      '24oz': './assets/builder/cups/lip_24oz.webp?v=20261214f'
    },
    meladoLayer: function (sizeId, slug) {
      return './assets/builder/layers/melado_' + sizeId + '_' + slug + '.webp?v=20261214f';
    },
    cerealLayer: function (sizeId, slug) {
      return './assets/builder/layers/cereal_' + sizeId + '_' + slug + '.webp?v=20261214f';
    },
    fruitPiece: function (slug) {
      return './assets/builder/fruits/piece_' + slug + '.webp?v=20261214f';
    },
    toppingPiece: function (slug) {
      return './assets/builder/toppings/piece_' + slug + '.webp?v=20261214f';
    },
    fruitLayer: function (sizeId, slug) {
      return './assets/builder/layers/fruit_' + sizeId + '_' + slug + '.webp';
    },
    toppingLayer: function (sizeId, slug) {
      return './assets/builder/layers/topping_' + sizeId + '_' + slug + '.webp';
    },
    melados: {
      sin_melado: { thumb: './assets/builder/melados/thumb_sin_melado.webp' },
      fresa: { thumb: './assets/builder/melados/thumb_fresa.webp' },
      pina: { thumb: './assets/builder/melados/thumb_pina.webp' },
      durazno: { thumb: './assets/builder/melados/thumb_durazno.webp' },
      mora: { thumb: './assets/builder/melados/thumb_mora.webp' },
      ciruelas_pasas: { thumb: './assets/builder/melados/thumb_ciruelas_pasas.webp' },
      parchita: { thumb: './assets/builder/melados/thumb_parchita.webp' }
    },
    cereals: {
      sin_cereal: { thumb: './assets/builder/melados/thumb_sin_melado.webp' },
      granola: { thumb: './assets/builder/cereals/thumb_granola.webp' },
      zucaritas: { thumb: './assets/builder/cereals/thumb_zucaritas.webp' },
      chocozucaritas: { thumb: './assets/builder/cereals/thumb_chocozucaritas.webp' },
      cornflakes: { thumb: './assets/builder/cereals/thumb_cornflakes.webp' }
    },
    fruits: {
      fresa: { thumb: './assets/builder/fruits/thumb_fresa.webp' },
      kiwi: { thumb: './assets/builder/fruits/thumb_kiwi.webp' },
      durazno: { thumb: './assets/builder/fruits/thumb_durazno.webp' },
      uva: { thumb: './assets/builder/fruits/thumb_uva.webp' },
      pina: { thumb: './assets/builder/fruits/thumb_pina.webp' },
      manzana_verde: { thumb: './assets/builder/fruits/thumb_manzana_verde.webp' },
      manzana_amarilla: { thumb: './assets/builder/fruits/thumb_manzana_amarilla.webp' },
      manzana_roja: { thumb: './assets/builder/fruits/thumb_manzana_roja.webp' },
      cambur: { thumb: './assets/builder/fruits/thumb_cambur.webp' }
    },
    toppings: {
      arandanos: { thumb: './assets/builder/toppings/thumb_arandanos.webp' },
      nueces: { thumb: './assets/builder/toppings/thumb_nueces.webp' },
      almendras: { thumb: './assets/builder/toppings/thumb_almendras.webp' },
      chocolate: { thumb: './assets/builder/toppings/thumb_chocolate.webp' },
      chocolate_blanco: { thumb: './assets/builder/toppings/thumb_chocolate_blanco.webp' },
      ciruelas_pasas: { thumb: './assets/builder/toppings/thumb_ciruelas_pasas.webp?v=20261214f' },
      crema_pistacho: { thumb: './assets/builder/toppings/thumb_crema_pistacho.webp' }
    }
  };

  const SIZES = [
    { id: '10oz', label: '10 oz', name: 'Parfait 10 oz', price: 5 },
    { id: '14oz', label: '14 oz', name: 'Parfait 14 oz', price: 6 },
    { id: '24oz', label: '24 oz', name: 'Parfait 24 oz', price: 12 }
  ];

  /* 39 Real Finished Cups Curated from Google Photos Yougurt Archive */
  const REAL_CUPS = [
    { id: 'rc_01', src: './assets/builder/real_cups/rc_01.webp', size: '14oz', melado: 'Fresa', cereal: 'Granola', fruits: ['Fresa', 'Kiwi', 'Durazno', 'Manzana verde'], toppings: [] },
    { id: 'rc_02', src: './assets/builder/real_cups/rc_02.webp', size: '14oz', melado: 'Fresa', cereal: 'Granola', fruits: ['Fresa', 'Kiwi', 'Manzana verde', 'Manzana roja'], toppings: [] },
    { id: 'rc_03', src: './assets/builder/real_cups/rc_03.webp', size: '10oz', melado: 'Fresa', cereal: 'Sin cereal', fruits: ['Fresa'], toppings: [] },
    { id: 'rc_04', src: './assets/builder/real_cups/rc_04.webp', size: '14oz', melado: 'Fresa', cereal: 'Granola', fruits: ['Fresa', 'Durazno', 'Cambur'], toppings: ['Chocolate', 'Nueces', 'Almendras'] },
    { id: 'rc_05', src: './assets/builder/real_cups/rc_05.webp', size: '14oz', melado: 'Fresa', cereal: 'Granola', fruits: ['Uva', 'Kiwi', 'Fresa'], toppings: ['Arándanos'] },
    { id: 'rc_06', src: './assets/builder/real_cups/rc_06.webp', size: '14oz', melado: 'Fresa', cereal: 'Granola', fruits: ['Kiwi', 'Uva', 'Manzana amarilla', 'Durazno'], toppings: [] },
    { id: 'rc_07', src: './assets/builder/real_cups/rc_07.webp', size: '14oz', melado: 'Parchita', cereal: 'Granola', fruits: ['Kiwi', 'Fresa', 'Piña'], toppings: [] },
    { id: 'rc_08', src: './assets/builder/real_cups/rc_08.webp', size: '10oz', melado: 'Parchita', cereal: 'Granola', fruits: ['Piña', 'Fresa'], toppings: [] },
    { id: 'rc_09', src: './assets/builder/real_cups/rc_09.webp', size: '14oz', melado: 'Piña', cereal: 'Granola', fruits: ['Fresa', 'Durazno', 'Piña', 'Manzana amarilla'], toppings: [] },
    { id: 'rc_10', src: './assets/builder/real_cups/rc_10.webp', size: '14oz', melado: 'Piña', cereal: 'Granola', fruits: ['Piña', 'Kiwi', 'Manzana verde'], toppings: [] },
    { id: 'rc_11', src: './assets/builder/real_cups/rc_11.webp', size: '24oz', melado: 'Piña', cereal: 'Granola', fruits: ['Kiwi', 'Fresa', 'Durazno'], toppings: ['Nueces', 'Arándanos'] },
    { id: 'rc_12', src: './assets/builder/real_cups/rc_12.webp', size: '14oz', melado: 'Durazno', cereal: 'Granola', fruits: ['Fresa', 'Durazno', 'Manzana amarilla'], toppings: ['Nueces', 'Almendras', 'Chocolate'] },
    { id: 'rc_13', src: './assets/builder/real_cups/rc_13.webp', size: '14oz', melado: 'Durazno', cereal: 'Granola', fruits: ['Fresa', 'Kiwi', 'Durazno'], toppings: ['Chocolate', 'Chocolate blanco'] },
    { id: 'rc_14', src: './assets/builder/real_cups/rc_14.webp', size: '14oz', melado: 'Durazno', cereal: 'Zucaritas', fruits: ['Durazno', 'Kiwi'], toppings: [] },
    { id: 'rc_15', src: './assets/builder/real_cups/rc_15.webp', size: '10oz', melado: 'Durazno', cereal: 'Granola', fruits: ['Kiwi', 'Durazno'], toppings: ['Almendras', 'Arándanos'] },
    { id: 'rc_16', src: './assets/builder/real_cups/rc_16.webp', size: '14oz', melado: 'Mora', cereal: 'Granola', fruits: ['Kiwi', 'Piña'], toppings: [] },
    { id: 'rc_17', src: './assets/builder/real_cups/rc_17.webp', size: '14oz', melado: 'Mora', cereal: 'Granola', fruits: ['Kiwi', 'Manzana verde', 'Durazno'], toppings: ['Arándanos', 'Nueces'] },
    { id: 'rc_18', src: './assets/builder/real_cups/rc_18.webp', size: '24oz', melado: 'Mora', cereal: 'Chocozucaritas', fruits: ['Fresa', 'Kiwi', 'Manzana verde'], toppings: ['Arándanos'] },
    { id: 'rc_19', src: './assets/builder/real_cups/rc_19.webp', size: '24oz', melado: 'Mora', cereal: 'Sin cereal', fruits: ['Uva', 'Kiwi', 'Cambur', 'Durazno'], toppings: [] },
    { id: 'rc_20', src: './assets/builder/real_cups/rc_20.webp', size: '10oz', melado: 'Ciruelas pasas', cereal: 'Granola', fruits: ['Durazno', 'Uva'], toppings: ['Ciruelas pasas'] },
    { id: 'rc_21', src: './assets/builder/real_cups/rc_21.webp', size: '14oz', melado: 'Ciruelas pasas', cereal: 'Sin cereal', fruits: ['Durazno', 'Uva', 'Cambur'], toppings: ['Ciruelas pasas'] },
    { id: 'rc_22', src: './assets/builder/real_cups/rc_22.webp', size: '14oz', melado: 'Ciruelas pasas', cereal: 'Granola', fruits: ['Durazno'], toppings: ['Nueces', 'Almendras'] },
    { id: 'rc_23', src: './assets/builder/real_cups/rc_23.webp', size: '24oz', melado: 'Ciruelas pasas', cereal: 'Granola', fruits: ['Durazno', 'Kiwi', 'Cambur'], toppings: [] },
    { id: 'rc_24', src: './assets/builder/real_cups/rc_24.webp', size: '24oz', melado: 'Ciruelas pasas', cereal: 'Granola', fruits: ['Fresa', 'Kiwi', 'Manzana roja'], toppings: ['Arándanos'] },
    { id: 'rc_25', src: './assets/builder/real_cups/rc_25.webp', size: '14oz', melado: 'Piña', cereal: 'Zucaritas', fruits: ['Fresa', 'Piña', 'Durazno'], toppings: [] },
    { id: 'rc_26', src: './assets/builder/real_cups/rc_26.webp', size: '14oz', melado: 'Durazno', cereal: 'Cornflakes', fruits: ['Cambur', 'Durazno', 'Kiwi', 'Fresa'], toppings: [] },
    { id: 'rc_27', src: './assets/builder/real_cups/rc_27.webp', size: '14oz', melado: 'Fresa', cereal: 'Chocozucaritas', fruits: ['Kiwi', 'Piña'], toppings: ['Chocolate'] },
    { id: 'rc_28', src: './assets/builder/real_cups/rc_28.webp', size: '10oz', melado: 'Piña', cereal: 'Chocozucaritas', fruits: ['Manzana verde', 'Durazno', 'Piña'], toppings: [] },
    { id: 'rc_29', src: './assets/builder/real_cups/rc_29.webp', size: '14oz', melado: 'Sin melado', cereal: 'Sin cereal', fruits: ['Fresa', 'Kiwi', 'Cambur'], toppings: ['Chocolate'] },
    { id: 'rc_30', src: './assets/builder/real_cups/rc_30.webp', size: '14oz', melado: 'Sin melado', cereal: 'Granola', fruits: ['Cambur', 'Kiwi'], toppings: [] },
    { id: 'rc_31', src: './assets/builder/real_cups/rc_31.webp', size: '14oz', melado: 'Fresa', cereal: 'Granola', fruits: ['Uva', 'Durazno', 'Cambur'], toppings: ['Arándanos', 'Nueces'] },
    { id: 'rc_32', src: './assets/builder/real_cups/rc_32.webp', size: '24oz', melado: 'Fresa', cereal: 'Granola', fruits: ['Cambur', 'Fresa', 'Kiwi', 'Durazno'], toppings: ['Arándanos'] },
    { id: 'rc_33', src: './assets/builder/real_cups/rc_33.webp', size: '14oz', melado: 'Fresa', cereal: 'Granola', fruits: ['Fresa', 'Manzana roja', 'Manzana verde'], toppings: [] },
    { id: 'rc_34', src: './assets/builder/real_cups/rc_34.webp', size: '14oz', melado: 'Fresa', cereal: 'Granola', fruits: ['Fresa', 'Uva', 'Kiwi'], toppings: ['Arándanos', 'Chocolate'] },
    { id: 'rc_35', src: './assets/builder/real_cups/rc_35.webp', size: '14oz', melado: 'Fresa', cereal: 'Granola', fruits: ['Durazno'], toppings: ['Nueces', 'Almendras', 'Chocolate'] },
    { id: 'rc_36', src: './assets/builder/real_cups/rc_36.webp', size: '24oz', melado: 'Piña', cereal: 'Granola', fruits: ['Kiwi', 'Manzana verde', 'Piña'], toppings: [] },
    { id: 'rc_37', src: './assets/builder/real_cups/rc_37.webp', size: '14oz', melado: 'Mora', cereal: 'Granola', fruits: ['Durazno', 'Fresa'], toppings: ['Nueces', 'Almendras'] },
    { id: 'rc_38', src: './assets/builder/real_cups/rc_38.webp', size: '14oz', melado: 'Fresa', cereal: 'Granola', fruits: ['Kiwi'], toppings: ['Chocolate', 'Almendras', 'Nueces'] },
    { id: 'rc_pistacho', src: './assets/builder/real_cups/rc_pistacho.webp', size: '14oz', melado: 'Sin melado', cereal: 'Granola', fruits: ['Fresa', 'Kiwi'], toppings: ['Almendras', 'Arándanos', 'Crema de pistacho'] }
  ];

  function findBestRealCup(state) {
    if (state.toppings.indexOf('Crema de pistacho') !== -1) {
      const pCup = REAL_CUPS.find(function (c) { return c.id === 'rc_pistacho'; });
      if (pCup) return { cup: pCup, exactRatio: 1 };
    }
    const warmMelados = ['Piña', 'Durazno', 'Parchita'];
    const darkMelados = ['Mora', 'Ciruelas pasas'];
    let best = REAL_CUPS[0];
    let bestScore = -9999;

    REAL_CUPS.forEach(function (cup) {
      if (cup.id === 'rc_pistacho') return;
      let sc = 0;

      state.toppings.forEach(function (t) {
        if (cup.toppings.indexOf(t) !== -1) sc += 24;
      });
      if (state.toppings.indexOf('Chocolate') === -1 && cup.toppings.indexOf('Chocolate') !== -1) sc -= 4;
      if (state.toppings.indexOf('Ciruelas pasas') === -1 && cup.toppings.indexOf('Ciruelas pasas') !== -1) sc -= 4;

      if (cup.melado === state.melado) {
        sc += 20;
      } else if (
        (warmMelados.indexOf(state.melado) !== -1 && warmMelados.indexOf(cup.melado) !== -1) ||
        (darkMelados.indexOf(state.melado) !== -1 && darkMelados.indexOf(cup.melado) !== -1)
      ) {
        sc += 6;
      }

      if (cup.cereal === state.cereal) sc += 18;

      state.fruits.forEach(function (f) {
        if (cup.fruits.indexOf(f) !== -1) sc += 15;
      });
      cup.fruits.forEach(function (cf) {
        if (state.fruits.indexOf(cf) === -1) sc -= 2;
      });

      if (cup.size === state.sizeId) sc += 8;

      if (sc > bestScore) {
        bestScore = sc;
        best = cup;
      }
    });

    const maxPossible = (state.melado !== 'Sin melado' ? 20 : 20) + 18 + state.fruits.length * 15 + state.toppings.length * 24 + 8;
    return { cup: best, exactRatio: Math.max(0, Math.min(1, bestScore / Math.max(1, maxPossible))) };
  }

  /* Fixed Melados ONLY (Seasonal flavors hidden per directive #5) */
  const MELADOS = [
    { name: 'Sin melado', slug: 'sin_melado', thumb: PHOTOS.melados.sin_melado.thumb, color: '#E5DDD6', none: true },
    { name: 'Fresa', slug: 'fresa', thumb: PHOTOS.melados.fresa.thumb, color: '#C8194B' },
    { name: 'Piña', slug: 'pina', thumb: PHOTOS.melados.pina.thumb, color: '#E5A00D' },
    { name: 'Durazno', slug: 'durazno', thumb: PHOTOS.melados.durazno.thumb, color: '#EA7324' },
    { name: 'Mora', slug: 'mora', thumb: PHOTOS.melados.mora.thumb, color: '#5B1A6E' },
    { name: 'Ciruelas pasas', slug: 'ciruelas_pasas', thumb: PHOTOS.melados.ciruelas_pasas.thumb, color: '#4A1228' },
    { name: 'Parchita', slug: 'parchita', thumb: PHOTOS.melados.parchita.thumb, color: '#D99B06' }
  ];

  const CEREALS = [
    { name: 'Sin cereal', slug: 'sin_cereal', thumb: PHOTOS.cereals.sin_cereal.thumb, none: true },
    { name: 'Granola', slug: 'granola', thumb: PHOTOS.cereals.granola.thumb },
    { name: 'Zucaritas', slug: 'zucaritas', thumb: PHOTOS.cereals.zucaritas.thumb },
    { name: 'Chocozucaritas', slug: 'chocozucaritas', thumb: PHOTOS.cereals.chocozucaritas.thumb, hasLayer: false },
    { name: 'Cornflakes', slug: 'cornflakes', thumb: PHOTOS.cereals.cornflakes.thumb }
  ];

  /* 9 Fruits — Rule: "Uva" CANNOT go alone as the only fruit! */
  const FRUITS = [
    { name: 'Fresa', slug: 'fresa', thumb: PHOTOS.fruits.fresa.thumb },
    { name: 'Kiwi', slug: 'kiwi', thumb: PHOTOS.fruits.kiwi.thumb },
    { name: 'Durazno', slug: 'durazno', thumb: PHOTOS.fruits.durazno.thumb },
    { name: 'Uva', slug: 'uva', thumb: PHOTOS.fruits.uva.thumb, noAlone: true },
    { name: 'Piña', slug: 'pina', thumb: PHOTOS.fruits.pina.thumb },
    { name: 'Manzana verde', slug: 'manzana_verde', thumb: PHOTOS.fruits.manzana_verde.thumb },
    { name: 'Manzana amarilla', slug: 'manzana_amarilla', thumb: PHOTOS.fruits.manzana_amarilla.thumb },
    { name: 'Manzana roja', slug: 'manzana_roja', thumb: PHOTOS.fruits.manzana_roja.thumb },
    { name: 'Cambur', slug: 'cambur', thumb: PHOTOS.fruits.cambur.thumb }
  ];

  const TOPPINGS = [
    { name: 'Arándanos', slug: 'arandanos', price: 1, kind: 'extra', thumb: PHOTOS.toppings.arandanos.thumb },
    { name: 'Nueces', slug: 'nueces', price: 1, kind: 'extra', thumb: PHOTOS.toppings.nueces.thumb },
    { name: 'Almendras', slug: 'almendras', price: 1, kind: 'extra', thumb: PHOTOS.toppings.almendras.thumb },
    { name: 'Chocolate', slug: 'chocolate', price: 1, kind: 'extra', thumb: PHOTOS.toppings.chocolate.thumb },
    { name: 'Chocolate blanco', slug: 'chocolate_blanco', price: 1, kind: 'extra', thumb: PHOTOS.toppings.chocolate_blanco.thumb },
    { name: 'Ciruelas pasas', slug: 'ciruelas_pasas', price: 1, kind: 'extra', thumb: PHOTOS.toppings.ciruelas_pasas.thumb },
    { name: 'Crema de pistacho', slug: 'crema_pistacho', price: 2, kind: 'premium', thumb: PHOTOS.toppings.crema_pistacho.thumb, hasLayer: false }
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
    return '<img class="ing-photo-thumb" src="' + escHtml(src) + '" alt="" width="64" height="64" loading="lazy" decoding="async">';
  }

  function createCupStage(cupCanvas, refNoteEl) {
    cupCanvas.innerHTML =
      '<div class="cup-stage-real">' +
        '<img class="cup-layer cup-base-photo" src="' + escHtml(PHOTOS.cups['14oz']) + '" alt="Vaso de yogurt blanco Yougurt Venezuela 14 oz armándose en vivo" width="600" height="760">' +
        '<img class="cup-layer cup-real-melado" src="' + TRANSPARENT_PX + '" alt="" width="600" height="760" aria-hidden="true">' +
        '<img class="cup-layer cup-real-cereal" src="' + TRANSPARENT_PX + '" alt="" width="600" height="760" aria-hidden="true">' +
        '<img class="cup-layer cup-sticker-front" src="' + escHtml(PHOTOS.stickers['14oz']) + '" alt="" width="600" height="760" aria-hidden="true">' +
        '<div class="cup-crown-shadow" aria-hidden="true"></div>' +
        '<div class="cup-fruit-crown" aria-hidden="true"></div>' +
        '<img class="cup-layer cup-front-lip" src="' + escHtml(PHOTOS.lips['14oz']) + '" alt="" width="600" height="760" aria-hidden="true">' +
        '<div class="cup-toppings-layer" aria-hidden="true"></div>' +
        '<div class="cup-finished-wrap">' +
          '<img class="cup-finished-img buf-a" src="' + TRANSPARENT_PX + '" alt="" width="600" height="760">' +
          '<img class="cup-finished-img buf-b" src="' + TRANSPARENT_PX + '" alt="" width="600" height="760">' +
          '<div class="cup-finished-scrim" aria-hidden="true"></div>' +
        '</div>' +
        '<div class="cup-stage-meta">' +
          '<span class="cup-mode-badge">Vaso en blanco · elige tus ingredientes</span>' +
          '<button type="button" class="cup-view-toggle hidden">Foto real similar</button>' +
        '</div>' +
      '</div>';

    const basePhoto = cupCanvas.querySelector('.cup-base-photo');
    const meladoEl = cupCanvas.querySelector('.cup-real-melado');
    const cerealEl = cupCanvas.querySelector('.cup-real-cereal');
    const stickerFront = cupCanvas.querySelector('.cup-sticker-front');
    const crownShadowEl = cupCanvas.querySelector('.cup-crown-shadow');
    const crownEl = cupCanvas.querySelector('.cup-fruit-crown');
    const frontLipEl = cupCanvas.querySelector('.cup-front-lip');
    const toppingsEl = cupCanvas.querySelector('.cup-toppings-layer');
    const finishedWrap = cupCanvas.querySelector('.cup-finished-wrap');
    const bufA = cupCanvas.querySelector('.buf-a');
    const bufB = cupCanvas.querySelector('.buf-b');
    const modeBadge = cupCanvas.querySelector('.cup-mode-badge');
    const toggleBtn = cupCanvas.querySelector('.cup-view-toggle');

    const CUP_METRICS = {
      '10oz': { cx: 49.8, bowlY: 43.2, cw: 48.0, shadowTop: 38.2, shadowW: 44.0 },
      '14oz': { cx: 49.8, bowlY: 41.6, cw: 56.0, shadowTop: 36.2, shadowW: 51.5 },
      '24oz': { cx: 51.2, bowlY: 38.6, cw: 65.5, shadowTop: 33.2, shadowW: 60.0 }
    };
    const TOPPING_ORDER = ['nueces', 'almendras', 'chocolate', 'chocolate_blanco', 'ciruelas_pasas', 'arandanos'];

    const prev = { sizeId: null, melado: null, cereal: null, fruitsKey: '', toppingsKey: '', hasFruits: false };
    let activeBuf = 'a';
    let shownSrc = '';
    let loadSeq = 0;
    let showRealPhoto = false;
    let lastState = null;

    function showFinishedSrc(src, altText) {
      if (src === shownSrc) {
        const curImg = activeBuf === 'a' ? bufA : bufB;
        curImg.alt = altText;
        curImg.classList.add('is-shown');
        return;
      }
      loadSeq += 1;
      const mySeq = loadSeq;
      const nextImg = activeBuf === 'a' ? bufB : bufA;
      const prevImg = activeBuf === 'a' ? bufA : bufB;
      const nextKey = activeBuf === 'a' ? 'b' : 'a';

      function commitSwap() {
        if (mySeq !== loadSeq) return;
        nextImg.alt = altText;
        nextImg.classList.add('is-shown');
        prevImg.classList.remove('is-shown');
        activeBuf = nextKey;
        shownSrc = src;
      }

      nextImg.onload = commitSwap;
      nextImg.src = src;
      if (nextImg.complete && nextImg.naturalWidth > 0) {
        if (typeof nextImg.decode === 'function') {
          nextImg.decode().then(commitSwap, commitSwap);
        } else {
          commitSwap();
        }
      }
    }

    function renderFruitCrown(state) {
      const m = CUP_METRICS[state.sizeId] || CUP_METRICS['14oz'];
      const selected = state.fruits
        .map(function (name) { return FRUITS.find(function (f) { return f.name === name; }); })
        .filter(Boolean);

      if (selected.length === 0) {
        crownEl.replaceChildren();
        return;
      }

      const slots = selected.length === 1
        ? [{ dx: 0, dy: 0.6, w: 0.72 * m.cw, rot: 0, z: 2, back: false }]
        : selected.length === 2
        ? [
            { dx: -0.17 * m.cw, dy: 0.4, w: 0.50 * m.cw, rot: -5, z: 2, back: false },
            { dx: +0.17 * m.cw, dy: 0.4, w: 0.50 * m.cw, rot: 5, z: 3, back: false }
          ]
        : selected.length === 3
        ? [
            { dx: 0, dy: -3.2, w: 0.46 * m.cw, rot: 0, z: 1, back: true },
            { dx: -0.19 * m.cw, dy: 0.8, w: 0.46 * m.cw, rot: -5, z: 2, back: false },
            { dx: +0.19 * m.cw, dy: 0.8, w: 0.46 * m.cw, rot: 5, z: 3, back: false }
          ]
        : [
            { dx: -0.15 * m.cw, dy: -3.4, w: 0.42 * m.cw, rot: -4, z: 1, back: true },
            { dx: +0.15 * m.cw, dy: -3.4, w: 0.42 * m.cw, rot: 4, z: 1, back: true },
            { dx: -0.19 * m.cw, dy: 0.9, w: 0.43 * m.cw, rot: -4, z: 2, back: false },
            { dx: +0.19 * m.cw, dy: 0.9, w: 0.43 * m.cw, rot: 4, z: 3, back: false }
          ];

      const nodes = selected.map(function (fObj, idx) {
        const s = slots[idx] || slots[slots.length - 1];
        const isApple = fObj.slug.indexOf('manzana_') === 0;
        const wScaled = isApple ? (s.w * 0.90) : s.w;
        let rot = s.rot;
        if (isApple && s.dx !== 0) {
          rot = s.dx < 0 ? 4 : -4;
        }
        const img = document.createElement('img');
        img.className = 'cup-fruit-slot' + (s.back ? ' is-back' : '');
        img.src = PHOTOS.fruitPiece(fObj.slug);
        img.alt = '';
        img.style.left = (m.cx + s.dx).toFixed(2) + '%';
        img.style.bottom = (100 - (m.bowlY + s.dy)).toFixed(2) + '%';
        img.style.width = wScaled.toFixed(2) + '%';
        img.style.zIndex = String(s.z);
        img.style.setProperty('--rot', rot + 'deg');
        return img;
      });
      crownEl.replaceChildren.apply(crownEl, nodes);
    }

    function renderToppings(state) {
      const m = CUP_METRICS[state.sizeId] || CUP_METRICS['14oz'];
      const chosen = state.toppings
        .map(function (name) { return TOPPINGS.find(function (t) { return t.name === name; }); })
        .filter(function (t) { return t && t.hasLayer !== false; })
        .sort(function (a, b) {
          return TOPPING_ORDER.indexOf(a.slug) - TOPPING_ORDER.indexOf(b.slug);
        });

      const hasFruits = state.fruits.length > 0;
      toppingsEl.classList.toggle('no-fruits', !hasFruits);

      if (chosen.length === 0) {
        toppingsEl.replaceChildren();
        return;
      }

      const baseY = hasFruits ? (m.bowlY - 2.6) : m.bowlY;
      let slots;
      if (!hasFruits) {
        slots = chosen.length === 1
          ? [{ dx: 0, dy: 0.4, w: 0.44 * m.cw, rot: 0, z: 2, back: false }]
          : chosen.length === 2
          ? [
              { dx: -0.16 * m.cw, dy: 0.4, w: 0.36 * m.cw, rot: -4, z: 2, back: false },
              { dx: +0.16 * m.cw, dy: 0.4, w: 0.36 * m.cw, rot: 4, z: 3, back: false }
            ]
          : chosen.length === 3
          ? [
              { dx: 0, dy: -2.2, w: 0.32 * m.cw, rot: 0, z: 1, back: true },
              { dx: -0.17 * m.cw, dy: 0.5, w: 0.32 * m.cw, rot: -5, z: 2, back: false },
              { dx: +0.17 * m.cw, dy: 0.5, w: 0.32 * m.cw, rot: 5, z: 3, back: false }
            ]
          : chosen.length === 4
          ? [
              { dx: -0.13 * m.cw, dy: -2.4, w: 0.27 * m.cw, rot: -4, z: 1, back: true },
              { dx: +0.13 * m.cw, dy: -2.4, w: 0.27 * m.cw, rot: 4, z: 1, back: true },
              { dx: -0.16 * m.cw, dy: 0.6, w: 0.27 * m.cw, rot: -5, z: 2, back: false },
              { dx: +0.16 * m.cw, dy: 0.6, w: 0.27 * m.cw, rot: 5, z: 3, back: false }
            ]
          : chosen.length === 5
          ? [
              { dx: -0.14 * m.cw, dy: -2.4, w: 0.24 * m.cw, rot: -4, z: 1, back: true },
              { dx: +0.14 * m.cw, dy: -2.4, w: 0.24 * m.cw, rot: 4, z: 1, back: true },
              { dx: -0.19 * m.cw, dy: 0.5, w: 0.24 * m.cw, rot: -6, z: 2, back: false },
              { dx: 0, dy: 0.9, w: 0.25 * m.cw, rot: 0, z: 3, back: false },
              { dx: +0.19 * m.cw, dy: 0.5, w: 0.24 * m.cw, rot: 6, z: 2, back: false }
            ]
          : [
              { dx: -0.18 * m.cw, dy: -2.3, w: 0.23 * m.cw, rot: -5, z: 1, back: true },
              { dx: 0, dy: -2.7, w: 0.23 * m.cw, rot: 0, z: 1, back: true },
              { dx: +0.18 * m.cw, dy: -2.3, w: 0.23 * m.cw, rot: 5, z: 1, back: true },
              { dx: -0.19 * m.cw, dy: 0.6, w: 0.24 * m.cw, rot: -6, z: 2, back: false },
              { dx: 0, dy: 1.0, w: 0.25 * m.cw, rot: 0, z: 3, back: false },
              { dx: +0.19 * m.cw, dy: 0.6, w: 0.24 * m.cw, rot: 6, z: 2, back: false }
            ];
      } else {
        slots = chosen.length === 1
          ? [{ dx: 0, dy: -1.4, w: 0.29 * m.cw, rot: -3, z: 2, back: false }]
          : chosen.length === 2
          ? [
              { dx: -0.15 * m.cw, dy: -1.0, w: 0.26 * m.cw, rot: -6, z: 2, back: false },
              { dx: +0.15 * m.cw, dy: -1.2, w: 0.26 * m.cw, rot: 6, z: 3, back: false }
            ]
          : chosen.length === 3
          ? [
              { dx: 0, dy: -3.2, w: 0.23 * m.cw, rot: 0, z: 1, back: true },
              { dx: -0.17 * m.cw, dy: -0.5, w: 0.24 * m.cw, rot: -6, z: 2, back: false },
              { dx: +0.17 * m.cw, dy: -0.5, w: 0.24 * m.cw, rot: 6, z: 3, back: false }
            ]
          : chosen.length === 4
          ? [
              { dx: -0.12 * m.cw, dy: -3.4, w: 0.21 * m.cw, rot: -5, z: 1, back: true },
              { dx: +0.12 * m.cw, dy: -3.4, w: 0.21 * m.cw, rot: 5, z: 1, back: true },
              { dx: -0.18 * m.cw, dy: -0.2, w: 0.22 * m.cw, rot: -6, z: 2, back: false },
              { dx: +0.18 * m.cw, dy: -0.2, w: 0.22 * m.cw, rot: 6, z: 3, back: false }
            ]
          : chosen.length === 5
          ? [
              { dx: -0.14 * m.cw, dy: -3.6, w: 0.20 * m.cw, rot: -5, z: 1, back: true },
              { dx: +0.14 * m.cw, dy: -3.6, w: 0.20 * m.cw, rot: 5, z: 1, back: true },
              { dx: -0.21 * m.cw, dy: -0.4, w: 0.20 * m.cw, rot: -7, z: 2, back: false },
              { dx: 0, dy: +0.4, w: 0.21 * m.cw, rot: 0, z: 3, back: false },
              { dx: +0.21 * m.cw, dy: -0.4, w: 0.20 * m.cw, rot: 7, z: 2, back: false }
            ]
          : [
              { dx: -0.19 * m.cw, dy: -3.5, w: 0.19 * m.cw, rot: -6, z: 1, back: true },
              { dx: 0, dy: -4.2, w: 0.19 * m.cw, rot: 0, z: 1, back: true },
              { dx: +0.19 * m.cw, dy: -3.5, w: 0.19 * m.cw, rot: 6, z: 1, back: true },
              { dx: -0.20 * m.cw, dy: -0.3, w: 0.20 * m.cw, rot: -6, z: 2, back: false },
              { dx: 0, dy: +0.5, w: 0.21 * m.cw, rot: 0, z: 3, back: false },
              { dx: +0.20 * m.cw, dy: -0.3, w: 0.20 * m.cw, rot: 6, z: 2, back: false }
            ];
      }

      const nodes = chosen.map(function (tObj, idx) {
        const s = slots[idx] || slots[slots.length - 1];
        const img = document.createElement('img');
        img.className = 'cup-topping-slot' + (s.back ? ' is-back' : '');
        img.src = PHOTOS.toppingPiece(tObj.slug);
        img.alt = '';
        img.style.left = (m.cx + s.dx).toFixed(2) + '%';
        img.style.bottom = (100 - (baseY + s.dy)).toFixed(2) + '%';
        img.style.width = s.w.toFixed(2) + '%';
        img.style.zIndex = String(s.z);
        img.style.setProperty('--rot', s.rot + 'deg');
        return img;
      });
      toppingsEl.replaceChildren.apply(toppingsEl, nodes);
    }

    function updateMetaAndMode(state) {
      const hasFinish = state.fruits.length > 0 || state.toppings.length > 0;
      const szObj = getSizeObj(state.sizeId);
      const pending = [];
      if (state.cereal === 'Chocozucaritas') pending.push('Chocozucaritas');
      if (state.toppings.indexOf('Crema de pistacho') !== -1) pending.push('Crema de pistacho');
      const pendingMsg = pending.length === 1
        ? ('Nota: ' + pending[0] + ' se incluye en tu pedido; aún no tenemos su foto individual en el archivo.')
        : pending.length > 1
        ? ('Nota: ' + pending.join(' y ') + ' se incluyen en tu pedido; aún no tenemos sus fotos individuales en el archivo.')
        : '';

      if (!hasFinish) {
        showRealPhoto = false;
        finishedWrap.classList.remove('is-active');
        toggleBtn.classList.add('hidden');

        if (state.cereal !== 'Sin cereal') {
          modeBadge.textContent = state.melado !== 'Sin melado'
            ? ('Capas reales · ' + state.melado + ' + ' + state.cereal)
            : ('Centro real: ' + state.cereal + ' · arriba en blanco');
        } else if (state.melado !== 'Sin melado') {
          modeBadge.textContent = 'Base real: ' + state.melado + ' · arriba en blanco';
        } else {
          modeBadge.textContent = 'Vaso ' + szObj.label + ' en blanco';
        }
        if (refNoteEl) {
          refNoteEl.textContent = pendingMsg;
          refNoteEl.classList.toggle('hidden', !pendingMsg);
        }
        return;
      }

      const match = findBestRealCup(state);
      toggleBtn.classList.remove('hidden');

      if (!showRealPhoto) {
        finishedWrap.classList.remove('is-active');
        modeBadge.textContent = szObj.label + ' · en vivo';
        toggleBtn.textContent = 'Foto real similar';
        if (refNoteEl) {
          refNoteEl.textContent = pendingMsg;
          refNoteEl.classList.toggle('hidden', !pendingMsg);
        }
      } else {
        const descParts = [];
        if (match.cup.melado !== 'Sin melado') descParts.push(match.cup.melado);
        if (match.cup.cereal !== 'Sin cereal') descParts.push(match.cup.cereal);
        showFinishedSrc(match.cup.src, 'Parfait Yougurt real con ' + (descParts.join(' y ') || 'frutas frescas'));
        finishedWrap.classList.add('is-active');
        modeBadge.textContent = '★ Foto real similar';
        toggleBtn.textContent = 'Volver a tu vaso';
        if (refNoteEl) {
          const refText = 'Referencia real Yougurt: ' + (descParts.length ? descParts.join(' · ') : 'Yogurt natural') + ' (' + match.cup.fruits.slice(0, 3).join(', ') + ').';
          refNoteEl.textContent = pendingMsg ? (refText + ' ' + pendingMsg) : refText;
          refNoteEl.classList.remove('hidden');
        }
      }
    }

    toggleBtn.addEventListener('click', function () {
      showRealPhoto = !showRealPhoto;
      if (lastState) updateMetaAndMode(lastState);
    });

    function update(state) {
      const fruitsKey = state.fruits.join('|');
      const toppingsKey = state.toppings.join('|');
      const hasFruits = state.fruits.length > 0;
      const anyChanged = prev.sizeId !== state.sizeId ||
        prev.melado !== state.melado ||
        prev.cereal !== state.cereal ||
        prev.fruitsKey !== fruitsKey ||
        prev.toppingsKey !== toppingsKey;

      if (anyChanged) showRealPhoto = false;

      lastState = {
        sizeId: state.sizeId,
        melado: state.melado,
        cereal: state.cereal,
        fruits: state.fruits.slice(),
        toppings: state.toppings.slice()
      };

      const sizeChanged = prev.sizeId !== state.sizeId;
      if (sizeChanged) {
        const szObj = getSizeObj(state.sizeId);
        const m = CUP_METRICS[state.sizeId] || CUP_METRICS['14oz'];
        cupCanvas.dataset.scale = state.sizeId;
        basePhoto.src = PHOTOS.cups[state.sizeId] || PHOTOS.cups['14oz'];
        basePhoto.alt = 'Vaso de yogurt blanco Yougurt Venezuela ' + szObj.label + ' armándose en vivo';
        stickerFront.src = PHOTOS.stickers[state.sizeId] || PHOTOS.stickers['14oz'];
        if (frontLipEl) frontLipEl.src = PHOTOS.lips[state.sizeId] || PHOTOS.lips['14oz'];
        if (crownShadowEl) {
          crownShadowEl.style.left = m.cx.toFixed(2) + '%';
          crownShadowEl.style.top = m.shadowTop.toFixed(2) + '%';
          crownShadowEl.style.width = m.shadowW.toFixed(2) + '%';
        }
        prev.sizeId = state.sizeId;
      }

      if (sizeChanged || prev.melado !== state.melado) {
        const mObj = MELADOS.find(function (m) { return m.name === state.melado; }) || MELADOS[0];
        if (!mObj.none) {
          meladoEl.src = PHOTOS.meladoLayer(state.sizeId, mObj.slug);
          meladoEl.classList.add('is-visible');
        } else {
          meladoEl.classList.remove('is-visible');
        }
        prev.melado = state.melado;
      }

      if (sizeChanged || prev.cereal !== state.cereal) {
        const cObj = CEREALS.find(function (c) { return c.name === state.cereal; }) || CEREALS[0];
        if (!cObj.none && cObj.hasLayer !== false) {
          cerealEl.src = PHOTOS.cerealLayer(state.sizeId, cObj.slug);
          cerealEl.classList.add('is-visible');
        } else {
          cerealEl.classList.remove('is-visible');
        }
        prev.cereal = state.cereal;
      }

      if (sizeChanged || fruitsKey !== prev.fruitsKey) {
        renderFruitCrown(state);
        prev.fruitsKey = fruitsKey;
      }

      if (sizeChanged || toppingsKey !== prev.toppingsKey || hasFruits !== prev.hasFruits) {
        renderToppings(state);
        prev.toppingsKey = toppingsKey;
        prev.hasFruits = hasFruits;
      }

      if (crownShadowEl) {
        crownShadowEl.classList.toggle('is-visible', hasFruits || state.toppings.length > 0);
      }

      updateMetaAndMode(lastState);
    }

    function resetViewMode() {
      showRealPhoto = false;
    }

    return { update: update, resetViewMode: resetViewMode };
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
      if (navText) navText.textContent = 'Cerrado · Lun 9 AM';
      if (mobText) mobText.textContent = 'Domingo cerrado · Abrimos lunes 9:00 a. m.';
    } else if (isOpen) {
      if (navText) navText.textContent = 'Abierto · hasta 8 PM';
      if (mobText) mobText.textContent = 'Abiertos ahora · Hoy hasta las 8:00 p. m.';
    } else {
      const nextLabel = (dayIdx === 6 && h >= 20) ? 'lun 9 AM' : '9:00 AM';
      if (navText) navText.textContent = 'Abrimos ' + nextLabel;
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
    if (siteHeader) {
      const onScroll = function () { siteHeader.classList.toggle('scrolled', window.scrollY > 24); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const menuToggle = document.getElementById('menuToggle');
    const mobileNavPanel = document.getElementById('mobileNavPanel');
    if (menuToggle && mobileNavPanel) {
      const closeDrawer = function () {
        mobileNavPanel.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      };
      menuToggle.addEventListener('click', function () {
        const open = mobileNavPanel.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(open));
      });
      mobileNavPanel.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', closeDrawer);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileNavPanel.classList.contains('open')) {
          closeDrawer();
          menuToggle.focus();
        }
      });
      document.addEventListener('click', function (e) {
        if (mobileNavPanel.classList.contains('open') && !e.target.closest('.floating-nav-wrap')) {
          closeDrawer();
        }
      });
      window.matchMedia('(min-width: 981px)').addEventListener('change', function (mq) {
        if (mq.matches) closeDrawer();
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

    const stickyBar = document.getElementById('mobileStickyBar');
    const heroEl = document.getElementById('inicio');
    const isBuilderPage = Boolean(document.getElementById('parfaitBuilderRoot'));
    if (stickyBar) {
      stickyBar.dataset.heroOut = '0';
      if (isBuilderPage) {
        stickyBar.classList.toggle('sticky-visible', cart.length > 0);
      } else if (heroEl && 'IntersectionObserver' in window) {
        const heroObs = new IntersectionObserver(function (entries) {
          stickyBar.dataset.heroOut = entries[0].isIntersecting ? '0' : '1';
          stickyBar.classList.toggle('sticky-visible', !entries[0].isIntersecting || cart.length > 0);
        }, { threshold: 0.08 });
        heroObs.observe(heroEl);
      } else {
        stickyBar.classList.add('sticky-visible');
      }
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
      const isBuilderPage = Boolean(document.getElementById('parfaitBuilderRoot'));
      const hasHero = Boolean(document.getElementById('inicio'));
      if (isBuilderPage) {
        mobileStickyBar.classList.toggle('sticky-visible', totalQty > 0);
      } else if (hasHero) {
        mobileStickyBar.classList.toggle('sticky-visible', mobileStickyBar.dataset.heroOut === '1' || totalQty > 0);
      } else {
        mobileStickyBar.classList.add('sticky-visible');
      }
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
    if (!presetComboId) {
      const pMelado = params.get('melado');
      if (pMelado && MELADOS.some(function (m) { return m.name === pMelado; })) {
        state.melado = pMelado;
      }
      const pCereal = params.get('cereal');
      if (pCereal && CEREALS.some(function (c) { return c.name === pCereal; })) {
        state.cereal = pCereal;
      }
      const pFruits = params.get('fruits');
      if (pFruits) {
        state.fruits = pFruits.split(',').map(function (s) { return s.trim(); }).filter(function (name, idx, arr) {
          return name && arr.indexOf(name) === idx && FRUITS.some(function (f) { return f.name === name; });
        }).slice(0, 4);
      }
      const pToppings = params.get('toppings');
      if (pToppings) {
        state.toppings = pToppings.split(',').map(function (s) { return s.trim(); }).filter(function (name, idx, arr) {
          return name && arr.indexOf(name) === idx && TOPPINGS.some(function (t) { return t.name === name; });
        });
      }
    }

    const cupCanvas = document.getElementById('cupCanvas');
    const stageSizePill = document.getElementById('stageSizePill');
    const stageLegend = document.getElementById('stageLegend');
    const stageRefNote = document.getElementById('stageRefNote');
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

    const cupStage = createCupStage(cupCanvas, stageRefNote);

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
      cupStage.resetViewMode();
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

/* ==========================================================================
   World Pack: Chongqing — map-config.js
   Hongyadong, Raffles City & 8D Mountain Rail
   Centralized spatial blueprint, Mountain-City Dusk palette, connected
   walkable zones, 10 colliders, 9 foreground props, 15 landmarks,
   6 extra skins, 72 dynamic NPCs & declarative Zero-GC effects.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  // 6 Chongqing signature NPC palettes (indices 9..14 extending base SKINS 0..8)
  const CHONGQING_EXTRA_SKINS = [
    { // 9: Bang-Bang Shoulder-Pole Porter (indigo work shirt, straw hat, bamboo pole cloth)
      hair: '#241b17', hairHi: '#42332c', skin: '#e8bb92',
      shirt: '#39526b', shirtHi: '#527394', shirtShade: '#253647',
      accent: '#ede0c8', pack: '#8c6b43', pants: '#2f353d', boots: '#171110', hat: '#bfa66a'
    },
    { // 10: Sichuan Opera Performer (crimson-gold embroidered Bian Lian robe & headdress)
      hair: '#1a1414', hairHi: '#362b2b', skin: '#f5d4b0',
      shirt: '#cc3328', shirtHi: '#f05446', shirtShade: '#8a1f18',
      accent: '#f5c84c', pack: null, pants: '#242e42', boots: '#171110', hat: '#f5c84c'
    },
    { // 11: Hotpot Chef (warm ivory chef coat, spicy chili-red apron sash & chef cap)
      hair: '#261e1a', hairHi: '#453831', skin: '#ecc29a',
      shirt: '#ede4d2', shirtHi: '#fffaf0', shirtShade: '#bfb29c',
      accent: '#d93829', pack: null, pants: '#302b28', boots: '#171110', hat: '#f5efe2'
    },
    { // 12: Cableway Guide (Yangtze teal-slate uniform, amber badge & cap)
      hair: '#211916', hairHi: '#3d302b', skin: '#f0c79e',
      shirt: '#326b73', shirtHi: '#4a8f99', shirtShade: '#20484f',
      accent: '#f59e0b', pack: null, pants: '#2c353d', boots: '#171110', hat: '#284a52'
    },
    { // 13: Mountain Hiker (warm terracotta-amber windbreaker, pine backpack & cap)
      hair: '#2b2019', hairHi: '#4a382c', skin: '#ecc198',
      shirt: '#c77e38', shirtHi: '#e89d54', shirtShade: '#8f5520',
      accent: '#f5e4c2', pack: '#425944', pants: '#3b4540', boots: '#171110', hat: '#544638'
    },
    { // 14: Night Foodie (plum-terracotta streetwear, golden scarf & crossbody sling)
      hair: '#1f1816', hairHi: '#3b2e2a', skin: '#f2cba4',
      shirt: '#6e4258', shirtHi: '#945b78', shirtShade: '#4a293a',
      accent: '#f5b84c', pack: '#3a322e', pants: '#2f3238', boots: '#171110', hat: null
    }
  ];

  const MAP_CONFIG = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Jiefangbei Plaza',
    theme: { '--ui-accent': '#f59e0b' },

    palette: {
      // Sky & Clouds ("8D Mountain-City Dusk", Key Light at (220, 86))
      skyTop: '#2b1f33',
      skyUpper: '#4d2b3e',
      skyMid: '#873b3e',
      skyLow: '#c76346',
      skyHorizon: '#edb06b',
      cloudBright: '#f7c58a',
      cloudMid: '#cc7d68',
      cloudShade: '#7c4654',
      farMountain: '#5a434f',
      midMountain: '#423842',
      nearMountain: '#293d33',

      // Two-River Confluence (Emerald Jialing meeting Warm Ochre-Teal Yangtze)
      jialingDeep: '#1e4c49',
      jialingDark: '#26615b',
      jialingMid: '#32786f',
      jialingLight: '#429184',
      yangtzeDeep: '#52593e',
      yangtzeDark: '#656a46',
      yangtzeMid: '#7a7a50',
      yangtzeLight: '#8f8759',
      riverDeep: '#1e4c49',
      riverDark: '#26615b',
      riverMid: '#32786f',
      riverLight: '#429184',
      riverSparkle: '#ffe094',
      bridge: '#d49048',
      bridgeShadow: '#7a4526',

      // Yuzhong Cliff Skyline, Hongyadong & Raffles City
      cityLight: '#cfc0b2',
      cityWarm: '#d9ad8c',
      cityMid: '#82777a',
      cityDark: '#52494f',
      cityWindowWarm: '#ffd980',
      cityWindowCool: '#87c4c2',
      hongyaTimber: '#7d3f26',
      hongyaGold: '#f5b84c',
      hongyaRoof: '#382a2c',
      rafflesGlass: '#94c4cc',
      rafflesSail: '#e8e2d5',
      rafflesShade: '#6e848c',

      // Mountain Banyans, Yellow-Leaf Ginkgos & Camellias
      forestOutline: '#152116',
      forestDeep: '#1b331e',
      forestDark: '#2c4c26',
      forestMid: '#446b34',
      forestLight: '#689144',
      forestRim: '#94b55b',
      coniferShade: '#192e1b',
      coniferMidA: '#2a4a28',
      coniferMidB: '#385c30',
      coniferLight: '#5a803e',
      pineDark: '#192e1b',
      ginkgoGold: '#f0b840',
      camelliaRed: '#d9483e',
      trunk: '#523426',
      trunkLight: '#78503c',

      // Ground, Terraces, Granite, Roads & Plazas
      grassDark: '#3d5e36',
      grassLight: '#547a46',
      graniteCoping: '#d6c1a7',
      graniteLight: '#bfa88e',
      graniteMid: '#96806c',
      graniteDark: '#665448',
      asphalt: '#342e33',
      asphaltInner: '#413a40',
      roadAsphalt: '#342e33',
      roadMarking: '#e8d29e',
      wallTop: '#d6c1a7',
      wallFace: '#96806c',
      wallMid: '#736252',
      wallShadow: '#4a3d33',
      plazaTileA: '#baa38b',
      plazaTileB: '#a68e78',
      plazaTileC: '#ccb79f',
      plazaGrid: '#786250',
      plazaAccent: '#8c6e58',
      railing: '#dfd0ba',
      railingDark: '#4d3d35',

      // Accent & Lighting
      chongqingAccent: '#f59e0b',
      chiliRed: '#d93d2e',
      lampGlow: '#ffe08f',
      outline: '#171110'
    },

    extraSkins: CHONGQING_EXTRA_SKINS,

    spawn: { x: 618, y: 516, dir: 'down' },

    perspective: { minY: 412, maxY: 706, minScale: 0.82, maxScale: 1.06 },

    // Spatial exclusion regions auto-registered into SceneComposer's RegionMask
    regions: [
      {
        tag: 'water',
        polygon: [[0, 292], [920, 292], [945, 304], [1205, 304], [1225, 292], [1280, 292], [1280, 408], [0, 408]]
      },
      {
        tag: 'peninsula',
        rect: [925, 276, 280, 28]
      },
      {
        tag: 'road',
        rect: [0, 274, 925, 18]
      },
      {
        tag: 'bridge',
        polygon: [[800, 284], [826, 284], [870, 412], [842, 412]]
      },
      {
        tag: 'road',
        rect: [0, 450, 1280, 22]
      },
      {
        tag: 'plaza',
        rect: [18, 410, 1244, 38]
      },
      {
        tag: 'plaza',
        rect: [18, 476, 392, 232]
      },
      {
        tag: 'plaza',
        rect: [410, 476, 420, 232]
      },
      {
        tag: 'plaza',
        rect: [830, 476, 430, 232]
      }
    ],

    // Connected walkable zones: Nanbin Promenade (412..448), 4 Nanbin Ave crosswalks,
    // Ciqikou Town (18..410), Jiefangbei Plaza (410..830), Shibati Hotpot Street (830..1260)
    walkableZones: [
      {
        id: 'nanbin_promenade',
        name: 'Nanbin River Promenade',
        polygon: [
          [18, 412], [1262, 412], [1262, 448], [18, 448]
        ]
      },
      {
        id: 'ciqikou_town',
        name: 'Ciqikou Ancient Town',
        polygon: [
          [18, 476], [412, 476], [412, 594], [18, 594]
        ]
      },
      {
        id: 'ciqikou_steps',
        name: 'Ciqikou Stepped Lane',
        polygon: [
          [18, 588], [412, 588], [412, 708], [18, 708]
        ]
      },
      {
        id: 'jiefangbei_plaza',
        name: 'Jiefangbei Plaza',
        polygon: [
          [408, 476], [832, 476], [832, 594], [408, 594]
        ]
      },
      {
        id: 'bayi_delicious_street',
        name: 'Bayi Delicious Street',
        polygon: [
          [408, 588], [832, 588], [832, 708], [408, 708]
        ]
      },
      {
        id: 'shibati_hotpot_street',
        name: 'Shibati Hotpot Street',
        polygon: [
          [828, 476], [1262, 476], [1262, 594], [828, 594]
        ]
      },
      {
        id: 'shibati_night_market',
        name: 'Nine-Grid Hotpot & Night Market',
        polygon: [
          [828, 588], [1262, 588], [1262, 708], [828, 708]
        ]
      },
      {
        id: 'crosswalk_ciqikou',
        name: 'Nanbin Ave Crosswalk',
        polygon: [
          [198, 444], [222, 444], [222, 480], [198, 480]
        ]
      },
      {
        id: 'crosswalk_jfb_west',
        name: 'Nanbin Ave Crosswalk',
        polygon: [
          [468, 444], [492, 444], [492, 480], [468, 480]
        ]
      },
      {
        id: 'crosswalk_jfb_east',
        name: 'Nanbin Ave Crosswalk',
        polygon: [
          [644, 444], [668, 444], [668, 480], [644, 480]
        ]
      },
      {
        id: 'crosswalk_shibati',
        name: 'Nanbin Ave Crosswalk',
        polygon: [
          [908, 444], [932, 444], [932, 480], [908, 480]
        ]
      }
    ],

    // 10 Solid obstacle AABBs — strictly clear of spawn, all 15 landmarks & all 72 NPCs
    colliders: [
      { id: 'cableway_col',            label: 'Yangtze River Cableway Station', x: 268,  y: 414, w: 56,  h: 24 },
      { id: 'ciqikou_col',             label: 'Ciqikou Ancient Gate & Gables',  x: 36,   y: 486, w: 124, h: 36 },
      { id: 'chuan_opera_col',         label: 'Sichuan Opera Teahouse',         x: 214,  y: 494, w: 76,  h: 36 },
      { id: 'xiaomian_col',            label: 'Chongqing Xiaomian Stall',       x: 118,  y: 612, w: 56,  h: 30 },
      { id: 'jiefangbei_monument_col', label: "People's Liberation Monument",   x: 596,  y: 478, w: 44,  h: 28 },
      { id: 'jfb_kiosk_col',           label: 'Jiefangbei Plaza Info Kiosk',    x: 504,  y: 488, w: 44,  h: 28 },
      { id: 'bayi_snack_col',          label: 'Bayi Delicious Street Pavilion', x: 576,  y: 614, w: 68,  h: 32 },
      { id: 'hotpot_pav_col',          label: 'Nine-Grid Spicy Hotpot Pavilion',x: 892,  y: 496, w: 84,  h: 38 },
      { id: 'cq_24h_col',              label: '24H Convenience Store',          x: 1180, y: 498, w: 42,  h: 28 },
      { id: 'grilled_fish_col',        label: 'Wanzhou Grilled Fish Stall',     x: 1024, y: 612, w: 58,  h: 30 }
    ],

    // Y-sorted foreground props matching sprites.js
    foregroundProps: [
      { id: 'cableway_station_prop',    type: 'cablewayStation',    x: 266,  y: 396, yBase: 440 },
      { id: 'ciqikou_gate_prop',        type: 'ciqikouGate',        x: 68,   y: 480, yBase: 524 },
      { id: 'chuan_opera_prop',         type: 'chuanOperaTeahouse', x: 214,  y: 482, yBase: 534 },
      { id: 'xiaomian_stall_prop',      type: 'xiaomianStall',      x: 118,  y: 602, yBase: 644 },
      { id: 'jiefangbei_monument_prop', type: 'jiefangbeiMonument', x: 596,  y: 432, yBase: 506 },
      { id: 'jfb_kiosk_prop',           type: 'jiefangbeiKiosk',    x: 504,  y: 480, yBase: 516 },
      { id: 'bayi_snack_prop',          type: 'bayiSnackPavilion',  x: 576,  y: 598, yBase: 648 },
      { id: 'hotpot_pav_prop',          type: 'hotpotPavilion',     x: 892,  y: 480, yBase: 536 },
      { id: 'cq_24h_prop',              type: 'miniStore24H',       x: 1180, y: 488, yBase: 528 },
      { id: 'grilled_fish_prop',        type: 'grilledFishStall',   x: 1024, y: 600, yBase: 644 }
    ],

    // 3 Mountain-city street cats rendered by effects.js
    cats: [
      { x: 184,  y: 552, col: '#e89d54', stripe: '#b86228' },
      { x: 696,  y: 660, col: '#f2eadc', stripe: '#544a42' },
      { x: 1126, y: 556, col: '#4a4542', stripe: '#24201e' }
    ],

    // 15 Reachable Interactive Chongqing Landmarks
    landmarks: [
      {
        id: 'liziba_monorail',
        name: 'Liziba Monorail-Through-Building',
        x: 140,
        y: 424,
        radius: 44,
        pages: [
          'Across the emerald Jialing River, Chongqing Rail Transit Line 2 glides straight through the 6th to 8th floors of a 19-story residential tower at Liziba Station.',
          'Built together with the apartment block using vibration-damped piers, the straddle-beam monorail weaves effortlessly through Chongqing\'s vertical 8D cliffside terrain.'
        ]
      },
      {
        id: 'yangtze_cableway',
        name: 'Yangtze River Cableway',
        x: 296,
        y: 444,
        radius: 44,
        pages: [
          'First opened in 1987, the iconic crimson cabins of the Yangtze River Cableway serve as Chongqing\'s "aerial river bus," soaring over 1,100 meters across water and canyon mist.',
          'From this riverfront boarding terrace, twin counter-gliding gondolas climb toward Yuzhong Peninsula while glowing towers shimmer below.'
        ]
      },
      {
        id: 'chongqing_grand_theatre',
        name: 'Chongqing Grand Theatre',
        x: 388,
        y: 424,
        radius: 44,
        pages: [
          'Rising along Jiangbeizui Peninsula like faceted emerald-green glass sails, the Chongqing Grand Theatre illuminates the northern riverbank after sunset.',
          'Its translucent stone-and-glass shells glow beside the Two-River confluence, echoing the jagged limestone cliffs of the Three Gorges.'
        ]
      },
      {
        id: 'hongyadong_palace',
        name: 'Hongyadong Stilted Palace',
        x: 628,
        y: 424,
        radius: 48,
        pages: [
          'Clinging eleven stories up the sheer stone precipice of Jiefangbei, Hongyadong stacks traditional wooden Diaojiaolou stilted houses in a cascading cliffside labyrinth.',
          'When dusk falls, thousands of warm amber lanterns ignite its upturned eaves and timber balconies, casting golden reflections across the Jialing River.'
        ]
      },
      {
        id: 'qiansimen_bridge',
        name: 'Qiansimen Cable-Stayed Bridge',
        x: 856,
        y: 426,
        radius: 44,
        pages: [
          'Spanning the Jialing River with its sleek shuttle-shaped single pylon and amber-lit stay cables, Qiansimen Bridge links Yuzhong directly to Jiangbeizui.',
          'Its bi-level deck carries both brisk evening pedestrians on the upper promenade and Line 6 metro trains rushing underneath.'
        ]
      },
      {
        id: 'two_river_confluence',
        name: 'Two-River Color Confluence',
        x: 950,
        y: 424,
        radius: 46,
        pages: [
          'Right off the pointed prow of Chaotianmen Peninsula, the clear jade-emerald Jialing River meets the sweeping warm ochre-teal current of the mighty Yangtze.',
          'Known locally as the "Yuanyang Hotpot" of rivers, the distinct two-tone waters swirl side by side past illuminated cruise ferries.'
        ]
      },
      {
        id: 'raffles_city_skybridge',
        name: 'Raffles City Crystal Skybridge',
        x: 1060,
        y: 424,
        radius: 46,
        pages: [
          'Crowning Chaotianmen Spit where Chongqing\'s ancient city wall once stood, eight curved white sail towers hoist the 300-meter horizontal Crystal Skybridge.',
          'Inspired by historic Yangtze merchant junks catching the wind, its illuminated glass conservatory floats 250 meters above the Two-River confluence.'
        ]
      },
      {
        id: 'nanbin_promenade',
        name: 'Nanbin Night Promenade',
        x: 1178,
        y: 430,
        radius: 44,
        pages: [
          'Beneath towering banyan trees and golden Nanshan hills crowned by a hillside pagoda, Nanbin Road offers the grandest panoramic balcony over Yuzhong Peninsula.',
          'Bright yellow taxis cruise the riverfront avenue while locals stroll under warm amber lanterns watching fireworks bloom above the confluence.'
        ]
      },
      {
        id: 'ciqikou_steps',
        name: 'Ciqikou Ancient Steps',
        x: 98,
        y: 548,
        radius: 46,
        pages: [
          'Past the carved wooden Pailou archway and weathered stone steps of Ciqikou Ancient Town, blue-tiled Ming and Qing lanes wind down steep mountain terraces.',
          'Once a bustling porcelain wharf on the Jialing River, its timber eaves still echo with tea-shop kettles and bang-bang porters hauling bamboo poles.'
        ]
      },
      {
        id: 'sichuan_opera',
        name: 'Sichuan Opera Face-Changing',
        x: 252,
        y: 552,
        radius: 44,
        pages: [
          'Inside the crimson-curtained Sichuan Opera teahouse, clashing gongs and suona horns accompany the lightning-fast magic of Bian Lian — face-changing.',
          'With a flick of an embroidered silk sleeve or fan, performers shift vivid painted masks in a split second while sparks and steam warm the night.'
        ]
      },
      {
        id: 'chongqing_xiaomian',
        name: 'Chongqing Xiaomian Noodles',
        x: 146,
        y: 664,
        radius: 44,
        pages: [
          'Nothing wakes up a Chongqing lane like the fragrant roar of a Xiaomian cauldron — springy alkaline wheat noodles ladled into a bowl of over a dozen bold seasonings.',
          'Fragrant roasted chili oil, numbing Sichuan peppercorns, crushed sesame paste, and crispy fried soybeans come together in seconds on low wooden stools.'
        ]
      },
      {
        id: 'jiefangbei_monument',
        name: 'Jiefangbei Monument',
        x: 656,
        y: 502,
        radius: 38,
        pages: [
          'Standing proudly at the heart of Yuzhong\'s bustling pedestrian crossroads, the octagonal People\'s Liberation Monument clock tower has chimed over Chongqing since 1947.',
          'Surrounded by glittering modern skyscrapers and WFC\'s supertall crown, its sunlit stone spire remains the beloved zero-kilometer heart of the mountain city.'
        ]
      },
      {
        id: 'bayi_delicious_street',
        name: 'Bayi Delicious Street',
        x: 610,
        y: 668,
        radius: 46,
        pages: [
          'Steps south of Jiefangbei clock tower, Bayi Delicious Street comes alive with sizzling skewers, iced bayberry soup, sour-and-spicy glass noodles, and crisp mahua twists.',
          'Locals and night owls crowd beneath glowing awnings long after twilight, turning the entire plaza into an open-air mountain-city feast.'
        ]
      },
      {
        id: 'nine_grid_hotpot',
        name: 'Nine-Grid Spicy Hotpot',
        x: 934,
        y: 556,
        radius: 46,
        pages: [
          'On Shibati\'s stone-paved terrace, a brass-and-iron nine-grid cauldron bubbles furiously with crimson beef-tallow broth, dried chilies, and numbing huajiao peppercorns.',
          'Each square grid holds a different cooking tempo — crisp tripe and duck intestine dunked in seconds at the center, tender lotus root and pork belly simmering along the rim.'
        ]
      },
      {
        id: 'wanzhou_grilled_fish',
        name: 'Wanzhou Grilled Fish & Night Market',
        x: 1053,
        y: 664,
        radius: 46,
        pages: [
          'Charcoal embers crackle beneath wide iron platters of Wanzhou Grilled Fish — whole river fish charred crisp on the skin, then braised in bubbling red chili oil and pickled radishes.',
          'Surrounded by red festival lanterns and cold mountain beer, Shibati\'s night market carries the unmistakable spicy warmth of Chongqing.'
        ]
      }
    ],

    // 72 Dynamic NPCs across all Chongqing districts (100% walkable, collider-free, off Nanbin Ave)
    npcSpawns: [
      // --- 1. Nanbin River Promenade & Crosswalks (14 NPCs) ---
      {
        id: 'npc_prom_liziba_photo', skin: 13, x: 118, y: 420, dir: 'up', speed: 0, pauseTime: 4.8,
        traits: ['photographer'], waypoints: [{ x: 118, y: 420 }]
      },
      {
        id: 'npc_prom_liziba_walk', skin: 4, x: 46, y: 440, dir: 'right', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 46, y: 440 }, { x: 196, y: 440 }, { x: 140, y: 442 }]
      },
      {
        id: 'npc_prom_cable_guide', skin: 12, x: 258, y: 438, dir: 'right', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 258, y: 438 }]
      },
      {
        id: 'npc_prom_cable_wait1', skin: 2, x: 256, y: 444, dir: 'up', speed: 22, pauseTime: 2.6,
        waypoints: [{ x: 256, y: 444 }, { x: 332, y: 444 }, { x: 296, y: 444 }]
      },
      {
        id: 'npc_prom_cable_wait2', skin: 14, x: 336, y: 426, dir: 'left', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 336, y: 426 }]
      },
      {
        id: 'npc_prom_theatre_photo', skin: 1, x: 372, y: 420, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 372, y: 420 }]
      },
      {
        id: 'npc_prom_mid_stroll', skin: 5, x: 416, y: 440, dir: 'right', speed: 30, pauseTime: 2.0,
        traits: ['umbrella'], waypoints: [{ x: 416, y: 440 }, { x: 560, y: 440 }, { x: 480, y: 442 }]
      },
      {
        id: 'npc_prom_hongya_photo', skin: 1, x: 618, y: 420, dir: 'up', speed: 0, pauseTime: 4.4,
        traits: ['photographer'], waypoints: [{ x: 618, y: 420 }]
      },
      {
        id: 'npc_prom_hongya_couple', skin: 7, x: 646, y: 422, dir: 'up', speed: 24, pauseTime: 2.8,
        waypoints: [{ x: 646, y: 422 }, { x: 756, y: 422 }, { x: 690, y: 440 }]
      },
      {
        id: 'npc_prom_bridge_photo', skin: 13, x: 836, y: 420, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 836, y: 420 }]
      },
      {
        id: 'npc_prom_raffles_photo', skin: 1, x: 1048, y: 420, dir: 'up', speed: 0, pauseTime: 4.8,
        traits: ['photographer'], waypoints: [{ x: 1048, y: 420 }]
      },
      {
        id: 'npc_prom_east_stroll', skin: 8, x: 960, y: 442, dir: 'right', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 960, y: 442 }, { x: 1218, y: 442 }, { x: 1126, y: 424 }]
      },
      {
        id: 'npc_cross_ciqikou', skin: 9, x: 210, y: 444, dir: 'down', speed: 26, pauseTime: 1.8,
        waypoints: [{ x: 210, y: 444 }, { x: 210, y: 482 }]
      },
      {
        id: 'npc_cross_jfb_east', skin: 12, x: 656, y: 478, dir: 'up', speed: 28, pauseTime: 1.8,
        waypoints: [{ x: 656, y: 478 }, { x: 656, y: 444 }]
      },

      // --- 2. Ciqikou Ancient Town & Sichuan Opera (12 NPCs) ---
      {
        id: 'npc_cq_opera_star1', skin: 10, x: 238, y: 540, dir: 'down', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 238, y: 540 }]
      },
      {
        id: 'npc_cq_opera_star2', skin: 10, x: 268, y: 542, dir: 'left', speed: 22, pauseTime: 2.8,
        waypoints: [{ x: 268, y: 542 }, { x: 304, y: 542 }, { x: 280, y: 564 }]
      },
      {
        id: 'npc_cq_opera_fan1', skin: 3, x: 226, y: 564, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 226, y: 564 }]
      },
      {
        id: 'npc_cq_opera_fan2', skin: 14, x: 258, y: 568, dir: 'up', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 258, y: 568 }]
      },
      {
        id: 'npc_cq_opera_photo', skin: 1, x: 200, y: 544, dir: 'right', speed: 24, pauseTime: 2.6,
        traits: ['photographer'], waypoints: [{ x: 200, y: 544 }, { x: 176, y: 564 }, { x: 204, y: 568 }]
      },
      {
        id: 'npc_cq_bangbang1', skin: 9, x: 174, y: 504, dir: 'down', speed: 26, pauseTime: 2.2,
        waypoints: [{ x: 174, y: 504 }, { x: 174, y: 566 }, { x: 84, y: 566 }, { x: 174, y: 566 }]
      },
      {
        id: 'npc_cq_gate_photo', skin: 13, x: 94, y: 536, dir: 'up', speed: 0, pauseTime: 4.4,
        traits: ['photographer'], waypoints: [{ x: 94, y: 536 }]
      },
      {
        id: 'npc_cq_gate_umb', skin: 5, x: 52, y: 536, dir: 'down', speed: 24, pauseTime: 2.4,
        traits: ['umbrella'], waypoints: [{ x: 52, y: 536 }, { x: 52, y: 570 }, { x: 132, y: 562 }]
      },
      {
        id: 'npc_cq_east_stroll1', skin: 2, x: 312, y: 502, dir: 'right', speed: 28, pauseTime: 2.1,
        waypoints: [{ x: 312, y: 502 }, { x: 386, y: 502 }, { x: 356, y: 544 }]
      },
      {
        id: 'npc_cq_east_stroll2', skin: 12, x: 388, y: 556, dir: 'left', speed: 26, pauseTime: 2.4,
        waypoints: [{ x: 388, y: 556 }, { x: 318, y: 564 }, { x: 364, y: 572 }]
      },
      {
        id: 'npc_cq_hiker', skin: 13, x: 148, y: 542, dir: 'down', speed: 28, pauseTime: 2.0,
        waypoints: [{ x: 148, y: 542 }, { x: 148, y: 572 }, { x: 84, y: 572 }]
      },
      {
        id: 'npc_cq_busker', skin: 8, x: 352, y: 516, dir: 'down', speed: 0, pauseTime: 5.0,
        traits: ['busker'], waypoints: [{ x: 352, y: 516 }]
      },

      // --- 3. Ciqikou Stepped Lane & Xiaomian Corner (8 NPCs) ---
      {
        id: 'npc_xm_chef_guest', skin: 14, x: 134, y: 654, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 134, y: 654 }]
      },
      {
        id: 'npc_xm_diner', skin: 9, x: 162, y: 654, dir: 'up', speed: 0, pauseTime: 4.6,
        waypoints: [{ x: 162, y: 654 }]
      },
      {
        id: 'npc_xm_stroll', skin: 11, x: 96, y: 616, dir: 'down', speed: 24, pauseTime: 2.5,
        waypoints: [{ x: 96, y: 616 }, { x: 96, y: 682 }, { x: 176, y: 682 }, { x: 96, y: 682 }]
      },
      {
        id: 'npc_cq_steps_bangbang', skin: 9, x: 52, y: 610, dir: 'down', speed: 24, pauseTime: 2.3,
        waypoints: [{ x: 52, y: 610 }, { x: 52, y: 684 }, { x: 92, y: 668 }]
      },
      {
        id: 'npc_cq_steps_umb', skin: 2, x: 224, y: 614, dir: 'right', speed: 26, pauseTime: 2.2,
        traits: ['umbrella'], waypoints: [{ x: 224, y: 614 }, { x: 320, y: 618 }, { x: 274, y: 672 }]
      },
      {
        id: 'npc_cq_steps_photo', skin: 1, x: 284, y: 654, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 284, y: 654 }]
      },
      {
        id: 'npc_cq_steps_hiker', skin: 13, x: 356, y: 612, dir: 'down', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 356, y: 612 }, { x: 356, y: 682 }, { x: 296, y: 682 }]
      },
      {
        id: 'npc_cq_steps_east_link', skin: 7, x: 394, y: 648, dir: 'right', speed: 28, pauseTime: 1.9,
        waypoints: [{ x: 394, y: 648 }, { x: 438, y: 648 }, { x: 394, y: 678 }]
      },

      // --- 4. Jiefangbei Plaza (14 NPCs) ---
      {
        id: 'npc_jfb_busker', skin: 14, x: 706, y: 540, dir: 'down', speed: 0, pauseTime: 5.0,
        traits: ['busker'], waypoints: [{ x: 706, y: 540 }]
      },
      {
        id: 'npc_jfb_fan1', skin: 2, x: 688, y: 558, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 688, y: 558 }]
      },
      {
        id: 'npc_jfb_fan2', skin: 7, x: 726, y: 558, dir: 'left', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 726, y: 558 }]
      },
      {
        id: 'npc_jfb_monument_photo1', skin: 1, x: 574, y: 504, dir: 'right', speed: 0, pauseTime: 4.4,
        traits: ['photographer'], waypoints: [{ x: 574, y: 504 }]
      },
      {
        id: 'npc_jfb_monument_photo2', skin: 13, x: 656, y: 516, dir: 'left', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 656, y: 516 }]
      },
      {
        id: 'npc_jfb_kiosk_guest1', skin: 12, x: 492, y: 522, dir: 'right', speed: 24, pauseTime: 2.5,
        waypoints: [{ x: 492, y: 522 }, { x: 492, y: 556 }, { x: 536, y: 530 }]
      },
      {
        id: 'npc_jfb_kiosk_guest2', skin: 3, x: 562, y: 522, dir: 'left', speed: 0, pauseTime: 4.2,
        waypoints: [{ x: 562, y: 522 }]
      },
      {
        id: 'npc_jfb_walk1', skin: 6, x: 432, y: 492, dir: 'down', speed: 32, pauseTime: 2.0,
        waypoints: [{ x: 432, y: 492 }, { x: 432, y: 566 }, { x: 524, y: 566 }]
      },
      {
        id: 'npc_jfb_walk2', skin: 9, x: 546, y: 562, dir: 'right', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 546, y: 562 }, { x: 652, y: 562 }, { x: 598, y: 542 }]
      },
      {
        id: 'npc_jfb_walk3', skin: 4, x: 786, y: 492, dir: 'down', speed: 30, pauseTime: 2.1,
        waypoints: [{ x: 786, y: 492 }, { x: 804, y: 542 }, { x: 766, y: 574 }]
      },
      {
        id: 'npc_jfb_walk4', skin: 14, x: 806, y: 514, dir: 'left', speed: 28, pauseTime: 2.3,
        waypoints: [{ x: 806, y: 514 }, { x: 676, y: 514 }, { x: 734, y: 524 }]
      },
      {
        id: 'npc_jfb_umb', skin: 5, x: 452, y: 558, dir: 'right', speed: 26, pauseTime: 2.4,
        traits: ['umbrella'], waypoints: [{ x: 452, y: 558 }, { x: 554, y: 578 }, { x: 446, y: 578 }]
      },
      {
        id: 'npc_jfb_jogger', skin: 13, x: 668, y: 576, dir: 'right', speed: 36, pauseTime: 1.5,
        waypoints: [{ x: 668, y: 576 }, { x: 808, y: 576 }, { x: 794, y: 516 }]
      },
      {
        id: 'npc_jfb_guide', skin: 12, x: 618, y: 550, dir: 'up', speed: 24, pauseTime: 2.8,
        waypoints: [{ x: 618, y: 550 }, { x: 582, y: 534 }, { x: 654, y: 534 }]
      },

      // --- 5. Bayi Delicious Street (10 NPCs) ---
      {
        id: 'npc_by_foodie1', skin: 14, x: 586, y: 654, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 586, y: 654 }]
      },
      {
        id: 'npc_by_foodie2', skin: 7, x: 618, y: 656, dir: 'up', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 618, y: 656 }]
      },
      {
        id: 'npc_by_foodie3', skin: 11, x: 656, y: 642, dir: 'left', speed: 24, pauseTime: 2.5,
        waypoints: [{ x: 656, y: 642 }, { x: 656, y: 676 }, { x: 616, y: 676 }]
      },
      {
        id: 'npc_by_photo', skin: 1, x: 554, y: 646, dir: 'right', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 554, y: 646 }]
      },
      {
        id: 'npc_by_west_stroll', skin: 3, x: 454, y: 616, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 454, y: 616 }, { x: 538, y: 616 }, { x: 504, y: 676 }]
      },
      {
        id: 'npc_by_west_umb', skin: 8, x: 496, y: 682, dir: 'left', speed: 26, pauseTime: 2.3,
        traits: ['umbrella'], waypoints: [{ x: 496, y: 682 }, { x: 432, y: 652 }, { x: 544, y: 674 }]
      },
      {
        id: 'npc_by_mid_walk', skin: 14, x: 566, y: 680, dir: 'right', speed: 28, pauseTime: 2.1,
        waypoints: [{ x: 566, y: 680 }, { x: 680, y: 680 }, { x: 632, y: 662 }]
      },
      {
        id: 'npc_by_east_walk1', skin: 4, x: 722, y: 616, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 722, y: 616 }, { x: 794, y: 616 }, { x: 748, y: 648 }]
      },
      {
        id: 'npc_by_east_walk2', skin: 13, x: 786, y: 680, dir: 'left', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 786, y: 680 }, { x: 724, y: 680 }, { x: 758, y: 634 }]
      },
      {
        id: 'npc_by_shibati_link', skin: 9, x: 806, y: 644, dir: 'right', speed: 28, pauseTime: 1.9,
        waypoints: [{ x: 806, y: 644 }, { x: 856, y: 644 }, { x: 816, y: 674 }]
      },

      // --- 6. Shibati Hotpot Street (7 NPCs) ---
      {
        id: 'npc_sb_chef', skin: 11, x: 916, y: 546, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 916, y: 546 }]
      },
      {
        id: 'npc_sb_patron1', skin: 14, x: 952, y: 548, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 952, y: 548 }]
      },
      {
        id: 'npc_sb_west_walk', skin: 13, x: 854, y: 518, dir: 'down', speed: 26, pauseTime: 2.4,
        waypoints: [{ x: 854, y: 518 }, { x: 854, y: 572 }, { x: 938, y: 572 }]
      },
      {
        id: 'npc_sb_mid_stroll', skin: 2, x: 1006, y: 522, dir: 'right', speed: 30, pauseTime: 2.1,
        waypoints: [{ x: 1006, y: 522 }, { x: 1114, y: 522 }, { x: 1054, y: 568 }]
      },
      {
        id: 'npc_sb_photo', skin: 1, x: 1022, y: 556, dir: 'left', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 1022, y: 556 }]
      },
      {
        id: 'npc_sb_24h_guest', skin: 12, x: 1196, y: 540, dir: 'up', speed: 24, pauseTime: 2.6,
        waypoints: [{ x: 1196, y: 540 }, { x: 1236, y: 540 }, { x: 1164, y: 564 }]
      },
      {
        id: 'npc_sb_bangbang', skin: 9, x: 1138, y: 566, dir: 'right', speed: 26, pauseTime: 2.3,
        waypoints: [{ x: 1138, y: 566 }, { x: 1238, y: 572 }, { x: 1094, y: 578 }]
      },

      // --- 7. Nine-Grid Hotpot & Wanzhou Grilled Fish Night Market (7 NPCs) ---
      {
        id: 'npc_nm_fish_diner1', skin: 14, x: 1036, y: 652, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 1036, y: 652 }]
      },
      {
        id: 'npc_nm_fish_diner2', skin: 11, x: 1072, y: 652, dir: 'up', speed: 0, pauseTime: 4.6,
        waypoints: [{ x: 1072, y: 652 }]
      },
      {
        id: 'npc_nm_photo', skin: 1, x: 1126, y: 648, dir: 'left', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 1126, y: 648 }]
      },
      {
        id: 'npc_nm_west_stroll', skin: 5, x: 882, y: 624, dir: 'right', speed: 28, pauseTime: 2.2,
        traits: ['umbrella'], waypoints: [{ x: 882, y: 624 }, { x: 924, y: 624 }, { x: 882, y: 648 }]
      },
      {
        id: 'npc_nm_hotpot_table', skin: 14, x: 952, y: 684, dir: 'left', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 952, y: 684 }]
      },
      {
        id: 'npc_nm_east_stroll1', skin: 3, x: 1146, y: 636, dir: 'right', speed: 28, pauseTime: 2.1,
        waypoints: [{ x: 1146, y: 636 }, { x: 1228, y: 636 }, { x: 1218, y: 662 }]
      },
      {
        id: 'npc_nm_east_stroll2', skin: 13, x: 854, y: 624, dir: 'down', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 854, y: 624 }, { x: 854, y: 676 }, { x: 892, y: 676 }]
      }
    ],

    // Declarative Zero-GC Live Effects (compiled once by PixelCity.EffectsKit)
    effects: {
      outline: '#171110',

      // Distant roadway traffic streams (Yuzhong North-Bank Rd & Qiansimen Bridge)
      trafficLanes: [
        { ax: 14,   ay: 279, bx: 540,  by: 279, count: 5, speed: 0.086, col: '#fce39d', w: 2, h: 1 },
        { ax: 540,  ay: 282, bx: 14,   by: 282, count: 5, speed: 0.078, col: '#e06954', w: 2, h: 1 },
        { ax: 772,  ay: 279, bx: 922,  by: 279, count: 3, speed: 0.110, col: '#fce39d', w: 2, h: 1 },
        { ax: 922,  ay: 282, bx: 772,  by: 282, count: 3, speed: 0.095, col: '#e06954', w: 2, h: 1 },
        { ax: 811,  ay: 288, bx: 853,  by: 410, count: 5, speed: 0.135, col: '#fce39d', w: 2, h: 1 },
        { ax: 859,  ay: 410, bx: 817,  by: 288, count: 5, speed: 0.125, col: '#e06954', w: 2, h: 1 }
      ],

      // Bright yellow Chongqing taxis (#f5c438) & Chongqing city buses along Nanbin Ave (y=456..464)
      pathVehicles: [
        {
          style: 'bus',
          compact: true,
          count: 1,
          duration: 24,
          phaseOffset: 0.14,
          stopWindow: [0.38, 0.46],
          stopAt: 0.42,
          useSegmentSampling: false,
          points: [[0, 458], [1280, 458]],
          color: '#c94638',
          roofHighlight: '#eb6c5b',
          lowerShade: '#872920',
          roofPodColor: '#f5ebd6',
          roofPodHighlight: '#fff9eb',
          badgeLetter: 'R',
          badgeBg: '#f5f0e4',
          plateColor: '#f5c438',
          windowColor: '#fae09e',
          windshieldColor: '#8ec2c4',
          headlightColor: '#fff8de'
        },
        {
          style: 'bus',
          compact: true,
          count: 1,
          duration: 26,
          phaseOffset: 0.64,
          reverse: true,
          stopWindow: [0.50, 0.58],
          stopAt: 0.54,
          useSegmentSampling: false,
          points: [[0, 463], [1280, 463]],
          color: '#2e6f78',
          roofHighlight: '#4a98a3',
          lowerShade: '#1c494f',
          roofPodColor: '#ebe4d5',
          roofPodHighlight: '#fffbf0',
          badgeLetter: 'B',
          badgeBg: '#f5f0e4',
          plateColor: '#f5c438',
          windowColor: '#fae09e',
          windshieldColor: '#8ec2c4',
          headlightColor: '#fff8de'
        },
        {
          style: 'car',
          count: 4,
          speed: 0.068,
          phaseOffset: 0.06,
          useSegmentSampling: false,
          points: [[0, 457], [1280, 457]],
          color: '#f5c438',
          headlightColor: '#fff6cc'
        },
        {
          style: 'car',
          count: 4,
          speed: 0.072,
          phaseOffset: 0.52,
          reverse: true,
          useSegmentSampling: false,
          points: [[0, 464], [1280, 464]],
          color: '#f5c438',
          headlightColor: '#fff6cc'
        }
      ],

      // Crowd streams on Qiansimen Bridge, Hongyadong & Chaotianmen / Jiefangbei terraces
      crowdStreams: [
        {
          layer: 'behind',
          scale: 'small',
          axis: 'y',
          count: 6,
          xPositions: [823, 826, 829],
          minY: 316,
          maxY: 342,
          seed: 17,
          minSpeed: 6,
          speedStep: 1.8,
          speedBuckets: 3,
          coats: ['#f5c438', '#e06954', '#74bfb8', '#f2e4c4', '#f59e0b']
        },
        {
          layer: 'behind',
          scale: 'small',
          axis: 'y',
          count: 6,
          xPositions: [838, 841, 844],
          minY: 358,
          maxY: 388,
          seed: 19,
          minSpeed: 6,
          speedStep: 1.8,
          speedBuckets: 3,
          coats: ['#f5c438', '#e06954', '#74bfb8', '#f2e4c4', '#f59e0b']
        },
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'x',
          count: 28,
          minX: 556,
          maxX: 760,
          baseY: 288,
          spreadY: 3,
          seed: 23,
          minSpeed: 6,
          speedStep: 2.1,
          speedBuckets: 5,
          coats: ['#f5b84c', '#e06954', '#f2e4c4', '#6eb0a8', '#d9483e']
        },
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'x',
          count: 24,
          minX: 966,
          maxX: 1180,
          baseY: 290,
          spreadY: 2,
          seed: 31,
          minSpeed: 6.5,
          speedStep: 2.2,
          speedBuckets: 4,
          coats: ['#f5c438', '#e07a5f', '#74bfb8', '#f2e4c4', '#c97892']
        },
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'x',
          count: 18,
          minX: 430,
          maxX: 810,
          baseY: 474,
          spreadY: 2,
          seed: 41,
          minSpeed: 7,
          speedStep: 2.0,
          speedBuckets: 4,
          coats: ['#f5c438', '#d9483e', '#f2e4c4', '#5eb0b5', '#e89d54']
        }
      ],

      // Two-Rivers ferries & river barges (strictly clear of Chaotianmen Spit & Qiansimen Bridge)
      watercraft: [
        { type: 'ferry', x: 160,  y: 318, dir: 1,  speed: 7.4, minX: 30,  maxX: 775,  col: '#ebe4d8', accentCol: '#ffe08f' },
        { type: 'ferry', x: 620,  y: 368, dir: -1, speed: 6.8, minX: 45,  maxX: 785,  col: '#f2eadc', accentCol: '#f59e0b' },
        { type: 'yacht', x: 380,  y: 350, dir: 1,  speed: 4.4, minX: 40,  maxX: 770,  col: '#d9ccb8', accentCol: '#c94638' },
        { type: 'kayak', x: 240,  y: 390, dir: 1,  speed: 5.8, minX: 40,  maxX: 780,  col: '#e07a5f', riderCol: '#f5c438' },
        { type: 'ferry', x: 1020, y: 328, dir: 1,  speed: 7.2, minX: 895, maxX: 1245, col: '#ebe4d8', accentCol: '#ffe08f' },
        { type: 'ferry', x: 1140, y: 374, dir: -1, speed: 6.4, minX: 895, maxX: 1245, col: '#f2eadc', accentCol: '#74bfb8' },
        { type: 'yacht', x: 940,  y: 392, dir: 1,  speed: 4.2, minX: 895, maxX: 1245, col: '#e6d8c3', accentCol: '#d9483e' }
      ],

      // Hongyadong 11-tier lanterns, Nanbin riverfront streetlamps & Shibati hotpot lanterns
      flickerLights: [
        // Hongyadong tiered Diaojiaolou lanterns
        { x: 582, y: 198, w: 18, h: 12, baseAlpha: 0.24, amp: 0.09, speed: 4.2, phase: 0.2, col: '#ffb347' },
        { x: 658, y: 190, w: 22, h: 12, baseAlpha: 0.26, amp: 0.09, speed: 4.0, phase: 1.1, col: '#ffb347' },
        { x: 726, y: 198, w: 18, h: 12, baseAlpha: 0.24, amp: 0.09, speed: 4.3, phase: 2.0, col: '#ffb347' },
        { x: 572, y: 234, w: 22, h: 14, baseAlpha: 0.26, amp: 0.09, speed: 4.4, phase: 0.7, col: '#ffa038' },
        { x: 658, y: 232, w: 24, h: 14, baseAlpha: 0.28, amp: 0.10, speed: 4.1, phase: 1.8, col: '#ffa038' },
        { x: 734, y: 236, w: 22, h: 14, baseAlpha: 0.26, amp: 0.09, speed: 4.5, phase: 2.9, col: '#ffa038' },
        { x: 590, y: 268, w: 24, h: 14, baseAlpha: 0.26, amp: 0.09, speed: 4.2, phase: 3.4, col: '#ff9638' },
        { x: 706, y: 268, w: 24, h: 14, baseAlpha: 0.26, amp: 0.09, speed: 4.0, phase: 4.3, col: '#ff9638' },

        // Nanbin Riverfront Promenade warm lamps (exact match to backdrop.js RIVERFRONT_LAMP_XS)
        { x: 64,   y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 0.0 },
        { x: 152,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 1.1 },
        { x: 236,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 2.2 },
        { x: 358,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 3.3 },
        { x: 446,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 4.4 },
        { x: 544,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 5.5 },
        { x: 656,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 6.6 },
        { x: 756,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 7.7 },
        { x: 922,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 8.8 },
        { x: 1028, y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 9.9 },
        { x: 1136, y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 11.0 },
        { x: 1234, y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 12.1 },

        // Ciqikou, Jiefangbei & Shibati Hotpot lanterns
        { x: 98,   y: 506, w: 16, h: 14, baseAlpha: 0.22, amp: 0.08, speed: 4.2, phase: 0.6, col: '#ff8a4c' },
        { x: 252,  y: 506, w: 18, h: 14, baseAlpha: 0.24, amp: 0.08, speed: 4.4, phase: 1.9, col: '#ff7a4c' },
        { x: 146,  y: 620, w: 16, h: 14, baseAlpha: 0.24, amp: 0.08, speed: 4.3, phase: 2.7, col: '#ffb36b' },
        { x: 610,  y: 622, w: 18, h: 14, baseAlpha: 0.24, amp: 0.08, speed: 4.2, phase: 4.1, col: '#ffb36b' },
        { x: 932,  y: 516, w: 20, h: 14, baseAlpha: 0.26, amp: 0.09, speed: 4.6, phase: 0.8, col: '#ff7847' },
        { x: 1052, y: 622, w: 20, h: 14, baseAlpha: 0.26, amp: 0.09, speed: 4.5, phase: 2.2, col: '#ff7847' },
        { x: 918,  y: 650, w: 10, h: 6, baseAlpha: 0.14, amp: 0.05, speed: 4.3, phase: 3.9, col: '#ff7847' },
        { x: 998,  y: 650, w: 10, h: 6, baseAlpha: 0.14, amp: 0.05, speed: 4.3, phase: 4.7, col: '#ff7847' },
        { x: 1106, y: 650, w: 10, h: 6, baseAlpha: 0.14, amp: 0.05, speed: 4.3, phase: 5.5, col: '#ff7847' },
        { x: 1190, y: 650, w: 10, h: 6, baseAlpha: 0.14, amp: 0.05, speed: 4.3, phase: 6.3, col: '#ff7847' }
      ],

      // Aviation & Skyline Beacons (WFC, Qiansimen Pylon 834, Raffles City 4 Rear Sail Towers)
      beacons: [
        { x: 499,  y: 66,  speed: 3.4, phase: 0.0, coreSize: 4, glowSize: 10 },
        { x: 834,  y: 138, speed: 3.0, phase: 1.1, coreSize: 3, glowSize: 8 },
        { x: 964,  y: 86,  speed: 3.2, phase: 2.0, coreSize: 3, glowSize: 8 },
        { x: 1024, y: 82,  speed: 3.1, phase: 2.8, coreSize: 3, glowSize: 9 },
        { x: 1088, y: 82,  speed: 3.3, phase: 3.6, coreSize: 3, glowSize: 9 },
        { x: 1150, y: 88,  speed: 3.0, phase: 4.4, coreSize: 3, glowSize: 8 }
      ],

      // Yuzhong WFC & Raffles City Media Facades
      mediaFacades: [
        {
          cx: 499,
          topY: 84,
          baseY: 256,
          topHalfW: 11,
          bottomHalfW: 24,
          bandStep: 9,
          bandH: 3,
          speed: 5.0,
          waveSpeed: 36,
          mainAlpha: 0.28,
          hiAlpha: 0.48,
          reflectionY: 310,
          reflectionW: 24
        },
        {
          cx: 985,
          topY: 122,
          baseY: 258,
          topHalfW: 6,
          bottomHalfW: 8,
          bandStep: 9,
          bandH: 2,
          speed: 4.8,
          waveSpeed: 34,
          crownGlow: false,
          mainAlpha: 0.28,
          hiAlpha: 0.46,
          reflectionY: 314,
          reflectionW: 22
        },
        {
          cx: 1124,
          topY: 122,
          baseY: 258,
          topHalfW: 6,
          bottomHalfW: 8,
          bandStep: 9,
          bandH: 2,
          speed: 4.8,
          waveSpeed: 34,
          crownGlow: false,
          mainAlpha: 0.28,
          hiAlpha: 0.46,
          reflectionY: 314,
          reflectionW: 22
        }
      ],

      // Two-Rivers Mountain-City Dusk Fireworks
      fireworks: [
        { cx: 312, cy: 84,  offset: 0.00, col: '#ff9e38', mid: '#ffe078', inner: '#ffffff', maxR: 42, glowCol: '#ffb048', launchY: 292, reflectionY: 312 },
        { cx: 386, cy: 62,  offset: 0.70, col: '#ff5e52', mid: '#ffd966', inner: '#ffffff', maxR: 46, glowCol: '#ff7056', launchY: 292, reflectionY: 318 },
        { cx: 576, cy: 86,  offset: 1.40, col: '#ffd954', mid: '#fff2a6', inner: '#ffffff', maxR: 40, glowCol: '#ffe278', launchY: 292, reflectionY: 324 },
        { cx: 684, cy: 76,  offset: 2.10, col: '#38dfd4', mid: '#ffe66d', inner: '#ffffff', maxR: 44, glowCol: '#54e8dc', launchY: 292, reflectionY: 314 },
        { cx: 778, cy: 96,  offset: 2.80, col: '#ff6ca8', mid: '#ffd980', inner: '#fff7d6', maxR: 40, glowCol: '#ff7eb8', launchY: 292, reflectionY: 320 },
        { cx: 888, cy: 74,  offset: 3.50, col: '#ff6452', mid: '#ffe078', inner: '#ffffff', maxR: 44, glowCol: '#ff7460', launchY: 292, reflectionY: 316 },
        { cx: 1228, cy: 82, offset: 4.15, col: '#ffe047', mid: '#ff7a52', inner: '#ffffff', maxR: 38, glowCol: '#ffe060', launchY: 292, reflectionY: 314 }
      ],

      // Sky-writing Fireworks: 'CHONGQING' in open twilight sky window between WFC (526) & Raffles City (948)
      wordFireworks: {
        cx: 736,
        cy: 50,
        launchY: 292,
        duration: 7.4,
        scale: 4,
        charGap: 7,
        lineStep: 28,
        spaceWidth: 12,
        shows: [
          { lines: ['CHONGQING'],           main: '#ffd966', edge: '#5e1a14', hi: '#ffffff', halo: '#f59e0b' },
          { lines: ['8D MOUNTAIN', 'CITY'], main: '#ff8a5c', edge: '#4f1812', hi: '#fff5e6', halo: '#7ef5eb' }
        ]
      },

      // High-altitude Jiangbei corridor cruiser (clear of climbing jet below)
      plane: { x: 240, y: 20, speed: 11.5, dir: -1, tailCol: '#d94c38', stripeCol: '#f59e0b' },

      weather: { type: 'none' }
    }
  };

  PixelCity.registerWorld('chongqing', {
    id: 'chongqing',
    name: 'Chongqing',
    country: 'China',
    title: 'Hongyadong, Raffles City & 8D Mountain Rail',
    defaultZoneName: 'Jiefangbei Plaza',
    theme: { '--ui-accent': '#f59e0b' },
    config: MAP_CONFIG,
    buildSprites: null,
    renderBackdrop: null,
    renderBehindEntities: null,
    renderAboveEntities: null
  });
})(window);

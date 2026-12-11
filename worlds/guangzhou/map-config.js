/* ==========================================================================
   World Pack: Guangzhou — map-config.js
   Canton Tower, Pearl River & Lingnan Arcade Panorama
   Centralized spatial blueprint, Golden Dusk palette, 7 walkable districts,
   colliders, 9 foreground props, 15 landmarks, 6 extra skins, 75 NPCs & FX.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  // 6 Guangzhou signature NPC palettes (indices 9..14 extending base SKINS 0..8)
  const GUANGZHOU_EXTRA_SKINS = [
    { // 9: Cantonese Opera Performer (crimson embroidered robe, gold collar sash & headdress)
      hair: '#1a1618', hairHi: '#383036', skin: '#f5d4b0',
      shirt: '#c94238', shirtHi: '#e6675c', shirtShade: '#8c2822',
      accent: '#f2c85c', pack: null, pants: '#2c3d59', boots: '#1a1310', hat: '#f2c85c'
    },
    { // 10: Lingnan Tea Master (warm ivory linen tangzhuang, jade trim)
      hair: '#2e2724', hairHi: '#4f443f', skin: '#ecc198',
      shirt: '#d9ccb2', shirtHi: '#efe4cc', shirtShade: '#a6987e',
      accent: '#4f7a65', pack: null, pants: '#3b342e', boots: '#1e1916', hat: null
    },
    { // 11: Kapok Street Photographer (terracotta utility jacket, camera pack & cap)
      hair: '#241b17', hairHi: '#42332c', skin: '#ecc29a',
      shirt: '#e07a5f', shirtHi: '#f29a80', shirtShade: '#a84f38',
      accent: '#f5e4c2', pack: '#38302b', pants: '#3d4a54', boots: '#1c1512', hat: '#54463b'
    },
    { // 12: Party Pier Brewery Patron (dusk teal overshirt, warm amber trim)
      hair: '#2b2019', hairHi: '#4a382c', skin: '#f0c79e',
      shirt: '#4d8a91', shirtHi: '#6eb0b8', shirtShade: '#315e63',
      accent: '#f0be59', pack: '#5c4230', pants: '#2f353d', boots: '#1a1614', hat: null
    },
    { // 13: Xiguan Qilou Shopkeeper (Manchurian mint-jade blouse, woven sun hat)
      hair: '#332924', hairHi: '#54443c', skin: '#e8bb90',
      shirt: '#6ba388', shirtHi: '#8dc4a9', shirtShade: '#47755f',
      accent: '#f2e0b6', pack: null, pants: '#453e38', boots: '#211b17', hat: '#d6be89'
    },
    { // 14: Haizhu Tram Commuter (golden kapok-amber jacket, navy pack)
      hair: '#1f1916', hairHi: '#3b302b', skin: '#f2cba4',
      shirt: '#e0a94f', shirtHi: '#f5c56c', shirtShade: '#ab7b2e',
      accent: '#3d5d6b', pack: '#455461', pants: '#363b42', boots: '#1c1714', hat: null
    }
  ];

  const MAP_CONFIG = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Canton Tower Plaza',
    theme: { '--ui-accent': '#e07a5f' },

    palette: {
      // Sky & Clouds ("Golden Dusk over the Pearl River")
      skyTop: '#8e5464',
      skyUpper: '#c77063',
      skyMid: '#e89b6e',
      skyLow: '#f7d09c',
      cloudBright: '#fff4da',
      cloudMid: '#f6cfa6',
      cloudShade: '#c48978',
      farMountain: '#6c8582',
      midMountain: '#4c6b63',

      // Pearl River & Waterfront
      riverDeep: '#365d6e',
      riverDark: '#467687',
      riverMid: '#5b8fa0',
      riverLight: '#76a6b0',
      riverSparkle: '#ffe2a3',
      bridge: '#d6d2c9',
      bridgeShadow: '#6d7378',

      // Urban Skyline & Lingnan Architecture
      cityLight: '#d4c3b4',
      cityWarm: '#e0b899',
      cityMid: '#8a8288',
      cityDark: '#59535c',
      cityWindowWarm: '#ffe08f',
      cityWindowCool: '#8ec4c8',
      lingnanBrick: '#6d7075',
      lingnanBrickLit: '#909499',
      lingnanTile: '#2a5754',
      lingnanTileLit: '#427d78',
      qilouMint: '#7db39a',
      qilouOchre: '#deaa64',
      qilouCoral: '#c96c5b',
      qilouCream: '#ede0c8',

      // Foliage & Kapok Blossoms
      forestOutline: '#152216',
      forestDeep: '#1d361d',
      forestDark: '#2c4c26',
      forestMid: '#446b34',
      forestLight: '#689144',
      forestRim: '#94b55b',
      coniferShade: '#1d361d',
      coniferMidA: '#2f522b',
      coniferMidB: '#3e6633',
      coniferLight: '#658a42',
      pineDark: '#1b3019',
      kapokRed: '#e6523e',
      kapokBright: '#ff7a52',
      trunk: '#593927',
      trunkLight: '#7a5038',

      // Ground, Trambed, Plazas & Stonework
      grassDark: '#4a7342',
      grassLight: '#5e8a4e',
      roadAsphalt: '#3b363a',
      roadMarking: '#e8d7b2',
      wallTop: '#d9c6a8',
      wallFace: '#9e886e',
      wallMid: '#7d6952',
      wallShadow: '#4f3f31',
      plazaTileA: '#ccb99e',
      plazaTileB: '#b8a388',
      plazaTileC: '#d6c6ae',
      plazaGrid: '#8a765e',
      railing: '#dfd2bc',
      railingDark: '#4a3d33',

      // Accent & Lighting
      cantonAccent: '#e07a5f',
      lampGlow: '#ffe08f',
      outline: '#1a1310'
    },

    extraSkins: GUANGZHOU_EXTRA_SKINS,

    spawn: { x: 618, y: 512, dir: 'down' },

    perspective: { minY: 414, maxY: 706, minScale: 0.82, maxScale: 1.06 },

    // Spatial exclusion regions auto-registered into SceneComposer's RegionMask
    regions: [
      {
        tag: 'water',
        polygon: [[0, 290], [525, 290], [540, 304], [730, 304], [745, 290], [1280, 290], [1280, 406], [0, 406]]
      },
      {
        tag: 'haixinsha',
        rect: [530, 274, 205, 30]
      },
      {
        tag: 'road',
        rect: [0, 276, 1280, 14]
      },
      {
        tag: 'road',
        polygon: [[222, 286], [248, 286], [218, 412], [192, 412]]
      },
      {
        tag: 'road',
        polygon: [[596, 302], [620, 302], [648, 412], [624, 412]]
      },
      {
        tag: 'road',
        polygon: [[892, 284], [922, 284], [964, 412], [932, 412]]
      },
      {
        tag: 'tramway',
        rect: [24, 418, 1232, 38]
      },
      {
        tag: 'road',
        rect: [0, 452, 1280, 22]
      },
      {
        tag: 'plaza',
        rect: [465, 468, 330, 124]
      },
      {
        tag: 'plaza',
        rect: [18, 474, 297, 234]
      },
      {
        tag: 'plaza',
        rect: [325, 588, 475, 120]
      },
      {
        tag: 'plaza',
        rect: [800, 474, 460, 234]
      }
    ],

    // 7 seamlessly overlapping walkable district polygons across the south bank
    walkableZones: [
      {
        id: 'south_bank_promenade',
        name: 'Pearl River Promenade',
        polygon: [
          [22, 414], [1258, 414], [1258, 480], [22, 480]
        ]
      },
      {
        id: 'yongqing_fang',
        name: 'Yongqing Fang Qilou',
        polygon: [
          [18, 472], [332, 472], [332, 588], [18, 588]
        ]
      },
      {
        id: 'chen_clan_forecourt',
        name: 'Chen Clan Forecourt',
        polygon: [
          [18, 578], [338, 578], [338, 708], [18, 708]
        ]
      },
      {
        id: 'canton_tower_plaza',
        name: 'Canton Tower Plaza',
        polygon: [
          [456, 470], [808, 470], [808, 598], [456, 598]
        ]
      },
      {
        id: 'beijing_road_yum_cha',
        name: 'Beijing Road & Yum Cha',
        polygon: [
          [316, 582], [812, 582], [812, 708], [316, 708]
        ]
      },
      {
        id: 'party_pier',
        name: 'Party Pier',
        polygon: [
          [792, 472], [1262, 472], [1262, 608], [792, 608]
        ]
      },
      {
        id: 'night_dai_pai_dong',
        name: 'Canton Night Dai Pai Dong',
        polygon: [
          [792, 592], [1262, 592], [1262, 708], [792, 708]
        ]
      }
    ],

    // Solid obstacle AABBs — strictly clear of spawn, all 15 landmarks & all 75 NPCs
    colliders: [
      { id: 'qilou_west_col',     label: 'Xiguan Qilou West Arcade',    x: 18,   y: 484, w: 64,  h: 34 },
      { id: 'opera_stage_col',    label: 'Cantonese Opera Stage',       x: 86,   y: 486, w: 64,  h: 36 },
      { id: 'qilou_mid_col',      label: 'Xiguan Qilou Central Arcade', x: 154,  y: 484, w: 88,  h: 34 },
      { id: 'qilou_east_col',     label: 'Xiguan Qilou East Arcade',    x: 282,  y: 484, w: 36,  h: 34 },
      { id: 'chen_clan_col',      label: 'Chen Clan Ancestral Hall',    x: 96,   y: 584, w: 128, h: 34 },
      { id: 'dafo_temple_col',    label: 'Dafo Temple',                 x: 348,  y: 586, w: 62,  h: 34 },
      { id: 'millennium_pit_col', label: 'Millennium Ancient Roadway',  x: 422,  y: 636, w: 52,  h: 24 },
      { id: 'yum_cha_col',        label: 'Yum Cha Tea Pavilion',        x: 526,  y: 618, w: 62,  h: 34 },
      { id: 'canton_tower_col',   label: 'Canton Tower Base',           x: 652,  y: 474, w: 68,  h: 32 },
      { id: 'lingnan_shops_col',  label: 'Bing Sutt & Herb Tea Shops',  x: 704,  y: 616, w: 86,  h: 30 },
      { id: 'pearl_brewery_col',  label: 'Pearl Brewery Silos',         x: 856,  y: 486, w: 86,  h: 40 },
      { id: 'party_stage_col',    label: 'Party Pier Live Stage',       x: 984,  y: 492, w: 60,  h: 32 },
      { id: 'water_bus_pier_col', label: 'Water Bus Pier Booth',        x: 344,  y: 412, w: 52,  h: 22 },
      { id: 'canton_kiosk_col',   label: 'Canton Tower Kiosk',          x: 564,  y: 486, w: 38,  h: 22 },
      { id: 'party_bar_col',      label: 'Party Pier Craft Bar',        x: 1068, y: 520, w: 52,  h: 24 },
      { id: 'mini_24h_col',       label: '24H Convenience Store',       x: 1186, y: 518, w: 38,  h: 24 }
    ],

    // 9 Y-sorted foreground props matching sprites.js
    foregroundProps: [
      { id: 'water_bus_pier_prop',     type: 'waterBusPier',      x: 338,  y: 394, yBase: 438 },
      { id: 'opera_stage_canopy_prop', type: 'operaStageCanopy',  x: 84,   y: 454, yBase: 522 },
      { id: 'qilou_gate_prop',         type: 'qilouPillarGate',   x: 244,  y: 482, yBase: 520 },
      { id: 'canton_kiosk_prop',       type: 'cantonKiosk',       x: 562,  y: 472, yBase: 508 },
      { id: 'yum_cha_pavilion_prop',   type: 'yumChaPavilion',    x: 524,  y: 588, yBase: 652 },
      { id: 'bing_sutt_prop',          type: 'miniStoreBingSutt', x: 704,  y: 606, yBase: 646 },
      { id: 'herb_tea_prop',           type: 'miniStoreHerbTea',  x: 748,  y: 606, yBase: 646 },
      { id: 'party_bar_prop',          type: 'partyPierBar',      x: 1066, y: 506, yBase: 544 },
      { id: 'mini_24h_prop',           type: 'miniStore24H',      x: 1184, y: 504, yBase: 542 }
    ],

    // 3 Lingnan street cats rendered by effects.js
    cats: [
      { x: 268,  y: 548, col: '#e89d54', stripe: '#b86228' },
      { x: 598,  y: 650, col: '#f2eadc', stripe: '#544a42' },
      { x: 1098, y: 662, col: '#4a4542', stripe: '#24201e' }
    ],

    // 15 Reachable Interactive Guangzhou Landmarks
    landmarks: [
      {
        id: 'baiyun_zhenhai',
        name: 'Baiyun Mountain & Zhenhai Tower Overlook',
        x: 96,
        y: 420,
        radius: 44,
        pages: [
          'Across the Pearl River to the northwest rise the mist-draped ridges of Baiyun Mountain — "White Cloud Mountain" — crowned by the five-story crimson Zhenhai Tower on Yuexiu Hill.',
          'Beside Zhenhai Tower stands the iconic Five Rams Sculpture, recalling the ancient legend of five immortals riding celestial rams who gifted Guangzhou its first sheaves of rice.'
        ]
      },
      {
        id: 'shamian_customs',
        name: 'Shamian Island & Canton Customs House',
        x: 204,
        y: 420,
        radius: 44,
        pages: [
          'Beneath century-old banyans on Shamian Island, pastel arcaded villas sit beside the 1916 neoclassical Canton Customs House (Yuehaiguan) and twin Gothic spires of Sacred Heart Cathedral.',
          'Just downstream, the triple silver steel arches of Jiefang Bridge carry evening traffic over the historic Xidi wharf.'
        ]
      },
      {
        id: 'water_bus_pier',
        name: 'Pearl River Water Bus Pier',
        x: 342,
        y: 448,
        radius: 42,
        pages: [
          'Guangzhou\'s iconic Water Bus commuter ferries glide out from this turquoise-roofed timber pier, linking Xidi, Zhongda, and Canton Tower Wharf across the busy Pearl River.',
          'As golden dusk settles over the water, illuminated Pearl River Night Cruise ships and painted Lingnan dragon boats drift past the embankment.'
        ]
      },
      {
        id: 'haizhu_tram',
        name: 'Haizhu Kapok Tramway (THZ1)',
        x: 512,
        y: 448,
        radius: 42,
        pages: [
          'Running along a ribbon of lush grass and blooming crimson kapok trees, the scenic Haizhu Tram Line 1 (THZ1) traces the south bank between Canton Tower and Wanshengwei.',
          'Brightly painted trams chime softly past Party Pier and Pazhou, making this one of Guangzhou\'s favorite sunset rides.'
        ]
      },
      {
        id: 'canton_tower',
        name: 'Canton Tower ("Xiao Man Yao")',
        x: 686,
        y: 518,
        radius: 44,
        pages: [
          'Soaring 600 meters above the Pearl River, Canton Tower is affectionately nicknamed "Xiao Man Yao" — Slim Waist — for its twisting hyperboloid steel-lattice silhouette.',
          'Every evening its spiral frame shimmers in shifting rainbow hues while the glass Bubble Tram pods orbit gently around the tilted summit crown.'
        ]
      },
      {
        id: 'yongqing_opera',
        name: 'Yongqing Fang Qilou & Opera Stage',
        x: 118,
        y: 540,
        radius: 46,
        pages: [
          'In historic Xiguan\'s Yongqing Fang, pastel Qilou shophouses extend arcaded colonnades over the stone lane to shelter passersby from subtropical sun and monsoon showers.',
          'Colorful Manchurian stained-glass transoms glow beside the crimson Cantonese Opera stage, where gongs, gaohu fiddles, and water sleeves echo into dusk.'
        ]
      },
      {
        id: 'chen_clan_hall',
        name: 'Chen Clan Ancestral Hall',
        x: 160,
        y: 636,
        radius: 48,
        pages: [
          'Completed in 1894, the Chen Clan Ancestral Hall (Chenjiaci) is the finest surviving jewel of Lingnan folk architecture, framed by stepped wok-ear fire walls and emerald-glazed eaves.',
          'Its roof ridges teem with vibrant Shiwan ceramic figures, stone-drum plinths, and intricate woodcarvings celebrating classic Cantonese craftsmanship.'
        ]
      },
      {
        id: 'beijing_road_dafo',
        name: 'Dafo Temple & Beijing Road Millennium Walk',
        x: 448,
        y: 676,
        radius: 44,
        pages: [
          'Beneath tempered glass along bustling Beijing Road lies the Millennium Ancient Roadway — eleven intact paving strata spanning from the Tang and Song to Ming dynasties.',
          'Just steps north, the golden-roofed pavilions and crimson colonnade of Dafo Temple illuminate the heart of Guangzhou\'s two-millennium commercial axis.'
        ]
      },
      {
        id: 'yum_cha_pavilion',
        name: 'Yum Cha Tea Pavilion',
        x: 558,
        y: 670,
        radius: 44,
        pages: [
          'Under bamboo blinds and carved teak screens, diners gather for Guangzhou\'s cherished Yum Cha tradition: "one pot of tea, two plates of dim sum."',
          'Steam rises continuously from stacked bamboo baskets of translucent shrimp har gow, roe-topped siu mai, crispy egg tarts, and baked char siu bao.'
        ]
      },
      {
        id: 'bing_sutt_herb_tea',
        name: 'Bing Sutt & Herb Tea Corner',
        x: 746,
        y: 666,
        radius: 44,
        pages: [
          'Retro pastel mosaic tiles and neon glow invite guests into a classic Guangzhou Bing Sutt ice parlor for silk-stocking milk tea, red-bean ice, and warm pineapple buns.',
          'Right next door, a traditional Liangcha herbal tea shop ladles dark cooling botanical brews from polished brass urns to soothe humid Lingnan nights.'
        ]
      },
      {
        id: 'zhujiang_flower_city',
        name: 'Zhujiang New Town & Flower City Square',
        x: 544,
        y: 420,
        radius: 42,
        pages: [
          'Directly across the river opens Flower City Square — Guangzhou\'s modern green civic axis flanked by the faceted granite pebbles of Guangzhou Opera House and the red lacquer box of Guangdong Museum.',
          'Soaring above the central mall stand the diagrid crystal spire of IFC West Tower and the stepped terracotta-glass silhouette of CTF East Tower.'
        ]
      },
      {
        id: 'haixin_bridge_haixinsha',
        name: 'Haixin Bridge & Haixinsha Island',
        x: 636,
        y: 420,
        radius: 40,
        pages: [
          'Inspired by Cantonese qin zither strings and silk opera water sleeves, the sweeping white Haixin Pedestrian Bridge links Canton Tower Plaza straight across the river to Haixinsha Island.',
          'On Haixinsha\'s ship-prow waterfront park, four tilted white LED sail masts glow brightly against the dusk skyline.'
        ]
      },
      {
        id: 'liede_canton_fair',
        name: 'Liede Bridge, Pazhou & Guangzhou Circle',
        x: 948,
        y: 420,
        radius: 44,
        pages: [
          'Liede Bridge\'s 198-meter seashell-arch pylon spans the eastern Pearl River toward Pazhou, where the silver wave-roofed Canton Fair Complex welcomes global merchants.',
          'Further east gleams the golden circular bi-disc silhouette of Guangzhou Circle, casting a shimmering ring upon the river.'
        ]
      },
      {
        id: 'party_pier_brewery',
        name: 'Party Pier Craft Brewery & Live Stage',
        x: 964,
        y: 546,
        radius: 46,
        pages: [
          'Once the 1980s Pearl River Brewery malt plant, Zhujiang Party Pier (Pati) blends heritage red-brick warehouses and tall silver malt silos with lively riverside craft beer bars.',
          'Under festooned string lights, open-air concert equalizers pulse beside the water as locals unwind along the timber boardwalk.'
        ]
      },
      {
        id: 'night_dai_pai_dong',
        name: 'Canton Night Dai Pai Dong',
        x: 1080,
        y: 656,
        radius: 46,
        pages: [
          'Flame-kissed woks flare beneath strings of red paper lanterns as Guangzhou\'s Night Dai Pai Dong market fills the riverfront yard with irresistible "wok hei" aroma.',
          'From crackling claypot rice and lacquered roast goose to bamboo-pole wonton noodles and ginger milk curd, supper here stretches happily past midnight.'
        ]
      }
    ],

    // 75 Dynamic NPCs across all 7 Guangzhou districts (strictly walkable & collider-free)
    npcSpawns: [
      // --- 1. South-Bank Pearl River Promenade (14 NPCs) ---
      {
        id: 'npc_prom_baiyun_photo', skin: 11, x: 76, y: 420, dir: 'up', speed: 0, pauseTime: 4.8,
        traits: ['photographer'], waypoints: [{ x: 76, y: 420 }]
      },
      {
        id: 'npc_prom_baiyun_walk', skin: 4, x: 118, y: 420, dir: 'right', speed: 30, pauseTime: 2.2,
        waypoints: [{ x: 118, y: 420 }, { x: 192, y: 420 }, { x: 152, y: 421 }]
      },
      {
        id: 'npc_prom_shamian_photo', skin: 1, x: 204, y: 420, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 204, y: 420 }]
      },
      {
        id: 'npc_prom_west_jogger', skin: 14, x: 232, y: 420, dir: 'down', speed: 34, pauseTime: 1.4,
        waypoints: [{ x: 232, y: 420 }, { x: 232, y: 475 }, { x: 336, y: 475 }, { x: 232, y: 475 }]
      },
      {
        id: 'npc_prom_pier_wait1', skin: 13, x: 326, y: 420, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 326, y: 420 }]
      },
      {
        id: 'npc_prom_pier_wait2', skin: 2, x: 336, y: 448, dir: 'up', speed: 24, pauseTime: 2.6,
        waypoints: [{ x: 336, y: 448 }, { x: 336, y: 474 }]
      },
      {
        id: 'npc_prom_pier_umb', skin: 5, x: 416, y: 420, dir: 'right', speed: 28, pauseTime: 2.0,
        traits: ['umbrella'], waypoints: [{ x: 416, y: 420 }, { x: 492, y: 420 }, { x: 452, y: 421 }]
      },
      {
        id: 'npc_prom_tram_wait1', skin: 14, x: 494, y: 448, dir: 'up', speed: 0, pauseTime: 4.2,
        waypoints: [{ x: 494, y: 448 }]
      },
      {
        id: 'npc_prom_tram_wait2', skin: 7, x: 526, y: 448, dir: 'left', speed: 24, pauseTime: 2.4,
        waypoints: [{ x: 526, y: 448 }, { x: 498, y: 448 }]
      },
      {
        id: 'npc_prom_cbd_photo', skin: 11, x: 562, y: 420, dir: 'up', speed: 0, pauseTime: 4.4,
        traits: ['photographer'], waypoints: [{ x: 562, y: 420 }]
      },
      {
        id: 'npc_prom_haixin_walk1', skin: 3, x: 636, y: 420, dir: 'down', speed: 28, pauseTime: 2.1,
        waypoints: [{ x: 636, y: 420 }, { x: 636, y: 476 }]
      },
      {
        id: 'npc_prom_haixin_photo', skin: 1, x: 676, y: 420, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 676, y: 420 }]
      },
      {
        id: 'npc_prom_east_stroll', skin: 8, x: 744, y: 420, dir: 'right', speed: 30, pauseTime: 1.9,
        waypoints: [{ x: 744, y: 420 }, { x: 868, y: 420 }, { x: 744, y: 420 }, { x: 744, y: 474 }]
      },
      {
        id: 'npc_prom_liede_photo', skin: 11, x: 948, y: 420, dir: 'up', speed: 0, pauseTime: 4.8,
        traits: ['photographer'], waypoints: [{ x: 948, y: 420 }]
      },

      // --- 2. Canton Tower Plaza (14 NPCs) ---
      {
        id: 'npc_ct_busker', skin: 12, x: 652, y: 536, dir: 'down', speed: 0, pauseTime: 5.0,
        traits: ['busker'], waypoints: [{ x: 652, y: 536 }]
      },
      {
        id: 'npc_ct_busker_fan1', skin: 2, x: 636, y: 554, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 636, y: 554 }]
      },
      {
        id: 'npc_ct_busker_fan2', skin: 7, x: 672, y: 556, dir: 'left', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 672, y: 556 }]
      },
      {
        id: 'npc_ct_photo_couple1', skin: 1, x: 688, y: 516, dir: 'up', speed: 0, pauseTime: 4.2,
        traits: ['photographer'], waypoints: [{ x: 688, y: 516 }]
      },
      {
        id: 'npc_ct_photo_couple2', skin: 5, x: 712, y: 520, dir: 'down', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 712, y: 520 }]
      },
      {
        id: 'npc_ct_kiosk_guest1', skin: 14, x: 548, y: 502, dir: 'right', speed: 26, pauseTime: 2.6,
        waypoints: [{ x: 548, y: 502 }, { x: 552, y: 530 }, { x: 514, y: 516 }]
      },
      {
        id: 'npc_ct_kiosk_guest2', skin: 3, x: 584, y: 522, dir: 'up', speed: 0, pauseTime: 4.0,
        waypoints: [{ x: 584, y: 522 }]
      },
      {
        id: 'npc_ct_plaza_walk1', skin: 6, x: 492, y: 496, dir: 'right', speed: 34, pauseTime: 2.0,
        waypoints: [{ x: 492, y: 496 }, { x: 542, y: 556 }, { x: 486, y: 572 }]
      },
      {
        id: 'npc_ct_plaza_walk2', skin: 10, x: 542, y: 572, dir: 'right', speed: 30, pauseTime: 2.3,
        waypoints: [{ x: 542, y: 572 }, { x: 632, y: 578 }, { x: 598, y: 544 }]
      },
      {
        id: 'npc_ct_plaza_walk3', skin: 4, x: 736, y: 484, dir: 'down', speed: 32, pauseTime: 2.1,
        waypoints: [{ x: 736, y: 484 }, { x: 768, y: 544 }, { x: 718, y: 572 }]
      },
      {
        id: 'npc_ct_plaza_walk4', skin: 13, x: 766, y: 502, dir: 'left', speed: 28, pauseTime: 2.5,
        waypoints: [{ x: 766, y: 502 }, { x: 734, y: 516 }, { x: 786, y: 558 }]
      },
      {
        id: 'npc_ct_plaza_umb', skin: 8, x: 516, y: 540, dir: 'down', speed: 26, pauseTime: 2.4,
        traits: ['umbrella'], waypoints: [{ x: 516, y: 540 }, { x: 574, y: 562 }, { x: 488, y: 560 }]
      },
      {
        id: 'npc_ct_jogger', skin: 11, x: 472, y: 524, dir: 'down', speed: 38, pauseTime: 1.5,
        waypoints: [{ x: 472, y: 524 }, { x: 472, y: 584 }, { x: 556, y: 584 }, { x: 542, y: 530 }]
      },
      {
        id: 'npc_ct_tower_guide', skin: 6, x: 642, y: 516, dir: 'right', speed: 26, pauseTime: 2.8,
        waypoints: [{ x: 642, y: 516 }, { x: 686, y: 518 }, { x: 642, y: 530 }]
      },

      // --- 3. Yongqing Fang Qilou & Cantonese Opera Stage (10 NPCs) ---
      {
        id: 'npc_yq_opera_star1', skin: 9, x: 118, y: 532, dir: 'down', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 118, y: 532 }]
      },
      {
        id: 'npc_yq_opera_star2', skin: 9, x: 162, y: 536, dir: 'left', speed: 24, pauseTime: 2.8,
        waypoints: [{ x: 162, y: 536 }, { x: 196, y: 536 }, { x: 168, y: 556 }]
      },
      {
        id: 'npc_yq_opera_fan1', skin: 10, x: 96, y: 552, dir: 'up', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 96, y: 552 }]
      },
      {
        id: 'npc_yq_opera_fan2', skin: 2, x: 138, y: 556, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 138, y: 556 }]
      },
      {
        id: 'npc_yq_opera_photo', skin: 11, x: 74, y: 536, dir: 'right', speed: 24, pauseTime: 2.6,
        traits: ['photographer'], waypoints: [{ x: 74, y: 536 }, { x: 54, y: 562 }, { x: 84, y: 566 }]
      },
      {
        id: 'npc_yq_qilou_shop1', skin: 13, x: 218, y: 532, dir: 'down', speed: 28, pauseTime: 2.4,
        waypoints: [{ x: 218, y: 532 }, { x: 274, y: 532 }, { x: 246, y: 562 }]
      },
      {
        id: 'npc_yq_qilou_shop2', skin: 7, x: 288, y: 534, dir: 'left', speed: 26, pauseTime: 2.5,
        waypoints: [{ x: 288, y: 534 }, { x: 236, y: 534 }, { x: 288, y: 564 }]
      },
      {
        id: 'npc_yq_qilou_umb', skin: 8, x: 46, y: 534, dir: 'down', speed: 26, pauseTime: 2.2,
        traits: ['umbrella'], waypoints: [{ x: 46, y: 534 }, { x: 46, y: 572 }, { x: 74, y: 554 }]
      },
      {
        id: 'npc_yq_alley_walk', skin: 5, x: 178, y: 562, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 178, y: 562 }, { x: 256, y: 568 }, { x: 306, y: 548 }]
      },
      {
        id: 'npc_yq_east_gate', skin: 14, x: 308, y: 534, dir: 'down', speed: 28, pauseTime: 2.1,
        waypoints: [{ x: 308, y: 534 }, { x: 308, y: 572 }, { x: 258, y: 572 }]
      },

      // --- 4. Chen Clan Ancestral Hall Forecourt (8 NPCs) ---
      {
        id: 'npc_cc_visitor1', skin: 10, x: 122, y: 636, dir: 'up', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 122, y: 636 }]
      },
      {
        id: 'npc_cc_photo1', skin: 1, x: 186, y: 644, dir: 'up', speed: 0, pauseTime: 4.8,
        traits: ['photographer'], waypoints: [{ x: 186, y: 644 }]
      },
      {
        id: 'npc_cc_stroll1', skin: 13, x: 64, y: 604, dir: 'down', speed: 28, pauseTime: 2.3,
        waypoints: [{ x: 64, y: 604 }, { x: 64, y: 678 }, { x: 144, y: 682 }]
      },
      {
        id: 'npc_cc_stroll2', skin: 3, x: 164, y: 684, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 164, y: 684 }, { x: 274, y: 674 }, { x: 248, y: 628 }]
      },
      {
        id: 'npc_cc_umb', skin: 2, x: 266, y: 602, dir: 'down', speed: 26, pauseTime: 2.5,
        traits: ['umbrella'], waypoints: [{ x: 266, y: 602 }, { x: 266, y: 668 }, { x: 212, y: 662 }]
      },
      {
        id: 'npc_cc_guide', skin: 6, x: 148, y: 656, dir: 'left', speed: 26, pauseTime: 2.8,
        waypoints: [{ x: 148, y: 656 }, { x: 102, y: 660 }, { x: 196, y: 664 }]
      },
      {
        id: 'npc_cc_west_elder', skin: 10, x: 42, y: 654, dir: 'right', speed: 22, pauseTime: 3.0,
        waypoints: [{ x: 42, y: 654 }, { x: 86, y: 644 }, { x: 48, y: 688 }]
      },
      {
        id: 'npc_cc_east_link', skin: 14, x: 298, y: 632, dir: 'right', speed: 32, pauseTime: 1.8,
        waypoints: [{ x: 298, y: 632 }, { x: 336, y: 646 }, { x: 298, y: 678 }]
      },

      // --- 5. Beijing Road, Dafo Temple & Yum Cha Tea Pavilion (14 NPCs) ---
      {
        id: 'npc_bj_dafo_guest1', skin: 10, x: 332, y: 628, dir: 'right', speed: 24, pauseTime: 2.8,
        waypoints: [{ x: 332, y: 628 }, { x: 368, y: 642 }, { x: 342, y: 678 }]
      },
      {
        id: 'npc_bj_dafo_guest2', skin: 8, x: 392, y: 634, dir: 'up', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 392, y: 634 }]
      },
      {
        id: 'npc_bj_pit_viewer1', skin: 7, x: 410, y: 668, dir: 'up', speed: 0, pauseTime: 4.2,
        waypoints: [{ x: 410, y: 668 }]
      },
      {
        id: 'npc_bj_pit_photo', skin: 11, x: 462, y: 674, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 462, y: 674 }]
      },
      {
        id: 'npc_bj_shopper1', skin: 2, x: 446, y: 616, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 446, y: 616 }, { x: 496, y: 616 }, { x: 496, y: 676 }, { x: 496, y: 616 }]
      },
      {
        id: 'npc_bj_shopper2', skin: 5, x: 366, y: 684, dir: 'right', speed: 32, pauseTime: 1.9,
        waypoints: [{ x: 366, y: 684 }, { x: 494, y: 688 }, { x: 494, y: 632 }, { x: 494, y: 688 }]
      },
      {
        id: 'npc_yc_tea_master', skin: 10, x: 556, y: 664, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 556, y: 664 }]
      },
      {
        id: 'npc_yc_diner1', skin: 13, x: 512, y: 642, dir: 'right', speed: 24, pauseTime: 2.6,
        waypoints: [{ x: 512, y: 642 }, { x: 514, y: 674 }, { x: 544, y: 684 }]
      },
      {
        id: 'npc_yc_diner2', skin: 3, x: 604, y: 634, dir: 'left', speed: 26, pauseTime: 2.4,
        waypoints: [{ x: 604, y: 634 }, { x: 614, y: 668 }, { x: 582, y: 684 }]
      },
      {
        id: 'npc_yc_stroll_umb', skin: 14, x: 636, y: 614, dir: 'down', speed: 28, pauseTime: 2.2,
        traits: ['umbrella'], waypoints: [{ x: 636, y: 614 }, { x: 658, y: 678 }, { x: 688, y: 642 }]
      },
      {
        id: 'npc_bj_mid_stroll', skin: 4, x: 676, y: 684, dir: 'left', speed: 32, pauseTime: 1.8,
        waypoints: [{ x: 676, y: 684 }, { x: 626, y: 684 }, { x: 652, y: 616 }]
      },
      {
        id: 'npc_bs_patron1', skin: 12, x: 716, y: 662, dir: 'up', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 716, y: 662 }]
      },
      {
        id: 'npc_ht_patron2', skin: 10, x: 766, y: 662, dir: 'up', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 766, y: 662 }]
      },
      {
        id: 'npc_bs_walker', skin: 1, x: 696, y: 602, dir: 'right', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 696, y: 602 }, { x: 798, y: 602 }, { x: 798, y: 668 }, { x: 692, y: 668 }]
      },

      // --- 6. Party Pier Craft Brewery & Live Stage (8 NPCs) ---
      {
        id: 'npc_pp_busker', skin: 12, x: 1014, y: 538, dir: 'down', speed: 0, pauseTime: 5.0,
        traits: ['busker'], waypoints: [{ x: 1014, y: 538 }]
      },
      {
        id: 'npc_pp_fan1', skin: 5, x: 992, y: 556, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 992, y: 556 }]
      },
      {
        id: 'npc_pp_fan2', skin: 14, x: 1028, y: 558, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 1028, y: 558 }]
      },
      {
        id: 'npc_pp_brewery1', skin: 12, x: 892, y: 544, dir: 'up', speed: 26, pauseTime: 2.5,
        waypoints: [{ x: 892, y: 544 }, { x: 948, y: 546 }, { x: 904, y: 574 }]
      },
      {
        id: 'npc_pp_brewery2', skin: 11, x: 836, y: 512, dir: 'down', speed: 28, pauseTime: 2.3,
        traits: ['photographer'], waypoints: [{ x: 836, y: 512 }, { x: 836, y: 568 }, { x: 882, y: 582 }]
      },
      {
        id: 'npc_pp_bar_patron', skin: 3, x: 1094, y: 560, dir: 'up', speed: 24, pauseTime: 2.8,
        waypoints: [{ x: 1094, y: 560 }, { x: 1138, y: 552 }, { x: 1062, y: 568 }]
      },
      {
        id: 'npc_pp_24h_guest', skin: 14, x: 1198, y: 556, dir: 'up', speed: 26, pauseTime: 2.5,
        waypoints: [{ x: 1198, y: 556 }, { x: 1238, y: 554 }, { x: 1168, y: 574 }]
      },
      {
        id: 'npc_pp_boardwalk', skin: 7, x: 964, y: 576, dir: 'right', speed: 32, pauseTime: 1.9,
        waypoints: [{ x: 964, y: 576 }, { x: 1134, y: 582 }, { x: 1044, y: 586 }]
      },

      // --- 7. Canton Night Dai Pai Dong Food Market (7 NPCs, clear of stalls & cat) ---
      {
        id: 'npc_dpd_diner1', skin: 12, x: 994, y: 656, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 994, y: 656 }]
      },
      {
        id: 'npc_dpd_diner2', skin: 2, x: 1036, y: 652, dir: 'right', speed: 26, pauseTime: 2.4,
        waypoints: [{ x: 1036, y: 652 }, { x: 1076, y: 654 }, { x: 1044, y: 668 }]
      },
      {
        id: 'npc_dpd_photo', skin: 11, x: 1126, y: 656, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 1126, y: 656 }]
      },
      {
        id: 'npc_dpd_stroll1', skin: 13, x: 954, y: 662, dir: 'right', speed: 28, pauseTime: 2.1,
        waypoints: [{ x: 954, y: 662 }, { x: 1054, y: 662 }, { x: 984, y: 682 }]
      },
      {
        id: 'npc_dpd_stroll2', skin: 8, x: 1152, y: 654, dir: 'right', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 1152, y: 654 }, { x: 1218, y: 654 }, { x: 1184, y: 674 }]
      },
      {
        id: 'npc_dpd_west_entry', skin: 14, x: 836, y: 638, dir: 'right', speed: 32, pauseTime: 1.8,
        waypoints: [{ x: 836, y: 638 }, { x: 924, y: 648 }, { x: 874, y: 678 }]
      },
      {
        id: 'npc_dpd_umb', skin: 5, x: 896, y: 682, dir: 'right', speed: 26, pauseTime: 2.3,
        traits: ['umbrella'], waypoints: [{ x: 896, y: 682 }, { x: 944, y: 658 }, { x: 856, y: 662 }]
      }
    ],

    // Declarative Zero-GC Live Effects (compiled once by PixelCity.EffectsKit)
    effects: {
      outline: '#1a1310',

      // Distant roadway traffic streams (Yanjiang Rd, Jiefang Bridge & Liede Bridge)
      trafficLanes: [
        { ax: 14,   ay: 280, bx: 518,  by: 280, count: 6, speed: 0.088, col: '#fce39d', w: 2, h: 1 },
        { ax: 518,  ay: 283, bx: 14,   by: 283, count: 5, speed: 0.080, col: '#e06954', w: 2, h: 1 },
        { ax: 748,  ay: 280, bx: 1268, by: 280, count: 6, speed: 0.084, col: '#fce39d', w: 2, h: 1 },
        { ax: 1268, ay: 283, bx: 748,  by: 283, count: 5, speed: 0.074, col: '#e06954', w: 2, h: 1 },
        { ax: 430,  ay: 264, bx: 830,  by: 264, count: 5, speed: 0.095, col: '#fce39d', w: 2, h: 1 },
        { ax: 830,  ay: 267, bx: 430,  by: 267, count: 4, speed: 0.085, col: '#e06954', w: 2, h: 1 },
        { ax: 233,  ay: 288, bx: 204,  by: 406, count: 4, speed: 0.125, col: '#fce39d', w: 2, h: 1 },
        { ax: 209,  ay: 406, bx: 238,  by: 288, count: 4, speed: 0.115, col: '#e06954', w: 2, h: 1 },
        { ax: 904,  ay: 286, bx: 946,  by: 408, count: 4, speed: 0.130, col: '#fce39d', w: 2, h: 1 },
        { ax: 952,  ay: 408, bx: 910,  by: 286, count: 4, speed: 0.115, col: '#e06954', w: 2, h: 1 }
      ],

      // Haizhu Kapok Tramway (THZ1) & South-Bank Sightseeing Buses / Cars
      pathVehicles: [
        {
          style: 'tram',
          count: 2,
          duration: 28,
          spacing: 0.5,
          stopWindow: [0.46, 0.54],
          stopAt: 0.48,
          useSegmentSampling: false,
          points: [[16, 438], [1264, 438]],
          color: '#d9543f',
          colorSecondary: '#f5ebd6',
          windowColor: '#fae09e'
        },
        {
          style: 'tram',
          count: 1,
          duration: 30,
          phaseOffset: 0.24,
          reverse: true,
          stopWindow: [0.42, 0.50],
          stopAt: 0.46,
          useSegmentSampling: false,
          points: [[16, 441], [1264, 441]],
          color: '#e07a5f',
          colorSecondary: '#f5ebd6',
          windowColor: '#fae09e'
        },
        {
          style: 'bus',
          compact: true,
          count: 1,
          duration: 24,
          phaseOffset: 0.12,
          stopWindow: [0.36, 0.45],
          stopAt: 0.40,
          useSegmentSampling: false,
          points: [[0, 462], [1280, 462]],
          color: '#c94c3e',
          roofHighlight: '#eb7463',
          lowerShade: '#8c2e24',
          roofPodColor: '#f5e6cc',
          roofPodHighlight: '#fff9eb',
          badgeLetter: 'G',
          badgeBg: '#f5f0e4',
          plateColor: '#e6b842',
          windowColor: '#fae09e',
          windshieldColor: '#8ec2c4',
          headlightColor: '#fff8de'
        },
        {
          style: 'bus',
          compact: true,
          count: 1,
          duration: 26,
          phaseOffset: 0.62,
          reverse: true,
          useSegmentSampling: false,
          points: [[0, 465], [1280, 465]],
          color: '#347d78',
          roofHighlight: '#52a69f',
          lowerShade: '#20524e',
          roofPodColor: '#ebe4d5',
          roofPodHighlight: '#fffbf0',
          badgeLetter: 'B',
          badgeBg: '#f5f0e4',
          plateColor: '#e6b842',
          windowColor: '#fae09e',
          windshieldColor: '#8ec2c4',
          headlightColor: '#fff8de'
        },
        {
          style: 'car',
          count: 2,
          speed: 0.056,
          phaseOffset: 0.28,
          useSegmentSampling: false,
          points: [[0, 463], [1280, 463]],
          colors: ['#4a82a8', '#e0a94f'],
          headlightColor: '#fff2b2'
        },
        {
          style: 'car',
          count: 2,
          speed: 0.062,
          phaseOffset: 0.74,
          reverse: true,
          useSegmentSampling: false,
          points: [[0, 466], [1280, 466]],
          colors: ['#c95442', '#d9d0be'],
          headlightColor: '#fff2b2'
        }
      ],

      // Distant Pedestrian Flows (Yanjiang North Bank, Flower City Square, Haixinsha & Bridges)
      crowdStreams: [
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'x',
          count: 42,
          minX: 18,
          maxX: 1262,
          baseY: 288,
          spreadY: 2,
          seed: 5,
          minSpeed: 6,
          speedStep: 2.4,
          speedBuckets: 5,
          coats: ['#e8c468', '#e07a5f', '#74bfb8', '#f2e4c4', '#d96f5b', '#8eb56c', '#6e8ea0']
        },
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'y',
          count: 22,
          xPositions: [584, 592, 600, 608, 616, 624, 632],
          minY: 222,
          maxY: 274,
          seed: 13,
          minSpeed: 5,
          speedStep: 1.8,
          speedBuckets: 4,
          coats: ['#e8c468', '#e07a5f', '#74bfb8', '#f2e4c4', '#c97892']
        },
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'x',
          count: 16,
          minX: 556,
          maxX: 706,
          baseY: 294,
          spreadY: 3,
          seed: 21,
          minSpeed: 6,
          speedStep: 2.0,
          speedBuckets: 4
        },
        {
          layer: 'behind',
          scale: 'small',
          axis: 'y',
          count: 12,
          xPositions: [619, 622, 625],
          minY: 326,
          maxY: 382,
          seed: 29,
          minSpeed: 7,
          speedStep: 2.2,
          speedBuckets: 4,
          coats: ['#ffe2a3', '#e07a5f', '#74bfb8', '#f2e4c4', '#e8c468']
        },
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'y',
          count: 8,
          xPositions: [218, 222],
          minY: 318,
          maxY: 368,
          seed: 37,
          minSpeed: 6,
          speedStep: 2.0,
          speedBuckets: 3
        }
      ],

      // Pearl River ferries, yachts, kayaks & paddleboards (clear of y=336 cruise & y=374 dragon boat)
      watercraft: [
        { type: 'ferry',       x: 280,  y: 320, dir: 1,  speed: 8.4,  minX: 255, maxX: 590, col: '#ebe4d8', accentCol: '#ffe08f' },
        { type: 'ferry',       x: 820,  y: 356, dir: -1, speed: 7.6,  minX: 655, maxX: 885, col: '#f2eadc', accentCol: '#74bfb8' },
        { type: 'yacht',       x: 72,   y: 314, dir: 1,  speed: 4.0,  minX: 32,  maxX: 190, col: '#ebe4d8', accentCol: '#e07a5f' },
        { type: 'yacht',       x: 450,  y: 350, dir: -1, speed: 4.4,  minX: 265, maxX: 575, col: '#f5e1be', accentCol: '#456b73' },
        { type: 'yacht',       x: 1080, y: 324, dir: 1,  speed: 4.2,  minX: 965, maxX: 1230, col: '#ebe4d8', accentCol: '#e07a5f' },
        { type: 'kayak',       x: 340,  y: 386, dir: 1,  speed: 6.2,  minX: 250, maxX: 580, col: '#e07a5f', riderCol: '#e8c468' },
        { type: 'kayak',       x: 770,  y: 388, dir: -1, speed: 5.8,  minX: 660, maxX: 890, col: '#5eb0b5', riderCol: '#f2e0c2' },
        { type: 'paddleboard', x: 1090, y: 384, dir: -1, speed: 3.8,  minX: 970, maxX: 1210, col: '#e8c468', riderCol: '#456b73' }
      ],

      // Warm Lingnan riverfront streetlamps, Qilou lanterns, Plaza lights & Dai Pai Dong glow
      flickerLights: [
        { x: 88,   y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 0.0 },
        { x: 180,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 1.4 },
        { x: 290,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 2.8 },
        { x: 440,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 4.2 },
        { x: 540,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 5.6 },
        { x: 740,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 7.0 },
        { x: 840,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 8.4 },
        { x: 1020, y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 9.8 },
        { x: 1180, y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 11.2 },

        // Yongqing Fang Qilou & Chen Clan stone lanterns
        { x: 64,   y: 504, w: 14, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.2, phase: 0.5, col: '#ffb36b' },
        { x: 158,  y: 504, w: 14, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.2, phase: 1.9, col: '#ffb36b' },
        { x: 256,  y: 506, w: 14, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.2, phase: 3.3, col: '#ffb36b' },
        { x: 76,   y: 626, w: 12, h: 10, baseAlpha: 0.20, amp: 0.07, speed: 3.6, phase: 4.7, innerCol: false },
        { x: 244,  y: 626, w: 12, h: 10, baseAlpha: 0.20, amp: 0.07, speed: 3.6, phase: 6.1, innerCol: false },

        // Canton Tower Plaza & Beijing Road warm lamps
        { x: 500,  y: 492, w: 16, h: 14, baseAlpha: 0.20, amp: 0.08, speed: 4.0, phase: 0.9 },
        { x: 626,  y: 492, w: 16, h: 14, baseAlpha: 0.20, amp: 0.08, speed: 4.0, phase: 2.3 },
        { x: 758,  y: 492, w: 16, h: 14, baseAlpha: 0.20, amp: 0.08, speed: 4.0, phase: 3.7 },
        { x: 408,  y: 624, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.9, phase: 5.1 },
        { x: 556,  y: 632, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.9, phase: 6.5 },
        { x: 726,  y: 632, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.9, phase: 7.9 },

        // Party Pier & Night Dai Pai Dong warm amber lanterns
        { x: 900,  y: 528, w: 16, h: 14, baseAlpha: 0.22, amp: 0.08, speed: 4.1, phase: 1.2 },
        { x: 1014, y: 522, w: 18, h: 14, baseAlpha: 0.24, amp: 0.09, speed: 4.4, phase: 2.6 },
        { x: 1094, y: 536, w: 16, h: 14, baseAlpha: 0.22, amp: 0.08, speed: 4.1, phase: 4.0 },
        { x: 1020, y: 622, w: 18, h: 14, baseAlpha: 0.25, amp: 0.09, speed: 4.5, phase: 0.4, col: '#ffb36b' },
        { x: 1140, y: 622, w: 18, h: 14, baseAlpha: 0.25, amp: 0.09, speed: 4.5, phase: 2.1, col: '#ffb36b' },
        { x: 1210, y: 634, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.2, phase: 3.8, col: '#ffb36b' }
      ],

      // Aviation & Landmark Beacons
      beacons: [
        { x: 686, y: 32,  speed: 3.4, phase: 0.0, coreSize: 4, glowSize: 10 },
        { x: 519, y: 98,  speed: 3.0, phase: 1.0, coreSize: 3, glowSize: 8 },
        { x: 700, y: 84,  speed: 3.2, phase: 2.0, coreSize: 3, glowSize: 8 },
        { x: 674, y: 96,  speed: 2.8, phase: 3.1, coreSize: 2, glowSize: 7 },
        { x: 920, y: 148, speed: 2.9, phase: 4.2, coreSize: 3, glowSize: 8 }
      ],

      // Zhujiang New Town Twin Towers LED Media Facades
      mediaFacades: [
        {
          cx: 519,
          topY: 98,
          baseY: 258,
          topHalfW: 12,
          bottomHalfW: 25,
          bandStep: 9,
          bandH: 3,
          speed: 5.2,
          waveSpeed: 38,
          reflectionY: 312,
          reflectionW: 26
        },
        {
          cx: 708,
          topY: 84,
          baseY: 258,
          topHalfW: 10,
          bottomHalfW: 18,
          bandStep: 9,
          bandH: 3,
          speed: 4.8,
          waveSpeed: 34,
          mainAlpha: 0.26,
          hiAlpha: 0.44,
          reflectionY: 316,
          reflectionW: 22
        }
      ],

      // Pearl River Dusk Fireworks
      fireworks: [
        { cx: 358,  cy: 92,  offset: 0.00, col: '#ff5e52', mid: '#ffd966', inner: '#ffffff', maxR: 42, glowCol: '#ff7056', launchY: 290, reflectionY: 312 },
        { cx: 418,  cy: 68,  offset: 0.65, col: '#ff6ca8', mid: '#80f5ee', inner: '#fff7d6', maxR: 46, glowCol: '#ff7eb8', launchY: 290, reflectionY: 318 },
        { cx: 452,  cy: 118, offset: 1.30, col: '#38dfd4', mid: '#ffe66d', inner: '#ffffff', maxR: 38, glowCol: '#54e8dc', launchY: 290, reflectionY: 326 },
        { cx: 596,  cy: 74,  offset: 1.95, col: '#ff9b30', mid: '#fff08a', inner: '#ffffff', maxR: 44, glowCol: '#ffb048', launchY: 292, reflectionY: 314 },
        { cx: 632,  cy: 108, offset: 2.55, col: '#b37dff', mid: '#ff96c5', inner: '#fff7e8', maxR: 40, glowCol: '#ba8aff', launchY: 292, reflectionY: 322 },
        { cx: 784,  cy: 86,  offset: 3.15, col: '#ff6452', mid: '#ffe078', inner: '#ffffff', maxR: 44, glowCol: '#ff7460', launchY: 290, reflectionY: 314 },
        { cx: 844,  cy: 112, offset: 3.70, col: '#ffe047', mid: '#ff7066', inner: '#ffffff', maxR: 40, glowCol: '#ffe060', launchY: 290, reflectionY: 324 },
        { cx: 1012, cy: 82,  offset: 4.20, col: '#69e8a8', mid: '#fff280', inner: '#ffffff', maxR: 42, glowCol: '#74eeb0', launchY: 290, reflectionY: 316 }
      ],

      // Sky-writing Fireworks over the Pearl River open dusk sky
      wordFireworks: {
        cx: 392,
        cy: 50,
        launchY: 290,
        duration: 7.4,
        scale: 4,
        charGap: 7,
        lineStep: 28,
        spaceWidth: 12,
        shows: [
          { lines: ['WELCOME TO', 'CANTON'],    main: '#ffe66d', edge: '#6e2314', hi: '#ffffff', halo: '#ff7a52' },
          { lines: ['HELLO', 'GUANGZHOU'],      main: '#ff8a6b', edge: '#5e1a36', hi: '#fff5e6', halo: '#7ef5eb' }
        ]
      },

      // High-altitude Baiyun corridor cruiser (kept clear of effects.js lower climbing jet)
      plane: { x: 180, y: 22, speed: 12.0, dir: 1, tailCol: '#e07a5f', stripeCol: '#f7c588' },

      weather: { type: 'none' }
    }
  };

  PixelCity.registerWorld('guangzhou', {
    id: 'guangzhou',
    name: 'Guangzhou',
    country: 'China',
    title: 'Canton Tower, Pearl River & Lingnan Arcade Panorama',
    defaultZoneName: 'Canton Tower Plaza',
    theme: { '--ui-accent': '#e07a5f' },
    config: MAP_CONFIG,
    buildSprites: null,
    renderBackdrop: null,
    renderBehindEntities: null,
    renderAboveEntities: null
  });
})(window);

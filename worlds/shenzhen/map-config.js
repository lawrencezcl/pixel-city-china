/* ==========================================================================
   World Pack: Shenzhen — map-config.js
   Ping An Tower, Shenzhen Bay & Tech Hub
   Centralized spatial blueprint, Cyber-Coastal Dusk palette, walkable zones,
   11 colliders, 10 foreground props, 15 landmarks, 6 extra skins, 72 NPCs & FX.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  // 6 Shenzhen signature NPC palettes (indices 9..14 extending base SKINS 0..8)
  const SHENZHEN_EXTRA_SKINS = [
    { // 9: Tech Hoodie Engineer (cyber-blue hoodie, lanyard, dark backpack)
      hair: '#1b202b', hairHi: '#343e52', skin: '#f2cba2',
      shirt: '#2563eb', shirtHi: '#60a5fa', shirtShade: '#1d4ed8',
      accent: '#38bdf8', pack: '#1e293b', pants: '#334155', boots: '#12161f', hat: null
    },
    { // 10: Drone Operator (teal-slate flight jacket, safety amber trim, hardcase pack & cap)
      hair: '#1e2430', hairHi: '#3b4459', skin: '#ecc298',
      shirt: '#0f766e', shirtHi: '#2dd4bf', shirtShade: '#115e59',
      accent: '#f59e0b', pack: '#334155', pants: '#1e293b', boots: '#12161f', hat: '#1e293b'
    },
    { // 11: Delivery Rider (bright yellow courier windbreaker, insulated food box, helmet)
      hair: '#1b1f29', hairHi: '#333b4d', skin: '#ecc198',
      shirt: '#eab308', shirtHi: '#fde047', shirtShade: '#a16207',
      accent: '#38bdf8', pack: '#f59e0b', pants: '#1f2937', boots: '#12161f', hat: '#facc15'
    },
    { // 12: Maker Barista (warm Nantou terracotta-linen shirt, slate apron trim, cap)
      hair: '#29201c', hairHi: '#473933', skin: '#f0c79e',
      shirt: '#c27856', shirtHi: '#e09b79', shirtShade: '#8a4f34',
      accent: '#f5ebd6', pack: null, pants: '#2d3748', boots: '#171412', hat: '#47362b'
    },
    { // 13: E-Sports Youth (neon violet cyber bomber, electric cyan zipper, dark joggers)
      hair: '#221c2e', hairHi: '#483b61', skin: '#f5d4b0',
      shirt: '#7e22ce', shirtHi: '#c084fc', shirtShade: '#581c87',
      accent: '#38bdf8', pack: '#1e1b4b', pants: '#1e2433', boots: '#12161f', hat: '#312e81'
    },
    { // 14: Coastal Runner (coral-pink athletic shell, crisp white trim, sports visor)
      hair: '#1f242e', hairHi: '#3d4759', skin: '#ecc29a',
      shirt: '#db2777', shirtHi: '#f472b6', shirtShade: '#9d174d',
      accent: '#f8fafc', pack: '#334155', pants: '#1e293b', boots: '#0f172a', hat: '#f8fafc'
    }
  ];

  const MAP_CONFIG = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Talent Park Plaza',
    theme: { '--ui-accent': '#38bdf8' },

    palette: {
      // Sky & Clouds (Cyber-Coastal Sunset over Shenzhen Bay, Key Light (960, 88))
      skyTop: '#24224a',
      skyUpper: '#5c3c6e',
      skyMid: '#944f72',
      skyCoral: '#b85c6b',
      skyLow: '#f2a47e',
      skyHorizon: '#f7c48f',
      cloudBright: '#ffe8cc',
      cloudMid: '#eba89a',
      cloudShade: '#7a5275',
      cloudRim: '#fff5e0',
      farMountain: '#4e5d7a',
      midMountain: '#3d636e',
      nearMountain: '#2d5c5a',
      hillDeep: '#1b3830',
      hillDark: '#264d3e',
      hillMid: '#376b51',
      hillLight: '#588f64',

      // Shenzhen Bay & Waterfront
      riverDeep: '#1d455e',
      riverDark: '#265973',
      riverMid: '#36758c',
      riverLight: '#4e96a8',
      riverSparkle: '#ffe0a3',
      bridge: '#d6e2eb',
      bridgeShadow: '#586e80',
      copingLight: '#cbd5e1',
      copingMid: '#828fa1',
      copingDark: '#5b687a',
      boardwalkLight: '#b38962',
      boardwalkMid: '#8f6948',
      boardwalkDark: '#5e422c',

      // Tech Skyline & Nantou Ancient Town
      cityLight: '#b8ccdb',
      cityWarm: '#d6c2b2',
      cityMid: '#5a6e82',
      cityDark: '#323f52',
      cityWindowWarm: '#ffe08a',
      cityWindowCool: '#7ef5eb',
      nantouBrick: '#757178',
      nantouBrickLit: '#9c969e',
      nantouTile: '#2c4f54',
      nantouTileLit: '#467a80',
      nantouStone: '#736966',
      nantouStoneDark: '#59504e',
      nantouStoneLight: '#8c807c',

      // Foliage, Mangroves, Palms & Bougainvillea
      forestOutline: '#101d16',
      forestDeep: '#163022',
      forestDark: '#224a32',
      forestMid: '#346b44',
      forestLight: '#529156',
      forestRim: '#80b86c',
      coniferShade: '#163022',
      coniferMidA: '#245036',
      coniferMidB: '#316643',
      coniferLight: '#528c56',
      pineDark: '#162b1c',
      bougainvilleaDeep: '#871b4c',
      bougainvillea: '#e84393',
      bougainvilleaMid: '#e84393',
      bougainvilleaBright: '#ff7eb8',
      bougainvilleaRim: '#ffc2df',
      trunk: '#52382b',
      trunkLight: '#734f3d',

      // Ground, Cycling Strip, Binhai Blvd, Plazas & Stonework
      grassDark: '#2f5c3e',
      grassLight: '#457a52',
      turfDark: '#2f5c3e',
      turfMid: '#3a6e4a',
      turfLight: '#457a52',
      cyclingGreen: '#2c786c',
      cycleDark: '#6e3138',
      cycleMid: '#96444b',
      cycleLight: '#b85a60',
      roadAsphalt: '#282d38',
      asphaltInner: '#363c4d',
      roadMarking: '#cbd5e1',
      wallTop: '#cbd5e1',
      wallFace: '#828fa1',
      wallMid: '#5b687a',
      wallShadow: '#36404f',
      plazaTileA: '#9ea8b8',
      plazaTileB: '#8893a3',
      plazaTileC: '#b0bac9',
      plazaGrid: '#616d7d',
      talentTileA: '#9ea8b8',
      talentTileB: '#8893a3',
      talentTileC: '#b0bac9',
      talentGrid: '#616d7d',
      hqbDark: '#202636',
      hqbMid: '#293042',
      hqbLight: '#343e54',
      seaTileA: '#94887c',
      seaTileB: '#807469',
      seaTileC: '#a89c8f',
      dongmenYard: '#5c5257',
      dongmenAisle: '#73666a',
      railing: '#d6e2eb',
      railingDark: '#364152',

      // Cyber-Coastal Accents & Lighting
      szAccent: '#38bdf8',
      cyberCyan: '#38bdf8',
      cyberCyanBright: '#9be7ff',
      neonPink: '#f43f8e',
      neonCyan: '#38bdf8',
      lampGlow: '#ffe294',
      outline: '#12161f'
    },

    extraSkins: SHENZHEN_EXTRA_SKINS,

    spawn: { x: 616, y: 512, dir: 'down' },

    perspective: { minY: 410, maxY: 706, minScale: 0.82, maxScale: 1.06 },

    // Spatial exclusion regions auto-registered into SceneComposer's RegionMask
    regions: [
      {
        tag: 'water',
        polygon: [[0, 288], [1280, 288], [1280, 406], [0, 406]]
      },
      {
        tag: 'road',
        rect: [0, 276, 1280, 12]
      },
      {
        tag: 'road',
        polygon: [[926, 284], [954, 284], [1002, 410], [970, 410]]
      },
      {
        tag: 'boardwalk',
        rect: [18, 410, 1244, 18]
      },
      {
        tag: 'cycling',
        rect: [18, 427, 1244, 20]
      },
      {
        tag: 'road',
        rect: [0, 450, 1280, 20]
      },
      {
        tag: 'plaza',
        rect: [18, 474, 422, 234]
      },
      {
        tag: 'plaza',
        rect: [440, 474, 375, 122]
      },
      {
        tag: 'plaza',
        rect: [440, 596, 375, 112]
      },
      {
        tag: 'plaza',
        rect: [815, 474, 445, 234]
      }
    ],

    // Connected walkable district polygons across Mangrove Boardwalk, 4 Binhai crosswalks & 5 south-bank zones
    walkableZones: [
      {
        id: 'mangrove_boardwalk',
        name: 'Mangrove Coastal Boardwalk',
        polygon: [
          [18, 410], [1260, 410], [1260, 428], [18, 428]
        ]
      },
      {
        id: 'crosswalk_nantou',
        name: 'Binhai Blvd Crosswalk',
        polygon: [
          [204, 422], [236, 422], [236, 480], [204, 480]
        ]
      },
      {
        id: 'crosswalk_talent_west',
        name: 'Binhai Blvd Crosswalk',
        polygon: [
          [464, 422], [496, 422], [496, 480], [464, 480]
        ]
      },
      {
        id: 'crosswalk_talent_east',
        name: 'Binhai Blvd Crosswalk',
        polygon: [
          [632, 422], [664, 422], [664, 480], [632, 480]
        ]
      },
      {
        id: 'crosswalk_seaworld',
        name: 'Binhai Blvd Crosswalk',
        polygon: [
          [944, 422], [976, 422], [976, 480], [944, 480]
        ]
      },
      {
        id: 'nantou_ancient_town',
        name: 'Nantou Ancient Town',
        polygon: [
          [18, 474], [446, 474], [446, 708], [18, 708]
        ]
      },
      {
        id: 'talent_park_plaza',
        name: 'Talent Park Plaza',
        polygon: [
          [436, 474], [820, 474], [820, 600], [436, 600]
        ]
      },
      {
        id: 'huaqiangbei_market',
        name: 'Huaqiangbei Electronics Market',
        polygon: [
          [436, 594], [820, 594], [820, 708], [436, 708]
        ]
      },
      {
        id: 'seaworld_plaza',
        name: 'Sea World Plaza',
        polygon: [
          [812, 474], [1260, 474], [1260, 600], [812, 600]
        ]
      },
      {
        id: 'dongmen_night_market',
        name: 'Dongmen Night Market',
        polygon: [
          [812, 594], [1260, 594], [1260, 708], [812, 708]
        ]
      }
    ],

    // 11 Solid obstacle AABBs — strictly clear of spawn, all 15 landmarks & all 72 NPCs
    colliders: [
      { id: 'nantou_gate_col',  label: 'Nantou Ancient City Gate',       x: 58,   y: 486, w: 136, h: 36 },
      { id: 'nantou_cafe_col',  label: 'Nantou Maker Cafe',              x: 248,  y: 488, w: 74,  h: 34 },
      { id: 'oyster_col',       label: 'Charcoal Oyster Grill Stall',    x: 118,  y: 612, w: 58,  h: 30 },
      { id: 'drone_kiosk_col',  label: 'Drone Tech Kiosk',               x: 544,  y: 484, w: 48,  h: 28 },
      { id: 'tealab_col',       label: 'Shenzhen Tea Lab Kiosk',         x: 716,  y: 484, w: 46,  h: 28 },
      { id: 'hqb_arcade_col',   label: 'Huaqiangbei Electronics Arcade', x: 492,  y: 608, w: 88,  h: 34 },
      { id: 'robotics_col',     label: 'AI Robotics Showroom',           x: 684,  y: 610, w: 76,  h: 32 },
      { id: 'seaworld_bar_col', label: 'Sea World Waterfront Bar',       x: 896,  y: 490, w: 78,  h: 34 },
      { id: 'sz_24h_col',       label: '24H Smart Convenience Store',    x: 1180, y: 498, w: 42,  h: 28 },
      { id: 'coconut_col',      label: 'Coconut Chicken Stall',          x: 988,  y: 612, w: 58,  h: 30 },
      { id: 'seafood_bbq_col',  label: 'Dongmen Seafood BBQ Stall',      x: 1118, y: 612, w: 56,  h: 30 }
    ],

    // 11 Y-sorted foreground props matching sprites.js
    foregroundProps: [
      { id: 'nantou_gate_prop',       type: 'nantouGate',          x: 56,   y: 458, yBase: 522 },
      { id: 'nantou_cafe_prop',       type: 'nantouMakerCafe',     x: 248,  y: 482, yBase: 524 },
      { id: 'oyster_grill_prop',      type: 'oysterGrillStall',    x: 118,  y: 602, yBase: 644 },
      { id: 'drone_kiosk_prop',       type: 'droneTechKiosk',      x: 544,  y: 476, yBase: 514 },
      { id: 'tealab_kiosk_prop',      type: 'teaLabKiosk',         x: 716,  y: 476, yBase: 514 },
      { id: 'hqb_arcade_prop',        type: 'huaqiangArcade',      x: 492,  y: 590, yBase: 644 },
      { id: 'robotics_showroom_prop', type: 'roboticsShowroom',    x: 684,  y: 594, yBase: 644 },
      { id: 'seaworld_bar_prop',      type: 'seaWorldBar',         x: 896,  y: 482, yBase: 526 },
      { id: 'sz_24h_prop',            type: 'miniStore24H',        x: 1180, y: 488, yBase: 528 },
      { id: 'coconut_stall_prop',     type: 'coconutChickenStall', x: 988,  y: 600, yBase: 644 },
      { id: 'seafood_bbq_prop',       type: 'seafoodBbqStall',     x: 1118, y: 600, yBase: 644 }
    ],

    // 3 Tech-Park Street Cats rendered by effects.js
    cats: [
      { x: 222,  y: 556, col: '#f2eadc', stripe: '#d98a4e' },
      { x: 636,  y: 656, col: '#474f5e', stripe: '#222730' },
      { x: 1082, y: 654, col: '#f0b865', stripe: '#a86028' }
    ],

    // 15 Reachable Interactive Shenzhen Landmarks
    landmarks: [
      {
        id: 'bay_glory_ferris',
        name: 'Bay Glory Ferris Wheel',
        x: 84,
        y: 418,
        radius: 44,
        pages: [
          'Rising 128 meters above Qianhai Bay, the "Bay Glory" Ferris Wheel features 28 elliptical glass capsules gliding smoothly above the coastal promenade.',
          'At dusk its twin neon spoke rings shimmer against the sunset water, drawing families, cyclists, and photographers along Shenzhen Bay.'
        ]
      },
      {
        id: 'spring_bamboo_cocoon',
        name: 'Spring Bamboo & Cocoon',
        x: 220,
        y: 418,
        radius: 44,
        pages: [
          'Known locally as "Spring Bamboo" (Chunsun), China Resources Headquarters tapers gracefully into a woven diagrid steel cone 392 meters above Houhai.',
          'Directly beside it nestles the curved white diagrid "Spring Cocoon" Shenzhen Bay Sports Center, a landmark born from the 2011 Universiade.'
        ]
      },
      {
        id: 'dji_sky_city',
        name: 'DJI Sky City',
        x: 368,
        y: 418,
        radius: 44,
        pages: [
          'Twin asymmetric glass-truss volumes suspended between steel cores form DJI Sky City — global headquarters of the drone pioneer born in Shenzhen.',
          'Its dramatic open-air cantilevered skybridge and aerial test labs embody the hardware engineering culture that powers the city.'
        ]
      },
      {
        id: 'civic_lianhuashan',
        name: 'Civic Center & Lianhuashan',
        x: 546,
        y: 418,
        radius: 44,
        pages: [
          'Crowned by an expansive crimson-gold steel roof sweeping skyward like a giant roc bird spreading its wings, Shenzhen Civic Center anchors the Futian central axis.',
          'Behind it rise the lush slopes of Lianhuashan Park, where locals gather at twilight to watch city-wide LED light shows illuminate the skyline.'
        ]
      },
      {
        id: 'ping_an_tower',
        name: 'Ping An Finance Center',
        x: 678,
        y: 418,
        radius: 44,
        pages: [
          'Piercing the clouds at 599.1 meters, Ping An Finance Center stands as Shenzhen\'s tallest skyscraper and one of the tallest towers on Earth.',
          'Eight tapered stainless-steel megacolumns converge toward its faceted crown, pulsing with synchronized coastal light shows across the bay.'
        ]
      },
      {
        id: 'kk100_shunhing',
        name: 'KK100 & Shun Hing',
        x: 854,
        y: 418,
        radius: 44,
        pages: [
          'In Luohu\'s historic skyline stand two generational icons of China\'s fastest-growing metropolis: the sweeping curved glass arch of 441.8-meter KK100 and twin-spired Shun Hing Square.',
          'Built in the mid-1990s at "Shenzhen Speed" — rising one floor every few days — Shun Hing Square defined the city\'s modern silhouette.'
        ]
      },
      {
        id: 'shenzhen_bay_bridge',
        name: 'Shenzhen Bay Bridge',
        x: 960,
        y: 418,
        radius: 44,
        pages: [
          'Sweeping 5.5 kilometers across the sparkling waters of Shenzhen Bay, this single-tower cable-stayed highway bridge directly links Nanshan with Hong Kong.',
          'Evening commuters glide beneath illuminated stay cables as high-speed catamarans from nearby Shekou Cruise Homeport pass across the bay.'
        ]
      },
      {
        id: 'tencent_binhai',
        name: 'Tencent Binhai Skybridges',
        x: 1060,
        y: 418,
        radius: 44,
        pages: [
          'Linked by three multi-story horizontal "skybridges" containing indoor running tracks, libraries, and collaborative hubs, Tencent Binhai Mansion anchors Nanshan\'s High-Tech Park.',
          'Its staggered curtain-wall modules track coastal sunlight while LED data pulses stream across the three elevated bridges after dusk.'
        ]
      },
      {
        id: 'mangrove_boardwalk',
        name: 'Mangrove Boardwalk',
        x: 1176,
        y: 418,
        radius: 44,
        pages: [
          'Running right beside dense urban skyscrapers, Shenzhen Bay Park\'s 13-kilometer coastal greenway protects thriving mangrove wetlands and migratory bird habitats.',
          'At dusk white egrets skim over the tidal mudflats while runners and cyclists cruise beneath blooming magenta bougainvillea.'
        ]
      },
      {
        id: 'nantou_ancient_city',
        name: 'Nantou Ancient City',
        x: 148,
        y: 538,
        radius: 46,
        pages: [
          'Founded nearly 1,700 years ago as the historic administrative seat of coastal Guangdong and Hong Kong, Nantou Ancient City preserves Ming-era brick gates and quiet stone alleys.',
          'Today creative maker studios, indie espresso bars like Nantou Maker Cafe, and design workshops thrive side-by-side inside the heritage walls.'
        ]
      },
      {
        id: 'talent_park_drone_show',
        name: 'Talent Park Drone Show',
        x: 616,
        y: 548,
        radius: 34,
        pages: [
          'Here in Shenzhen Talent Park Plaza, synchronized swarms of dozens of illuminated quadcopters ascend above the bay to paint morphing pixel constellations across the twilight sky.',
          'Nearby at the Drone Tech Kiosk, autonomous delivery drones hover and ferry parcels between coastal towers and testing pads.'
        ]
      },
      {
        id: 'robotics_tea_lab',
        name: 'Robotics & Tea Lab',
        x: 728,
        y: 574,
        radius: 48,
        pages: [
          'Where hardware engineering meets modern urban lifestyle: stop by the Shenzhen Tea Lab Kiosk for cold-brew cheese-foam oolong before stepping south into the AI Robotics Showroom.',
          'Inside the glass-walled showroom, articulated robotic arms, quadruped companions, and autonomous Robo-Shuttle prototypes showcase Shenzhen\'s living tech ecosystem.'
        ]
      },
      {
        id: 'huaqiangbei_market',
        name: 'Huaqiangbei Electronics Market',
        x: 536,
        y: 662,
        radius: 46,
        pages: [
          'Celebrated worldwide as the "Silicon Valley of Hardware," Huaqiangbei\'s glowing arcades pack thousands of microchips, LED matrices, sensors, and retro handhelds under one roof.',
          'Makers from every corner of the globe arrive with a circuit sketch in the morning and leave with assembled hardware prototypes by evening.'
        ]
      },
      {
        id: 'sea_world_plaza',
        name: 'Sea World Plaza',
        x: 936,
        y: 548,
        radius: 46,
        pages: [
          'Centered around the permanently berthed Minghua cruise vessel in Shekou, Sea World Plaza blends maritime heritage with vibrant open-air craft bars, music, and coastal breezes.',
          'Just down the promenade sits a bright 24H smart convenience shop serving late-night explorers and coastal joggers.'
        ]
      },
      {
        id: 'coconut_oyster_night_market',
        name: 'Coconut Chicken & Oyster Night Market',
        x: 1060,
        y: 662,
        radius: 46,
        pages: [
          'As neon lanterns ignite across Dongmen and Nantou, aromatic steam rises from Shenzhen\'s signature Coconut Chicken hotpots — sweet fresh coconut water simmered with tender Wenchang chicken.',
          'Nearby sizzling charcoal grills turn out plump Shajing oysters topped with golden minced garlic, chilies, and Dongmen night-market seafood skewers.'
        ]
      }
    ],

    // 72 Dynamic NPCs across all Shenzhen districts (strictly walkable & collider-free)
    npcSpawns: [
      // --- 1. Mangrove Coastal Boardwalk & Binhai Crosswalks (14 NPCs) ---
      {
        id: 'npc_bw_ferris_photo', skin: 1, x: 84, y: 417, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 84, y: 417 }]
      },
      {
        id: 'npc_bw_runner1', skin: 14, x: 120, y: 419, dir: 'right', speed: 42, pauseTime: 1.2,
        waypoints: [{ x: 120, y: 419 }, { x: 310, y: 419 }, { x: 185, y: 420 }]
      },
      {
        id: 'npc_bw_cross_nantou', skin: 12, x: 220, y: 419, dir: 'down', speed: 28, pauseTime: 2.0,
        waypoints: [{ x: 220, y: 419 }, { x: 220, y: 477 }]
      },
      {
        id: 'npc_bw_dji_photo', skin: 10, x: 368, y: 417, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 368, y: 417 }]
      },
      {
        id: 'npc_bw_umb1', skin: 5, x: 420, y: 420, dir: 'right', speed: 26, pauseTime: 2.2,
        traits: ['umbrella'], waypoints: [{ x: 420, y: 420 }, { x: 520, y: 420 }, { x: 460, y: 419 }]
      },
      {
        id: 'npc_bw_cross_talent_w', skin: 9, x: 480, y: 418, dir: 'down', speed: 30, pauseTime: 1.8,
        waypoints: [{ x: 480, y: 418 }, { x: 480, y: 477 }]
      },
      {
        id: 'npc_bw_civic_photo', skin: 1, x: 562, y: 417, dir: 'up', speed: 0, pauseTime: 4.4,
        traits: ['photographer'], waypoints: [{ x: 562, y: 417 }]
      },
      {
        id: 'npc_bw_cross_talent_e', skin: 2, x: 648, y: 418, dir: 'down', speed: 28, pauseTime: 2.1,
        waypoints: [{ x: 648, y: 418 }, { x: 648, y: 477 }]
      },
      {
        id: 'npc_bw_pingan_photo', skin: 11, x: 684, y: 417, dir: 'up', speed: 0, pauseTime: 4.8,
        traits: ['photographer'], waypoints: [{ x: 684, y: 417 }]
      },
      {
        id: 'npc_bw_runner2', skin: 14, x: 740, y: 419, dir: 'right', speed: 44, pauseTime: 1.1,
        waypoints: [{ x: 740, y: 419 }, { x: 920, y: 419 }, { x: 800, y: 420 }]
      },
      {
        id: 'npc_bw_kk100_view', skin: 6, x: 854, y: 417, dir: 'up', speed: 0, pauseTime: 4.2,
        waypoints: [{ x: 854, y: 417 }]
      },
      {
        id: 'npc_bw_cross_seaworld', skin: 3, x: 960, y: 418, dir: 'down', speed: 28, pauseTime: 2.0,
        waypoints: [{ x: 960, y: 418 }, { x: 960, y: 477 }]
      },
      {
        id: 'npc_bw_tencent_photo', skin: 9, x: 1060, y: 417, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 1060, y: 417 }]
      },
      {
        id: 'npc_bw_mangrove_walk', skin: 4, x: 1120, y: 419, dir: 'right', speed: 28, pauseTime: 2.4,
        waypoints: [{ x: 1120, y: 419 }, { x: 1236, y: 419 }, { x: 1170, y: 420 }]
      },

      // --- 2. Nantou Ancient Town & Charcoal Oyster Grill (14 NPCs) ---
      {
        id: 'npc_nt_gate_photo', skin: 1, x: 126, y: 540, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 126, y: 540 }]
      },
      {
        id: 'npc_nt_gate_guide', skin: 6, x: 174, y: 542, dir: 'left', speed: 26, pauseTime: 2.6,
        waypoints: [{ x: 174, y: 542 }, { x: 92, y: 542 }, { x: 138, y: 568 }]
      },
      {
        id: 'npc_nt_west_umb', skin: 8, x: 38, y: 498, dir: 'down', speed: 26, pauseTime: 2.3,
        traits: ['umbrella'], waypoints: [{ x: 38, y: 498 }, { x: 38, y: 576 }, { x: 74, y: 560 }]
      },
      {
        id: 'npc_nt_alley_walk1', skin: 2, x: 218, y: 498, dir: 'down', speed: 28, pauseTime: 2.1,
        waypoints: [{ x: 218, y: 498 }, { x: 218, y: 576 }, { x: 158, y: 578 }, { x: 218, y: 576 }]
      },
      {
        id: 'npc_nt_cafe_patron1', skin: 12, x: 264, y: 538, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 264, y: 538 }]
      },
      {
        id: 'npc_nt_cafe_patron2', skin: 3, x: 304, y: 540, dir: 'up', speed: 24, pauseTime: 2.6,
        waypoints: [{ x: 304, y: 540 }, { x: 334, y: 548 }, { x: 292, y: 566 }]
      },
      {
        id: 'npc_nt_delivery', skin: 11, x: 356, y: 492, dir: 'down', speed: 36, pauseTime: 1.5,
        waypoints: [{ x: 356, y: 492 }, { x: 356, y: 578 }, { x: 248, y: 578 }, { x: 356, y: 578 }]
      },
      {
        id: 'npc_nt_east_stroll', skin: 13, x: 404, y: 512, dir: 'down', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 404, y: 512 }, { x: 404, y: 636 }, { x: 330, y: 636 }]
      },
      {
        id: 'npc_nt_oyster_diner1', skin: 12, x: 136, y: 656, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 136, y: 656 }]
      },
      {
        id: 'npc_nt_oyster_diner2', skin: 7, x: 164, y: 658, dir: 'up', speed: 0, pauseTime: 4.4,
        waypoints: [{ x: 164, y: 658 }]
      },
      {
        id: 'npc_nt_oyster_photo', skin: 1, x: 98, y: 652, dir: 'right', speed: 24, pauseTime: 2.6,
        traits: ['photographer'], waypoints: [{ x: 98, y: 652 }, { x: 64, y: 676 }, { x: 120, y: 686 }]
      },
      {
        id: 'npc_nt_sw_stroll1', skin: 5, x: 52, y: 604, dir: 'down', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 52, y: 604 }, { x: 52, y: 682 }, { x: 102, y: 682 }]
      },
      {
        id: 'npc_nt_sw_stroll2', skin: 10, x: 210, y: 626, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 210, y: 626 }, { x: 296, y: 626 }, { x: 248, y: 674 }]
      },
      {
        id: 'npc_nt_sw_umb', skin: 14, x: 282, y: 682, dir: 'right', speed: 28, pauseTime: 2.1,
        traits: ['umbrella'], waypoints: [{ x: 282, y: 682 }, { x: 374, y: 674 }, { x: 320, y: 610 }]
      },

      // --- 3. Talent Park Plaza & Drone Show / Tea Lab (14 NPCs) ---
      {
        id: 'npc_tp_busker', skin: 12, x: 648, y: 540, dir: 'down', speed: 0, pauseTime: 5.0,
        traits: ['busker'], waypoints: [{ x: 648, y: 540 }]
      },
      {
        id: 'npc_tp_fan1', skin: 2, x: 630, y: 558, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 630, y: 558 }]
      },
      {
        id: 'npc_tp_fan2', skin: 9, x: 668, y: 558, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 668, y: 558 }]
      },
      {
        id: 'npc_tp_drone_op1', skin: 10, x: 562, y: 528, dir: 'up', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 562, y: 528 }]
      },
      {
        id: 'npc_tp_drone_op2', skin: 9, x: 520, y: 528, dir: 'right', speed: 28, pauseTime: 2.3,
        waypoints: [{ x: 520, y: 528 }, { x: 524, y: 556 }, { x: 472, y: 544 }]
      },
      {
        id: 'npc_tp_drone_photo', skin: 1, x: 594, y: 548, dir: 'up', speed: 0, pauseTime: 4.2,
        traits: ['photographer'], waypoints: [{ x: 594, y: 548 }]
      },
      {
        id: 'npc_tp_tealab_guest1', skin: 14, x: 732, y: 528, dir: 'up', speed: 0, pauseTime: 4.6,
        waypoints: [{ x: 732, y: 528 }]
      },
      {
        id: 'npc_tp_tealab_guest2', skin: 7, x: 778, y: 526, dir: 'down', speed: 26, pauseTime: 2.4,
        waypoints: [{ x: 778, y: 526 }, { x: 778, y: 560 }, { x: 704, y: 556 }]
      },
      {
        id: 'npc_tp_engineer1', skin: 9, x: 474, y: 548, dir: 'right', speed: 32, pauseTime: 2.0,
        waypoints: [{ x: 474, y: 548 }, { x: 528, y: 548 }, { x: 496, y: 568 }]
      },
      {
        id: 'npc_tp_engineer2', skin: 13, x: 678, y: 498, dir: 'down', speed: 30, pauseTime: 2.2,
        waypoints: [{ x: 678, y: 498 }, { x: 678, y: 542 }, { x: 616, y: 564 }]
      },
      {
        id: 'npc_tp_jogger', skin: 14, x: 452, y: 576, dir: 'right', speed: 38, pauseTime: 1.4,
        waypoints: [{ x: 452, y: 576 }, { x: 584, y: 576 }, { x: 524, y: 542 }]
      },
      {
        id: 'npc_tp_umb', skin: 5, x: 716, y: 574, dir: 'right', speed: 26, pauseTime: 2.3,
        traits: ['umbrella'], waypoints: [{ x: 716, y: 574 }, { x: 796, y: 574 }, { x: 760, y: 536 }]
      },
      {
        id: 'npc_tp_delivery', skin: 11, x: 612, y: 492, dir: 'right', speed: 34, pauseTime: 1.8,
        waypoints: [{ x: 612, y: 492 }, { x: 686, y: 492 }, { x: 686, y: 534 }]
      },
      {
        id: 'npc_tp_north_photo', skin: 10, x: 512, y: 564, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 512, y: 564 }]
      },

      // --- 4. Huaqiangbei Electronics Market & AI Robotics Showroom (12 NPCs) ---
      {
        id: 'npc_hqb_gamer1', skin: 13, x: 520, y: 658, dir: 'up', speed: 0, pauseTime: 4.6,
        waypoints: [{ x: 520, y: 658 }]
      },
      {
        id: 'npc_hqb_gamer2', skin: 13, x: 560, y: 660, dir: 'up', speed: 0, pauseTime: 4.4,
        waypoints: [{ x: 560, y: 660 }]
      },
      {
        id: 'npc_hqb_maker1', skin: 9, x: 462, y: 616, dir: 'down', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 462, y: 616 }, { x: 462, y: 682 }, { x: 544, y: 684 }, { x: 462, y: 682 }]
      },
      {
        id: 'npc_hqb_delivery1', skin: 11, x: 604, y: 616, dir: 'down', speed: 36, pauseTime: 1.5,
        waypoints: [{ x: 604, y: 616 }, { x: 604, y: 684 }, { x: 526, y: 684 }, { x: 604, y: 684 }]
      },
      {
        id: 'npc_hqb_photo', skin: 1, x: 482, y: 668, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 482, y: 668 }]
      },
      {
        id: 'npc_hqb_alley_stroll', skin: 4, x: 618, y: 602, dir: 'right', speed: 30, pauseTime: 2.1,
        waypoints: [{ x: 618, y: 602 }, { x: 658, y: 632 }, { x: 618, y: 672 }]
      },
      {
        id: 'npc_rob_visitor1', skin: 10, x: 706, y: 658, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 706, y: 658 }]
      },
      {
        id: 'npc_rob_visitor2', skin: 2, x: 740, y: 660, dir: 'up', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 740, y: 660 }]
      },
      {
        id: 'npc_rob_photo', skin: 9, x: 672, y: 668, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 672, y: 668 }]
      },
      {
        id: 'npc_rob_walk1', skin: 6, x: 784, y: 612, dir: 'down', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 784, y: 612 }, { x: 784, y: 684 }, { x: 718, y: 684 }, { x: 784, y: 684 }]
      },
      {
        id: 'npc_hqb_umb', skin: 8, x: 642, y: 686, dir: 'right', speed: 26, pauseTime: 2.4,
        traits: ['umbrella'], waypoints: [{ x: 642, y: 686 }, { x: 752, y: 686 }, { x: 686, y: 672 }]
      },
      {
        id: 'npc_hqb_east_link', skin: 14, x: 794, y: 648, dir: 'right', speed: 32, pauseTime: 1.9,
        waypoints: [{ x: 794, y: 648 }, { x: 848, y: 648 }, { x: 804, y: 682 }]
      },

      // --- 5. Sea World Plaza & 24H Smart Convenience Store (10 NPCs) ---
      {
        id: 'npc_sw_busker', skin: 12, x: 1030, y: 540, dir: 'down', speed: 0, pauseTime: 5.0,
        traits: ['busker'], waypoints: [{ x: 1030, y: 540 }]
      },
      {
        id: 'npc_sw_fan1', skin: 13, x: 1008, y: 558, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 1008, y: 558 }]
      },
      {
        id: 'npc_sw_fan2', skin: 3, x: 1052, y: 558, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 1052, y: 558 }]
      },
      {
        id: 'npc_sw_bar_patron1', skin: 9, x: 918, y: 540, dir: 'up', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 918, y: 540 }]
      },
      {
        id: 'npc_sw_bar_patron2', skin: 5, x: 954, y: 544, dir: 'left', speed: 26, pauseTime: 2.5,
        waypoints: [{ x: 954, y: 544 }, { x: 882, y: 548 }, { x: 924, y: 576 }]
      },
      {
        id: 'npc_sw_west_walk', skin: 1, x: 856, y: 506, dir: 'down', speed: 28, pauseTime: 2.2,
        traits: ['photographer'], waypoints: [{ x: 856, y: 506 }, { x: 856, y: 572 }, { x: 904, y: 574 }]
      },
      {
        id: 'npc_sw_24h_guest1', skin: 14, x: 1200, y: 542, dir: 'up', speed: 0, pauseTime: 4.2,
        waypoints: [{ x: 1200, y: 542 }]
      },
      {
        id: 'npc_sw_24h_guest2', skin: 11, x: 1152, y: 514, dir: 'down', speed: 34, pauseTime: 1.7,
        waypoints: [{ x: 1152, y: 514 }, { x: 1152, y: 568 }, { x: 1236, y: 562 }, { x: 1152, y: 568 }]
      },
      {
        id: 'npc_sw_prom_walk', skin: 7, x: 1094, y: 514, dir: 'down', speed: 30, pauseTime: 2.1,
        waypoints: [{ x: 1094, y: 514 }, { x: 1094, y: 578 }, { x: 1178, y: 578 }]
      },
      {
        id: 'npc_sw_umb', skin: 2, x: 966, y: 582, dir: 'right', speed: 28, pauseTime: 2.3,
        traits: ['umbrella'], waypoints: [{ x: 966, y: 582 }, { x: 1132, y: 582 }, { x: 1046, y: 586 }]
      },

      // --- 6. Dongmen Coconut Chicken & Seafood BBQ Night Market (8 NPCs) ---
      {
        id: 'npc_dm_coco_diner1', skin: 12, x: 1006, y: 656, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 1006, y: 656 }]
      },
      {
        id: 'npc_dm_coco_diner2', skin: 2, x: 1034, y: 658, dir: 'up', speed: 0, pauseTime: 4.4,
        waypoints: [{ x: 1034, y: 658 }]
      },
      {
        id: 'npc_dm_bbq_diner1', skin: 13, x: 1136, y: 656, dir: 'up', speed: 0, pauseTime: 4.6,
        waypoints: [{ x: 1136, y: 656 }]
      },
      {
        id: 'npc_dm_bbq_photo', skin: 1, x: 1164, y: 658, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 1164, y: 658 }]
      },
      {
        id: 'npc_dm_delivery', skin: 11, x: 954, y: 632, dir: 'down', speed: 34, pauseTime: 1.6,
        waypoints: [{ x: 954, y: 632 }, { x: 954, y: 686 }, { x: 1064, y: 686 }]
      },
      {
        id: 'npc_dm_stroll1', skin: 10, x: 1066, y: 626, dir: 'down', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 1066, y: 626 }, { x: 1066, y: 684 }, { x: 1190, y: 684 }]
      },
      {
        id: 'npc_dm_stroll2', skin: 8, x: 1204, y: 616, dir: 'down', speed: 28, pauseTime: 2.3,
        waypoints: [{ x: 1204, y: 616 }, { x: 1204, y: 678 }, { x: 1114, y: 682 }, { x: 1204, y: 678 }]
      },
      {
        id: 'npc_dm_west_umb', skin: 5, x: 874, y: 652, dir: 'right', speed: 26, pauseTime: 2.4,
        traits: ['umbrella'], waypoints: [{ x: 874, y: 652 }, { x: 938, y: 658 }, { x: 896, y: 686 }]
      }
    ],

    // Declarative Zero-GC Live Effects (compiled once by PixelCity.EffectsKit)
    effects: {
      outline: '#12161f',

      // North bayfront arterial & Shenzhen Bay Cable-Stayed Bridge traffic streams
      trafficLanes: [
        { ax: 16,   ay: 279, bx: 920,  by: 279, count: 8, speed: 0.075, col: '#ffe08a', w: 2, h: 1 },
        { ax: 920,  ay: 282, bx: 16,   by: 282, count: 7, speed: 0.068, col: '#f43f5e', w: 2, h: 1 },
        { ax: 964,  ay: 279, bx: 1266, by: 279, count: 4, speed: 0.088, col: '#ffe08a', w: 2, h: 1 },
        { ax: 1266, ay: 282, bx: 964,  by: 282, count: 4, speed: 0.082, col: '#f43f5e', w: 2, h: 1 },
        { ax: 938,  ay: 286, bx: 978,  by: 408, count: 4, speed: 0.125, col: '#ffe28a', w: 2, h: 1 },
        { ax: 984,  ay: 408, bx: 944,  by: 286, count: 4, speed: 0.115, col: '#f43f5e', w: 2, h: 1 }
      ],

      // Binhai Blvd Autonomous Robo-Shuttle, Coastal Electric Buses & BYD EV Taxis
      pathVehicles: [
        {
          style: 'shuttle',
          count: 1,
          duration: 22,
          phaseOffset: 0.50,
          stopWindow: [0.44, 0.52],
          stopAt: 0.48,
          useSegmentSampling: false,
          points: [[0, 456], [1280, 456]],
          color: '#f1f5f9',
          colorSecondary: '#0284c7',
          windowColor: '#38bdf8',
          headlightColor: '#fff8de'
        },
        {
          style: 'bus',
          compact: true,
          count: 1,
          duration: 25,
          phaseOffset: 0.14,
          stopWindow: [0.36, 0.44],
          stopAt: 0.40,
          useSegmentSampling: false,
          points: [[0, 463], [1280, 463]],
          color: '#0284c7',
          roofHighlight: '#38bdf8',
          lowerShade: '#0c4a6e',
          roofPodColor: '#e0f2fe',
          roofPodHighlight: '#ffffff',
          badgeLetter: 'B',
          badgeBg: '#f8fafc',
          plateColor: '#facc15',
          windowColor: '#fae09e',
          windshieldColor: '#7ef5eb',
          headlightColor: '#fff8de'
        },
        {
          style: 'bus',
          compact: true,
          count: 1,
          duration: 27,
          phaseOffset: 0.62,
          reverse: true,
          useSegmentSampling: false,
          points: [[0, 466], [1280, 466]],
          color: '#10b981',
          roofHighlight: '#34d399',
          lowerShade: '#065f46',
          roofPodColor: '#ecfdf5',
          roofPodHighlight: '#ffffff',
          badgeLetter: 'G',
          badgeBg: '#f8fafc',
          plateColor: '#facc15',
          windowColor: '#fae09e',
          windshieldColor: '#7ef5eb',
          headlightColor: '#fff8de'
        },
        {
          style: 'car',
          count: 2,
          speed: 0.062,
          phaseOffset: 0.28,
          useSegmentSampling: false,
          points: [[0, 458], [1280, 458]],
          colors: ['#38bdf8', '#22c55e'],
          headlightColor: '#fff2b2'
        },
        {
          style: 'car',
          count: 2,
          speed: 0.058,
          phaseOffset: 0.74,
          reverse: true,
          useSegmentSampling: false,
          points: [[0, 467], [1280, 467]],
          colors: ['#0ea5e9', '#e2e8f0'],
          headlightColor: '#fff2b2'
        }
      ],

      // Distant Promenade, Bridge & Huaqiangbei Pedestrian Crowd Streams
      crowdStreams: [
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'x',
          count: 34,
          minX: 24,
          maxX: 1256,
          baseY: 285,
          spreadY: 2,
          seed: 7,
          minSpeed: 6,
          speedStep: 2.2,
          speedBuckets: 5,
          coats: ['#38bdf8', '#f43f8e', '#fde047', '#f8fafc', '#10b981', '#a855f7']
        },
        {
          layer: 'behind',
          scale: 'small',
          axis: 'x',
          count: 16,
          minX: 28,
          maxX: 1248,
          baseY: 414,
          spreadY: 3,
          seed: 19,
          minSpeed: 8,
          speedStep: 2.6,
          speedBuckets: 4,
          coats: ['#38bdf8', '#f472b6', '#facc15', '#f8fafc', '#2dd4bf']
        },
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'y',
          count: 10,
          xPositions: [942, 946],
          minY: 308,
          maxY: 386,
          seed: 29,
          minSpeed: 6,
          speedStep: 2.0,
          speedBuckets: 4,
          coats: ['#38bdf8', '#ffe08a', '#f43f8e', '#f8fafc']
        },
        {
          layer: 'behind',
          scale: 'small',
          axis: 'x',
          count: 12,
          minX: 446,
          maxX: 806,
          baseY: 598,
          spreadY: 3,
          seed: 41,
          minSpeed: 7,
          speedStep: 2.4,
          speedBuckets: 4,
          coats: ['#38bdf8', '#c084fc', '#fde047', '#f8fafc', '#ec4899']
        }
      ],

      // Shenzhen Bay ferries, yachts, kayaks, paddleboards & windsurfers (clear of y=336 high-speed ferry)
      watercraft: [
        { type: 'ferry',       x: 240,  y: 318, dir: 1,  speed: 8.8, minX: 42,   maxX: 640,  col: '#f1f5f9', accentCol: '#38bdf8' },
        { type: 'yacht',       x: 140,  y: 368, dir: 1,  speed: 4.4, minX: 36,   maxX: 420,  col: '#f8fafc', accentCol: '#f43f8e' },
        { type: 'yacht',       x: 760,  y: 320, dir: -1, speed: 4.8, minX: 520,  maxX: 910,  col: '#e2e8f0', accentCol: '#38bdf8' },
        { type: 'yacht',       x: 1120, y: 360, dir: -1, speed: 4.2, minX: 995,  maxX: 1240, col: '#f8fafc', accentCol: '#14b8a6' },
        { type: 'windsurf',    x: 520,  y: 332, dir: 1,  speed: 7.0, minX: 300,  maxX: 880,  col: '#f8fafc', sailCol: '#38bdf8', accentCol: '#f43f8e', riderCol: '#1e293b' },
        { type: 'kayak',       x: 380,  y: 386, dir: 1,  speed: 6.4, minX: 200,  maxX: 680,  col: '#38bdf8', riderCol: '#fde047' },
        { type: 'kayak',       x: 820,  y: 388, dir: -1, speed: 5.8, minX: 640,  maxX: 920,  col: '#f43f8e', riderCol: '#f8fafc' },
        { type: 'paddleboard', x: 1140, y: 386, dir: -1, speed: 3.9, minX: 1005, maxX: 1245, col: '#eab308', riderCol: '#0ea5e9' }
      ],

      // Coastal boardwalk LED lamps, Nantou lanterns, Huaqiangbei neon & Dongmen BBQ glow
      flickerLights: [
        { x: 96,   y: 414, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 0.0, col: '#7ef5eb' },
        { x: 240,  y: 414, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 1.4, col: '#7ef5eb' },
        { x: 380,  y: 414, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 2.8, col: '#7ef5eb' },
        { x: 520,  y: 414, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 4.2, col: '#7ef5eb' },
        { x: 676,  y: 414, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 5.6, col: '#7ef5eb' },
        { x: 830,  y: 414, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 7.0, col: '#7ef5eb' },
        { x: 1010, y: 414, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 8.4, col: '#7ef5eb' },
        { x: 1170, y: 414, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 9.8, col: '#7ef5eb' },

        // Nantou Gate, Maker Cafe & Oyster Grill
        { x: 96,   y: 504, w: 14, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.0, phase: 0.6, col: '#ffb36b' },
        { x: 162,  y: 504, w: 14, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.0, phase: 2.0, col: '#ffb36b' },
        { x: 284,  y: 506, w: 16, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 3.4 },
        { x: 146,  y: 620, w: 16, h: 14, baseAlpha: 0.24, amp: 0.09, speed: 4.4, phase: 1.1, col: '#ffaa5c' },

        // Talent Park, Huaqiangbei & Robotics
        { x: 568,  y: 496, w: 16, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 4.1, phase: 1.8, col: '#7ef5eb' },
        { x: 738,  y: 496, w: 16, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 4.1, phase: 3.2 },
        { x: 536,  y: 604, w: 22, h: 14, baseAlpha: 0.24, amp: 0.09, speed: 4.8, phase: 0.9, col: '#38bdf8' },
        { x: 722,  y: 608, w: 20, h: 14, baseAlpha: 0.22, amp: 0.08, speed: 4.2, phase: 2.5, col: '#7ef5eb' },

        // Sea World Bar, 24H Store & Dongmen Night Market
        { x: 935,  y: 504, w: 18, h: 14, baseAlpha: 0.22, amp: 0.08, speed: 4.2, phase: 1.5 },
        { x: 1201, y: 508, w: 16, h: 14, baseAlpha: 0.22, amp: 0.07, speed: 3.9, phase: 2.9, col: '#7ef5eb' },
        { x: 1018, y: 620, w: 18, h: 14, baseAlpha: 0.25, amp: 0.09, speed: 4.5, phase: 0.4, col: '#ffb36b' },
        { x: 1146, y: 620, w: 18, h: 14, baseAlpha: 0.25, amp: 0.09, speed: 4.5, phase: 2.1, col: '#ffb36b' }
      ],

      // Aviation & Skyline Beacons (Ping An, Spring Bamboo, KK100, Tencent, DJI, Bay Bridge)
      beacons: [
        { x: 678,  y: 40,  speed: 3.4, phase: 0.0, coreSize: 4, glowSize: 10, glowCol: '#38bdf8', coreCol: '#e0f2fe' },
        { x: 275,  y: 74,  speed: 3.1, phase: 1.0, coreSize: 3, glowSize: 8,  glowCol: '#f43f8e', coreCol: '#ffe4e6' },
        { x: 841,  y: 82,  speed: 3.2, phase: 2.0, coreSize: 3, glowSize: 8 },
        { x: 1033, y: 122, speed: 2.9, phase: 3.0, coreSize: 3, glowSize: 8,  glowCol: '#38bdf8', coreCol: '#7ef5eb' },
        { x: 1082, y: 144, speed: 2.9, phase: 3.5, coreSize: 3, glowSize: 8,  glowCol: '#38bdf8', coreCol: '#7ef5eb' },
        { x: 371,  y: 128, speed: 2.8, phase: 4.0, coreSize: 2, glowSize: 7 },
        { x: 955,  y: 148, speed: 3.0, phase: 4.8, coreSize: 3, glowSize: 8 }
      ],

      // Ping An, Spring Bamboo & KK100 Synchronized Bay Light Show Media Facades
      mediaFacades: [
        {
          cx: 678,
          topY: 100,
          baseY: 266,
          topHalfW: 16,
          bottomHalfW: 25,
          bandStep: 9,
          bandH: 2,
          speed: 5.4,
          waveSpeed: 40,
          mainAlpha: 0.34,
          hiAlpha: 0.62,
          crownGlow: false,
          reflectionY: 298,
          reflectionW: 26
        },
        {
          cx: 275,
          topY: 124,
          baseY: 270,
          topHalfW: 12,
          bottomHalfW: 24,
          bandStep: 9,
          bandH: 2,
          speed: 5.0,
          waveSpeed: 36,
          mainAlpha: 0.30,
          hiAlpha: 0.56,
          crownGlow: false,
          reflectionY: 298,
          reflectionW: 22
        },
        {
          cx: 841,
          topY: 124,
          baseY: 268,
          topHalfW: 18,
          bottomHalfW: 22,
          bandStep: 9,
          bandH: 2,
          speed: 4.8,
          waveSpeed: 34,
          mainAlpha: 0.28,
          hiAlpha: 0.50,
          crownGlow: false,
          reflectionY: 298,
          reflectionW: 22
        }
      ],

      // Shenzhen Bay Twilight Harbor Fireworks (clear of Drone Show 360..450 & wordFireworks)
      fireworks: [
        { cx: 196,  cy: 76,  offset: 0.00, col: '#38bdf8', mid: '#ffe08a', inner: '#ffffff', maxR: 40, glowCol: '#38bdf8', launchY: 288, reflectionY: 312 },
        { cx: 318,  cy: 62,  offset: 0.70, col: '#f43f8e', mid: '#7ef5eb', inner: '#fff7d6', maxR: 38, glowCol: '#f472b6', launchY: 288, reflectionY: 318 },
        { cx: 764,  cy: 74,  offset: 1.40, col: '#ffe047', mid: '#38bdf8', inner: '#ffffff', maxR: 42, glowCol: '#fde047', launchY: 288, reflectionY: 314 },
        { cx: 904,  cy: 64,  offset: 2.15, col: '#7ef5eb', mid: '#f472b6', inner: '#ffffff', maxR: 40, glowCol: '#38bdf8', launchY: 288, reflectionY: 320 },
        { cx: 1004, cy: 78,  offset: 2.85, col: '#b37dff', mid: '#ffe270', inner: '#fff7e8', maxR: 42, glowCol: '#c084fc', launchY: 288, reflectionY: 316 },
        { cx: 1146, cy: 68,  offset: 3.55, col: '#34d399', mid: '#fff280', inner: '#ffffff', maxR: 44, glowCol: '#34d399', launchY: 288, reflectionY: 314 }
      ],

      // Sky-writing Fireworks centered in open dusk sky above Civic Center (between DJI 408 & Ping An 648)
      wordFireworks: {
        cx: 545,
        cy: 52,
        launchY: 288,
        duration: 7.4,
        scale: 4,
        charGap: 7,
        lineStep: 28,
        spaceWidth: 12,
        shows: [
          { lines: ['SHENZHEN'],        main: '#7ef5eb', edge: '#12161f', hi: '#ffffff', halo: '#f472b6' },
          { lines: ['BAY', 'LIGHTS'],   main: '#ffe270', edge: '#12161f', hi: '#ffffff', halo: '#38bdf8' }
        ]
      },

      // High-altitude coastal airliner cruising westward along upper sunset corridor
      plane: { x: 1120, y: 24, speed: 12.0, dir: -1, tailCol: '#38bdf8', stripeCol: '#f43f8e' },

      weather: { type: 'none' }
    }
  };

  PixelCity.registerWorld('shenzhen', {
    id: 'shenzhen',
    name: 'Shenzhen',
    country: 'China',
    title: 'Ping An Tower, Shenzhen Bay & Tech Hub',
    defaultZoneName: 'Talent Park Plaza',
    theme: { '--ui-accent': '#38bdf8' },
    config: MAP_CONFIG,
    buildSprites: null,
    renderBackdrop: null,
    renderBehindEntities: null,
    renderAboveEntities: null
  });
})(window);

/* ==========================================================================
   PixelCity World Catalog — worlds/manifest.js
   Lightweight metadata registry for O(1) lazy loading of city world packs.
   Add new cities here; scripts are fetched on demand when selected or booted.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || typeof PixelCity.registerManifest !== 'function') return;

  PixelCity.registerManifest([
    {
      id: 'shanghai',
      name: 'Shanghai',
      country: 'China',
      title: 'The Bund, Lujiazui & Shikumen Panorama',
      scripts: [
        'worlds/shanghai/map-config.js?v=1.1.0',
        'worlds/shanghai/sprites.js?v=1.1.0',
        'worlds/shanghai/backdrop.js?v=1.1.0',
        'worlds/shanghai/effects.js?v=1.1.0'
      ]
    },
    {
      id: 'beijing',
      name: 'Beijing',
      country: 'China',
      title: 'Forbidden City, Great Wall & Hutong Panorama',
      scripts: [
        'worlds/beijing/map-config.js?v=1.1.0',
        'worlds/beijing/sprites.js?v=1.1.0',
        'worlds/beijing/backdrop.js?v=1.1.0',
        'worlds/beijing/effects.js?v=1.1.0'
      ]
    },
    {
      id: 'shenzhen',
      name: 'Shenzhen',
      country: 'China',
      title: 'Ping An Tower, Shenzhen Bay & Tech Hub',
      scripts: [
        'worlds/shenzhen/map-config.js?v=1.1.0',
        'worlds/shenzhen/sprites.js?v=1.1.0',
        'worlds/shenzhen/backdrop.js?v=1.1.0',
        'worlds/shenzhen/effects.js?v=1.1.0'
      ]
    },
    {
      id: 'guangzhou',
      name: 'Guangzhou',
      country: 'China',
      title: 'Canton Tower, Pearl River & Lingnan Arcade Panorama',
      scripts: [
        'worlds/guangzhou/map-config.js?v=1.1.0',
        'worlds/guangzhou/sprites.js?v=1.1.0',
        'worlds/guangzhou/backdrop-pass1.js?v=1.1.0',
        'worlds/guangzhou/backdrop-pass2.js?v=1.1.0',
        'worlds/guangzhou/backdrop-pass3.js?v=1.1.0',
        'worlds/guangzhou/effects.js?v=1.1.0'
      ]
    },
    {
      id: 'chongqing',
      name: 'Chongqing',
      country: 'China',
      title: 'Hongyadong, Raffles City & 8D Mountain Rail',
      scripts: [
        'worlds/chongqing/map-config.js?v=1.1.0',
        'worlds/chongqing/sprites.js?v=1.1.0',
        'worlds/chongqing/backdrop.js?v=1.1.0',
        'worlds/chongqing/effects.js?v=1.1.0'
      ]
    },
    {
      id: 'seoul',
      name: 'Seoul',
      country: 'Korea',
      title: 'Namsan & Seoul Panorama',
      scripts: [
        'worlds/seoul/map-config.js?v=1.1.0',
        'worlds/seoul/sprites.js?v=1.1.0',
        'worlds/seoul/backdrop.js?v=1.1.0',
        'worlds/seoul/effects.js?v=1.1.0'
      ]
    },
    {
      id: 'busan',
      name: 'Busan',
      country: 'Korea',
      title: 'Gwangan Bridge, Haeundae & Jagalchi Harbor',
      scripts: [
        'worlds/busan/map-config.js?v=1.1.0',
        'worlds/busan/sprites.js?v=1.1.0',
        'worlds/busan/backdrop.js?v=1.1.0',
        'worlds/busan/effects.js?v=1.1.0'
      ]
    },
    {
      id: 'napoli',
      name: 'Napoli',
      country: 'Italy',
      title: 'Mediterranean Racing Championship',
      scripts: [
        'worlds/napoli/map-config.js?v=1.1.0',
        'worlds/napoli/sprites.js?v=1.1.0',
        'worlds/napoli/backdrop.js?v=1.1.0',
        'worlds/napoli/effects.js?v=1.1.0'
      ]
    },
    {
      id: 'bang-bao',
      name: 'Bang Bao',
      country: 'Thailand',
      title: 'Bang Bao Pier & Koh Chang Lagoon',
      scripts: [
        'worlds/bang-bao/map-config.js?v=1.1.0',
        'worlds/bang-bao/sprites.js?v=1.1.0',
        'worlds/bang-bao/backdrop-pass1.js?v=1.1.0',
        'worlds/bang-bao/backdrop-pass2.js?v=1.1.0',
        'worlds/bang-bao/backdrop-pass3.js?v=1.1.0',
        'worlds/bang-bao/effects.js?v=1.1.0'
      ]
    },
    {
      id: 'preikestolen',
      name: 'Preikestolen',
      country: 'Norway',
      title: 'Pulpit Rock & Lysefjord (604m)',
      scripts: [
        'worlds/preikestolen/map-config.js?v=1.1.0',
        'worlds/preikestolen/sprites.js?v=1.1.0',
        'worlds/preikestolen/backdrop-pass1.js?v=1.1.0',
        'worlds/preikestolen/backdrop-pass2.js?v=1.1.0',
        'worlds/preikestolen/backdrop-pass3.js?v=1.1.0',
        'worlds/preikestolen/effects.js?v=1.1.0'
      ]
    },
    {
      id: 'niagara',
      name: 'Niagara Falls',
      country: 'Canada / USA',
      title: 'Horseshoe Falls, American Falls & Niagara Gorge',
      scripts: [
        'worlds/niagara/map-config.js?v=1.1.0',
        'worlds/niagara/sprites.js?v=1.1.0',
        'worlds/niagara/backdrop-pass1.js?v=1.1.0',
        'worlds/niagara/backdrop-pass2.js?v=1.1.0',
        'worlds/niagara/backdrop-pass3.js?v=1.1.0',
        'worlds/niagara/effects.js?v=1.1.0'
      ]
    }
  ]);
})(window);

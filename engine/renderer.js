/* ==========================================================================
   PixelCity Engine — renderer.js (City-Agnostic)
   MapBackdrop (Singleton Cache), Renderer, Game Loop, Dev Mode & Lazy Loader
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  const MathUtils = PixelCity.MathUtils;
  const SoundEngine = PixelCity.SoundEngine;
  const InputManager = PixelCity.InputManager;
  const CollisionSystem = PixelCity.CollisionSystem;
  const Camera = PixelCity.Camera;
  const DialogueSystem = PixelCity.DialogueSystem;
  const SpriteAtlas = PixelCity.SpriteAtlas;
  const EntityPool = PixelCity.EntityPool;

  const getConfig = () => PixelCity.activeWorld.config;

  const MapBackdrop = {
    canvas: null,
    ctx: null,
    customImageUrl: null,
    isCustom: false,

    init(maxPass) {
      const cfg = getConfig();
      if (!this.canvas) {
        this.canvas = document.createElement('canvas');
        this.canvas.width = cfg.width;
        this.canvas.height = cfg.height;
        this.ctx = this.canvas.getContext('2d');
      } else if (this.canvas.width !== cfg.width || this.canvas.height !== cfg.height) {
        this.canvas.width = cfg.width;
        this.canvas.height = cfg.height;
      }
      this.ctx.imageSmoothingEnabled = false;

      if (this.customImageUrl) {
        URL.revokeObjectURL(this.customImageUrl);
        this.customImageUrl = null;
      }
      this.isCustom = false;
      this.renderProceduralMap(maxPass);
    },

    loadLocalFile(file, onDone) {
      if (!file || !file.type || !file.type.startsWith('image/')) return;
      const cfg = getConfig();
      const nextUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        if (this.customImageUrl) URL.revokeObjectURL(this.customImageUrl);
        this.customImageUrl = nextUrl;
        this.isCustom = true;
        this.ctx.imageSmoothingEnabled = false;
        this.ctx.clearRect(0, 0, cfg.width, cfg.height);
        this.ctx.drawImage(img, 0, 0, cfg.width, cfg.height);
        if (onDone) onDone(true);
      };
      img.onerror = () => URL.revokeObjectURL(nextUrl);
      img.src = nextUrl;
    },

    resetToProcedural(onDone) {
      if (this.customImageUrl) {
        URL.revokeObjectURL(this.customImageUrl);
        this.customImageUrl = null;
      }
      this.isCustom = false;
      this.renderProceduralMap(Game._devMode ? Game.devMaxPass : 0);
      if (onDone) onDone(false);
    },

    renderProceduralMap(maxPass) {
      const cfg = getConfig();
      const ctx = this.ctx;
      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, cfg.width, cfg.height);
      if (PixelCity.activeWorld && typeof PixelCity.activeWorld.renderBackdrop === 'function') {
        const opts = (typeof maxPass === 'number' && maxPass > 0) ? { maxPass: maxPass } : null;
        PixelCity.activeWorld.renderBackdrop(ctx, cfg, MathUtils, PixelCity.DrawUtils, opts);
      }
      ctx.globalAlpha = 1;
    }
  };

  const Renderer = {
    displayCanvas: null,
    displayCtx: null,
    bufferCanvas: null,
    bufferCtx: null,
    debugMode: false,
    devRefImage: null,
    devRefVisible: false,
    devRefAlpha: 0.35,
    _resizeBound: false,

    init(displayCanvas) {
      const cfg = getConfig();
      this.displayCanvas = displayCanvas;
      if (!this.displayCtx) {
        this.displayCtx = displayCanvas.getContext('2d', { alpha: false });
      }
      this.displayCtx.imageSmoothingEnabled = false;

      if (!this.bufferCanvas) {
        this.bufferCanvas = document.createElement('canvas');
        this.bufferCanvas.width = cfg.width;
        this.bufferCanvas.height = cfg.height;
        this.bufferCtx = this.bufferCanvas.getContext('2d', { alpha: false });
      } else if (this.bufferCanvas.width !== cfg.width || this.bufferCanvas.height !== cfg.height) {
        this.bufferCanvas.width = cfg.width;
        this.bufferCanvas.height = cfg.height;
      }
      this.bufferCtx.imageSmoothingEnabled = false;

      this.resize();
      if (!this._resizeBound) {
        window.addEventListener('resize', () => this.resize());
        this._resizeBound = true;
      }
    },

    resize() {
      if (!this.displayCanvas || !PixelCity.activeWorld) return;
      const cfg = getConfig();
      const targetW = cfg.viewportWidth || 1280;
      const targetH = cfg.viewportHeight || 720;
      if (this.displayCanvas.width !== targetW || this.displayCanvas.height !== targetH) {
        this.displayCanvas.width = targetW;
        this.displayCanvas.height = targetH;
      }
      this.displayCtx.imageSmoothingEnabled = false;
    },

    render(elapsed, nearbyLandmark) {
      const cfg = getConfig();
      const bctx = this.bufferCtx;
      const effectsKit = PixelCity.EffectsKit;
      const preparedEffects = Game._preparedEffects;
      bctx.imageSmoothingEnabled = false;
      bctx.globalAlpha = 1;

      // 1. Blit cached city panorama backdrop
      bctx.drawImage(MapBackdrop.canvas, 0, 0);

      // 2. Animated background effects (declarative EffectsKit + world custom hook)
      if (!MapBackdrop.isCustom) {
        for (let i = 0; i < EntityPool.ferries.length; i++) EntityPool.ferries[i].render(bctx);
        if (effectsKit && preparedEffects && typeof effectsKit.renderBehind === 'function') {
          effectsKit.renderBehind(bctx, elapsed, preparedEffects, cfg, SpriteAtlas);
        }
        if (PixelCity.activeWorld && typeof PixelCity.activeWorld.renderBehindEntities === 'function') {
          PixelCity.activeWorld.renderBehindEntities(bctx, elapsed, cfg, MathUtils, SpriteAtlas);
        }
      }
      for (let i = 0; i < EntityPool.birds.length; i++) EntityPool.birds[i].render(bctx);

      // 3. Y-Sorted Entities (Player, NPCs, Props, Vehicles)
      EntityPool.sortByY();
      const list = EntityPool.ySortList;
      for (let i = 0; i < list.length; i++) {
        if (MapBackdrop.isCustom && list[i].sprite && !list[i].skin && list[i].skin !== 0) {
          continue;
        }
        list[i].render(bctx);
      }

      // 4. Foreground atmosphere (declarative EffectsKit + world custom hook)
      if (effectsKit && preparedEffects && typeof effectsKit.renderAbove === 'function') {
        effectsKit.renderAbove(bctx, elapsed, preparedEffects, cfg, SpriteAtlas, MapBackdrop.isCustom);
      }
      if (PixelCity.activeWorld && typeof PixelCity.activeWorld.renderAboveEntities === 'function') {
        PixelCity.activeWorld.renderAboveEntities(bctx, elapsed, cfg, MathUtils, MapBackdrop.isCustom);
      }
      bctx.globalAlpha = 1;

      // 5. Pixel '!' Interaction Prompt above Player when near a landmark
      if (nearbyLandmark && !DialogueSystem.active && EntityPool.player) {
        const frame = Math.floor(elapsed * 3.5) & 1;
        const scale = PixelCity.EntityFactory ? PixelCity.EntityFactory.getPerspectiveScale(EntityPool.player.y) : 1;
        const px = Math.round(EntityPool.player.x) - 7;
        const py = Math.round(EntityPool.player.y - 24 * scale) - 17;
        SpriteAtlas.drawBubble(bctx, frame, px, py);
      }

      // 6. Isolated ?dev=1 Reference Image Overlay & Debug Inspection Overlay
      if (Game._devMode) {
        if (this.devRefVisible && this.devRefImage && this.devRefImage.complete && this.devRefImage.naturalWidth > 0) {
          bctx.globalAlpha = this.devRefAlpha;
          bctx.drawImage(this.devRefImage, 0, 0, cfg.width, cfg.height);
          bctx.globalAlpha = 1;
        }
        if (this.debugMode) this._renderDebugOverlay(bctx);
      }

      // 7. Scale cropped Camera viewport to display canvas
      const dctx = this.displayCtx;
      dctx.imageSmoothingEnabled = false;
      const sx = Math.round(Camera.x);
      const sy = Math.round(Camera.y);
      const sw = Math.round(Camera.viewW);
      const sh = Math.round(Camera.viewH);
      const dw = this.displayCanvas.width;
      const dh = this.displayCanvas.height;
      dctx.drawImage(
        this.bufferCanvas,
        sx, sy, sw, sh,
        0, 0, dw, dh
      );

      // 8. Crisp display-layer HUD overlays (never baked into bufferCanvas QA captures)
      if (!Game.uiHidden) {
        this._renderDisplayHUD(dctx, elapsed, nearbyLandmark, sx, sy, sw, sh, dw, dh);
      }
    },

    _renderDisplayHUD(dctx, elapsed, nearbyLandmark, sx, sy, sw, sh, dw, dh) {
      const cfg = getConfig();
      const zoomX = sw > 0 ? dw / sw : 1;
      const zoomY = sh > 0 ? dh / sh : 1;
      const pinFrame = Math.floor(elapsed * 2.6) & 1;

      // Landmark pins (visible when Guide is on or landmark is hovered)
      const lms = cfg.landmarks || [];
      for (let i = 0; i < lms.length; i++) {
        const lm = lms[i];
        const isHovered = (Game.hoveredLandmark === lm);
        const isNearby = (nearbyLandmark === lm && !DialogueSystem.active);
        if (!isHovered && (!Game.guideVisible || isNearby)) continue;
        if (lm.x < sx - 12 || lm.x > sx + sw + 12 || lm.y < sy - 12 || lm.y > sy + sh + 12) continue;
        const ldx = Math.round((lm.x - sx) * zoomX);
        const ldy = Math.round((lm.y - sy) * zoomY);
        SpriteAtlas.drawLandmarkPin(dctx, (pinFrame + i) & 1, ldx, ldy - 11);
      }

      const player = EntityPool.player;
      if (!player) return;

      // Ground destination reticle while walking to clicked coordinate
      if (player.navActive && !DialogueSystem.active) {
        const ndx = Math.round((player.navX - sx) * zoomX);
        const ndy = Math.round((player.navY - sy) * zoomY);
        SpriteAtlas.drawNavTarget(dctx, (Math.floor(elapsed * 5) & 1), ndx, ndy);
      }

      // Player identification ring & overhead marker (never obscures '!' bubble)
      const charScale = PixelCity.EntityFactory ? PixelCity.EntityFactory.getPerspectiveScale(player.y) : 1;
      const px = Math.round((player.x - sx) * zoomX);
      const py = Math.round((player.y - sy) * zoomY);
      const ringScale = Math.max(0.85, charScale * zoomX);
      SpriteAtlas.drawPlayerRing(dctx, px, py, ringScale);

      if (!DialogueSystem.active && !nearbyLandmark) {
        const headY = Math.round((player.y - 24 * charScale - sy) * zoomY);
        const bob = (Math.floor(elapsed * 3) & 1) ? -1 : 0;
        if (player.spawnCueTimer > 0 || Game.guideVisible) {
          SpriteAtlas.drawPlayerTag(dctx, px, headY - 17 + bob);
        } else {
          SpriteAtlas.drawPlayerChevron(dctx, px, headY - 9 + bob);
        }
      }
    },

    _renderDebugOverlay(ctx) {
      const cfg = getConfig();
      const W = cfg.width;
      const H = cfg.height;

      // 100px coordinate calibration grid
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.font = '10px monospace';
      for (let gx = 100; gx < W; gx += 100) {
        ctx.beginPath();
        ctx.moveTo(gx + 0.5, 0);
        ctx.lineTo(gx + 0.5, H);
        ctx.stroke();
        ctx.fillText(String(gx), gx + 2, 11);
      }
      for (let gy = 100; gy < H; gy += 100) {
        ctx.beginPath();
        ctx.moveTo(0, gy + 0.5);
        ctx.lineTo(W, gy + 0.5);
        ctx.stroke();
        ctx.fillText(String(gy), 3, gy - 3);
      }

      // RegionMask polygons & rects (cyan/blue translucent tint)
      const mask = PixelCity.activeWorld && PixelCity.activeWorld._lastRegionMask;
      if (mask && typeof mask.getRegions === 'function') {
        const regions = mask.getRegions();
        ctx.lineWidth = 1.5;
        for (let i = 0; i < regions.length; i++) {
          const r = regions[i];
          ctx.fillStyle = 'rgba(64, 206, 245, 0.22)';
          ctx.strokeStyle = 'rgba(104, 232, 255, 0.85)';
          if (r.type === 'rect') {
            ctx.fillRect(r.x, r.y, r.w, r.h);
            ctx.strokeRect(r.x + 0.5, r.y + 0.5, r.w - 1, r.h - 1);
          } else if (r.polygon && r.polygon.length >= 3) {
            ctx.beginPath();
            ctx.moveTo(r.polygon[0][0], r.polygon[0][1]);
            for (let k = 1; k < r.polygon.length; k++) {
              ctx.lineTo(r.polygon[k][0], r.polygon[k][1]);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        }
      }

      const zones = cfg.walkableZones || [];
      ctx.lineWidth = 2;
      for (let i = 0; i < zones.length; i++) {
        const poly = zones[i].polygon;
        if (!poly || poly.length < 3) continue;
        ctx.beginPath();
        ctx.moveTo(poly[0][0], poly[0][1]);
        for (let k = 1; k < poly.length; k++) ctx.lineTo(poly[k][0], poly[k][1]);
        ctx.closePath();
        ctx.fillStyle = 'rgba(92, 214, 92, 0.22)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(130, 245, 130, 0.88)';
        ctx.stroke();
      }

      const cols = cfg.colliders || [];
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        ctx.fillStyle = 'rgba(225, 68, 58, 0.36)';
        ctx.fillRect(c.x, c.y, c.w, c.h);
        ctx.strokeStyle = 'rgba(255, 110, 96, 0.95)';
        ctx.strokeRect(c.x + 1, c.y + 1, c.w - 2, c.h - 2);
      }

      const lms = cfg.landmarks || [];
      for (let i = 0; i < lms.length; i++) {
        const l = lms[i];
        ctx.beginPath();
        ctx.arc(l.x, l.y, l.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 210, 74, 0.22)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 230, 100, 0.95)';
        ctx.stroke();
        ctx.fillStyle = '#ffe97d';
        ctx.fillRect(l.x - 2, l.y - 2, 4, 4);
      }

      if (EntityPool.player) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(EntityPool.player.x) - 2, Math.round(EntityPool.player.y) - 2, 4, 4);
      }

      if (InputManager.mouseInside) {
        const mx = InputManager.mouseMapX;
        const my = InputManager.mouseMapY;
        ctx.fillStyle = '#7ef2ee';
        ctx.fillRect(mx - 7, my, 15, 2);
        ctx.fillRect(mx, my - 7, 2, 15);
      }
      ctx.lineWidth = 1;
    }
  };

  function _findManifestEntry(worldId) {
    const manifest = PixelCity.Manifest || [];
    for (let i = 0; i < manifest.length; i++) {
      if (manifest[i] && manifest[i].id === worldId) return manifest[i];
    }
    return null;
  }

  function _collectCatalogIds() {
    const ids = [];
    const manifest = PixelCity.Manifest || [];
    for (let i = 0; i < manifest.length; i++) {
      const entry = manifest[i];
      if (entry && entry.id && ids.indexOf(entry.id) === -1) {
        ids.push(entry.id);
      }
    }
    const worldKeys = Object.keys(PixelCity.Worlds || {});
    for (let i = 0; i < worldKeys.length; i++) {
      if (ids.indexOf(worldKeys[i]) === -1) {
        ids.push(worldKeys[i]);
      }
    }
    return ids;
  }

  const Game = {
    rafId: 0,
    lastTime: 0,
    elapsed: 0,
    nearbyLandmark: null,
    _preparedEffects: null,
    _eventsBound: false,
    _devInitialized: false,
    _devMode: /(?:^|[?&])dev=1(?:&|$)/.test(window.location.search),
    devMaxPass: 0,
    _boundLoop: null,

    _lastZoneText: '',
    _lastHoverLandmark: null,
    _lastHoverPctX: -1,
    _lastHoverPctY: -1,
    _requestedWorldId: null,
    hoveredLandmark: null,

    elCanvas: null,
    elZone: null,
    elCitySelect: null,
    elBtnCityPrev: null,
    elBtnCityNext: null,
    elHints: null,
    elTooltip: null,
    elBtnZoom: null,
    elBtnGuide: null,
    elBtnMute: null,
    elBtnHideUI: null,
    elViewport: null,
    guideVisible: true,
    uiHidden: false,

    _initDevParams() {
      if (!this._devMode || this._devInitialized) return;
      this._devInitialized = true;
      const params = new URLSearchParams(window.location.search);
      const mp = parseInt(params.get('maxPass'), 10);
      this.devMaxPass = (Number.isFinite(mp) && mp > 0) ? mp : 0;

      const ra = parseFloat(params.get('refAlpha'));
      Renderer.devRefAlpha = Number.isFinite(ra) ? MathUtils.clamp(ra, 0, 1) : 0.35;

      const refUrl = params.get('ref');
      if (refUrl) {
        const img = new Image();
        img.onload = () => {
          Renderer.devRefImage = img;
          Renderer.devRefVisible = true;
        };
        img.src = refUrl;
      }
    },

    init() {
      this._initDevParams();

      const canvas = document.getElementById('game-canvas');
      this.elCanvas = canvas;
      this.elZone = document.getElementById('hud-zone-name');
      this.elCitySelect = document.getElementById('hud-city-select');
      this.elBtnCityPrev = document.getElementById('btn-city-prev');
      this.elBtnCityNext = document.getElementById('btn-city-next');
      this.elHints = document.getElementById('hud-hints');
      this.elTooltip = document.getElementById('landmark-tooltip');
      this.elBtnZoom = document.getElementById('btn-zoom');
      this.elBtnGuide = document.getElementById('btn-guide');
      this.elBtnHideUI = document.getElementById('btn-hide-ui');
      this.elViewport = document.getElementById('game-shell');

      const cfg = getConfig();
      this._lastZoneText = '';
      this._lastHoverLandmark = null;
      this._lastHoverPctX = -1;
      this._lastHoverPctY = -1;
      this._requestedWorldId = null;
      this.hoveredLandmark = null;
      if (this.elTooltip) this.elTooltip.classList.add('hidden');
      if (this.elCanvas) this.elCanvas.classList.remove('is-hover-landmark');
      if (this.elHints) this.elHints.classList.toggle('hidden', !this.guideVisible);

      SpriteAtlas.init();
      MapBackdrop.init(this._devMode ? this.devMaxPass : 0);
      EntityPool.init();
      Camera.init(EntityPool.player);
      Renderer.init(canvas);

      this._preparedEffects = (
        PixelCity.EffectsKit &&
        typeof PixelCity.EffectsKit.prepare === 'function' &&
        cfg.effects
      ) ? PixelCity.EffectsKit.prepare(cfg.effects) : null;

      if (!this._eventsBound) {
        DialogueSystem.init();
        InputManager.init(canvas);
        this._bindActions();
        this._eventsBound = true;
      } else {
        DialogueSystem.close();
      }

      this._syncCitySelector();
      this._syncButtons();
      this._syncHUD();

      if (!this._boundLoop) {
        this._boundLoop = (t) => this.loop(t);
      }
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this._boundLoop);
    },

    _focusCanvas() {
      if (this.elCanvas && typeof this.elCanvas.focus === 'function') {
        try { this.elCanvas.focus({ preventScroll: true }); } catch (err) { this.elCanvas.focus(); }
      }
    },

    _switchCity(nextId) {
      const isKnown = !!(nextId && (PixelCity.Worlds[nextId] || _findManifestEntry(nextId)));
      if (!isKnown || (PixelCity.activeWorld && PixelCity.activeWorld.id === nextId && !this._requestedWorldId)) {
        return;
      }
      this._requestedWorldId = nextId;
      if (this.elCitySelect) this.elCitySelect.value = nextId;
      PixelCity.switchWorld(nextId).catch((err) => {
        console.error('[PixelCity] Failed to switch city:', err);
        this._requestedWorldId = null;
        if (PixelCity.activeWorld && this.elCitySelect) {
          this.elCitySelect.value = PixelCity.activeWorld.id;
        }
      });
    },

    _stepCity(delta) {
      const catalogIds = _collectCatalogIds();
      if (catalogIds.length <= 1) return;
      const currentId = this._requestedWorldId || (PixelCity.activeWorld && PixelCity.activeWorld.id) || catalogIds[0];
      let idx = catalogIds.indexOf(currentId);
      if (idx < 0) idx = 0;
      const nextIdx = (idx + delta + catalogIds.length) % catalogIds.length;
      SoundEngine.unlock();
      SoundEngine.click();
      this._switchCity(catalogIds[nextIdx]);
    },

    _findLandmarkAt(mx, my) {
      if (!DialogueSystem.active && this.nearbyLandmark && EntityPool.player) {
        const scale = PixelCity.EntityFactory ? PixelCity.EntityFactory.getPerspectiveScale(EntityPool.player.y) : 1;
        const bx = EntityPool.player.x;
        const by = EntityPool.player.y - 24 * scale - 9;
        if (MathUtils.distSq(mx, my, bx, by) <= 24 * 24) {
          return this.nearbyLandmark;
        }
      }
      const lms = getConfig().landmarks || [];
      let best = null;
      let bestDistSq = Infinity;
      for (let i = 0; i < lms.length; i++) {
        const lm = lms[i];
        const hitR = Math.max(22, Math.min(40, (lm.radius || 32) * 0.75));
        const dSq = MathUtils.distSq(mx, my, lm.x, lm.y);
        if (dSq <= hitR * hitR && dSq < bestDistSq) {
          best = lm;
          bestDistSq = dSq;
        }
      }
      return best;
    },

    _handleCanvasClick(mx, my) {
      if (this._devMode && Renderer.debugMode) {
        console.log('[Calibration] Clicked map coord: [' + mx + ', ' + my + ']');
      }
      if (DialogueSystem.active) {
        DialogueSystem.advance();
        return;
      }
      const player = EntityPool.player;
      if (!player) return;

      const lm = this._findLandmarkAt(mx, my);
      if (lm) {
        const triggerR = (lm.radius || 32) + 8;
        if (MathUtils.distSq(player.x, player.y, lm.x, lm.y) <= triggerR * triggerR) {
          player.clearNav();
          player.dir = PixelCity.EntityFactory.pickFacing(lm.x - player.x, lm.y - player.y, player.dir);
          DialogueSystem.open(lm);
        } else {
          const pt = MathUtils._vecB;
          CollisionSystem.findNearestWalkable(lm.x, lm.y, player.x, player.y, pt);
          player.setNavTarget(pt.x, pt.y, lm);
          SoundEngine.click();
        }
        return;
      }

      const pt = MathUtils._vecB;
      CollisionSystem.findNearestWalkable(mx, my, player.x, player.y, pt);
      player.setNavTarget(pt.x, pt.y, null);
      SoundEngine.click();
    },

    _updateHover() {
      const canHover = InputManager.mouseInside && !DialogueSystem.active && !this.uiHidden;
      const next = canHover ? this._findLandmarkAt(InputManager.mouseMapX, InputManager.mouseMapY) : null;
      this.hoveredLandmark = next;

      if (next !== this._lastHoverLandmark) {
        this._lastHoverLandmark = next;
        if (this.elCanvas) this.elCanvas.classList.toggle('is-hover-landmark', !!next);
        if (this.elTooltip) {
          if (next) {
            this.elTooltip.textContent = next.name;
            this.elTooltip.classList.remove('hidden');
          } else {
            this.elTooltip.classList.add('hidden');
            this._lastHoverPctX = -1;
            this._lastHoverPctY = -1;
          }
        }
      }

      if (next && this.elTooltip) {
        const pctX = MathUtils.clamp(Math.round(((next.x - Camera.x) / Camera.viewW) * 1000) / 10, 8, 92);
        const pctY = MathUtils.clamp(Math.round(((next.y - 12 - Camera.y) / Camera.viewH) * 1000) / 10, 10, 95);
        if (pctX !== this._lastHoverPctX || pctY !== this._lastHoverPctY) {
          this._lastHoverPctX = pctX;
          this._lastHoverPctY = pctY;
          this.elTooltip.style.left = pctX + '%';
          this.elTooltip.style.top = pctY + '%';
        }
      }
    },

    _bindActions() {
      const handleInteract = () => {
        if (DialogueSystem.active) {
          DialogueSystem.advance();
        } else if (this.nearbyLandmark) {
          DialogueSystem.open(this.nearbyLandmark);
        }
      };

      const handleZoomCycle = () => {
        Camera.cycleZoom();
        if (EntityPool.player) Camera.snapTo(EntityPool.player.x, EntityPool.player.y);
        SoundEngine.click();
        this._syncButtons();
        this._updateHover();
      };

      const handleZoomStep = (delta) => {
        Camera.stepZoom(delta);
        if (EntityPool.player) Camera.snapTo(EntityPool.player.x, EntityPool.player.y);
        SoundEngine.click();
        this._syncButtons();
        this._updateHover();
      };

      const handleGuide = () => {
        this.guideVisible = !this.guideVisible;
        if (this.elHints) this.elHints.classList.toggle('hidden', !this.guideVisible);
        SoundEngine.click();
        this._syncButtons();
      };

      const handleHideUI = () => {
        this.uiHidden = !this.uiHidden;
        this.elViewport.classList.toggle('ui-hidden', this.uiHidden);
        this.elBtnHideUI.textContent = this.uiHidden ? 'SHOW' : 'HIDE';
        SoundEngine.click();
      };

      InputManager.onInteract = handleInteract;
      InputManager.onZoomToggle = handleZoomCycle;
      InputManager.onZoomStep = handleZoomStep;
      InputManager.onHideUIToggle = handleHideUI;
      InputManager.onCanvasClick = (mx, my) => this._handleCanvasClick(mx, my);

      // Keep debug & pass/ref inspection strictly isolated behind ?dev=1 query parameter
      if (this._devMode) {
        InputManager.onDebugToggle = () => {
          Renderer.debugMode = !Renderer.debugMode;
          SoundEngine.click();
        };
        InputManager.onDevPassKey = (passNum) => {
          this.devMaxPass = passNum;
          MapBackdrop.renderProceduralMap(this.devMaxPass);
          SoundEngine.click();
          console.log('[Dev] Backdrop maxPass = ' + (passNum > 0 ? passNum : 'ALL'));
        };
        InputManager.onDevRefToggle = () => {
          if (!Renderer.devRefImage) return;
          Renderer.devRefVisible = !Renderer.devRefVisible;
          SoundEngine.click();
        };
        InputManager.onDevRefAlpha = (delta) => {
          if (!Renderer.devRefImage) return;
          Renderer.devRefAlpha = MathUtils.clamp(
            Math.round((Renderer.devRefAlpha + delta) * 10) / 10,
            0,
            1
          );
          SoundEngine.click();
        };
      }

      if (this.elBtnZoom) {
        this.elBtnZoom.addEventListener('click', () => {
          SoundEngine.unlock();
          handleZoomCycle();
          this.elBtnZoom.blur();
          this._focusCanvas();
        });
      }
      if (this.elBtnGuide) {
        this.elBtnGuide.addEventListener('click', () => {
          SoundEngine.unlock();
          handleGuide();
          this.elBtnGuide.blur();
          this._focusCanvas();
        });
      }
      if (this.elBtnHideUI) {
        this.elBtnHideUI.addEventListener('click', () => {
          SoundEngine.unlock();
          handleHideUI();
          this.elBtnHideUI.blur();
          this._focusCanvas();
        });
      }
      if (this.elBtnCityPrev) {
        this.elBtnCityPrev.addEventListener('click', () => {
          this._stepCity(-1);
          this.elBtnCityPrev.blur();
          this._focusCanvas();
        });
      }
      if (this.elBtnCityNext) {
        this.elBtnCityNext.addEventListener('click', () => {
          this._stepCity(1);
          this.elBtnCityNext.blur();
          this._focusCanvas();
        });
      }
      if (this.elCitySelect) {
        this.elCitySelect.addEventListener('change', (e) => {
          const nextId = e.target.value;
          SoundEngine.unlock();
          SoundEngine.click();
          this._switchCity(nextId);
          this.elCitySelect.blur();
          this._focusCanvas();
        });
      }
    },

    _syncCitySelector() {
      if (!this.elCitySelect) return;
      const catalogIds = _collectCatalogIds();
      this.elCitySelect.innerHTML = '';
      for (let i = 0; i < catalogIds.length; i++) {
        const id = catalogIds[i];
        const pack = PixelCity.Worlds[id];
        const manifestEntry = _findManifestEntry(id);
        const name = (pack && pack.name) || (manifestEntry && manifestEntry.name) || id;
        const country = (pack && pack.country) || (manifestEntry && manifestEntry.country) || '';
        const label = country ? (name + ', ' + country) : name;
        const opt = document.createElement('option');
        opt.value = id;
        opt.textContent = String(label).toUpperCase();
        this.elCitySelect.appendChild(opt);
      }
      if (PixelCity.activeWorld) {
        this.elCitySelect.value = PixelCity.activeWorld.id;
      }
      const isSingle = catalogIds.length <= 1;
      this.elCitySelect.disabled = isSingle;
      this.elCitySelect.classList.toggle('is-single', isSingle);
      if (this.elBtnCityPrev) this.elBtnCityPrev.disabled = isSingle;
      if (this.elBtnCityNext) this.elBtnCityNext.disabled = isSingle;
    },

    _syncButtons() {
      if (this.elBtnGuide) {
        this.elBtnGuide.classList.toggle('is-active', this.guideVisible);
      }
      if (this.elBtnZoom) {
        this.elBtnZoom.textContent = 'ZOOM ' + Camera.zoom + 'X';
        this.elBtnZoom.classList.toggle('is-active', Camera.zoom > 1);
      }
    },

    _findNearbyLandmark() {
      if (!EntityPool.player) return null;
      const px = EntityPool.player.x;
      const py = EntityPool.player.y;
      const lms = getConfig().landmarks || [];
      let best = null;
      let bestDistSq = Infinity;
      for (let i = 0; i < lms.length; i++) {
        const l = lms[i];
        const dSq = MathUtils.distSq(px, py, l.x, l.y);
        if (dSq <= l.radius * l.radius && dSq < bestDistSq) {
          best = l;
          bestDistSq = dSq;
        }
      }
      return best;
    },

    _syncHUD() {
      if (!this.elZone || !EntityPool.player) return;
      const zone = CollisionSystem.getZoneName(EntityPool.player.x, EntityPool.player.y);
      if (zone !== this._lastZoneText) {
        this._lastZoneText = zone;
        this.elZone.textContent = zone;
      }
    },

    loop(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
      this.lastTime = now;
      this.elapsed += dt;

      EntityPool.updateAll(dt, this.elapsed);
      if (EntityPool.player) {
        Camera.follow(EntityPool.player.x, EntityPool.player.y, dt);
      }
      DialogueSystem.update(dt);
      this.nearbyLandmark = this._findNearbyLandmark();
      this._updateHover();
      this._syncHUD();

      Renderer.render(this.elapsed, this.nearbyLandmark);

      this.rafId = requestAnimationFrame(this._boundLoop);
    }
  };

  const _appliedThemeKeys = [];
  function applyWorldTheme(theme) {
    const rootStyle = document.documentElement.style;
    for (let i = 0; i < _appliedThemeKeys.length; i++) {
      rootStyle.removeProperty(_appliedThemeKeys[i]);
    }
    _appliedThemeKeys.length = 0;
    if (theme && typeof theme === 'object') {
      const keys = Object.keys(theme);
      for (let i = 0; i < keys.length; i++) {
        rootStyle.setProperty(keys[i], theme[keys[i]]);
        _appliedThemeKeys.push(keys[i]);
      }
    }
  }

  const _loadedScripts = Object.create(null);
  const _loadingWorlds = Object.create(null);
  let _switchToken = 0;

  function _loadScript(src) {
    if (_loadedScripts[src]) {
      return _loadedScripts[src];
    }
    const promise = new Promise(function (resolve, reject) {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = function () { resolve(src); };
      script.onerror = function () {
        delete _loadedScripts[src];
        reject(new Error('Failed to load world script: ' + src));
      };
      (document.body || document.head).appendChild(script);
    });
    _loadedScripts[src] = promise;
    return promise;
  }

  function _activateLoadedWorld(pack) {
    if (Game.rafId) {
      cancelAnimationFrame(Game.rafId);
      Game.rafId = 0;
    }
    SpriteAtlas.disposeWorld();
    EntityPool.dispose();
    Game._preparedEffects = null;

    PixelCity.activeWorld = pack;
    applyWorldTheme(pack.theme);
    const cityLabel = pack.name || pack.title || pack.id;
    document.title = cityLabel ? ('Pixel City — ' + cityLabel) : 'Pixel City';
    Game.init();
    return pack;
  }

  PixelCity.MapBackdrop = MapBackdrop;
  PixelCity.Renderer = Renderer;
  PixelCity.Game = Game;

  // Lazy-load a world pack from PixelCity.Manifest on demand (deduped)
  PixelCity.loadWorld = function (worldId) {
    if (PixelCity.Worlds[worldId]) {
      return Promise.resolve(PixelCity.Worlds[worldId]);
    }
    if (_loadingWorlds[worldId]) {
      return _loadingWorlds[worldId];
    }
    const entry = _findManifestEntry(worldId);
    if (!entry || !Array.isArray(entry.scripts) || entry.scripts.length === 0) {
      return Promise.reject(new Error('Unknown PixelCity world pack: ' + worldId));
    }

    let chain = Promise.resolve();
    for (let i = 0; i < entry.scripts.length; i++) {
      const src = entry.scripts[i];
      chain = chain.then(function () {
        return _loadScript(src);
      });
    }

    const loadPromise = chain.then(function () {
      delete _loadingWorlds[worldId];
      const pack = PixelCity.Worlds[worldId];
      if (!pack) {
        throw new Error('World scripts loaded but pack not registered: ' + worldId);
      }
      return pack;
    }, function (err) {
      delete _loadingWorlds[worldId];
      throw err;
    });

    _loadingWorlds[worldId] = loadPromise;
    return loadPromise;
  };

  // Boot synchronously if loaded, otherwise lazy-load via switchWorld
  PixelCity.boot = function (worldId) {
    const pack = PixelCity.Worlds[worldId];
    if (!pack) {
      return PixelCity.switchWorld(worldId);
    }
    return _activateLoadedWorld(pack);
  };

  // Dispose active world cleanly, lazy-load target world if needed, and boot it
  PixelCity.switchWorld = function (worldId) {
    const token = ++_switchToken;
    return PixelCity.loadWorld(worldId).then(function (pack) {
      if (token !== _switchToken) return pack;
      return _activateLoadedWorld(pack);
    });
  };

  // Centralized bootstrap: boots ?city=<id> or the first manifest/registered world pack
  window.addEventListener('load', function () {
    const catalogIds = _collectCatalogIds();
    if (catalogIds.length === 0) return;

    const match = window.location.search.match(/(?:^|[?&])city=([a-z0-9_-]+)/i);
    let requested = catalogIds[0];
    if (match) {
      const candidate = match[1].toLowerCase();
      for (let i = 0; i < catalogIds.length; i++) {
        if (catalogIds[i].toLowerCase() === candidate) {
          requested = catalogIds[i];
          break;
        }
      }
    }

    PixelCity.switchWorld(requested).catch(function (err) {
      console.error('[PixelCity] Failed to boot initial world "' + requested + '":', err);
    });
  });
})(window);

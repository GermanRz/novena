/**
 * Novena de Aguinaldos — Motor de aplicación, navegación y escenario multimedia inteligente.
 * Vanilla JS ES6+, 100 % offline, preparado para control remoto en Fase 2 vía `window.NovenaApp`
 * y el evento `novena:statechange`.
 */
(function (global, doc) {
  'use strict';

  const DATA = global.NOVENA_DATA;
  if (!DATA) {
    console.error('[NovenaApp] No se encontró window.NOVENA_DATA.');
    return;
  }

  const STORAGE_FONT_KEY = 'novena_font_size';
  const STORAGE_FIT_KEY = 'novena_image_fit';
  const STORAGE_MEDIA_KEY = 'novena_media_mode';
  const STORAGE_VERSION_KEY = 'novena_text_version';
  const MIN_FONT_SIZE = 1;
  const MAX_FONT_SIZE = 5;
  const DEFAULT_FONT_SIZE = 3;
  const DEFAULT_IMAGE_FIT = 'contain';
  const DEFAULT_MEDIA_MODE = DATA.mediaPriority === 'video-first' ? 'video-first' : 'image-first';
  const DEFAULT_TEXT_VERSION = DATA.defaultTextVersion === 'clasica' ? 'clasica' : 'biblica';
  const compactMediaQuery = global.matchMedia
    ? global.matchMedia('(max-width: 760px), (max-height: 520px) and (orientation: landscape)')
    : null;

  function isCompactDevice() {
    return Boolean(compactMediaQuery && compactMediaQuery.matches);
  }

  /* ========================================================================
     1. PLACEHOLDER ARTÍSTICO SVG PAPERCUT (SI NO EXISTE VIDEO NI IMAGEN)
     ======================================================================== */
  const THEME_PALETTES = {
    star: {
      skyTop: '#071320',
      skyMid: '#0F253A',
      skyBot: '#1A3650',
      hillBack: '#12293D',
      hillMid: '#0C1E2E',
      hillFront: '#071420',
      starX: 480,
      starY: 250
    },
    dawn: {
      skyTop: '#0A1626',
      skyMid: '#152B42',
      skyBot: '#243C54',
      hillBack: '#162C42',
      hillMid: '#0F2031',
      hillFront: '#081421',
      starX: 460,
      starY: 225
    },
    mary: {
      skyTop: '#081526',
      skyMid: '#122A46',
      skyBot: '#1B3A5C',
      hillBack: '#132B45',
      hillMid: '#0D2034',
      hillFront: '#071422',
      starX: 500,
      starY: 240
    },
    joseph: {
      skyTop: '#0A1420',
      skyMid: '#15273A',
      skyBot: '#213548',
      hillBack: '#152638',
      hillMid: '#0E1C2B',
      hillFront: '#08121D',
      starX: 455,
      starY: 260
    },
    journey: {
      skyTop: '#081421',
      skyMid: '#13273D',
      skyBot: '#1F3952',
      hillBack: '#14293F',
      hillMid: '#0D1E30',
      hillFront: '#071320',
      starX: 520,
      starY: 230
    },
    joy: {
      skyTop: '#091627',
      skyMid: '#152E47',
      skyBot: '#25425C',
      hillBack: '#172E44',
      hillMid: '#102234',
      hillFront: '#081523',
      starX: 480,
      starY: 215
    },
    manger: {
      skyTop: '#081320',
      skyMid: '#12263A',
      skyBot: '#233648',
      hillBack: '#16293B',
      hillMid: '#0E1E2E',
      hillFront: '#07131E',
      starX: 480,
      starY: 245
    }
  };

  function createPlaceholderSvg(themeName, uid) {
    const p = THEME_PALETTES[themeName] || THEME_PALETTES.star;
    const gradSky = 'sky_' + uid;
    const gradHalo = 'halo_' + uid;
    const sx = p.starX;
    const sy = p.starY;

    return [
      '<svg class="stage-placeholder" viewBox="0 0 960 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
      '  <defs>',
      '    <linearGradient id="' + gradSky + '" x1="0%" y1="0%" x2="0%" y2="100%">',
      '      <stop offset="0%" stop-color="' + p.skyTop + '" />',
      '      <stop offset="56%" stop-color="' + p.skyMid + '" />',
      '      <stop offset="100%" stop-color="' + p.skyBot + '" />',
      '    </linearGradient>',
      '    <radialGradient id="' + gradHalo + '" cx="50%" cy="50%" r="50%">',
      '      <stop offset="0%" stop-color="#EAD086" stop-opacity="0.34" />',
      '      <stop offset="42%" stop-color="#D9B96E" stop-opacity="0.11" />',
      '      <stop offset="100%" stop-color="#0F2334" stop-opacity="0" />',
      '    </radialGradient>',
      '  </defs>',
      '  <rect width="960" height="1080" fill="url(#' + gradSky + ')" />',
      '  <circle class="star-halo" cx="' + sx + '" cy="' + sy + '" r="280" fill="url(#' + gradHalo + ')" />',
      '  <circle cx="' + sx + '" cy="' + sy + '" r="145" fill="none" stroke="#D9B96E" stroke-width="1" stroke-dasharray="3 9" opacity="0.28" />',
      '  <g fill="#EAD086">',
      '    <circle class="twinkle-a" cx="150" cy="140" r="2.2" />',
      '    <circle class="twinkle-b" cx="270" cy="210" r="1.6" />',
      '    <circle class="twinkle-c" cx="345" cy="110" r="2" />',
      '    <circle class="twinkle-a" cx="635" cy="128" r="2.1" />',
      '    <circle class="twinkle-b" cx="760" cy="195" r="1.8" />',
      '    <circle class="twinkle-c" cx="825" cy="310" r="2.2" />',
      '    <circle class="twinkle-a" cx="195" cy="365" r="1.7" />',
      '    <circle class="twinkle-b" cx="705" cy="375" r="1.6" />',
      '    <circle class="twinkle-c" cx="290" cy="460" r="1.5" />',
      '    <circle class="twinkle-a" cx="620" cy="485" r="1.8" />',
      '  </g>',
      '  <!-- Estela vertical sutil de la Estrella de Belén -->',
      '  <polygon points="' + sx + ',' + (sy + 48) + ' ' + (sx - 28) + ',760 ' + (sx + 28) + ',760" fill="#EAD086" opacity="0.065" />',
      '  <!-- Estrella clásica de 8 puntas animada suavemente -->',
      '  <g transform="translate(' + sx + ' ' + sy + ')">',
      '    <g class="star-core">',
      '      <polygon points="0,-54 11,-11 54,0 11,11 0,54 -11,11 -54,0 -11,-11" fill="#D9B96E" opacity="0.72" transform="rotate(45)" />',
      '      <polygon points="0,-96 13,-13 96,0 13,13 0,96 -13,13 -96,0 -13,-13" fill="#EAD086" />',
      '      <polygon points="0,-20 6,-6 20,0 6,6 0,20 -6,6 -20,0 -6,-6" fill="#0F2334" />',
      '      <circle cx="0" cy="0" r="5" fill="#F7F0E2" />',
      '    </g>',
      '  </g>',
      '  <!-- Capas papercut de las colinas de Belén -->',
      '  <path d="M0,715 Q210,640 430,695 T960,675 L960,1080 L0,1080 Z" fill="' + p.hillBack + '" />',
      '  <path d="M0,715 Q210,640 430,695 T960,675" fill="none" stroke="#D9B96E" stroke-width="1" opacity="0.24" />',
      '  <!-- Silueta arquitectónica discreta de Belén en la colina media -->',
      '  <g fill="' + p.hillMid + '">',
      '    <path d="M0,805 Q260,735 510,790 T960,770 L960,1080 L0,1080 Z" />',
      '    <rect x="415" y="726" width="54" height="58" />',
      '    <path d="M422,726 A20,20 0 0 1 462,726 Z" />',
      '    <rect x="476" y="738" width="44" height="46" />',
      '    <rect x="374" y="742" width="36" height="40" />',
      '    <rect x="526" y="748" width="32" height="36" />',
      '  </g>',
      '  <!-- Ventanas cálidas diminutas -->',
      '  <g fill="#EAD086" opacity="0.52">',
      '    <rect x="438" y="742" width="6" height="9" rx="3" />',
      '    <rect x="494" y="752" width="5" height="8" rx="2.5" />',
      '    <rect x="389" y="756" width="5" height="7" rx="2" />',
      '  </g>',
      '  <!-- Colina frontal en primer plano -->',
      '  <path d="M0,900 Q310,842 610,910 T960,885 L960,1080 L0,1080 Z" fill="' + p.hillFront + '" />',
      '  <path d="M0,900 Q310,842 610,910 T960,885" fill="none" stroke="#D9B96E" stroke-width="1" opacity="0.2" />',
      '</svg>'
    ].join('\n');
  }

  /* ========================================================================
     2. MOTOR MULTIMEDIA INTELIGENTE CON CONTINUIDAD Y CROSSFADE
     ======================================================================== */
  function createStageController(layerA, layerB) {
    const layers = [layerA, layerB];
    let activeLayerIdx = 0;
    let activeMediaKey = null;
    let activeResolvedSrc = null;
    let loadToken = 0;
    let svgCounter = 0;
    const failedUrls = new Set();
    const prefetchedUrls = new Set();

    function getSceneDef(key) {
      if (DATA.media[key]) {
        return DATA.media[key];
      }
      // Soporte automático para estrofas individuales de Gozos (ej. 'gozo-1' .. 'gozo-12')
      if (typeof key === 'string' && /^gozo-\d+$/.test(key)) {
        return {
          video: 'assets/video/' + key + '.mp4',
          image: 'assets/img/' + key + '.jpg',
          fallbackKey: 'gozos',
          label: 'Los Gozos',
          theme: 'joy'
        };
      }
      return DATA.media.portada;
    }

    function tryLoadVideo(src, timeoutMs) {
      return new Promise(function (resolve, reject) {
        if (!src || failedUrls.has(src)) {
          reject(new Error('video-skipped'));
          return;
        }

        const video = doc.createElement('video');
        video.className = 'stage-media';
        video.autoplay = true;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.controls = false;
        video.disablePictureInPicture = true;
        video.preload = 'auto';
        video.setAttribute('muted', '');
        video.setAttribute('playsinline', '');
        video.setAttribute('autoplay', '');
        video.setAttribute('loop', '');
        video.setAttribute('disablepictureinpicture', '');

        let settled = false;
        const limit = typeof timeoutMs === 'number' ? timeoutMs : 15000;
        const timer = setTimeout(function () {
          // No agregamos timeouts a failedUrls para permitir reintentos si la red se estabiliza
          abort('video-timeout', false);
        }, limit);

        function cleanupListeners() {
          clearTimeout(timer);
          video.removeEventListener('loadeddata', succeed);
          video.removeEventListener('canplay', succeed);
          video.removeEventListener('error', onError);
        }

        function succeed() {
          if (settled) return;
          settled = true;
          cleanupListeners();
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(function () {
              // Autoplay silenciado tolerado aunque el navegador difiera el inicio
            });
          }
          resolve(video);
        }

        function abort(reason, markFailed) {
          if (settled) return;
          settled = true;
          cleanupListeners();
          if (markFailed) {
            failedUrls.add(src);
          }
          video.pause();
          video.removeAttribute('src');
          try { video.load(); } catch (_) { /* noop */ }
          reject(new Error(reason));
        }

        function onError() {
          abort('video-failed', true);
        }

        video.addEventListener('loadeddata', succeed);
        video.addEventListener('canplay', succeed);
        video.addEventListener('error', onError);
        video.src = src;
        try { video.load(); } catch (_) { /* noop */ }
      });
    }

    function tryLoadImage(src) {
      return new Promise(function (resolve, reject) {
        if (!src || failedUrls.has(src)) {
          reject(new Error('image-skipped'));
          return;
        }

        const probe = new Image();
        let settled = false;

        probe.onload = function () {
          if (settled) return;
          settled = true;
          if (probe.naturalWidth > 0) {
            const img = doc.createElement('img');
            img.className = 'stage-media';
            img.src = src;
            img.alt = '';
            img.decoding = 'async';
            resolve(img);
          } else {
            failedUrls.add(src);
            reject(new Error('image-empty'));
          }
        };

        probe.onerror = function () {
          if (settled) return;
          settled = true;
          failedUrls.add(src);
          reject(new Error('image-failed'));
        };

        probe.src = src;
      });
    }

    function getCandidates(raw) {
      return Array.isArray(raw) ? raw : (raw ? [raw] : []);
    }

    function addPrefetchLink(url) {
      if (!url || failedUrls.has(url) || prefetchedUrls.has(url)) return;
      prefetchedUrls.add(url);
      try {
        const link = doc.createElement('link');
        link.rel = 'prefetch';
        link.href = url;
        doc.head.appendChild(link);
      } catch (_) { /* noop */ }
    }

    function prefetchScene(mediaKey) {
      if (!mediaKey || isCompactDevice()) return;
      const scene = getSceneDef(mediaKey);
      const images = getCandidates(scene.image);
      if (images.length > 0) {
        addPrefetchLink(images[0]);
      }
      if (state.mediaMode === 'video-first') {
        const videos = getCandidates(scene.video);
        if (videos.length > 0) {
          addPrefetchLink(videos[0]);
        }
      }
    }

    async function loadDirectVideo(sceneKey) {
      const scene = getSceneDef(sceneKey);
      const candidates = getCandidates(scene.video);
      for (let i = 0; i < candidates.length; i += 1) {
        const src = candidates[i];
        if (!src || failedUrls.has(src)) continue;
        if (src === activeResolvedSrc) {
          return { reuseCurrent: true, src: src, resolvedFrom: sceneKey, type: 'video' };
        }
        try {
          const node = await tryLoadVideo(src, 15000);
          return { node: node, src: src, resolvedFrom: sceneKey, type: 'video' };
        } catch (_) {
          // Probar siguiente alias de video si existe
        }
      }
      return null;
    }

    async function resolveSceneNode(startKey, modeOverride) {
      const visited = new Set();
      let currentKey = startKey || 'portada';
      const primaryScene = getSceneDef(currentKey);
      const mode = modeOverride || state.mediaMode || DEFAULT_MEDIA_MODE;
      const order = mode === 'image-first' ? ['image', 'video'] : ['video', 'image'];

      while (currentKey && !visited.has(currentKey)) {
        visited.add(currentKey);
        const scene = getSceneDef(currentKey);

        for (let i = 0; i < order.length; i += 1) {
          const kind = order[i];
          const candidates = getCandidates(kind === 'video' ? scene.video : scene.image);

          for (let j = 0; j < candidates.length; j += 1) {
            const src = candidates[j];
            if (!src) continue;

            if (src === activeResolvedSrc) {
              return { reuseCurrent: true, src: src, resolvedFrom: currentKey, type: kind };
            }

            try {
              const node = kind === 'video' ? await tryLoadVideo(src, 15000) : await tryLoadImage(src);
              return { node: node, src: src, resolvedFrom: currentKey, type: kind };
            } catch (_) {
              // Probar siguiente alias o tipo de recurso
            }
          }
        }

        currentKey = scene.fallbackKey || null;
      }

      // Respaldo final: placeholder artístico SVG papercut (nunca ícono de imagen rota)
      svgCounter += 1;
      const wrapper = doc.createElement('div');
      wrapper.className = 'stage-media';
      wrapper.innerHTML = createPlaceholderSvg(primaryScene.theme || 'star', svgCounter);
      return { node: wrapper, src: 'svg:' + (primaryScene.theme || 'star'), resolvedFrom: startKey, type: 'svg' };
    }

    function releaseLayer(layer) {
      const oldVideo = layer.querySelector('video');
      if (oldVideo) {
        oldVideo.pause();
        oldVideo.removeAttribute('src');
        try { oldVideo.load(); } catch (_) { /* noop */ }
      }
      layer.innerHTML = '';
    }

    function disposeUnusedResult(result) {
      if (result && result.type === 'video' && result.node) {
        result.node.pause();
        result.node.removeAttribute('src');
        try { result.node.load(); } catch (_) { /* noop */ }
      }
    }

    function mountResult(result, isInitialRender) {
      activeResolvedSrc = result.src;

      if (isInitialRender) {
        const firstLayer = layers[activeLayerIdx];
        releaseLayer(firstLayer);
        firstLayer.appendChild(result.node);
        firstLayer.classList.add('is-active');
        return;
      }

      const prevIdx = activeLayerIdx;
      const nextIdx = activeLayerIdx === 0 ? 1 : 0;
      const prevLayer = layers[prevIdx];
      const nextLayer = layers[nextIdx];

      releaseLayer(nextLayer);
      nextLayer.appendChild(result.node);

      // Forzar reflow para disparar crossfade suave de opacidad
      void nextLayer.offsetWidth;
      nextLayer.classList.add('is-active');
      prevLayer.classList.remove('is-active');
      activeLayerIdx = nextIdx;

      // Liberar memoria del video saliente tras terminar el crossfade
      setTimeout(function () {
        if (activeLayerIdx !== prevIdx) {
          releaseLayer(prevLayer);
        }
      }, 820);
    }

    function show(mediaKey, forceReload) {
      const targetKey = mediaKey || 'portada';

      // En dispositivos pequeños (celulares): modo solo texto, no descargar videos ni imágenes.
      if (isCompactDevice()) {
        loadToken += 1;
        releaseLayer(layers[0]);
        releaseLayer(layers[1]);
        activeMediaKey = null;
        activeResolvedSrc = null;
        return;
      }

      // CONTINUIDAD ESTRICTA: si la diapositiva pertenece a la misma escena,
      // no recargar ni reiniciar el video (salvo cambio explícito de modo video/imagen).
      if (!forceReload && targetKey === activeMediaKey) {
        return;
      }

      const token = ++loadToken;
      const isInitialRender = activeMediaKey === null;
      const mode = state.mediaMode || DEFAULT_MEDIA_MODE;

      // En modo Video: mostrar de inmediato la imagen estática de la escena
      // (cero congelamiento en la escena anterior) y hacer crossfade al video
      // en segundo plano en cuanto termine de cargar.
      if (mode === 'video-first') {
        const targetScene = getSceneDef(targetKey);
        const targetVideos = getCandidates(targetScene.video);
        if (targetVideos.indexOf(activeResolvedSrc) !== -1) {
          activeMediaKey = targetKey;
          return;
        }

        // Paso 1: mostrar imagen estática al instante
        resolveSceneNode(targetKey, 'image-first').then(function (imgResult) {
          if (token !== loadToken) {
            disposeUnusedResult(imgResult);
            return;
          }

          activeMediaKey = targetKey;
          if (!imgResult.reuseCurrent) {
            mountResult(imgResult, isInitialRender);
          }

          // Paso 2: si esta escena tiene video propio, cargarlo en segundo plano
          if (state.mediaMode !== 'video-first') return;
          if (targetVideos.length === 0) return;

          loadDirectVideo(targetKey).then(function (videoResult) {
            if (!videoResult || videoResult.reuseCurrent) return;
            if (token !== loadToken || state.mediaMode !== 'video-first') {
              disposeUnusedResult(videoResult);
              return;
            }
            mountResult(videoResult, false);
          });
        });
        return;
      }

      // En modo Imagen estática: flujo directo sin descargar video
      resolveSceneNode(targetKey, 'image-first').then(function (result) {
        if (token !== loadToken) {
          disposeUnusedResult(result);
          return;
        }

        activeMediaKey = targetKey;

        // Si el respaldo resuelve al mismo video/imagen que ya está activo,
        // mantener la reproducción continua sin reinicios ni parpadeos.
        if (result.reuseCurrent) {
          return;
        }

        mountResult(result, isInitialRender);
      });
    }

    return {
      show: show,
      prefetch: prefetchScene,
      getActiveMediaKey: function () {
        return activeMediaKey;
      }
    };
  }

  /* ========================================================================
     3. ENSAMBLADOR DINÁMICO DE DIAPOSITIVAS (ORDEN TRADICIONAL)
     ======================================================================== */
  function getDiasForVersion(version) {
    if (version === 'biblica' && Array.isArray(DATA.diasBiblica)) {
      return DATA.diasBiblica;
    }
    return DATA.dias;
  }

  function buildDeck(dayParam, versionOverride) {
    const version = versionOverride || state.textVersion || DEFAULT_TEXT_VERSION;
    const diasList = getDiasForVersion(version);
    const isDailyOnly = dayParam === 0 || dayParam === 'diarias';
    const dayObj = isDailyOnly
      ? null
      : diasList.find(function (d) { return d.day === Number(dayParam); });

    if (!isDailyOnly && !dayObj) {
      return null;
    }

    const deckLabel = isDailyOnly
      ? 'Oraciones Diarias'
      : dayObj.shortTitle + ' · ' + dayObj.dateLabel;

    const slides = [];
    const sections = [];

    function addSection(sectionDef) {
      const startIndex = slides.length;
      sectionDef.pages.forEach(function (page, idx) {
        slides.push({
          sectionId: sectionDef.id,
          sectionTitle: sectionDef.title,
          sectionShortTitle: sectionDef.shortTitle || sectionDef.title,
          mediaKey: page.mediaKey || sectionDef.mediaKey,
          kicker: deckLabel + (sectionDef.pages.length > 1 ? ' · ' + (idx + 1) + ' de ' + sectionDef.pages.length : ''),
          title: sectionDef.title,
          text: page.text || '',
          paragraphs: page.paragraphs || null,
          lines: page.lines || null,
          note: page.note || '',
          isGozo: Boolean(sectionDef.isGozo),
          isClosing: Boolean(sectionDef.isClosing)
        });
      });

      sections.push({
        id: sectionDef.id,
        title: sectionDef.title,
        shortTitle: sectionDef.shortTitle || sectionDef.title,
        startIndex: startIndex,
        count: sectionDef.pages.length
      });
    }

    // 1. Oración para todos los días
    addSection(DATA.oracionTodosLosDias);

    // 2. Consideración del Día seleccionado (solo para Días 1 al 9)
    if (dayObj) {
      addSection({
        id: 'consideracion',
        title: dayObj.title,
        shortTitle: 'Consideración',
        mediaKey: dayObj.mediaKey,
        pages: dayObj.pages
      });
    }

    // 3. Oración a la Santísima Virgen
    addSection(DATA.oracionVirgen);

    // 4. Oración a San José
    addSection(DATA.oracionSanJose);

    // 5. Los Gozos (12 estrofas, una por página, coro fijo inferior)
    addSection({
      id: DATA.gozos.id,
      title: DATA.gozos.title,
      shortTitle: DATA.gozos.shortTitle,
      mediaKey: DATA.gozos.mediaKey,
      isGozo: true,
      pages: DATA.gozos.estrofas.map(function (estrofa) {
        return {
          lines: estrofa.lines,
          mediaKey: estrofa.mediaKey || DATA.gozos.mediaKey
        };
      })
    });

    // 6. Oración al Niño Jesús
    addSection(DATA.oracionNinoJesus);

    // 7. Pantalla de cierre
    addSection({
      id: DATA.cierre.id,
      title: isDailyOnly ? 'Fin de las Oraciones Diarias' : 'Fin del ' + dayObj.shortTitle,
      shortTitle: DATA.cierre.shortTitle,
      mediaKey: DATA.cierre.mediaKey,
      isClosing: true,
      pages: [
        {
          text: DATA.cierre.message,
          note: DATA.cierre.note
        }
      ]
    });

    return {
      day: isDailyOnly ? 0 : dayObj.day,
      dayLabel: isDailyOnly ? 'Oraciones Diarias' : dayObj.shortTitle,
      deckLabel: deckLabel,
      slides: slides,
      sections: sections
    };
  }

  /* ========================================================================
     4. CONTROLADOR PRINCIPAL Y ESTADO CENTRALIZADO
     ======================================================================== */
  const els = {
    appShell: doc.getElementById('appShell'),
    readingPanel: doc.getElementById('readingPanel'),
    stageLayerA: doc.getElementById('stageLayerA'),
    stageLayerB: doc.getElementById('stageLayerB'),
    homeView: doc.getElementById('homeView'),
    readerView: doc.getElementById('readerView'),
    daysGrid: doc.getElementById('daysGrid'),
    btnDailyPrayers: doc.getElementById('btnDailyPrayers'),
    btnHome: doc.getElementById('btnHome'),
    btnIndex: doc.getElementById('btnIndex'),
    btnFontDec: doc.getElementById('btnFontDec'),
    btnFontInc: doc.getElementById('btnFontInc'),
    btnTextVersion: doc.getElementById('btnTextVersion'),
    btnMediaMode: doc.getElementById('btnMediaMode'),
    btnImageFit: doc.getElementById('btnImageFit'),
    btnFullscreen: doc.getElementById('btnFullscreen'),
    slideStage: doc.getElementById('slideStage'),
    slideKicker: doc.getElementById('slideKicker'),
    slideTitle: doc.getElementById('slideTitle'),
    slideBody: doc.getElementById('slideBody'),
    slideNote: doc.getElementById('slideNote'),
    closingActions: doc.getElementById('closingActions'),
    btnReturnHome: doc.getElementById('btnReturnHome'),
    gozosChorus: doc.getElementById('gozosChorus'),
    chorusIntro: doc.getElementById('chorusIntro'),
    chorusMain: doc.getElementById('chorusMain'),
    readerFooter: doc.getElementById('readerFooter'),
    btnPrev: doc.getElementById('btnPrev'),
    btnNext: doc.getElementById('btnNext'),
    progressLabel: doc.getElementById('progressLabel'),
    progressTrack: doc.getElementById('progressTrack'),
    progressBarFill: doc.getElementById('progressBarFill'),
    indexDrawer: doc.getElementById('indexDrawer'),
    drawerDayLabel: doc.getElementById('drawerDayLabel'),
    indexList: doc.getElementById('indexList'),
    btnCloseIndex: doc.getElementById('btnCloseIndex'),
    btnDrawerHome: doc.getElementById('btnDrawerHome')
  };

  const stage = createStageController(els.stageLayerA, els.stageLayerB);

  const state = {
    view: 'home',       // 'home' | 'reader'
    day: null,          // null | 0 ('diarias') | 1..9
    deck: null,
    slideIndex: 0,
    fontSize: DEFAULT_FONT_SIZE,
    imageFit: DEFAULT_IMAGE_FIT,
    mediaMode: DEFAULT_MEDIA_MODE,
    textVersion: DEFAULT_TEXT_VERSION,
    indexOpen: false
  };

  let textTransitionTimer = null;
  let controlsAwakeTimer = null;

  function wakeControls() {
    els.readingPanel.classList.add('controls-awake');
    clearTimeout(controlsAwakeTimer);
    controlsAwakeTimer = setTimeout(function () {
      els.readingPanel.classList.remove('controls-awake');
    }, 2600);
  }

  function getStateSnapshot() {
    const currentSlide = state.deck ? state.deck.slides[state.slideIndex] : null;
    return Object.freeze({
      view: state.view,
      day: state.day,
      dayLabel: state.deck ? state.deck.dayLabel : null,
      slideIndex: state.view === 'reader' ? state.slideIndex : -1,
      totalSlides: state.deck ? state.deck.slides.length : 0,
      sectionId: currentSlide ? currentSlide.sectionId : null,
      sectionTitle: currentSlide ? currentSlide.sectionTitle : null,
      mediaKey: currentSlide ? currentSlide.mediaKey : 'portada',
      fontSize: state.fontSize,
      imageFit: state.imageFit,
      mediaMode: state.mediaMode,
      textVersion: state.textVersion,
      indexOpen: state.indexOpen
    });
  }

  function emitStateChange() {
    const detail = getStateSnapshot();
    global.dispatchEvent(new CustomEvent('novena:statechange', { detail: detail }));
  }

  /* -------------------- Persistencia de tamaño de fuente -------------------- */
  function loadSavedFontSize() {
    try {
      const saved = parseInt(global.localStorage.getItem(STORAGE_FONT_KEY), 10);
      if (saved >= MIN_FONT_SIZE && saved <= MAX_FONT_SIZE) {
        return saved;
      }
    } catch (_) {
      // localStorage deshabilitado en modo privado o file:// estricto
    }
    return DEFAULT_FONT_SIZE;
  }

  function setFontSize(level) {
    const clamped = Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, Number(level) || DEFAULT_FONT_SIZE));
    state.fontSize = clamped;
    doc.documentElement.setAttribute('data-font-size', String(clamped));
    els.btnFontDec.disabled = clamped <= MIN_FONT_SIZE;
    els.btnFontInc.disabled = clamped >= MAX_FONT_SIZE;
    try {
      global.localStorage.setItem(STORAGE_FONT_KEY, String(clamped));
    } catch (_) { /* noop */ }
    emitStateChange();
  }

  /* -------------------- Persistencia de encuadre de imagen -------------------- */
  function loadSavedImageFit() {
    try {
      const saved = global.localStorage.getItem(STORAGE_FIT_KEY);
      if (saved === 'contain' || saved === 'cover') {
        return saved;
      }
    } catch (_) { /* noop */ }
    return DEFAULT_IMAGE_FIT;
  }

  function setImageFit(mode) {
    const normalized = mode === 'cover' ? 'cover' : 'contain';
    state.imageFit = normalized;
    doc.documentElement.setAttribute('data-image-fit', normalized);

    if (els.btnImageFit) {
      const label = normalized === 'contain'
        ? 'Imagen: Completa verticalmente (pulsar para ancho completo, tecla I)'
        : 'Imagen: Ancho completo centrada (pulsar para ver completa verticalmente, tecla I)';
      els.btnImageFit.title = label;
      els.btnImageFit.setAttribute('aria-label', label);
      els.btnImageFit.setAttribute('aria-pressed', String(normalized === 'cover'));
    }

    try {
      global.localStorage.setItem(STORAGE_FIT_KEY, normalized);
    } catch (_) { /* noop */ }
    emitStateChange();
  }

  function toggleImageFit() {
    setImageFit(state.imageFit === 'contain' ? 'cover' : 'contain');
  }

  /* -------------------- Persistencia de modo multimedia (Imagen / Video) -------------------- */
  function loadSavedMediaMode() {
    try {
      const saved = global.localStorage.getItem(STORAGE_MEDIA_KEY);
      if (saved === 'image-first' || saved === 'video-first') {
        return saved;
      }
    } catch (_) { /* noop */ }
    return DEFAULT_MEDIA_MODE;
  }

  function setMediaMode(mode, skipReload) {
    const normalized = mode === 'video-first' ? 'video-first' : 'image-first';
    const changed = state.mediaMode !== normalized;
    state.mediaMode = normalized;
    doc.documentElement.setAttribute('data-media-mode', normalized);

    if (els.btnMediaMode) {
      const label = normalized === 'image-first'
        ? 'Medio: Imagen estática (pulsar para video animado, tecla V)'
        : 'Medio: Video animado (pulsar para imagen estática, tecla V)';
      els.btnMediaMode.title = label;
      els.btnMediaMode.setAttribute('aria-label', label);
      els.btnMediaMode.setAttribute('aria-pressed', String(normalized === 'video-first'));
    }

    try {
      global.localStorage.setItem(STORAGE_MEDIA_KEY, normalized);
    } catch (_) { /* noop */ }

    if (!skipReload && changed) {
      const currentSlide = state.deck ? state.deck.slides[state.slideIndex] : null;
      const key = currentSlide ? currentSlide.mediaKey : 'portada';
      stage.show(key, true);
    }

    emitStateChange();
  }

  function toggleMediaMode() {
    setMediaMode(state.mediaMode === 'image-first' ? 'video-first' : 'image-first');
  }

  /* -------------------- Persistencia de versión de texto (Bíblica / Clásica) -------------------- */
  function loadSavedTextVersion() {
    try {
      const saved = global.localStorage.getItem(STORAGE_VERSION_KEY);
      if (saved === 'biblica' || saved === 'clasica') {
        return saved;
      }
    } catch (_) { /* noop */ }
    return DEFAULT_TEXT_VERSION;
  }

  function setTextVersion(version, skipReload) {
    const normalized = version === 'clasica' ? 'clasica' : 'biblica';
    const changed = state.textVersion !== normalized;
    state.textVersion = normalized;
    doc.documentElement.setAttribute('data-text-version', normalized);

    if (els.btnTextVersion) {
      const isBiblica = normalized === 'biblica';
      els.btnTextVersion.textContent = isBiblica ? 'Bíblica' : 'Clásica';
      const label = isBiblica
        ? 'Versión de las consideraciones: Bíblica (pulsar para Clásica, tecla T)'
        : 'Versión de las consideraciones: Clásica (pulsar para Bíblica, tecla T)';
      els.btnTextVersion.title = label;
      els.btnTextVersion.setAttribute('aria-label', label);
      els.btnTextVersion.setAttribute('aria-pressed', String(!isBiblica));
    }

    try {
      global.localStorage.setItem(STORAGE_VERSION_KEY, normalized);
    } catch (_) { /* noop */ }

    if (!skipReload && changed && state.view === 'reader' && state.deck) {
      const currentSlide = state.deck.slides[state.slideIndex];
      const currentSectionId = currentSlide ? currentSlide.sectionId : null;
      const newDeck = buildDeck(state.day, normalized);
      if (newDeck) {
        state.deck = newDeck;
        const matched = currentSectionId
          ? newDeck.sections.find(function (s) { return s.id === currentSectionId; })
          : null;
        state.slideIndex = matched ? matched.startIndex : 0;
        renderCurrentSlide(true);
      }
    }

    emitStateChange();
  }

  function toggleTextVersion() {
    setTextVersion(state.textVersion === 'biblica' ? 'clasica' : 'biblica');
  }

  /* -------------------- Renderizado de portada 3 × 3 -------------------- */
  function renderDaysGrid() {
    const now = new Date();
    const isDecember = now.getMonth() === 11;
    const todayDate = now.getDate();

    const fragment = doc.createDocumentFragment();
    DATA.dias.forEach(function (d) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'day-btn';
      btn.dataset.day = String(d.day);
      btn.setAttribute('aria-label', d.shortTitle + ', ' + d.dateFull);

      if (isDecember && todayDate === 15 + d.day) {
        btn.classList.add('is-today');
      }

      const titleSpan = doc.createElement('span');
      titleSpan.className = 'day-btn-title';
      titleSpan.textContent = d.shortTitle;

      const dateSpan = doc.createElement('span');
      dateSpan.className = 'day-btn-date';
      dateSpan.textContent = d.dateLabel;

      btn.appendChild(titleSpan);
      btn.appendChild(dateSpan);

      btn.addEventListener('click', function () {
        selectDay(d.day);
      });

      fragment.appendChild(btn);
    });

    els.daysGrid.innerHTML = '';
    els.daysGrid.appendChild(fragment);
  }

  /* -------------------- Renderizado del Cajón de Índice -------------------- */
  function renderIndexDrawer() {
    if (!state.deck) return;

    const currentSlide = state.deck.slides[state.slideIndex];
    els.drawerDayLabel.textContent = state.deck.deckLabel;
    els.indexList.innerHTML = '';

    const fragment = doc.createDocumentFragment();
    state.deck.sections.forEach(function (sec) {
      const item = doc.createElement('button');
      item.type = 'button';
      item.className = 'drawer-item';
      if (currentSlide && currentSlide.sectionId === sec.id) {
        item.classList.add('is-current');
      }

      const titleSpan = doc.createElement('span');
      titleSpan.className = 'drawer-item-title';
      titleSpan.textContent = sec.title;

      const metaSpan = doc.createElement('span');
      metaSpan.className = 'drawer-item-meta';
      metaSpan.textContent = 'Pág. ' + (sec.startIndex + 1);

      item.appendChild(titleSpan);
      item.appendChild(metaSpan);

      item.addEventListener('click', function () {
        toggleIndex(false);
        goToSlide(sec.startIndex);
      });

      fragment.appendChild(item);
    });

    els.indexList.appendChild(fragment);
  }

  function toggleIndex(forceState) {
    if (state.view !== 'reader') return;
    const nextOpen = typeof forceState === 'boolean' ? forceState : !state.indexOpen;
    if (nextOpen === state.indexOpen) return;

    state.indexOpen = nextOpen;
    els.indexDrawer.hidden = !nextOpen;
    els.btnIndex.setAttribute('aria-expanded', String(nextOpen));

    if (nextOpen) {
      renderIndexDrawer();
    }
    emitStateChange();
  }

  /* -------------------- Renderizado de diapositiva actual -------------------- */
  function applySlideContent(slide, index, total) {
    els.slideKicker.textContent = slide.kicker;
    els.slideTitle.textContent = slide.title;

    els.slideBody.innerHTML = '';
    const isVerse = Boolean(slide.lines && slide.lines.length);
    const isClosing = Boolean(slide.isClosing);
    const isProse = !isVerse && !isClosing;

    els.slideBody.classList.toggle('is-verse', isVerse);
    els.slideBody.classList.toggle('is-closing', isClosing);
    els.slideBody.classList.toggle('is-prose', isProse);

    if (isVerse) {
      const p = doc.createElement('p');
      slide.lines.forEach(function (line) {
        const span = doc.createElement('span');
        span.className = 'verse-line';
        span.textContent = line;
        p.appendChild(span);
      });
      els.slideBody.appendChild(p);
    } else if (slide.paragraphs && slide.paragraphs.length) {
      slide.paragraphs.forEach(function (paraText) {
        const p = doc.createElement('p');
        p.textContent = paraText;
        els.slideBody.appendChild(p);
      });
    } else {
      const chunks = String(slide.text || '').split(/\n{2,}/);
      chunks.forEach(function (chunk) {
        const p = doc.createElement('p');
        p.textContent = chunk;
        els.slideBody.appendChild(p);
      });
    }

    if (slide.note) {
      els.slideNote.textContent = slide.note;
      els.slideNote.hidden = false;
    } else {
      els.slideNote.textContent = '';
      els.slideNote.hidden = true;
    }

    els.closingActions.hidden = !slide.isClosing;

    // Coro fijo en la parte inferior durante todas las estrofas de Los Gozos
    if (slide.isGozo) {
      els.chorusIntro.textContent = DATA.gozos.coroIntro;
      els.chorusMain.textContent = DATA.gozos.coro;
      els.gozosChorus.hidden = false;
    } else {
      els.gozosChorus.hidden = true;
    }

    // Restablecer scroll interno de emergencia si el usuario usó fuente A+ máxima
    els.slideStage.scrollTop = 0;

    // Indicador de progreso y línea fina dorada
    els.progressLabel.textContent =
      state.deck.dayLabel + ' · ' + slide.sectionShortTitle + ' · ' + (index + 1) + ' / ' + total;

    const pct = total > 1 ? ((index + 1) / total) * 100 : 100;
    els.progressBarFill.style.width = pct.toFixed(2) + '%';

    els.btnPrev.disabled = index <= 0;
    els.btnNext.disabled = index >= total - 1;
  }

  function renderCurrentSlide(animateText) {
    if (!state.deck) return;
    const total = state.deck.slides.length;
    const slide = state.deck.slides[state.slideIndex];
    if (!slide) return;

    // Actualizar escenario visual izquierdo (solo hace crossfade si cambia mediaKey)
    stage.show(slide.mediaKey);

    clearTimeout(textTransitionTimer);

    if (animateText) {
      els.slideStage.classList.add('is-transitioning');
      textTransitionTimer = setTimeout(function () {
        applySlideContent(slide, state.slideIndex, total);
        requestAnimationFrame(function () {
          els.slideStage.classList.remove('is-transitioning');
        });
      }, 145);
    } else {
      els.slideStage.classList.remove('is-transitioning');
      applySlideContent(slide, state.slideIndex, total);
    }

    if (state.indexOpen) {
      renderIndexDrawer();
    }

    // Precargar en segundo plano la siguiente sección distinta mientras se lee la actual
    for (let i = state.slideIndex + 1; i < total; i += 1) {
      const nextKey = state.deck.slides[i].mediaKey;
      if (nextKey && nextKey !== slide.mediaKey) {
        stage.prefetch(nextKey);
        break;
      }
    }
  }

  /* -------------------- Acciones de navegación públicas -------------------- */
  function goHome() {
    clearTimeout(textTransitionTimer);
    state.view = 'home';
    state.day = null;
    state.deck = null;
    state.slideIndex = 0;
    state.indexOpen = false;

    els.appShell.setAttribute('data-view', 'home');
    els.homeView.hidden = false;
    els.readerView.hidden = true;
    els.readerFooter.hidden = true;
    els.progressTrack.hidden = true;
    els.btnHome.hidden = true;
    els.btnIndex.hidden = true;
    els.indexDrawer.hidden = true;
    els.btnIndex.setAttribute('aria-expanded', 'false');

    stage.show('portada');
    stage.prefetch('todos-los-dias');
    emitStateChange();
  }

  function selectDay(day) {
    const deck = buildDeck(day);
    if (!deck) return;

    state.view = 'reader';
    state.day = deck.day;
    state.deck = deck;
    state.slideIndex = 0;
    state.indexOpen = false;

    els.appShell.setAttribute('data-view', 'reader');
    els.homeView.hidden = true;
    els.readerView.hidden = false;
    els.readerFooter.hidden = false;
    els.progressTrack.hidden = false;
    els.btnHome.hidden = false;
    els.btnIndex.hidden = false;
    els.indexDrawer.hidden = true;
    els.btnIndex.setAttribute('aria-expanded', 'false');

    renderCurrentSlide(false);
    emitStateChange();
  }

  function goToSlide(index) {
    if (state.view !== 'reader' || !state.deck) return;
    const total = state.deck.slides.length;
    const target = Math.max(0, Math.min(total - 1, Number(index)));
    if (target === state.slideIndex) return;

    state.slideIndex = target;
    renderCurrentSlide(true);
    emitStateChange();
  }

  function goToSection(sectionId) {
    if (state.view !== 'reader' || !state.deck) return;
    const found = state.deck.sections.find(function (s) { return s.id === sectionId; });
    if (found) {
      toggleIndex(false);
      goToSlide(found.startIndex);
    }
  }

  function next() {
    if (state.view !== 'reader' || !state.deck) return;
    if (state.slideIndex < state.deck.slides.length - 1) {
      goToSlide(state.slideIndex + 1);
    }
  }

  function prev() {
    if (state.view !== 'reader' || !state.deck) return;
    if (state.slideIndex > 0) {
      goToSlide(state.slideIndex - 1);
    }
  }

  /* -------------------- Pantalla completa (Fullscreen API) -------------------- */
  function updateFullscreenUI() {
    const isFs = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
    doc.documentElement.classList.toggle('is-fullscreen', isFs);
  }

  function toggleFullscreen() {
    const docEl = doc.documentElement;
    const isFs = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);

    if (!isFs) {
      const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
      if (typeof req === 'function') {
        const res = req.call(docEl);
        if (res && typeof res.catch === 'function') {
          res.catch(function () { /* El navegador requiere gesto de usuario */ });
        }
      }
    } else {
      const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
      if (typeof exit === 'function') {
        const res = exit.call(doc);
        if (res && typeof res.catch === 'function') {
          res.catch(function () { /* noop */ });
        }
      }
    }
  }

  /* ========================================================================
     5. GESTOS TÁCTILES (SWIPE) Y ATAJOS DE TECLADO
     ======================================================================== */
  function bindEvents() {
    els.btnDailyPrayers.addEventListener('click', function () {
      selectDay(0);
    });

    els.btnHome.addEventListener('click', goHome);
    els.btnReturnHome.addEventListener('click', goHome);
    els.btnDrawerHome.addEventListener('click', goHome);

    els.btnIndex.addEventListener('click', function () {
      toggleIndex();
    });
    els.btnCloseIndex.addEventListener('click', function () {
      toggleIndex(false);
    });

    els.btnFontDec.addEventListener('click', function () {
      setFontSize(state.fontSize - 1);
      wakeControls();
    });
    els.btnFontInc.addEventListener('click', function () {
      setFontSize(state.fontSize + 1);
      wakeControls();
    });

    if (els.btnTextVersion) {
      els.btnTextVersion.addEventListener('click', function () {
        toggleTextVersion();
        wakeControls();
      });
    }

    if (els.btnMediaMode) {
      els.btnMediaMode.addEventListener('click', function () {
        toggleMediaMode();
        wakeControls();
      });
    }

    if (els.btnImageFit) {
      els.btnImageFit.addEventListener('click', function () {
        toggleImageFit();
        wakeControls();
      });
    }

    els.btnFullscreen.addEventListener('click', function () {
      toggleFullscreen();
      wakeControls();
    });

    els.btnPrev.addEventListener('click', function () {
      prev();
      wakeControls();
    });
    els.btnNext.addEventListener('click', function () {
      next();
      wakeControls();
    });

    // Despertar controles discretos brevemente al tocar la pantalla en tablet
    els.readingPanel.addEventListener('touchstart', wakeControls, { passive: true });

    // Gestos táctiles (swipe horizontal izquierda/derecha)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchTracking = false;

    els.appShell.addEventListener('touchstart', function (e) {
      if (state.view !== 'reader' || state.indexOpen || e.touches.length !== 1) {
        touchTracking = false;
        return;
      }
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchTracking = true;
    }, { passive: true });

    els.appShell.addEventListener('touchend', function (e) {
      if (!touchTracking || !e.changedTouches.length) return;
      touchTracking = false;

      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;

      if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        if (dx < 0) {
          next();
        } else {
          prev();
        }
      }
    }, { passive: true });

    // Soporte completo de teclado
    doc.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      const key = e.key;

      if (key === 'f' || key === 'F') {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (key === 'i' || key === 'I') {
        e.preventDefault();
        toggleImageFit();
        return;
      }

      if (key === 'v' || key === 'V') {
        e.preventDefault();
        toggleMediaMode();
        return;
      }

      if (key === 't' || key === 'T') {
        e.preventDefault();
        toggleTextVersion();
        return;
      }

      if (state.view !== 'reader') return;

      if (key === 'Escape') {
        e.preventDefault();
        toggleIndex();
        return;
      }

      if (state.indexOpen) return;

      if (key === 'ArrowRight') {
        e.preventDefault();
        next();
      } else if (key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (key === ' ' || e.code === 'Space') {
        // Evitar doble disparo si el foco está en un botón nativo
        if (doc.activeElement && doc.activeElement.tagName === 'BUTTON') return;
        e.preventDefault();
        next();
      }
    });

    doc.addEventListener('fullscreenchange', updateFullscreenUI);
    doc.addEventListener('webkitfullscreenchange', updateFullscreenUI);

    // Al cambiar entre celular y tablet/escritorio (p. ej. al rotar o redimensionar)
    if (compactMediaQuery) {
      const onViewportChange = function () {
        const currentSlide = state.deck ? state.deck.slides[state.slideIndex] : null;
        const key = currentSlide ? currentSlide.mediaKey : 'portada';
        stage.show(key, true);
      };
      if (typeof compactMediaQuery.addEventListener === 'function') {
        compactMediaQuery.addEventListener('change', onViewportChange);
      } else if (typeof compactMediaQuery.addListener === 'function') {
        compactMediaQuery.addListener(onViewportChange);
      }
    }
  }

  /* ========================================================================
     6. INICIALIZACIÓN Y API PÚBLICA (FASE 2 CONTROL REMOTO)
     ======================================================================== */
  function init() {
    renderDaysGrid();
    setFontSize(loadSavedFontSize());
    setImageFit(loadSavedImageFit());
    setMediaMode(loadSavedMediaMode(), true);
    setTextVersion(loadSavedTextVersion(), true);
    bindEvents();
    updateFullscreenUI();
    stage.show('portada');
    stage.prefetch('todos-los-dias');
    emitStateChange();
  }

  global.NovenaApp = Object.freeze({
    selectDay: selectDay,
    goHome: goHome,
    goToSlide: goToSlide,
    goToSection: goToSection,
    next: next,
    prev: prev,
    setFontSize: setFontSize,
    increaseFont: function () { setFontSize(state.fontSize + 1); },
    decreaseFont: function () { setFontSize(state.fontSize - 1); },
    setImageFit: setImageFit,
    toggleImageFit: toggleImageFit,
    setMediaMode: setMediaMode,
    toggleMediaMode: toggleMediaMode,
    setTextVersion: setTextVersion,
    toggleTextVersion: toggleTextVersion,
    toggleIndex: toggleIndex,
    toggleFullscreen: toggleFullscreen,
    getState: getStateSnapshot
  });

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window, document);

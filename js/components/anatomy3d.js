/* Interactive 3D Anatomy & Skeleton Lab using Three.js + GLTFLoader + OrbitControls.
   Features Muscle, Skeleton, and Dual X-Ray specimens, shader modes, raycast picking,
   and 3D-to-2D projected SVG pointer/leader-line anatomical callouts that track rotation & zoom. */
(function () {
  var FP = (window.FP = window.FP || {});

  var CAM_PRESETS = {
    '': { pos: [0, 0.15, 3.35], target: [0, 0.05, 0], label: 'Full Body' },
    Full: { pos: [0, 0.15, 3.35], target: [0, 0.05, 0], label: 'Full Body' },
    Shoulders: { pos: [0.55, 0.62, 1.95], target: [0, 0.56, 0], label: 'Deltoids & Clavicle' },
    Chest: { pos: [0.22, 0.54, 1.85], target: [0, 0.50, 0], label: 'Pectorals & Sternum' },
    Back: { pos: [0.25, 0.50, -1.95], target: [0, 0.44, 0], label: 'Lats, Traps & Scapula' },
    Arms: { pos: [1.45, 0.40, 1.45], target: [0.24, 0.36, 0], label: 'Biceps, Triceps & Humerus' },
    Core: { pos: [0.2, 0.28, 1.75], target: [0, 0.24, 0], label: 'Rectus Abdominis & Spine' },
    Glutes: { pos: [0.35, 0.02, -1.85], target: [0, -0.02, 0], label: 'Gluteus & Pelvis' },
    Legs: { pos: [0.4, -0.34, 2.15], target: [0, -0.36, 0], label: 'Quads, Hamstrings & Femur' }
  };

  var MUSCLE_INFO = {
    Shoulders: {
      anatomical: 'Deltoideus (Anterior, Lateral, Posterior)',
      region: 'Shoulder Girdle',
      role: 'Shoulder abduction, flexion, and scapular stabilization.',
      anchor: [0.24, 0.62, 0.04]
    },
    Chest: {
      anatomical: 'Pectoralis Major & Minor',
      region: 'Anterior Thorax',
      role: 'Horizontal shoulder adduction and pressing force production.',
      anchor: [0.11, 0.54, 0.14]
    },
    Back: {
      anatomical: 'Latissimus Dorsi, Rhomboids & Trapezius',
      region: 'Posterior Chain (Upper)',
      role: 'Vertical and horizontal pulling, spinal posture, and scapular retraction.',
      anchor: [0.13, 0.46, -0.14]
    },
    Arms: {
      anatomical: 'Biceps Brachii, Triceps Brachii & Brachioradialis',
      region: 'Upper Extremity',
      role: 'Elbow flexion, elbow extension, and forearm rotation.',
      anchor: [0.31, 0.38, 0.03]
    },
    Core: {
      anatomical: 'Rectus Abdominis, Obliques & Transverse Abdominis',
      region: 'Trunk & Lumbar Spine',
      role: 'Spinal bracing, anti-rotation stability, and force transfer.',
      anchor: [0.05, 0.24, 0.14]
    },
    Glutes: {
      anatomical: 'Gluteus Maximus, Medius & Minimus',
      region: 'Pelvic Complex',
      role: 'Hip extension, pelvic stabilization, and sprint/squat drive.',
      anchor: [0.11, -0.02, -0.15]
    },
    Legs: {
      anatomical: 'Quadriceps Femoris, Hamstrings & Gastrocnemius',
      region: 'Lower Extremity',
      role: 'Knee extension, hip hinging, and ground reaction locomotion.',
      anchor: [0.12, -0.36, 0.12]
    }
  };

  function regionFromHit(meshName, localPt) {
    var n = (meshName || '').toLowerCase();
    if (n.indexOf('humero') >= 0 || n.indexOf('cubrad') >= 0) return { bone: 'Humerus, Radius & Ulna', muscle: 'Arms' };
    if (n.indexOf('omoplato') >= 0) return { bone: 'Scapula & Thoracic Back', muscle: 'Back' };
    if (Math.abs(localPt.x) > 0.27 && localPt.y > 0.02 && localPt.y < 0.56) return { bone: 'Upper Limb Complex', muscle: 'Arms' };
    if (localPt.y > 0.49 && Math.abs(localPt.x) > 0.19) return { bone: 'Acromioclavicular & Deltoid', muscle: 'Shoulders' };
    if (localPt.y > 0.28) {
      return localPt.z < -0.02
        ? { bone: 'Thoracic Spine & Scapula', muscle: 'Back' }
        : { bone: 'Sternum & Costal Cartilage', muscle: 'Chest' };
    }
    if (localPt.y > 0.04) return { bone: 'Lumbar Spine & Linea Alba', muscle: 'Core' };
    if (localPt.y > -0.22) {
      return localPt.z < -0.02
        ? { bone: 'Pelvic Girdle & Sacrum', muscle: 'Glutes' }
        : { bone: 'Anterior Iliac & Hip Flexors', muscle: 'Legs' };
    }
    if (localPt.y > -0.68) return { bone: 'Femur & Patella', muscle: 'Legs' };
    return { bone: 'Tibia, Fibula & Ankle', muscle: 'Legs' };
  }

  function normalizeModel(obj, targetHeight) {
    obj.updateMatrixWorld(true);
    var box = new THREE.Box3().setFromObject(obj);
    var size = new THREE.Vector3();
    var center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    var scale = targetHeight / (size.y || 1);
    var wrapper = new THREE.Group();
    obj.position.set(-center.x, -center.y, -center.z);
    wrapper.add(obj);
    wrapper.scale.setScalar(scale);
    return wrapper;
  }

  function cloneMats(root) {
    root.traverse(function (ch) {
      if (ch.isMesh && ch.material) ch.userData.origMat = ch.material;
    });
  }

  function applyShader(root, mode, isXrayMuscle, isSkeleton) {
    if (!root) return;
    root.traverse(function (ch) {
      if (!ch.isMesh) return;
      var base = ch.userData.origMat;
      if (isXrayMuscle) {
        ch.material = new THREE.MeshPhysicalMaterial({
          color: 0xe11d48,
          emissive: 0x3b040a,
          roughness: 0.28,
          metalness: 0.1,
          transparent: true,
          opacity: 0.24,
          depthWrite: false,
          side: THREE.DoubleSide
        });
        return;
      }
      if (mode === 'wire') {
        ch.material = new THREE.MeshBasicMaterial({
          color: isSkeleton ? 0x60a5fa : 0xf43f5e,
          wireframe: true,
          transparent: true,
          opacity: isSkeleton ? 0.65 : 0.45
        });
      } else if (mode === 'crimson') {
        ch.material = new THREE.MeshStandardMaterial({
          color: isSkeleton ? 0xffe4e6 : 0x261216,
          emissive: isSkeleton ? 0x55121a : 0x7f111c,
          emissiveIntensity: isSkeleton ? 0.42 : 0.68,
          roughness: 0.34,
          metalness: 0.4
        });
      } else {
        if (base) {
          ch.material = base;
        } else {
          ch.material = new THREE.MeshStandardMaterial({
            color: isSkeleton ? 0xe8e4da : 0x9ca3af,
            roughness: 0.45,
            metalness: 0.15
          });
        }
      }
    });
  }

  function mount(container) {
    var rootPath = document.body.dataset.root || '';
    var compact = container.dataset.compact === '1';
    var anatomyUrl = rootPath + 'assets/models/human-anatomy.glb';
    var skeletonUrl = rootPath + 'assets/models/human-skeleton.glb';
    var fallbackImg = rootPath + 'assets/images/anatomy/anatomy-muscle-3d.webp';

    container.classList.add('lab3d');
    if (compact) container.classList.add('lab3d--compact');

    container.innerHTML =
      '<div class="lab3d__stage">' +
        '<canvas class="lab3d__canvas" aria-label="Interactive 3D Human Anatomy and Skeleton Viewer"></canvas>' +
        '<div class="lab3d__top">' +
          '<div class="lab3d__seg" role="group" aria-label="3D Specimen">' +
            '<button type="button" data-specimen="muscle" aria-pressed="true">Muscle</button>' +
            '<button type="button" data-specimen="skeleton" aria-pressed="false">Skeleton</button>' +
            '<button type="button" data-specimen="xray" aria-pressed="false">Dual X-Ray</button>' +
          '</div>' +
          '<div class="lab3d__seg" role="group" aria-label="Shader Mode">' +
            '<button type="button" data-shader="studio" aria-pressed="true">Studio</button>' +
            '<button type="button" data-shader="crimson" aria-pressed="false">Crimson</button>' +
            '<button type="button" data-shader="wire" aria-pressed="false">Wireframe</button>' +
          '</div>' +
        '</div>' +
        '<div class="lab3d__overlay">' +
          '<svg class="lab3d__svg" aria-hidden="true">' +
            '<polyline class="lab3d__leader" data-leader style="display:none" points="0,0 0,0 0,0"></polyline>' +
            '<circle class="lab3d__anchor" data-anchor-dot style="display:none" cx="0" cy="0" r="5"></circle>' +
          '</svg>' +
          '<aside class="lab3d__callout" data-callout hidden role="status" aria-live="polite">' +
            '<span class="lab3d__callout-kicker" data-c-region></span>' +
            '<h3 class="lab3d__callout-title" data-c-title></h3>' +
            '<p class="lab3d__callout-desc" data-c-desc></p>' +
            '<div class="lab3d__callout-actions">' +
              '<button type="button" class="lab3d__callout-link" data-c-filter>Filter exercises →</button>' +
              '<button type="button" class="lab3d__callout-close" data-c-close aria-label="Close annotation">✕</button>' +
            '</div>' +
          '</aside>' +
        '</div>' +
        '<div class="lab3d__loading" data-loader>' +
          '<div>' +
            '<p class="eyebrow">3D Anatomy Lab</p>' +
            '<p data-loader-msg style="margin-bottom:.75rem">Loading 3D anatomical specimen…</p>' +
            '<div data-fallback hidden>' +
              '<img src="' + fallbackImg + '" alt="3D muscle anatomy reference" style="max-height:190px;margin:0 auto 12px;object-fit:contain">' +
              '<p class="note" style="color:#d1d5db;margin-bottom:10px">Browser security blocks auto-loading <code>.glb</code> over <code>file://</code>. Run <code>python run.py</code>, or load a <code>.glb</code> file manually:</p>' +
              '<label class="btn btn--sm" style="cursor:pointer">Load .glb file<input type="file" accept=".glb,.gltf" data-glb-file hidden></label>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="lab3d__presets" role="group" aria-label="Muscle focus presets">' +
        ['Full', 'Chest', 'Back', 'Shoulders', 'Arms', 'Core', 'Glutes', 'Legs'].map(function (m) {
          return '<button type="button" class="chip" data-cam="' + m + '" aria-pressed="' + (m === 'Full') + '">' + m + '</button>';
        }).join('') +
      '</div>' +
      '<div class="lab3d__hud">' +
        '<div><span class="hud-pill"><span data-hud-spec>Muscle Specimen · Ready</span></span></div>' +
        '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">' +
          '<span class="note" data-hud-angle style="color:#b8c0ce">Drag to orbit · Scroll to zoom · Click any muscle or bone</span>' +
          '<button type="button" class="btn btn--ghost btn--sm" style="color:#fff;border-color:rgba(255,255,255,.24)" data-rot-btn aria-pressed="true">Auto-spin: On</button>' +
        '</div>' +
      '</div>';

    var canvas = container.querySelector('.lab3d__canvas');
    var stage = container.querySelector('.lab3d__stage');
    var loaderEl = container.querySelector('[data-loader]');
    var loaderMsg = container.querySelector('[data-loader-msg]');
    var fallbackEl = container.querySelector('[data-fallback]');
    var hudSpec = container.querySelector('[data-hud-spec]');
    var hudAngle = container.querySelector('[data-hud-angle]');
    var rotBtn = container.querySelector('[data-rot-btn]');

    var svgEl = container.querySelector('.lab3d__svg');
    var leaderEl = container.querySelector('[data-leader]');
    var anchorDotEl = container.querySelector('[data-anchor-dot]');
    var calloutEl = container.querySelector('[data-callout]');
    var cRegion = container.querySelector('[data-c-region]');
    var cTitle = container.querySelector('[data-c-title]');
    var cDesc = container.querySelector('[data-c-desc]');
    var cFilter = container.querySelector('[data-c-filter]');
    var cClose = container.querySelector('[data-c-close]');

    if (!window.THREE || !THREE.GLTFLoader || !THREE.OrbitControls) {
      loaderMsg.textContent = '3D engine scripts could not initialize.';
      fallbackEl.hidden = false;
      return null;
    }

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch (err) {
      loaderMsg.textContent = 'WebGL unavailable in this browser context.';
      fallbackEl.hidden = false;
      return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x0d0e14, 1);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0d0e14);
    var camera = new THREE.PerspectiveCamera(38, stage.clientWidth / (stage.clientHeight || 480), 0.1, 40);
    camera.position.set(0, 0.25, 3.25);

    var controls = new THREE.OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 1.05;
    controls.maxDistance = 5.5;
    controls.target.set(0, 0.05, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    scene.add(new THREE.HemisphereLight(0xf3f6ff, 0x1a151c, 1.05));
    var keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(2.5, 3.5, 3.8);
    scene.add(keyLight);

    var fillLight = new THREE.DirectionalLight(0xffe4e6, 0.7);
    fillLight.position.set(-2.5, 1.2, 3.0);
    scene.add(fillLight);

    var crimsonRim = new THREE.SpotLight(0xe11d48, 2.0, 12, Math.PI / 4, 0.5);
    crimsonRim.position.set(-2.8, 1.4, -2.5);
    scene.add(crimsonRim);

    var coolRim = new THREE.DirectionalLight(0x60a5fa, 0.9);
    coolRim.position.set(2.5, 1.0, -3.0);
    scene.add(coolRim);

    var ringGeo = new THREE.RingGeometry(0.68, 0.71, 64);
    var ringMat = new THREE.MeshBasicMaterial({ color: 0xe11d48, transparent: true, opacity: 0.38, side: THREE.DoubleSide });
    var floorRing = new THREE.Mesh(ringGeo, ringMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = -1.12;
    scene.add(floorRing);

    var specimenRig = new THREE.Group();
    scene.add(specimenRig);

    var models = { muscle: null, skeleton: null };
    var currentSpecimen = 'muscle';
    var currentShader = 'studio';
    var autoSpin = true;
    var animTargetPos = null;
    var animTargetLook = null;
    var lastHighlight = null;

    var activeAnnotation = null; // { muscle, boneLabel, localAnchor: THREE.Vector3, manual: boolean }
    var zoomDismissed = false;

    var gltfLoader = new THREE.GLTFLoader();

    function resize() {
      var w = stage.clientWidth || 640;
      var h = stage.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (svgEl) {
        svgEl.setAttribute('width', String(w));
        svgEl.setAttribute('height', String(h));
        svgEl.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      }
    }
    resize();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
    else window.addEventListener('resize', resize);

    function setAnnotation(muscle, customLocalPoint, boneLabel, manual) {
      if (!muscle || muscle === 'Full' || !MUSCLE_INFO[muscle]) {
        clearAnnotation();
        return;
      }
      var info = MUSCLE_INFO[muscle];
      var pt = customLocalPoint
        ? customLocalPoint.clone()
        : new THREE.Vector3(info.anchor[0], info.anchor[1], info.anchor[2]);
      activeAnnotation = { muscle: muscle, boneLabel: boneLabel || '', localAnchor: pt, manual: !!manual };
      zoomDismissed = false;

      cRegion.textContent = info.region + (boneLabel ? ' · ' + boneLabel : '');
      cTitle.textContent = info.anatomical;
      cDesc.textContent = info.role;
      cFilter.setAttribute('data-target-muscle', muscle);
      calloutEl.hidden = false;
      leaderEl.style.display = 'block';
      anchorDotEl.style.display = 'block';
    }

    function clearAnnotation() {
      activeAnnotation = null;
      calloutEl.hidden = true;
      leaderEl.style.display = 'none';
      anchorDotEl.style.display = 'none';
    }

    function updateCalloutPosition() {
      if (!activeAnnotation) return;
      var activeModel = (models.muscle && models.muscle.visible) ? models.muscle : models.skeleton;
      if (!activeModel) return;

      var w = stage.clientWidth;
      var h = stage.clientHeight;
      if (!w || !h) return;

      /* Project from unit-scale specimenRig space so Muscle and Skeleton share identical 2.2m coordinates */
      var worldPt = activeAnnotation.localAnchor.clone();
      specimenRig.updateMatrixWorld(true);
      worldPt.applyMatrix4(specimenRig.matrixWorld);

      var ndc = worldPt.project(camera);
      if (ndc.z > 1) {
        calloutEl.style.opacity = '0.25';
        return;
      }
      calloutEl.style.opacity = '1';

      var ax = (ndc.x * 0.5 + 0.5) * w;
      var ay = (-ndc.y * 0.5 + 0.5) * h;
      var cx = Math.max(14, Math.min(w - 14, ax));
      var cy = Math.max(60, Math.min(h - 14, ay));

      var cardW = calloutEl.offsetWidth || 240;
      var cardH = calloutEl.offsetHeight || 126;
      var placeRight = cx < w * 0.50;

      var cardX = placeRight ? Math.min(w - cardW - 14, cx + 62) : Math.max(14, cx - cardW - 62);
      var cardY = Math.max(66, Math.min(h - cardH - 14, cy - cardH * 0.45));

      calloutEl.style.left = Math.round(cardX) + 'px';
      calloutEl.style.top = Math.round(cardY) + 'px';

      var attachX = placeRight ? cardX : cardX + cardW;
      var attachY = cardY + Math.min(cardH * 0.42, 46);
      var elbowX = placeRight ? cx + 22 : cx - 22;
      var elbowY = attachY;

      anchorDotEl.setAttribute('cx', cx.toFixed(1));
      anchorDotEl.setAttribute('cy', cy.toFixed(1));
      leaderEl.setAttribute('points', cx.toFixed(1) + ',' + cy.toFixed(1) + ' ' + elbowX.toFixed(1) + ',' + elbowY.toFixed(1) + ' ' + attachX.toFixed(1) + ',' + attachY.toFixed(1));
    }

    function updateVisibility() {
      if (models.muscle) {
        models.muscle.visible = currentSpecimen === 'muscle' || currentSpecimen === 'xray';
        applyShader(models.muscle, currentShader, currentSpecimen === 'xray', false);
      }
      if (models.skeleton) {
        models.skeleton.visible = currentSpecimen === 'skeleton' || currentSpecimen === 'xray';
        applyShader(models.skeleton, currentShader, false, true);
      }
      var specNames = { muscle: 'Muscle Anatomy', skeleton: 'Human Skeleton', xray: 'Dual X-Ray Overlay' };
      hudSpec.textContent = specNames[currentSpecimen] + ' · ' + currentShader;
    }

    function loadModel(key, url, done) {
      if (models[key]) { done && done(); return; }
      loaderEl.hidden = false;
      fallbackEl.hidden = true;
      loaderMsg.textContent = 'Loading ' + (key === 'muscle' ? 'muscle anatomy' : 'human skeleton') + '…';
      gltfLoader.load(
        url,
        function (gltf) {
          var wrapped = normalizeModel(gltf.scene, 2.2);
          cloneMats(wrapped);
          models[key] = wrapped;
          specimenRig.add(wrapped);
          loaderEl.hidden = true;
          updateVisibility();
          done && done();
        },
        function (xhr) {
          if (xhr.total) loaderMsg.textContent = 'Loading 3D model… ' + Math.min(100, Math.round(xhr.loaded / xhr.total * 100)) + '%';
        },
        function () {
          loaderMsg.textContent = window.location.protocol === 'file:'
            ? '3D models require an HTTP server (run python run.py) or manual file load:'
            : 'Could not load 3D model from server. Check connection or load a .glb manually:';
          fallbackEl.hidden = false;
        }
      );
    }

    function setSpecimen(spec) {
      currentSpecimen = spec;
      container.querySelectorAll('[data-specimen]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-specimen') === spec));
      });
      if (spec === 'muscle') loadModel('muscle', anatomyUrl, updateVisibility);
      else if (spec === 'skeleton') loadModel('skeleton', skeletonUrl, updateVisibility);
      else loadModel('muscle', anatomyUrl, function () { loadModel('skeleton', skeletonUrl, updateVisibility); });
    }

    function setShader(sh) {
      currentShader = sh;
      container.querySelectorAll('[data-shader]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-shader') === sh));
      });
      updateVisibility();
    }

    function focusMuscle(muscle) {
      var key = muscle || 'Full';
      var preset = CAM_PRESETS[key] || CAM_PRESETS.Full;
      animTargetPos = new THREE.Vector3(preset.pos[0], preset.pos[1], preset.pos[2]);
      animTargetLook = new THREE.Vector3(preset.target[0], preset.target[1], preset.target[2]);
      autoSpin = false;
      rotBtn.setAttribute('aria-pressed', 'false');
      rotBtn.textContent = 'Auto-spin: Off';
      /* Reset rig rotation to 0 when locking onto a preset so leader lines align cleanly */
      specimenRig.rotation.y = 0;

      container.querySelectorAll('[data-cam]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-cam') === key));
      });
      hudSpec.textContent = preset.label;

      if (key === 'Full') clearAnnotation();
      else setAnnotation(key, null, '', true);
    }

    container.querySelectorAll('[data-specimen]').forEach(function (b) {
      b.addEventListener('click', function () { setSpecimen(b.getAttribute('data-specimen')); });
    });
    container.querySelectorAll('[data-shader]').forEach(function (b) {
      b.addEventListener('click', function () { setShader(b.getAttribute('data-shader')); });
    });
    container.querySelectorAll('[data-cam]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = b.getAttribute('data-cam');
        focusMuscle(m);
        if (typeof container._onMusclePick === 'function') container._onMusclePick(m === 'Full' ? '' : m);
      });
    });

    cClose.addEventListener('click', function () {
      zoomDismissed = true;
      clearAnnotation();
    });
    cFilter.addEventListener('click', function () {
      var m = cFilter.getAttribute('data-target-muscle');
      if (typeof container._onMusclePick === 'function') container._onMusclePick(m);
      var exList = document.getElementById('ex-list');
      if (exList && exList.scrollIntoView) exList.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    rotBtn.addEventListener('click', function () {
      autoSpin = !autoSpin;
      rotBtn.setAttribute('aria-pressed', String(autoSpin));
      rotBtn.textContent = 'Auto-spin: ' + (autoSpin ? 'On' : 'Off');
    });

    var fileInp = container.querySelector('[data-glb-file]');
    if (fileInp) {
      fileInp.addEventListener('change', function (ev) {
        var file = ev.target.files[0];
        if (!file) return;
        var blobUrl = URL.createObjectURL(file);
        var key = /skeleton/i.test(file.name) ? 'skeleton' : 'muscle';
        currentSpecimen = key;
        if (models[key]) { specimenRig.remove(models[key]); models[key] = null; }
        loadModel(key, blobUrl, function () { URL.revokeObjectURL(blobUrl); updateVisibility(); });
      });
    }

    /* Raycast click on 3D anatomy/skeleton */
    var raycaster = new THREE.Raycaster();
    var pointer = new THREE.Vector2();
    var downPt = null;
    canvas.addEventListener('pointerdown', function (e) { downPt = { x: e.clientX, y: e.clientY }; });
    canvas.addEventListener('pointerup', function (e) {
      if (!downPt || Math.hypot(e.clientX - downPt.x, e.clientY - downPt.y) > 6) return;
      var rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      var targets = [];
      if (models.skeleton && models.skeleton.visible) targets.push(models.skeleton);
      if (models.muscle && models.muscle.visible && !models.skeleton) targets.push(models.muscle);
      if (!targets.length && models.muscle && models.muscle.visible) targets.push(models.muscle);
      var hits = raycaster.intersectObjects(targets, true);
      if (hits.length) {
        var hit = hits[0];
        var activeModel = (models.muscle && models.muscle.visible) ? models.muscle : models.skeleton;
        if (lastHighlight && lastHighlight.userData._savedMat) lastHighlight.material = lastHighlight.userData._savedMat;
        if (models.skeleton && models.skeleton.visible && hit.object.isMesh) {
          hit.object.userData._savedMat = hit.object.material;
          hit.object.material = new THREE.MeshStandardMaterial({ color: 0xe11d48, emissive: 0xe11d48, emissiveIntensity: 0.55, roughness: 0.3 });
          lastHighlight = hit.object;
        }
        var localPt = specimenRig.worldToLocal(hit.point.clone());
        var info = regionFromHit(hit.object.name, localPt);
        autoSpin = false;
        rotBtn.setAttribute('aria-pressed', 'false');
        rotBtn.textContent = 'Auto-spin: Off';
        hudAngle.textContent = 'Selected: ' + info.muscle + ' · ' + info.bone;
        setAnnotation(info.muscle, localPt, info.bone, true);
        container.querySelectorAll('[data-cam]').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b.getAttribute('data-cam') === info.muscle));
        });
        if (typeof container._onMusclePick === 'function') container._onMusclePick(info.muscle);
      }
    });

    /* Zoom-based automatic muscle highlight when zooming in close without a manual selection */
    function detectZoomRegion() {
      var dist = camera.position.distanceTo(controls.target);
      if (dist < 1.9 && !activeAnnotation && !zoomDismissed) {
        var ty = controls.target.y;
        var front = camera.position.z >= 0;
        var m = ty > 0.48 ? 'Shoulders' : ty > 0.25 ? (front ? 'Chest' : 'Back') : ty > 0.02 ? 'Core' : ty > -0.25 ? (front ? 'Legs' : 'Glutes') : 'Legs';
        setAnnotation(m, null, 'Zoom Focus', false);
      } else if (dist > 2.85 && activeAnnotation && !activeAnnotation.manual) {
        clearAnnotation();
      }
    }

    var alive = true;
    function tick() {
      if (!alive) return;
      requestAnimationFrame(tick);
      if (animTargetPos && animTargetLook) {
        camera.position.lerp(animTargetPos, 0.09);
        controls.target.lerp(animTargetLook, 0.09);
        if (camera.position.distanceTo(animTargetPos) < 0.03) {
          animTargetPos = null;
          animTargetLook = null;
        }
      } else if (autoSpin) {
        specimenRig.rotation.y += 0.004;
      }
      floorRing.rotation.z += 0.004;
      controls.update();
      detectZoomRegion();
      updateCalloutPosition();
      renderer.render(scene, camera);
    }
    tick();

    setSpecimen('muscle');

    return {
      setSpecimen: setSpecimen,
      setShader: setShader,
      focusMuscle: focusMuscle,
      clearAnnotation: clearAnnotation,
      setAzimuthDeg: function (deg) {
        autoSpin = false;
        rotBtn.setAttribute('aria-pressed', 'false');
        rotBtn.textContent = 'Auto-spin: Off';
        var rad = (deg * Math.PI) / 180;
        specimenRig.rotation.y = rad;
        hudAngle.textContent = 'Angle: ' + Math.round(((deg % 360) + 360) % 360) + '°';
      },
      onMusclePick: function (fn) { container._onMusclePick = fn; }
    };
  }

  FP.anatomy3d = {
    instances: [],
    mountAll: function () {
      document.querySelectorAll('[data-anatomy3d]').forEach(function (el) {
        if (el.dataset.mounted) return;
        el.dataset.mounted = '1';
        var api = mount(el);
        if (api) FP.anatomy3d.instances.push(api);
      });
    }
  };
  FP.anatomy3d.mountAll();
})();

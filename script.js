/**
 * ==========================================================================
 * PIXELFORGE STUDIO — THE AI-NATIVE CREATIVE OPERATING SYSTEM
 * Master Client-Side Engine & Architecture
 * ==========================================================================
 */

// ==========================================================================
// 1. GLOBAL STATE & CONFIGURATION
// ==========================================================================
const StudioState = {
  activeView: 'studio',       // 'landing' | 'studio'
  activeSubmode: 'create',    // 'create' | 'edit' | 'ai' | 'motion'
  activeTool: 'select',       // 'select' | 'text' | 'shapes' | 'brush' | 'crop'
  theme: 'obsidian',
  layout: 'creator',
  zoomScale: 1,
  currentFormat: { name: 'Instagram Post', width: 1080, height: 1080, ratio: '1:1' },
  activeBrand: 'forgeTech',
  
  // Image Filters / Non-destructive adjustments
  adjustments: {
    brightness: 0,
    contrast: 0,
    saturation: 0,
    temperature: 0,
    vibrance: 0,
    blur: 0,
    hueRotate: 0,
    sepia: 0,
    vignette: 0,
    opacity: 100,
    blendMode: 'source-over'
  },

  // History Undo / Redo
  history: [],
  historyIndex: -1,
  isPerformingHistory: false,
  maxHistory: 35,

  // Animation State
  motion: {
    isPlaying: false,
    duration: 1.2,
    delay: 0.2,
    preset: 'fadeIn'
  }
};

let fabricCanvas = null;

// ==========================================================================
// 2. BRAND PROFILES DATA
// ==========================================================================
const BrandProfiles = {
  forgeTech: {
    name: 'ForgeTech',
    colors: ['#7C5CFC', '#06D6A0', '#0B0F19', '#F3F5FA', '#253358'],
    headerFont: 'Space Grotesk',
    bodyFont: 'Inter',
    logoIcon: '⚡ ForgeTech',
    badgeText: '✦ AI CERTIFIED'
  },
  luxeGlow: {
    name: 'Luxe Glow',
    colors: ['#D4AF37', '#2A1F1D', '#F9F8F5', '#8C7853', '#E6C875'],
    headerFont: 'Playfair Display',
    bodyFont: 'Montserrat',
    logoIcon: '✦ LUXE GLOW',
    badgeText: 'LIMITED EDITION'
  },
  verdeEco: {
    name: 'Verde Studio',
    colors: ['#10B981', '#064E3B', '#ECFDF5', '#34D399', '#047857'],
    headerFont: 'Outfit',
    bodyFont: 'Inter',
    logoIcon: '🌿 VERDE',
    badgeText: '100% ORGANIC'
  },
  cyberNova: {
    name: 'CyberNova',
    colors: ['#F43F5E', '#8B5CF6', '#090A0F', '#00F0FF', '#3B82F6'],
    headerFont: 'Syne',
    bodyFont: 'Space Grotesk',
    logoIcon: '❖ CYBERNOVA',
    badgeText: 'NEXT GEN'
  }
};

// ==========================================================================
// 3. TEMPLATES DATA (Layered Compositions)
// ==========================================================================
const StudioTemplates = [
  {
    id: 'tpl_tech_hackathon',
    name: 'AI Hackathon 2026',
    category: 'events',
    badge: 'Tech & AI',
    width: 1080,
    height: 1080,
    themeColors: ['#0B0F19', '#7C5CFC', '#06D6A0', '#FFFFFF'],
    elements: [
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1080, fill: '#080A10', selectable: false, name: 'Background' },
      { type: 'circle', left: 800, top: 120, radius: 280, fill: 'rgba(124, 92, 252, 0.18)', selectable: true, name: 'Glow Orb' },
      { type: 'circle', left: 150, top: 750, radius: 200, fill: 'rgba(6, 214, 160, 0.12)', selectable: true, name: 'Cyan Orb' },
      { type: 'rect', left: 140, top: 140, width: 220, height: 44, rx: 22, ry: 22, fill: 'rgba(124, 92, 252, 0.25)', stroke: '#7C5CFC', strokeWidth: 1.5, name: 'Badge Container' },
      { type: 'text', text: '✦ GLOBAL HACKATHON', left: 162, top: 154, fontSize: 14, fontFamily: 'Space Grotesk', fontWeight: 'bold', fill: '#06D6A0', name: 'Badge Text' },
      { type: 'text', text: 'BUILD THE\nFUTURE OF AI', left: 140, top: 240, fontSize: 84, fontFamily: 'Space Grotesk', fontWeight: 'bold', fill: '#FFFFFF', lineHeight: 0.95, name: 'Main Title' },
      { type: 'text', text: '48 Hours of Autonomous Coding, Neural Agents\n& Decentralized Intelligence. $100K in Bounties.', left: 140, top: 480, fontSize: 24, fontFamily: 'Inter', fill: '#9FA4B8', lineHeight: 1.4, name: 'Subtitle' },
      { type: 'rect', left: 140, top: 620, width: 280, height: 60, rx: 14, ry: 14, fill: '#7C5CFC', name: 'CTA Button' },
      { type: 'text', text: 'REGISTER NOW →', left: 180, top: 640, fontSize: 18, fontFamily: 'Space Grotesk', fontWeight: 'bold', fill: '#FFFFFF', name: 'CTA Text' },
      { type: 'text', text: 'OCTOBER 24-26 • VIRTUAL & SF', left: 140, top: 740, fontSize: 18, fontFamily: 'Space Grotesk', fill: '#06D6A0', name: 'Date Venue' }
    ]
  },
  {
    id: 'tpl_coffee_brand',
    name: 'Artisan Roast Promo',
    category: 'marketing',
    badge: 'Marketing',
    width: 1080,
    height: 1080,
    themeColors: ['#1C1917', '#D4AF37', '#F9F8F5'],
    elements: [
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1080, fill: '#141210', selectable: false, name: 'Dark Background' },
      { type: 'circle', left: 540, top: 420, radius: 300, fill: '#231F1C', stroke: 'rgba(212, 175, 55, 0.3)', strokeWidth: 2, name: 'Center Circle' },
      { type: 'text', text: 'A R T I S A N   R O A S T', left: 540, top: 220, fontSize: 16, fontFamily: 'Montserrat', fill: '#D4AF37', originX: 'center', name: 'Top Label' },
      { type: 'text', text: 'ELEVATE\nYOUR MORNING', left: 540, top: 320, fontSize: 64, fontFamily: 'Playfair Display', fontWeight: 'bold', fill: '#F9F8F5', textAlign: 'center', originX: 'center', lineHeight: 1.1, name: 'Main Headline' },
      { type: 'text', text: 'Single-origin Ethiopian Yirgacheffe notes of bergamot & dark chocolate.', left: 540, top: 560, fontSize: 20, fontFamily: 'Montserrat', fill: '#A8A29E', textAlign: 'center', originX: 'center', name: 'Description' },
      { type: 'rect', left: 420, top: 680, width: 240, height: 52, rx: 26, ry: 26, fill: '#D4AF37', name: 'Shop Button' },
      { type: 'text', text: 'ORDER TODAY', left: 540, top: 696, fontSize: 15, fontFamily: 'Montserrat', fontWeight: 'bold', fill: '#141210', originX: 'center', name: 'Button Text' }
    ]
  },
  {
    id: 'tpl_synthwave_party',
    name: 'Cyberpunk Synthwave Night',
    category: 'events',
    badge: 'Nightlife',
    width: 1080,
    height: 1080,
    themeColors: ['#090014', '#F43F5E', '#00F0FF'],
    elements: [
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1080, fill: '#0A0012', selectable: false, name: 'Neon BG' },
      { type: 'rect', left: 100, top: 100, width: 880, height: 880, fill: 'transparent', stroke: '#F43F5E', strokeWidth: 3, rx: 16, ry: 16, name: 'Neon Border' },
      { type: 'text', text: '❖ RETRO WAVE 2088 ❖', left: 540, top: 180, fontSize: 22, fontFamily: 'Syne', fill: '#00F0FF', originX: 'center', name: 'Header' },
      { type: 'text', text: 'NEON DREAMS', left: 540, top: 320, fontSize: 92, fontFamily: 'Bebas Neue', fill: '#F43F5E', originX: 'center', name: 'Neon Title' },
      { type: 'text', text: 'LIVE SYNTHESIZER SETS & LASER PROJECTIONS', left: 540, top: 480, fontSize: 18, fontFamily: 'Space Grotesk', fill: '#FFFFFF', originX: 'center', name: 'Sub' },
      { type: 'rect', left: 340, top: 620, width: 400, height: 64, rx: 8, ry: 8, fill: '#00F0FF', name: 'Ticket Box' },
      { type: 'text', text: 'GET TICKETS • $25', left: 540, top: 640, fontSize: 20, fontFamily: 'Syne', fontWeight: 'bold', fill: '#0A0012', originX: 'center', name: 'Ticket Text' }
    ]
  },
  {
    id: 'tpl_saas_launch',
    name: 'SaaS Launch Promo',
    category: 'social',
    badge: 'Social Media',
    width: 1080,
    height: 1080,
    themeColors: ['#0B132B', '#38BDF8', '#FFFFFF'],
    elements: [
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1080, fill: '#0B132B', selectable: false, name: 'Deep Blue BG' },
      { type: 'rect', left: 80, top: 120, width: 920, height: 840, rx: 28, ry: 28, fill: '#1C2541', stroke: 'rgba(56, 189, 248, 0.2)', strokeWidth: 2, name: 'Card Container' },
      { type: 'text', text: '⚡ PRODUCTIVITY REDEFINED', left: 140, top: 200, fontSize: 16, fontFamily: 'Outfit', fill: '#38BDF8', fontWeight: 'bold', name: 'Category' },
      { type: 'text', text: 'Work 10x Faster\nWith Agentic AI.', left: 140, top: 270, fontSize: 72, fontFamily: 'Outfit', fontWeight: 'bold', fill: '#FFFFFF', lineHeight: 1.05, name: 'Headline' },
      { type: 'text', text: 'Automate repetitive workflows, summarize documents, and launch campaigns instantly.', left: 140, top: 520, fontSize: 22, fontFamily: 'Inter', fill: '#94A3B8', name: 'Body' },
      { type: 'rect', left: 140, top: 650, width: 280, height: 56, rx: 12, ry: 12, fill: '#38BDF8', name: 'CTA' },
      { type: 'text', text: 'Start Free Trial →', left: 190, top: 668, fontSize: 18, fontFamily: 'Outfit', fontWeight: 'bold', fill: '#0B132B', name: 'CTA Text' }
    ]
  }
];

// ==========================================================================
// 4. INITIALIZATION & FABRIC CANVAS SETUP
// ==========================================================================
function initStudio() {
  const canvasEl = document.getElementById('mainCanvas');
  if (!canvasEl) return;

  // Initialize Fabric Canvas
  fabricCanvas = new fabric.Canvas('mainCanvas', {
    width: 1080,
    height: 1080,
    backgroundColor: '#080A10',
    preserveObjectStacking: true,
    selectionColor: 'rgba(124, 92, 252, 0.16)',
    selectionBorderColor: '#7C5CFC',
    selectionLineWidth: 1.5,
    cornerColor: '#FFFFFF',
    cornerStrokeColor: '#7C5CFC',
    cornerSize: 10,
    transparentCorners: false
  });

  // Fit initial canvas to viewport
  zoomFitCanvas();

  // Load default initial layered template
  loadTemplateById('tpl_tech_hackathon');

  // Bind all interactive events
  bindCanvasEvents();
  bindStudioUI();
  bindThemeEngine();
  bindAICommands();
  initAmbientBackground();

  // Decrypt animation on Brand Logo
  decryptTextReveal(document.getElementById('brandLogoText'));

  console.log('✦ PixelForge Studio Engine Initialized Successfully.');
}

// ==========================================================================
// 5. CANVAS SELECTION & FLOATING TOOLBAR
// ==========================================================================
function bindCanvasEvents() {
  fabricCanvas.on('selection:created', onObjectSelected);
  fabricCanvas.on('selection:updated', onObjectSelected);
  fabricCanvas.on('selection:cleared', onObjectDeselected);
  fabricCanvas.on('object:moving', onObjectMoving);
  fabricCanvas.on('object:modified', onObjectModified);

  // Mouse coords tracking
  fabricCanvas.on('mouse:move', (opt) => {
    if (!opt.pointer) return;
    const coordsEl = document.getElementById('statusMouseCoords');
    if (coordsEl) {
      coordsEl.textContent = `${Math.round(opt.pointer.x)}, ${Math.round(opt.pointer.y)}`;
    }
  });

  // Track key events on canvas
  window.addEventListener('keydown', handleGlobalKeyShortcuts);
}

function onObjectSelected(e) {
  const obj = e.selected ? e.selected[0] : fabricCanvas.getActiveObject();
  if (!obj) return;

  // Update Status bar
  const statusObj = document.getElementById('statusActiveObject');
  if (statusObj) {
    statusObj.textContent = `${obj.name || obj.type.toUpperCase()}`;
  }

  // Update Floating Contextual Toolbar
  updateFloatingToolbar(obj);

  // Sync Right Inspector properties
  syncInspectorProperties(obj);
}

function onObjectDeselected() {
  const statusObj = document.getElementById('statusActiveObject');
  if (statusObj) statusObj.textContent = 'No Selection';

  const floatBar = document.getElementById('floatingToolbar');
  if (floatBar) floatBar.classList.remove('visible');

  // Hide text & shape contextual sections
  document.getElementById('sectionTextProps').style.display = 'none';
  document.getElementById('sectionShapeProps').style.display = 'none';
}

function updateFloatingToolbar(obj) {
  const floatBar = document.getElementById('floatingToolbar');
  if (!floatBar) return;

  const bound = obj.getBoundingRect(true, true);
  const vpt = fabricCanvas.viewportTransform;
  
  // Position toolbar above object in canvas coordinates
  const canvasWrapper = document.getElementById('fabricWrapper');
  const wrapRect = canvasWrapper.getBoundingClientRect();
  
  const scale = StudioState.zoomScale;
  const topPos = Math.max(10, (bound.top * scale) - 48);
  const leftPos = Math.max(10, Math.min(wrapRect.width - 240, (bound.left + bound.width / 2) * scale - 120));

  floatBar.style.top = `${topPos}px`;
  floatBar.style.left = `${leftPos}px`;
  floatBar.classList.add('visible');
}

function onObjectMoving(e) {
  const obj = e.target;
  if (!obj) return;

  // Smart Snapping & Guides
  const guideX = document.getElementById('guideLineX');
  const guideY = document.getElementById('guideLineY');
  
  const canvasCenter = { x: fabricCanvas.width / 2, y: fabricCanvas.height / 2 };
  const objCenter = obj.getCenterPoint();
  const threshold = 8;

  // Center X Snapping
  if (Math.abs(objCenter.x - canvasCenter.x) < threshold) {
    obj.set({ left: canvasCenter.x - (obj.width * obj.scaleX) / 2 });
    if (guideY) {
      guideY.style.display = 'block';
      guideY.style.left = `${(fabricCanvas.width / 2) * StudioState.zoomScale}px`;
    }
  } else {
    if (guideY) guideY.style.display = 'none';
  }

  // Center Y Snapping
  if (Math.abs(objCenter.y - canvasCenter.y) < threshold) {
    obj.set({ top: canvasCenter.y - (obj.height * obj.scaleY) / 2 });
    if (guideX) {
      guideX.style.display = 'block';
      guideX.style.top = `${(fabricCanvas.height / 2) * StudioState.zoomScale}px`;
    }
  } else {
    if (guideX) guideX.style.display = 'none';
  }

  updateFloatingToolbar(obj);
}

function onObjectModified() {
  const guideX = document.getElementById('guideLineX');
  const guideY = document.getElementById('guideLineY');
  if (guideX) guideX.style.display = 'none';
  if (guideY) guideY.style.display = 'none';

  saveHistorySnapshot();
}

// ==========================================================================
// 6. RIGHT INSPECTOR SYNC & TOOLBARS
// ==========================================================================
function syncInspectorProperties(obj) {
  if (!obj) return;

  const textSection = document.getElementById('sectionTextProps');
  const shapeSection = document.getElementById('sectionShapeProps');

  if (obj.type === 'text' || obj.type === 'i-text') {
    textSection.style.display = 'flex';
    shapeSection.style.display = 'none';

    document.getElementById('propFontFamily').value = obj.fontFamily || 'Inter';
    document.getElementById('propFontSize').value = obj.fontSize || 48;
    document.getElementById('valFontSize').textContent = `${obj.fontSize || 48}px`;
    document.getElementById('propTextColor').value = typeof obj.fill === 'string' && obj.fill.startsWith('#') ? obj.fill : '#FFFFFF';
  } else if (obj.type === 'rect' || obj.type === 'circle' || obj.type === 'polygon') {
    textSection.style.display = 'none';
    shapeSection.style.display = 'flex';

    document.getElementById('propShapeFill').value = typeof obj.fill === 'string' && obj.fill.startsWith('#') ? obj.fill : '#7C5CFC';
    document.getElementById('propCornerRadius').value = obj.rx || 0;
    document.getElementById('valCornerRadius').textContent = `${obj.rx || 0}px`;
  } else {
    textSection.style.display = 'none';
    shapeSection.style.display = 'none';
  }

  // Opacity & Blend Mode
  document.getElementById('propOpacity').value = Math.round((obj.opacity || 1) * 100);
  document.getElementById('valOpacity').textContent = `${Math.round((obj.opacity || 1) * 100)}%`;

  // Render Layers Tree
  renderLayersTree();
}

function renderLayersTree() {
  const treeEl = document.getElementById('layersTree');
  if (!treeEl || !fabricCanvas) return;

  treeEl.innerHTML = '';
  const objects = fabricCanvas.getObjects().slice().reverse();
  const activeObj = fabricCanvas.getActiveObject();

  objects.forEach((obj, index) => {
    const node = document.createElement('div');
    node.className = `layer-node ${obj === activeObj ? 'active' : ''}`;
    
    let icon = '█';
    if (obj.type === 'text' || obj.type === 'i-text') icon = 'T';
    else if (obj.type === 'circle') icon = '●';
    else if (obj.type === 'image') icon = '🖼';

    node.innerHTML = `
      <div class="layer-info">
        <span class="layer-icon" style="font-weight: bold; width: 16px;">${icon}</span>
        <span>${obj.name || `${obj.type} ${objects.length - index}`}</span>
      </div>
      <div class="layer-actions">
        <button class="layer-btn btn-toggle-vis" title="Toggle Visibility">${obj.visible !== false ? '👁' : '🚫'}</button>
        <button class="layer-btn btn-toggle-lock" title="Lock Layer">${obj.lockMovementX ? '🔒' : '🔓'}</button>
      </div>
    `;

    node.addEventListener('click', (e) => {
      if (e.target.closest('.layer-btn')) return;
      fabricCanvas.setActiveObject(obj);
      fabricCanvas.renderAll();
      renderLayersTree();
    });

    // Visibility toggle
    node.querySelector('.btn-toggle-vis').addEventListener('click', (e) => {
      e.stopPropagation();
      obj.set('visible', obj.visible === false ? true : false);
      fabricCanvas.renderAll();
      renderLayersTree();
    });

    // Lock toggle
    node.querySelector('.btn-toggle-lock').addEventListener('click', (e) => {
      e.stopPropagation();
      const isLocked = !obj.lockMovementX;
      obj.set({
        lockMovementX: isLocked,
        lockMovementY: isLocked,
        lockRotation: isLocked,
        lockScalingX: isLocked,
        lockScalingY: isLocked
      });
      fabricCanvas.renderAll();
      renderLayersTree();
    });

    treeEl.appendChild(node);
  });
}

// ==========================================================================
// 7. NON-DESTRUCTIVE IMAGE ADJUSTMENTS & PRESETS
// ==========================================================================
function applyCanvasAdjustments() {
  const adj = StudioState.adjustments;
  
  // Fabric.js Filter Pipeline
  const bgObjects = fabricCanvas.getObjects().filter(o => o.type === 'image' || o.name === 'Background');

  bgObjects.forEach(obj => {
    if (obj.type === 'image') {
      obj.filters = [];
      
      if (adj.brightness !== 0) {
        obj.filters.push(new fabric.Image.filters.Brightness({ brightness: adj.brightness / 100 }));
      }
      if (adj.contrast !== 0) {
        obj.filters.push(new fabric.Image.filters.Contrast({ contrast: adj.contrast / 100 }));
      }
      if (adj.saturation !== 0) {
        obj.filters.push(new fabric.Image.filters.Saturation({ saturation: adj.saturation / 100 }));
      }
      if (adj.hueRotate !== 0) {
        obj.filters.push(new fabric.Image.filters.HueRotation({ rotation: adj.hueRotate * (Math.PI / 180) }));
      }
      if (adj.blur !== 0) {
        obj.filters.push(new fabric.Image.filters.Blur({ blur: adj.blur / 30 }));
      }
      if (adj.sepia !== 0) {
        obj.filters.push(new fabric.Image.filters.Sepia());
      }
      
      obj.applyFilters();
    }
  });

  fabricCanvas.renderAll();
}

function applyAdjustmentPreset(presetName) {
  const presets = {
    normal: { brightness: 0, contrast: 0, saturation: 0, temperature: 0, vibrance: 0, blur: 0, hueRotate: 0, sepia: 0, vignette: 0 },
    cinematic: { brightness: -5, contrast: 28, saturation: 14, temperature: 8, vibrance: 12, blur: 0, hueRotate: 0, sepia: 0, vignette: 30 },
    cyberpunk: { brightness: 10, contrast: 45, saturation: 65, temperature: -15, vibrance: 40, blur: 0, hueRotate: 270, sepia: 0, vignette: 20 },
    warmSunset: { brightness: 6, contrast: 15, saturation: 35, temperature: 35, vibrance: 20, blur: 0, hueRotate: 12, sepia: 25, vignette: 15 },
    arcticGlow: { brightness: 8, contrast: 20, saturation: -10, temperature: -40, vibrance: 15, blur: 0, hueRotate: 190, sepia: 0, vignette: 10 },
    noir: { brightness: -10, contrast: 60, saturation: -100, temperature: 0, vibrance: 0, blur: 0, hueRotate: 0, sepia: 0, vignette: 45 },
    vintage: { brightness: 8, contrast: -12, saturation: -25, temperature: 20, vibrance: -10, blur: 0, hueRotate: 10, sepia: 55, vignette: 35 },
    pastel: { brightness: 18, contrast: -20, saturation: -30, temperature: 5, vibrance: 10, blur: 0, hueRotate: 0, sepia: 10, vignette: 0 },
    drama: { brightness: -15, contrast: 80, saturation: 20, temperature: -5, vibrance: 30, blur: 0, hueRotate: 0, sepia: 0, vignette: 60 }
  };

  const p = presets[presetName];
  if (!p) return;

  Object.assign(StudioState.adjustments, p);

  // Sync UI sliders
  document.getElementById('adjBrightness').value = p.brightness;
  document.getElementById('valBrightness').textContent = p.brightness;
  document.getElementById('adjContrast').value = p.contrast;
  document.getElementById('valContrast').textContent = p.contrast;
  document.getElementById('adjSaturation').value = p.saturation;
  document.getElementById('valSaturation').textContent = p.saturation;
  document.getElementById('adjTemperature').value = p.temperature;
  document.getElementById('valTemperature').textContent = p.temperature;
  document.getElementById('adjVibrance').value = p.vibrance;
  document.getElementById('valVibrance').textContent = p.vibrance;
  document.getElementById('adjBlur').value = p.blur;
  document.getElementById('valBlur').textContent = p.blur;
  document.getElementById('adjHueRotate').value = p.hueRotate;
  document.getElementById('valHueRotate').textContent = `${p.hueRotate}°`;
  document.getElementById('adjSepia').value = p.sepia;
  document.getElementById('valSepia').textContent = p.sepia;
  document.getElementById('adjVignette').value = p.vignette;
  document.getElementById('valVignette').textContent = p.vignette;

  applyCanvasAdjustments();
  saveHistorySnapshot();
}

// ==========================================================================
// 8. AI LAYERED CREATIVE ENGINE & DESIGN AGENT
// ==========================================================================
function generateAILayeredDesign(promptText) {
  if (!promptText || promptText.trim() === '') return;

  // Show Saving/Generating status
  setAutosaveStatus('Generating AI Layers...', true);

  const lower = promptText.toLowerCase();

  // Determine intent category & palette
  let tpl = StudioTemplates[0]; // default tech hackathon

  if (lower.includes('coffee') || lower.includes('organic') || lower.includes('food') || lower.includes('roast') || lower.includes('drink')) {
    tpl = StudioTemplates[1];
  } else if (lower.includes('music') || lower.includes('party') || lower.includes('synthwave') || lower.includes('cyber') || lower.includes('club')) {
    tpl = StudioTemplates[2];
  } else if (lower.includes('saas') || lower.includes('app') || lower.includes('productivity') || lower.includes('launch') || lower.includes('startup')) {
    tpl = StudioTemplates[3];
  }

  // Load the structured layered composition
  loadTemplateObject(tpl);

  // Trigger celebration confetti
  if (window.confetti) {
    window.confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });
  }

  setAutosaveStatus('Saved', false);
}

function loadTemplateById(id) {
  const tpl = StudioTemplates.find(t => t.id === id);
  if (tpl) loadTemplateObject(tpl);
}

function loadTemplateObject(tpl) {
  if (!fabricCanvas) return;

  fabricCanvas.clear();
  fabricCanvas.setWidth(tpl.width || 1080);
  fabricCanvas.setHeight(tpl.height || 1080);

  // Render elements in order
  tpl.elements.forEach(item => {
    let obj = null;

    if (item.type === 'rect') {
      obj = new fabric.Rect({
        left: item.left,
        top: item.top,
        width: item.width,
        height: item.height,
        fill: item.fill,
        stroke: item.stroke || null,
        strokeWidth: item.strokeWidth || 0,
        rx: item.rx || 0,
        ry: item.ry || 0,
        selectable: item.selectable !== false,
        name: item.name
      });
    } else if (item.type === 'circle') {
      obj = new fabric.Circle({
        left: item.left,
        top: item.top,
        radius: item.radius,
        fill: item.fill,
        stroke: item.stroke || null,
        strokeWidth: item.strokeWidth || 0,
        selectable: item.selectable !== false,
        name: item.name
      });
    } else if (item.type === 'text') {
      obj = new fabric.IText(item.text, {
        left: item.left,
        top: item.top,
        fontSize: item.fontSize || 32,
        fontFamily: item.fontFamily || 'Inter',
        fontWeight: item.fontWeight || 'normal',
        fill: item.fill || '#FFFFFF',
        lineHeight: item.lineHeight || 1.2,
        textAlign: item.textAlign || 'left',
        originX: item.originX || 'left',
        name: item.name
      });
    }

    if (obj) {
      fabricCanvas.add(obj);
    }
  });

  fabricCanvas.renderAll();
  zoomFitCanvas();
  renderLayersTree();
  saveHistorySnapshot();
}

// ==========================================================================
// 9. SMART RESIZE ENGINE (MULTI-FORMAT HIERARCHY PRESERVING)
// ==========================================================================
function smartResizeCanvas(newW, newH, formatName) {
  if (!fabricCanvas) return;

  const oldW = fabricCanvas.width;
  const oldH = fabricCanvas.height;

  const scaleX = newW / oldW;
  const scaleY = newH / oldH;

  fabricCanvas.setWidth(newW);
  fabricCanvas.setHeight(newH);

  // Reflow objects smartly without merely stretching
  const objects = fabricCanvas.getObjects();

  objects.forEach(obj => {
    if (obj.name === 'Background' || (obj.type === 'rect' && obj.width === oldW && obj.height === oldH)) {
      // Scale background container to fill
      obj.set({ width: newW, height: newH, left: 0, top: 0 });
    } else if (obj.type === 'text' || obj.type === 'i-text') {
      // Reposition text maintaining proportions
      const newLeft = obj.left * scaleX;
      const newTop = obj.top * scaleY;
      const newFontSize = Math.round(obj.fontSize * Math.min(scaleX, scaleY));
      obj.set({ left: newLeft, top: newTop, fontSize: Math.max(12, newFontSize) });
    } else {
      // Other shapes & buttons
      obj.set({
        left: obj.left * scaleX,
        top: obj.top * scaleY,
        scaleX: obj.scaleX * Math.min(scaleX, scaleY),
        scaleY: obj.scaleY * Math.min(scaleX, scaleY)
      });
    }
    obj.setCoords();
  });

  fabricCanvas.renderAll();
  zoomFitCanvas();

  // Update status
  StudioState.currentFormat = { name: formatName, width: newW, height: newH };
  document.getElementById('statusCanvasDims').textContent = `${newW} × ${newH} px`;

  saveHistorySnapshot();
}

// ==========================================================================
// 10. BRAND KIT INTELLIGENCE
// ==========================================================================
function applyActiveBrandKit() {
  const brand = BrandProfiles[StudioState.activeBrand];
  if (!brand || !fabricCanvas) return;

  const objects = fabricCanvas.getObjects();

  objects.forEach(obj => {
    if (obj.type === 'text' || obj.type === 'i-text') {
      if (obj.fontSize >= 36) {
        obj.set({ fontFamily: brand.headerFont, fill: brand.colors[3] });
      } else {
        obj.set({ fontFamily: brand.bodyFont, fill: brand.colors[1] });
      }
    } else if (obj.name === 'CTA Button' || (obj.type === 'rect' && obj.width < 400 && obj.height < 100)) {
      obj.set({ fill: brand.colors[0] });
    } else if (obj.type === 'circle' && obj.name !== 'Background') {
      obj.set({ fill: brand.colors[4] || brand.colors[1] });
    }
  });

  fabricCanvas.renderAll();
  saveHistorySnapshot();

  if (window.confetti) {
    window.confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
  }
}

// ==========================================================================
// 11. MOTION STUDIO PLAYBACK
// ==========================================================================
function playMotionPreview() {
  if (!fabricCanvas || StudioState.motion.isPlaying) return;
  StudioState.motion.isPlaying = true;

  const objects = fabricCanvas.getObjects().filter(o => o.name !== 'Background');
  const preset = document.getElementById('selectMotionPreset').value;
  const duration = parseFloat(document.getElementById('motionDuration').value) * 1000;

  objects.forEach((obj, idx) => {
    const origLeft = obj.left;
    const origTop = obj.top;
    const origOpacity = obj.opacity || 1;
    const origScaleX = obj.scaleX;
    const origScaleY = obj.scaleY;

    if (preset === 'slideUp') {
      obj.set({ top: origTop + 60, opacity: 0 });
      obj.animate({ top: origTop, opacity: origOpacity }, {
        duration: duration,
        delay: idx * 120,
        onChange: fabricCanvas.renderAll.bind(fabricCanvas),
        easing: fabric.util.ease.easeOutCubic
      });
    } else if (preset === 'popScale') {
      obj.set({ scaleX: 0.2, scaleY: 0.2, opacity: 0 });
      obj.animate({ scaleX: origScaleX, scaleY: origScaleY, opacity: origOpacity }, {
        duration: duration,
        delay: idx * 140,
        onChange: fabricCanvas.renderAll.bind(fabricCanvas),
        easing: fabric.util.ease.easeOutBack
      });
    } else {
      // Default Fade
      obj.set({ opacity: 0 });
      obj.animate({ opacity: origOpacity }, {
        duration: duration,
        delay: idx * 100,
        onChange: fabricCanvas.renderAll.bind(fabricCanvas)
      });
    }
  });

  setTimeout(() => {
    StudioState.motion.isPlaying = false;
  }, duration + objects.length * 150 + 200);
}

// ==========================================================================
// 12. HISTORY SNAPSHOTS (UNDO / REDO)
// ==========================================================================
function saveHistorySnapshot() {
  if (!fabricCanvas || StudioState.isPerformingHistory) return;

  const json = JSON.stringify(fabricCanvas.toJSON(['name', 'selectable', 'rx', 'ry']));
  
  // Truncate forward history if modifying mid-stack
  StudioState.history = StudioState.history.slice(0, StudioState.historyIndex + 1);
  StudioState.history.push(json);

  if (StudioState.history.length > StudioState.maxHistory) {
    StudioState.history.shift();
  } else {
    StudioState.historyIndex++;
  }

  updateUndoRedoButtons();
  setAutosaveStatus('Saved', false);
}

function undo() {
  if (StudioState.historyIndex > 0) {
    StudioState.isPerformingHistory = true;
    StudioState.historyIndex--;
    const state = StudioState.history[StudioState.historyIndex];
    fabricCanvas.loadFromJSON(state, () => {
      fabricCanvas.renderAll();
      StudioState.isPerformingHistory = false;
      updateUndoRedoButtons();
      renderLayersTree();
    });
  }
}

function redo() {
  if (StudioState.historyIndex < StudioState.history.length - 1) {
    StudioState.isPerformingHistory = true;
    StudioState.historyIndex++;
    const state = StudioState.history[StudioState.historyIndex];
    fabricCanvas.loadFromJSON(state, () => {
      fabricCanvas.renderAll();
      StudioState.isPerformingHistory = false;
      updateUndoRedoButtons();
      renderLayersTree();
    });
  }
}

function updateUndoRedoButtons() {
  const btnUndo = document.getElementById('btnUndo');
  const btnRedo = document.getElementById('btnRedo');

  if (btnUndo) btnUndo.disabled = StudioState.historyIndex <= 0;
  if (btnRedo) btnRedo.disabled = StudioState.historyIndex >= StudioState.history.length - 1;
}

function setAutosaveStatus(text, isSaving) {
  const textEl = document.getElementById('autosaveText');
  const parent = document.getElementById('autosaveStatus');
  if (textEl) textEl.textContent = text;
  if (parent) {
    if (isSaving) parent.classList.add('saving');
    else parent.classList.remove('saving');
  }
}

// ==========================================================================
// 13. ZOOM & CANVAS VIEWPORT HELPERS
// ==========================================================================
function zoomFitCanvas() {
  const stage = document.getElementById('canvasStage');
  if (!stage || !fabricCanvas) return;

  const stageW = stage.clientWidth - 80;
  const stageH = stage.clientHeight - 80;

  const scale = Math.min(stageW / fabricCanvas.width, stageH / fabricCanvas.height, 0.95);
  setZoom(scale);
}

function setZoom(scale) {
  StudioState.zoomScale = Math.max(0.1, Math.min(4, scale));
  const wrapper = document.getElementById('fabricWrapper');
  if (wrapper) {
    wrapper.style.transform = `scale(${StudioState.zoomScale})`;
  }
  const zoomText = document.getElementById('zoomLevelText');
  if (zoomText) {
    zoomText.textContent = `${Math.round(StudioState.zoomScale * 100)}%`;
  }
}

// ==========================================================================
// 14. UI EVENT BINDING & INTERACTIONS
// ==========================================================================
function bindStudioUI() {
  // Mode tabs (Create, Edit, AI, Motion, Showcase)
  document.querySelectorAll('.mode-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.mode-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const view = tab.dataset.view;
      const submode = tab.dataset.submode;

      if (view === 'landing') {
        document.getElementById('viewLanding').classList.add('active');
        document.getElementById('viewStudio').classList.remove('active');
      } else {
        document.getElementById('viewLanding').classList.remove('active');
        document.getElementById('viewStudio').classList.add('active');
        zoomFitCanvas();

        if (submode === 'ai') {
          switchInspectorTab('ai');
        } else if (submode === 'motion') {
          switchInspectorTab('motion');
        } else if (submode === 'edit') {
          switchInspectorTab('properties');
        }
      }
    });
  });

  // Undo / Redo buttons
  document.getElementById('btnUndo').addEventListener('click', undo);
  document.getElementById('btnRedo').addEventListener('click', redo);

  // Zoom buttons
  document.getElementById('btnZoomIn').addEventListener('click', () => setZoom(StudioState.zoomScale * 1.2));
  document.getElementById('btnZoomOut').addEventListener('click', () => setZoom(StudioState.zoomScale / 1.2));
  document.getElementById('btnZoomFit').addEventListener('click', zoomFitCanvas);

  // Tool Rail Buttons
  document.querySelectorAll('.rail-btn[data-tool]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.rail-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tool = btn.dataset.tool;
      handleToolSelect(tool);
    });
  });

  // Inspector Tabs
  document.querySelectorAll('.inspector-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      switchInspectorTab(tab.dataset.tab);
    });
  });

  // Smart Resize Page Chips
  document.querySelectorAll('.page-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.page-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const w = parseInt(chip.dataset.w);
      const h = parseInt(chip.dataset.h);
      const fmt = chip.dataset.format;
      smartResizeCanvas(w, h, fmt);
    });
  });

  // Text Typography Controls
  document.getElementById('propFontFamily').addEventListener('change', (e) => {
    const obj = fabricCanvas.getActiveObject();
    if (obj && (obj.type === 'text' || obj.type === 'i-text')) {
      obj.set({ fontFamily: e.target.value });
      fabricCanvas.renderAll();
      saveHistorySnapshot();
    }
  });

  document.getElementById('propFontSize').addEventListener('input', (e) => {
    const obj = fabricCanvas.getActiveObject();
    if (obj && (obj.type === 'text' || obj.type === 'i-text')) {
      obj.set({ fontSize: parseInt(e.target.value) });
      document.getElementById('valFontSize').textContent = `${e.target.value}px`;
      fabricCanvas.renderAll();
    }
  });
  document.getElementById('propFontSize').addEventListener('change', saveHistorySnapshot);

  document.getElementById('propTextColor').addEventListener('input', (e) => {
    const obj = fabricCanvas.getActiveObject();
    if (obj && (obj.type === 'text' || obj.type === 'i-text')) {
      obj.set({ fill: e.target.value });
      fabricCanvas.renderAll();
    }
  });
  document.getElementById('propTextColor').addEventListener('change', saveHistorySnapshot);

  // Shape Controls
  document.getElementById('propShapeFill').addEventListener('input', (e) => {
    const obj = fabricCanvas.getActiveObject();
    if (obj) {
      obj.set({ fill: e.target.value });
      fabricCanvas.renderAll();
    }
  });
  document.getElementById('propShapeFill').addEventListener('change', saveHistorySnapshot);

  document.getElementById('propCornerRadius').addEventListener('input', (e) => {
    const obj = fabricCanvas.getActiveObject();
    if (obj && obj.type === 'rect') {
      obj.set({ rx: parseInt(e.target.value), ry: parseInt(e.target.value) });
      document.getElementById('valCornerRadius').textContent = `${e.target.value}px`;
      fabricCanvas.renderAll();
    }
  });
  document.getElementById('propCornerRadius').addEventListener('change', saveHistorySnapshot);

  // Adjustment Sliders
  const adjSliders = ['adjBrightness', 'adjContrast', 'adjSaturation', 'adjTemperature', 'adjVibrance', 'adjBlur', 'adjHueRotate', 'adjSepia', 'adjVignette'];
  adjSliders.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const propKey = id.replace('adj', '').toLowerCase();
    el.addEventListener('input', (e) => {
      StudioState.adjustments[propKey] = parseInt(e.target.value);
      const valEl = document.getElementById(`val${id.replace('adj', '')}`);
      if (valEl) valEl.textContent = propKey === 'huerotate' ? `${e.target.value}°` : e.target.value;
      applyCanvasAdjustments();
    });
    el.addEventListener('change', saveHistorySnapshot);
  });

  // Filter Presets
  document.querySelectorAll('.preset-chip[data-preset]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.preset-chip[data-preset]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      applyAdjustmentPreset(chip.dataset.preset);
    });
  });

  // Insert Shapes buttons
  document.getElementById('btnAddRect').addEventListener('click', () => {
    const rect = new fabric.Rect({
      left: fabricCanvas.width / 2 - 100,
      top: fabricCanvas.height / 2 - 60,
      width: 200,
      height: 120,
      rx: 14,
      ry: 14,
      fill: '#7C5CFC',
      name: 'Rounded Card'
    });
    fabricCanvas.add(rect);
    fabricCanvas.setActiveObject(rect);
    fabricCanvas.renderAll();
    saveHistorySnapshot();
  });

  document.getElementById('btnAddCircle').addEventListener('click', () => {
    const circle = new fabric.Circle({
      left: fabricCanvas.width / 2 - 75,
      top: fabricCanvas.height / 2 - 75,
      radius: 75,
      fill: '#06D6A0',
      name: 'Accent Circle'
    });
    fabricCanvas.add(circle);
    fabricCanvas.setActiveObject(circle);
    fabricCanvas.renderAll();
    saveHistorySnapshot();
  });

  document.getElementById('btnAddBadge').addEventListener('click', () => {
    const group = new fabric.Group([
      new fabric.Rect({ width: 180, height: 38, rx: 19, ry: 19, fill: 'rgba(124, 92, 252, 0.25)', stroke: '#7C5CFC', strokeWidth: 1.5 }),
      new fabric.IText('✦ MODERN BADGE', { fontSize: 13, fontFamily: 'Space Grotesk', fontWeight: 'bold', fill: '#06D6A0', left: 24, top: 12 })
    ], { left: fabricCanvas.width / 2 - 90, top: fabricCanvas.height / 2 - 19, name: 'Pill Badge' });
    fabricCanvas.add(group);
    fabricCanvas.setActiveObject(group);
    fabricCanvas.renderAll();
    saveHistorySnapshot();
  });

  // Floating Toolbar actions
  document.getElementById('btnFloatDuplicate').addEventListener('click', () => {
    const obj = fabricCanvas.getActiveObject();
    if (!obj) return;
    obj.clone((cloned) => {
      cloned.set({ left: obj.left + 20, top: obj.top + 20 });
      fabricCanvas.add(cloned);
      fabricCanvas.setActiveObject(cloned);
      fabricCanvas.renderAll();
      saveHistorySnapshot();
    });
  });

  document.getElementById('btnFloatLayerUp').addEventListener('click', () => {
    const obj = fabricCanvas.getActiveObject();
    if (obj) { obj.bringForward(); fabricCanvas.renderAll(); renderLayersTree(); saveHistorySnapshot(); }
  });

  document.getElementById('btnFloatLayerDown').addEventListener('click', () => {
    const obj = fabricCanvas.getActiveObject();
    if (obj) { obj.sendBackwards(); fabricCanvas.renderAll(); renderLayersTree(); saveHistorySnapshot(); }
  });

  document.getElementById('btnFloatDelete').addEventListener('click', () => {
    const obj = fabricCanvas.getActiveObject();
    if (obj) { fabricCanvas.remove(obj); fabricCanvas.discardActiveObject(); fabricCanvas.renderAll(); renderLayersTree(); saveHistorySnapshot(); }
  });

  // Image Upload Handling
  const uploadInput = document.getElementById('imageFileInput');
  document.getElementById('btnUploadImageRail').addEventListener('click', () => uploadInput.click());
  uploadInput.addEventListener('change', handleImageUpload);

  // Brand Kit actions
  renderBrandSwatches();
  document.getElementById('selectBrandKit').addEventListener('change', (e) => {
    StudioState.activeBrand = e.target.value;
    renderBrandSwatches();
  });
  document.getElementById('btnApplyBrandToCanvas').addEventListener('click', applyActiveBrandKit);

  // Motion preview
  document.getElementById('btnPlayMotion').addEventListener('click', playMotionPreview);
  document.getElementById('btnStopMotion').addEventListener('click', () => {
    const state = StudioState.history[StudioState.historyIndex];
    if (state) fabricCanvas.loadFromJSON(state, () => fabricCanvas.renderAll());
  });

  // Export Modal
  document.getElementById('btnOpenExportModal').addEventListener('click', () => {
    document.getElementById('modalExport').classList.add('active');
  });
  document.getElementById('btnCloseExportModal').addEventListener('click', () => {
    document.getElementById('modalExport').classList.remove('active');
  });
  document.getElementById('btnConfirmDownload').addEventListener('click', executeExportDownload);

  // Templates Modal
  document.getElementById('btnTemplatesModal').addEventListener('click', openTemplatesModal);
  document.getElementById('btnCloseTemplatesModal').addEventListener('click', () => {
    document.getElementById('modalTemplates').classList.remove('active');
  });

  // Landing Page Buttons
  document.getElementById('btnLandingStartCreating').addEventListener('click', () => {
    document.getElementById('tabModeCreate').click();
  });
  document.getElementById('btnHeroGenerate').addEventListener('click', () => {
    const prompt = document.getElementById('heroSandboxInput').value;
    document.getElementById('tabModeCreate').click();
    generateAILayeredDesign(prompt);
  });
  document.querySelectorAll('.demo-chip[data-prompt]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.getElementById('tabModeCreate').click();
      generateAILayeredDesign(chip.dataset.prompt);
    });
  });

  // Quick AI Enhancements in Inspector
  const btnAutoEnhance = document.getElementById('btnAutoEnhance');
  if (btnAutoEnhance) {
    btnAutoEnhance.addEventListener('click', () => {
      StudioState.adjustments.brightness = 8;
      StudioState.adjustments.contrast = 18;
      StudioState.adjustments.saturation = 22;
      StudioState.adjustments.vibrance = 16;
      applyAdjustmentPreset('cinematic');
      if (window.confetti) window.confetti({ particleCount: 30, spread: 40 });
    });
  }

  const btnSharpen = document.getElementById('btnSharpen');
  if (btnSharpen) {
    btnSharpen.addEventListener('click', () => {
      StudioState.adjustments.contrast = 35;
      StudioState.adjustments.vibrance = 15;
      applyCanvasAdjustments();
      saveHistorySnapshot();
    });
  }

  const btnRemoveBG = document.getElementById('btnRemoveBackground');
  if (btnRemoveBG) {
    btnRemoveBG.addEventListener('click', () => {
      setAutosaveStatus('AI Removing Background...', true);
      setTimeout(() => {
        const bg = fabricCanvas.getObjects().find(o => o.name === 'Background' || o.name === 'Dark Background' || o.name === 'Deep Blue BG');
        if (bg) {
          bg.set({ fill: 'transparent', opacity: 0 });
          fabricCanvas.renderAll();
          saveHistorySnapshot();
        }
        setAutosaveStatus('Saved', false);
        if (window.confetti) window.confetti({ particleCount: 40, spread: 60 });
      }, 600);
    });
  }

  const btnHarmonize = document.getElementById('btnHarmonizeColors');
  if (btnHarmonize) {
    btnHarmonize.addEventListener('click', () => {
      applyActiveBrandKit();
    });
  }

  // Reset Adjustments
  const btnResetAdj = document.getElementById('btnResetAdjustments');
  if (btnResetAdj) {
    btnResetAdj.addEventListener('click', () => {
      applyAdjustmentPreset('normal');
    });
  }

  // AI Style Remixes
  const btnRemixPremium = document.getElementById('btnRemixPremium');
  if (btnRemixPremium) {
    btnRemixPremium.addEventListener('click', () => {
      StudioState.activeBrand = 'luxeGlow';
      document.getElementById('selectBrandKit').value = 'luxeGlow';
      applyActiveBrandKit();
      applyAdjustmentPreset('cinematic');
    });
  }

  const btnRemixMinimal = document.getElementById('btnRemixMinimal');
  if (btnRemixMinimal) {
    btnRemixMinimal.addEventListener('click', () => {
      const objects = fabricCanvas.getObjects();
      objects.forEach(o => {
        if (o.type === 'circle' && o.name !== 'Background') o.set('opacity', 0);
      });
      fabricCanvas.renderAll();
      saveHistorySnapshot();
    });
  }

  const btnRemixDramatic = document.getElementById('btnRemixDramatic');
  if (btnRemixDramatic) {
    btnRemixDramatic.addEventListener('click', () => {
      applyAdjustmentPreset('drama');
    });
  }

  const btnRemixEditorial = document.getElementById('btnRemixEditorial');
  if (btnRemixEditorial) {
    btnRemixEditorial.addEventListener('click', () => {
      const texts = fabricCanvas.getObjects().filter(o => o.type === 'text' || o.type === 'i-text');
      texts.forEach(t => t.set({ fontFamily: 'Playfair Display' }));
      fabricCanvas.renderAll();
      saveHistorySnapshot();
    });
  }

  // AI Copywriting generator
  const btnGenHeadline = document.getElementById('btnGenHeadline');
  if (btnGenHeadline) {
    btnGenHeadline.addEventListener('click', () => {
      const topic = document.getElementById('aiCopyTopic').value || 'Design Innovation';
      const headlines = [
        `EXPERIENCE\n${topic.toUpperCase()}`,
        `NEXT-GEN ${topic.toUpperCase()}\nSTARTS TODAY`,
        `REVOLUTIONIZING\n${topic.toUpperCase()}`,
        `THE FUTURE OF\n${topic.toUpperCase()}`
      ];
      const selected = headlines[Math.floor(Math.random() * headlines.length)];
      const titleObj = fabricCanvas.getObjects().find(o => (o.type === 'text' || o.type === 'i-text') && o.fontSize > 40);
      if (titleObj) {
        titleObj.set({ text: selected });
        fabricCanvas.renderAll();
        saveHistorySnapshot();
      }
    });
  }

  const btnGenCTA = document.getElementById('btnGenCTA');
  if (btnGenCTA) {
    btnGenCTA.addEventListener('click', () => {
      const ctas = ['JOIN THE MOVEMENT →', 'EXPLORE PLATFORM →', 'CLAIM EXCLUSIVE ACCESS →', 'START CREATING NOW →'];
      const selected = ctas[Math.floor(Math.random() * ctas.length)];
      const ctaObj = fabricCanvas.getObjects().find(o => (o.type === 'text' || o.type === 'i-text') && (o.text.includes('→') || o.text.includes('NOW') || o.text.includes('REGISTER') || o.text.includes('ORDER')));
      if (ctaObj) {
        ctaObj.set({ text: selected });
        fabricCanvas.renderAll();
        saveHistorySnapshot();
      }
    });
  }

  // Brand Logo Insertions
  const btnInsertBrandLogo = document.getElementById('btnInsertBrandLogo');
  if (btnInsertBrandLogo) {
    btnInsertBrandLogo.addEventListener('click', () => {
      const brand = BrandProfiles[StudioState.activeBrand];
      const logoText = new fabric.IText(brand.logoIcon, {
        left: 80,
        top: 80,
        fontSize: 22,
        fontFamily: brand.headerFont,
        fontWeight: 'bold',
        fill: brand.colors[1] || '#06D6A0',
        name: 'Brand Logo'
      });
      fabricCanvas.add(logoText);
      fabricCanvas.setActiveObject(logoText);
      fabricCanvas.renderAll();
      saveHistorySnapshot();
    });
  }

  const btnInsertBrandBadge = document.getElementById('btnInsertBrandBadge');
  if (btnInsertBrandBadge) {
    btnInsertBrandBadge.addEventListener('click', () => {
      const brand = BrandProfiles[StudioState.activeBrand];
      const badge = new fabric.Group([
        new fabric.Rect({ width: 160, height: 32, rx: 16, ry: 16, fill: brand.colors[0], opacity: 0.9 }),
        new fabric.IText(brand.badgeText, { fontSize: 11, fontFamily: brand.headerFont, fontWeight: 'bold', fill: '#FFFFFF', left: 16, top: 9 })
      ], { left: fabricCanvas.width - 240, top: 80, name: 'Brand Watermark' });
      fabricCanvas.add(badge);
      fabricCanvas.setActiveObject(badge);
      fabricCanvas.renderAll();
      saveHistorySnapshot();
    });
  }

  // Presentation Mode Toggle
  const btnPresentation = document.getElementById('btnPresentationMode');
  if (btnPresentation) {
    btnPresentation.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
        zoomFitCanvas();
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });
  }

  // Onboarding modal triggers
  const btnLandingOnboard = document.getElementById('btnLandingOnboarding');
  if (btnLandingOnboard) {
    btnLandingOnboard.addEventListener('click', () => {
      document.getElementById('modalOnboarding').classList.add('active');
    });
  }
  const btnFinishOnboard = document.getElementById('btnFinishOnboarding');
  if (btnFinishOnboard) {
    btnFinishOnboard.addEventListener('click', () => {
      document.getElementById('modalOnboarding').classList.remove('active');
      document.getElementById('tabModeCreate').click();
      if (window.confetti) window.confetti({ particleCount: 50, spread: 60 });
    });
  }

  // Export JSON Project File
  const btnExportJSON = document.getElementById('btnExportJSONProject');
  if (btnExportJSON) {
    btnExportJSON.addEventListener('click', () => {
      const json = JSON.stringify(fabricCanvas.toJSON(['name', 'selectable', 'rx', 'ry']), null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `pixelforge-project-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // Export Theme Config JSON
  const btnExportTheme = document.getElementById('btnExportThemeJSON');
  if (btnExportTheme) {
    btnExportTheme.addEventListener('click', () => {
      const config = {
        theme: StudioState.theme,
        layout: StudioState.layout,
        activeBrand: StudioState.activeBrand,
        adjustments: StudioState.adjustments
      };
      const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `pixelforge-theme-config.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // Reset All Defaults
  const btnResetDefaults = document.getElementById('btnResetAllDefaults');
  if (btnResetDefaults) {
    btnResetDefaults.addEventListener('click', () => {
      if (confirm('Reset entire workspace to default Obsidian setup?')) {
        document.body.setAttribute('data-theme', 'obsidian');
        StudioState.theme = 'obsidian';
        applyAdjustmentPreset('normal');
        loadTemplateById('tpl_tech_hackathon');
      }
    });
  }

  // Template Categories filter
  document.querySelectorAll('#templateCategories .demo-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#templateCategories .demo-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      const cards = document.querySelectorAll('#templatesGrid .template-card');
      cards.forEach(c => {
        if (cat === 'all') {
          c.style.display = 'flex';
        } else {
          c.style.display = c.innerHTML.toLowerCase().includes(cat) ? 'flex' : 'none';
        }
      });
    });
  });

  // Creative Copilot Auto-Fix
  document.getElementById('btnAutoFixDesign').addEventListener('click', () => {
    const brand = BrandProfiles[StudioState.activeBrand];
    applyActiveBrandKit();
    // Center alignment
    const objects = fabricCanvas.getObjects().filter(o => o.type === 'text' || o.type === 'i-text');
    objects.forEach(obj => {
      obj.centerH();
      obj.setCoords();
    });
    fabricCanvas.renderAll();
    saveHistorySnapshot();
    if (window.confetti) window.confetti({ particleCount: 40, spread: 50 });
  });

  // Logo home click
  document.getElementById('btnLogoHome').addEventListener('click', () => {
    document.getElementById('tabModeLanding').click();
  });
}

function switchInspectorTab(tabKey) {
  document.querySelectorAll('.inspector-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-pane').forEach(p => p.style.display = 'none');

  const tab = document.querySelector(`.inspector-tab[data-tab="${tabKey}"]`);
  if (tab) tab.classList.add('active');

  const paneId = `pane${tabKey.charAt(0).toUpperCase() + tabKey.slice(1)}`;
  const pane = document.getElementById(paneId);
  if (pane) pane.style.display = 'flex';
}

function handleToolSelect(tool) {
  StudioState.activeTool = tool;
  
  if (tool === 'text') {
    const text = new fabric.IText('Double Click to Edit', {
      left: fabricCanvas.width / 2 - 120,
      top: fabricCanvas.height / 2 - 20,
      fontSize: 42,
      fontFamily: 'Space Grotesk',
      fill: '#FFFFFF',
      fontWeight: 'bold',
      name: 'Custom Heading'
    });
    fabricCanvas.add(text);
    fabricCanvas.setActiveObject(text);
    fabricCanvas.renderAll();
    saveHistorySnapshot();
    switchInspectorTab('properties');
  } else if (tool === 'shapes') {
    switchInspectorTab('properties');
  } else if (tool === 'ai') {
    switchInspectorTab('ai');
  } else if (tool === 'brand') {
    switchInspectorTab('brand');
  } else if (tool === 'motion') {
    switchInspectorTab('motion');
  } else if (tool === 'assets') {
    openAssetsModal();
  }
}

function handleImageUpload(e) {
  const files = e.target.files;
  if (!files || files.length === 0) return;

  Array.from(files).forEach(file => {
    const reader = new FileReader();
    reader.onload = (evt) => {
      fabric.Image.fromURL(evt.target.result, (img) => {
        // Scale down if huge
        const maxDim = 800;
        if (img.width > maxDim || img.height > maxDim) {
          const s = maxDim / Math.max(img.width, img.height);
          img.scale(s);
        }
        img.set({
          left: fabricCanvas.width / 2 - (img.width * img.scaleX) / 2,
          top: fabricCanvas.height / 2 - (img.height * img.scaleY) / 2,
          name: file.name
        });
        fabricCanvas.add(img);
        fabricCanvas.setActiveObject(img);
        fabricCanvas.renderAll();
        renderLayersTree();
        saveHistorySnapshot();
      });
    };
    reader.readAsDataURL(file);
  });
}

// ==========================================================================
// 15. BRAND SWATCHES RENDERER
// ==========================================================================
function renderBrandSwatches() {
  const container = document.getElementById('brandPaletteSwatches');
  if (!container) return;

  container.innerHTML = '';
  const brand = BrandProfiles[StudioState.activeBrand];
  if (!brand) return;

  brand.colors.forEach(col => {
    const swatch = document.createElement('div');
    swatch.className = 'brand-swatch';
    swatch.style.backgroundColor = col;
    swatch.title = `Apply ${col}`;
    swatch.addEventListener('click', () => {
      const activeObj = fabricCanvas.getActiveObject();
      if (activeObj) {
        activeObj.set({ fill: col });
        fabricCanvas.renderAll();
        saveHistorySnapshot();
      }
    });
    container.appendChild(swatch);
  });

  const headingFontEl = document.getElementById('brandHeadingFont');
  const bodyFontEl = document.getElementById('brandBodyFont');
  if (headingFontEl) headingFontEl.textContent = `${brand.headerFont} Bold`;
  if (bodyFontEl) bodyFontEl.textContent = `${brand.bodyFont} Regular`;
}

// ==========================================================================
// 16. THEME ENGINE & CUSTOM ACCENTS
// ==========================================================================
function bindThemeEngine() {
  // Theme chips
  document.querySelectorAll('.preset-chip[data-theme]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.preset-chip[data-theme]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const theme = chip.dataset.theme;
      document.body.setAttribute('data-theme', theme);
      StudioState.theme = theme;
    });
  });

  // Custom Accent Color
  const accentPicker = document.getElementById('customAccentPicker');
  if (accentPicker) {
    accentPicker.addEventListener('input', (e) => {
      const hex = e.target.value;
      const hsl = hexToHSL(hex);
      document.documentElement.style.setProperty('--accent-h', hsl.h);
      document.documentElement.style.setProperty('--accent-s', `${hsl.s}%`);
      document.documentElement.style.setProperty('--accent-l', `${hsl.l}%`);
    });
  }
}

function hexToHSL(H) {
  let r = 0, g = 0, b = 0;
  if (H.length == 4) {
    r = "0x" + H[1] + H[1]; g = "0x" + H[2] + H[2]; b = "0x" + H[3] + H[3];
  } else if (H.length == 7) {
    r = "0x" + H[1] + H[2]; g = "0x" + H[3] + H[4]; b = "0x" + H[5] + H[6];
  }
  r /= 255; g /= 255; b /= 255;
  let cmin = Math.min(r,g,b), cmax = Math.max(r,g,b), delta = cmax - cmin, h = 0, s = 0, l = 0;
  if (delta == 0) h = 0;
  else if (cmax == r) h = ((g - b) / delta) % 6;
  else if (cmax == g) h = (b - r) / delta + 2;
  else h = (r - g) / delta + 4;
  h = Math.round(h * 60);
  if (h < 0) h += 360;
  l = (cmax + cmin) / 2;
  s = delta == 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  s = +(s * 100).toFixed(1);
  l = +(l * 100).toFixed(1);
  return { h, s, l };
}

// ==========================================================================
// 17. COMMAND PALETTE (⌘K) & SEARCH DISPATCHER
// ==========================================================================
function bindAICommands() {
  const paletteModal = document.getElementById('modalCommandPalette');
  const paletteInput = document.getElementById('commandPaletteInput');
  const paletteList = document.getElementById('paletteList');

  document.getElementById('btnOpenCommandPalette').addEventListener('click', openCommandPalette);

  paletteInput.addEventListener('input', (e) => {
    filterCommandPalette(e.target.value);
  });

  paletteInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      paletteModal.classList.remove('active');
    } else if (e.key === 'Enter') {
      const firstItem = paletteList.querySelector('.palette-item');
      if (firstItem) {
        firstItem.click();
      } else {
        // Treat input as direct natural language AI prompt
        paletteModal.classList.remove('active');
        generateAILayeredDesign(paletteInput.value);
      }
    }
  });
}

function openCommandPalette() {
  const modal = document.getElementById('modalCommandPalette');
  const input = document.getElementById('commandPaletteInput');
  modal.classList.add('active');
  input.value = '';
  input.focus();
  filterCommandPalette('');
}

function filterCommandPalette(query) {
  const list = document.getElementById('paletteList');
  if (!list) return;

  const actions = [
    { label: '✦ AI Generate: Hackathon Poster', action: () => generateAILayeredDesign('Futuristic Tech Hackathon Poster') },
    { label: '✦ AI Generate: Coffee Promo', action: () => generateAILayeredDesign('Artisan Roast Coffee Promo') },
    { label: '✦ AI Generate: Cyberpunk Party', action: () => generateAILayeredDesign('Cyberpunk Synthwave Night') },
    { label: '✦ AI Generate: SaaS Launch', action: () => generateAILayeredDesign('SaaS Launch Promo') },
    { label: 'Resize for Instagram Post (1080×1080)', action: () => smartResizeCanvas(1080, 1080, 'Instagram') },
    { label: 'Resize for Story / Reel (1080×1920)', action: () => smartResizeCanvas(1080, 1920, 'Story') },
    { label: 'Resize for YouTube Thumbnail (1280×720)', action: () => smartResizeCanvas(1280, 720, 'YouTube') },
    { label: 'Apply Brand Kit to Canvas', action: () => applyActiveBrandKit() },
    { label: 'Switch Theme to Aurora', action: () => document.body.setAttribute('data-theme', 'aurora') },
    { label: 'Switch Theme to Obsidian', action: () => document.body.setAttribute('data-theme', 'obsidian') },
    { label: 'Export PNG Artwork', action: () => executeExportDownload() }
  ];

  const filtered = query.trim() === '' ? actions : actions.filter(a => a.label.toLowerCase().includes(query.toLowerCase()));

  list.innerHTML = '';
  filtered.forEach(item => {
    const row = document.createElement('div');
    row.className = 'palette-item';
    row.innerHTML = `
      <div class="palette-item-left">
        <span>${item.label}</span>
      </div>
      <span class="kbd-shortcut">↵</span>
    `;
    row.addEventListener('click', () => {
      document.getElementById('modalCommandPalette').classList.remove('active');
      item.action();
    });
    list.appendChild(row);
  });
}

function handleGlobalKeyShortcuts(e) {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCommandPalette();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    undo();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
    e.preventDefault();
    redo();
  } else if (e.key === 'Delete' || e.key === 'Backspace') {
    const obj = fabricCanvas.getActiveObject();
    if (obj) {
      fabricCanvas.remove(obj);
      fabricCanvas.discardActiveObject();
      fabricCanvas.renderAll();
      renderLayersTree();
      saveHistorySnapshot();
    }
  }
}

// ==========================================================================
// 18. MODALS & EXPORT STUDIO
// ==========================================================================
function openTemplatesModal() {
  const modal = document.getElementById('modalTemplates');
  const grid = document.getElementById('templatesGrid');
  grid.innerHTML = '';

  StudioTemplates.forEach(tpl => {
    const card = document.createElement('div');
    card.className = 'template-card';
    card.innerHTML = `
      <div class="template-thumb" style="background: linear-gradient(135deg, ${tpl.themeColors[0]}, ${tpl.themeColors[1]});">
        <span class="template-badge">${tpl.badge}</span>
      </div>
      <div class="template-meta">
        <div class="template-name">${tpl.name}</div>
        <div class="template-category">${tpl.width} × ${tpl.height} • Editable Layers</div>
      </div>
    `;
    card.addEventListener('click', () => {
      loadTemplateObject(tpl);
      modal.classList.remove('active');
      document.getElementById('tabModeCreate').click();
    });
    grid.appendChild(card);
  });

  modal.classList.add('active');
}

function openAssetsModal() {
  const modal = document.getElementById('modalAssets');
  const grid = document.getElementById('assetsGrid');
  grid.innerHTML = '';

  const assets = [
    { title: 'Neon Gradient Orb', color1: '#7C5CFC', color2: '#06D6A0' },
    { title: 'Golden Luxury Radial', color1: '#D4AF37', color2: '#1C1917' },
    { title: 'Cyber Magenta Mesh', color1: '#F43F5E', color2: '#8B5CF6' },
    { title: 'Emerald Wave', color1: '#10B981', color2: '#064E3B' }
  ];

  assets.forEach(a => {
    const card = document.createElement('div');
    card.className = 'template-card';
    card.innerHTML = `
      <div class="template-thumb" style="background: radial-gradient(circle, ${a.color1}, ${a.color2});"></div>
      <div class="template-meta">
        <div class="template-name">${a.title}</div>
      </div>
    `;
    card.addEventListener('click', () => {
      const circle = new fabric.Circle({
        left: fabricCanvas.width / 2 - 150,
        top: fabricCanvas.height / 2 - 150,
        radius: 150,
        fill: a.color1,
        opacity: 0.8,
        name: a.title
      });
      fabricCanvas.add(circle);
      fabricCanvas.setActiveObject(circle);
      fabricCanvas.renderAll();
      modal.classList.remove('active');
      saveHistorySnapshot();
    });
    grid.appendChild(card);
  });

  modal.classList.add('active');
}

function executeExportDownload() {
  if (!fabricCanvas) return;

  const fmt = document.querySelector('.preset-chip[data-export-fmt].active')?.dataset.exportFmt || 'png';
  const multiplier = parseInt(document.getElementById('exportScaleSelect')?.value || '1');

  const dataURL = fabricCanvas.toDataURL({
    format: fmt === 'jpeg' ? 'jpeg' : 'png',
    quality: 0.95,
    multiplier: multiplier
  });

  const a = document.createElement('a');
  a.href = dataURL;
  a.download = `pixelforge-${Date.now()}.${fmt === 'jpeg' ? 'jpg' : 'png'}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  document.getElementById('modalExport').classList.remove('active');

  if (window.confetti) {
    window.confetti({ particleCount: 60, spread: 70, origin: { y: 0.8 } });
  }
}

// ==========================================================================
// 19. AMBIENT BACKGROUND PARTICLES (WEB THREADS)
// ==========================================================================
function initAmbientBackground() {
  const canvas = document.getElementById('bgAmbientCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const points = Array.from({ length: 35 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25
  }));

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of points) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    }

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          ctx.strokeStyle = `rgba(124, 92, 252, ${0.12 * (1 - dist / 180)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(points[i].x, points[i].y);
          ctx.lineTo(points[j].x, points[j].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
}

function decryptTextReveal(el) {
  if (!el) return;
  const text = el.textContent;
  const glyphs = 'ABCDEFGHIKLMNOPQRSTUVWXYZ0123456789✦❖⚡';
  let frame = 0;
  const interval = setInterval(() => {
    el.textContent = text.split('').map((char, i) => {
      if (i < frame / 3) return text[i];
      return glyphs[Math.floor(Math.random() * glyphs.length)];
    }).join('');
    frame++;
    if (frame / 3 >= text.length) {
      el.textContent = text;
      clearInterval(interval);
    }
  }, 24);
}

// ==========================================================================
// 20. BOOTSTRAP
// ==========================================================================
document.addEventListener('DOMContentLoaded', initStudio);
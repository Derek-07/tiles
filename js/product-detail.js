// ============================================
// LUXETILE — Product Detail Page Logic
// with Three.js 3D Tile Viewer
// ============================================

let currentProduct = null;
let currentQty = 1;

// Three.js globals
let scene, camera, renderer, controls;
let tileMesh, groundMesh;
let autoRotateEnabled = true;

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  loadProduct();
  updateCartCount();
});

// ---- Navbar ----
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

// ---- Load Product ----
function loadProduct() {
  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id'));

  if (!productId) {
    window.location.href = 'index.html';
    return;
  }

  currentProduct = PRODUCTS.find(p => p.id === productId);

  if (!currentProduct) {
    window.location.href = 'index.html';
    return;
  }

  renderProductDetail();
  init3DViewer();
  renderRelatedProducts();
  
  document.title = `${currentProduct.name} — LUXETILE`;
}

// ============================================
// THREE.JS 3D TILE VIEWER
// ============================================

function init3DViewer() {
  const container = document.getElementById('viewer3dContainer');
  const canvas = document.getElementById('tileCanvas');
  if (!container || !canvas) return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  // --- Scene ---
  scene = new THREE.Scene();
  scene.background = null; // transparent, CSS handles background

  // --- Camera ---
  camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(3.5, 3, 3.5);
  camera.lookAt(0, 0, 0);

  // --- Renderer ---
  renderer = new THREE.WebGLRenderer({ 
    canvas: canvas, 
    antialias: true, 
    alpha: true 
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  // --- Lights ---
  // Ambient light for overall illumination
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  // Main directional light (sun-like)
  const mainLight = new THREE.DirectionalLight(0xfff8f0, 1.0);
  mainLight.position.set(5, 8, 4);
  mainLight.castShadow = true;
  mainLight.shadow.mapSize.width = 2048;
  mainLight.shadow.mapSize.height = 2048;
  mainLight.shadow.camera.near = 0.5;
  mainLight.shadow.camera.far = 25;
  mainLight.shadow.camera.left = -5;
  mainLight.shadow.camera.right = 5;
  mainLight.shadow.camera.top = 5;
  mainLight.shadow.camera.bottom = -5;
  mainLight.shadow.bias = -0.001;
  scene.add(mainLight);

  // Fill light from opposite side
  const fillLight = new THREE.DirectionalLight(0xe8f0ff, 0.4);
  fillLight.position.set(-3, 4, -2);
  scene.add(fillLight);

  // Rim/back light for edge definition
  const rimLight = new THREE.DirectionalLight(0xffeedd, 0.3);
  rimLight.position.set(0, 2, -5);
  scene.add(rimLight);

  // Subtle warm point light near camera
  const warmLight = new THREE.PointLight(0xffe4c4, 0.25, 12);
  warmLight.position.set(2, 3, 3);
  scene.add(warmLight);

  // --- Ground Plane (shadow receiver) ---
  const groundGeometry = new THREE.PlaneGeometry(12, 12);
  const groundMaterial = new THREE.ShadowMaterial({ 
    opacity: 0.12 
  });
  groundMesh = new THREE.Mesh(groundGeometry, groundMaterial);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.y = -0.065;
  groundMesh.receiveShadow = true;
  scene.add(groundMesh);

  // --- HDRI Environment ---
  if (typeof THREE.RGBELoader !== 'undefined') {
    new THREE.RGBELoader()
      .setDataType(THREE.UnsignedByteType)
      .load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/equirectangular/royal_esplanade_1k.hdr', function (texture) {
        const pmremGenerator = new THREE.PMREMGenerator(renderer);
        pmremGenerator.compileEquirectangularShader();
        const envMap = pmremGenerator.fromEquirectangular(texture).texture;

        scene.environment = envMap;
        // scene.background = envMap; // Uncomment to make HDRI visible in background
        
        texture.dispose();
        pmremGenerator.dispose();
      });
  }

  // --- Tile Model ---
  createTileModel();

  // --- Orbit Controls ---
  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minDistance = 2;
  controls.maxDistance = 8;
  controls.minPolarAngle = 0.3;
  controls.maxPolarAngle = Math.PI / 2 - 0.05;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.5;
  controls.target.set(0, 0, 0);

  // --- Controls Buttons ---
  setupViewerControls();

  // --- Hide hint on interaction ---
  const hint = document.getElementById('viewer3dHint');
  let hintHidden = false;
  controls.addEventListener('start', () => {
    if (!hintHidden) {
      hint.classList.add('hidden');
      hintHidden = true;
    }
  });

  // --- Resize ---
  window.addEventListener('resize', onWindowResize);

  // --- Animation Loop ---
  animate();
}

function createTileModel() {
  const p = currentProduct;

  // Parse tile size for realistic proportions
  let tileW = 2, tileD = 2;
  if (p.size) {
    const sizeMatch = p.size.match(/(\d+)\s*[×x]\s*(\d+)/i);
    if (sizeMatch) {
      const w = parseInt(sizeMatch[1]);
      const h = parseInt(sizeMatch[2]);
      const maxDim = Math.max(w, h);
      tileW = (w / maxDim) * 2.2;
      tileD = (h / maxDim) * 2.2;
    }
  }

  const tileThickness = 0.12;

  // --- Tile geometry ---
  const geometry = new THREE.BoxGeometry(tileW, tileThickness, tileD);

  // Load texture from product image
  const textureLoader = new THREE.TextureLoader();
  
  const texture = textureLoader.load(
    p.modelTexture || p.image,
    (tex) => {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      tex.encoding = THREE.sRGBEncoding;
      if (tileMesh) tileMesh.material[2].needsUpdate = true;
    },
    undefined,
    () => {
      // On error, use color fallback
      if (tileMesh) {
        tileMesh.material[2].color.set(p.colors[0]);
      }
    }
  );

  // Parse the product color
  const baseColor = new THREE.Color(p.colors[0]);

  // Determine if tile should be glossy or matte
  const isGlossy = p.finish === 'Glossy' || p.finish === 'Polished';
  const roughnessVal = isGlossy ? 0.15 : 0.65;
  const metalnessVal = isGlossy ? 0.05 : 0.0;

  // Side material (edge of the tile)
  const sideMaterial = new THREE.MeshStandardMaterial({
    color: baseColor.clone().multiplyScalar(0.85),
    roughness: 0.7,
    metalness: 0.0,
  });

  // Top face material (with texture)
  const topMaterial = new THREE.MeshStandardMaterial({
    map: texture,
    roughness: roughnessVal,
    metalness: metalnessVal,
    envMapIntensity: isGlossy ? 0.4 : 0.1,
  });

  // Bottom face material
  const bottomMaterial = new THREE.MeshStandardMaterial({
    color: 0xd4c4a8,
    roughness: 0.9,
    metalness: 0.0,
  });

  // BoxGeometry face order: +X, -X, +Y (top), -Y (bottom), +Z, -Z
  const materials = [
    sideMaterial,    // right
    sideMaterial,    // left
    topMaterial,     // top face — this gets the texture
    bottomMaterial,  // bottom
    sideMaterial,    // front
    sideMaterial,    // back
  ];

  tileMesh = new THREE.Mesh(geometry, materials);
  tileMesh.castShadow = true;
  tileMesh.receiveShadow = true;
  tileMesh.position.y = tileThickness / 2;

  // (Removed bevel edge effect that was covering the top texture)

  scene.add(tileMesh);

  // --- Environment sphere for reflections on glossy tiles ---
  // Removed basic sphere, using HDRI for realistic reflections instead
}

function setupViewerControls() {
  // Reset View
  document.getElementById('btnResetView').addEventListener('click', () => {
    controls.reset();
    camera.position.set(3.5, 3, 3.5);
    controls.target.set(0, 0, 0);
    controls.update();
  });

  // Auto Rotate Toggle
  const btnAutoRotate = document.getElementById('btnAutoRotate');
  btnAutoRotate.classList.add('active'); // starts as active
  btnAutoRotate.addEventListener('click', () => {
    autoRotateEnabled = !autoRotateEnabled;
    controls.autoRotate = autoRotateEnabled;
    btnAutoRotate.classList.toggle('active', autoRotateEnabled);
  });

  // Fullscreen
  document.getElementById('btnFullscreen').addEventListener('click', () => {
    const container = document.getElementById('viewer3dContainer');
    if (!document.fullscreenElement) {
      container.requestFullscreen().catch(err => {
        console.log('Fullscreen not supported:', err);
      });
    } else {
      document.exitFullscreen();
    }
  });

  // Handle fullscreen resize
  document.addEventListener('fullscreenchange', () => {
    setTimeout(onWindowResize, 100);
  });
}

function onWindowResize() {
  const container = document.getElementById('viewer3dContainer');
  if (!container || !camera || !renderer) return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

function animate() {
  requestAnimationFrame(animate);

  if (controls) {
    controls.update();
  }

  // Subtle floating animation for the tile
  if (tileMesh) {
    tileMesh.position.y = 0.06 + Math.sin(Date.now() * 0.001) * 0.015;
  }

  if (renderer && scene && camera) {
    renderer.render(scene, camera);
  }
}

// ---- Render Product Detail ----
function renderProductDetail() {
  const p = currentProduct;

  // Breadcrumb
  document.getElementById('breadcrumbCurrent').textContent = p.name;

  // Category
  document.getElementById('detailCategory').textContent = `${p.category} · ${p.material}`;

  // Name
  document.getElementById('detailName').textContent = p.name;

  // Rating
  const starsContainer = document.getElementById('detailStars');
  let starsHTML = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(p.rating)) {
      starsHTML += '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    } else if (i === Math.ceil(p.rating) && p.rating % 1 !== 0) {
      starsHTML += '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" opacity="0.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    } else {
      starsHTML += '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    }
  }
  starsContainer.innerHTML = starsHTML;
  document.getElementById('detailRatingText').textContent = `${p.rating} (${p.reviews} reviews)`;

  // Price
  document.getElementById('detailPrice').textContent = `₹${p.price}`;

  // Description
  document.getElementById('detailDescription').textContent = p.description;

  // Specifications
  const specsGrid = document.getElementById('specsGrid');
  const specs = [
    { label: 'Size', value: p.size },
    { label: 'Finish', value: p.finish },
    { label: 'Material', value: p.material },
    { label: 'Thickness', value: p.thickness },
    { label: 'Water Absorption', value: p.waterAbsorption },
    { label: 'Usage', value: p.usage }
  ];

  specsGrid.innerHTML = specs.map(spec => `
    <div class="spec-item">
      <div class="spec-label">${spec.label}</div>
      <div class="spec-value">${spec.value}</div>
    </div>
  `).join('');

  // Colors
  const colorOptions = document.getElementById('colorOptions');
  colorOptions.innerHTML = p.colors.map((color, i) => `
    <div class="color-swatch ${i === 0 ? 'active' : ''}" 
         style="background-color: ${color}" 
         onclick="selectColor(this)"
         title="Shade ${i + 1}">
    </div>
  `).join('');
}

// ---- Select Color ----
function selectColor(swatch) {
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
  swatch.classList.add('active');
}

// ---- Quantity ----
function changeQty(delta) {
  currentQty = Math.max(1, currentQty + delta);
  document.getElementById('qtyValue').textContent = currentQty;
}

// ---- Add to Cart ----
function addToCart() {
  if (!currentProduct) return;

  let cart = JSON.parse(localStorage.getItem('luxetile_cart') || '[]');
  const existing = cart.find(item => item.id === currentProduct.id);

  if (existing) {
    existing.qty += currentQty;
  } else {
    cart.push({ id: currentProduct.id, qty: currentQty });
  }

  localStorage.setItem('luxetile_cart', JSON.stringify(cart));
  updateCartCount();

  // Visual feedback
  const btn = document.querySelector('.btn-add-cart');
  const originalText = btn.innerHTML;
  btn.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
    Added to Cart!
  `;
  btn.style.background = 'var(--color-accent-dark)';
  
  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.style.background = '';
  }, 2000);
}

// ---- Update Cart Count ----
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('luxetile_cart') || '[]');
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const countEl = document.getElementById('cartCount');

  if (countEl) {
    if (totalItems > 0) {
      countEl.textContent = totalItems;
      countEl.style.display = 'flex';
    } else {
      countEl.style.display = 'none';
    }
  }
}

// ---- Render Related Products ----
function renderRelatedProducts() {
  const grid = document.getElementById('relatedGrid');
  if (!grid || !currentProduct) return;

  let related = PRODUCTS.filter(p => 
    p.id !== currentProduct.id && p.category === currentProduct.category
  );

  if (related.length < 4) {
    const others = PRODUCTS.filter(p => 
      p.id !== currentProduct.id && p.category !== currentProduct.category
    );
    related = [...related, ...others].slice(0, 4);
  } else {
    related = related.slice(0, 4);
  }

  grid.innerHTML = related.map(product => `
    <div class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
      <div class="product-card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy"
          onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, ${product.colors[0]}, ${product.colors[1] || product.colors[0]})'">
        ${product.badge ? `<span class="product-card-badge">${product.badge}</span>` : ''}
      </div>
      <div class="product-card-info">
        <div class="product-card-category">${product.category} · ${product.material}</div>
        <h3 class="product-card-name">${product.name}</h3>
        <div class="product-card-specs">
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
            ${product.size}
          </span>
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            ${product.finish}
          </span>
        </div>
        <div class="product-card-footer">
          <div class="product-card-price">
            <span class="currency">₹</span>
            <span class="amount">${product.price}</span>
            <span class="unit">/sq.ft</span>
          </div>
          <button class="product-card-cart" onclick="event.stopPropagation(); quickAdd(${product.id})" aria-label="Add to cart">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Quick add from related
function quickAdd(id) {
  let cart = JSON.parse(localStorage.getItem('luxetile_cart') || '[]');
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  localStorage.setItem('luxetile_cart', JSON.stringify(cart));
  updateCartCount();
}

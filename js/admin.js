// ============================================
// LUXETILE — Admin Panel Logic
// ============================================

// --- Auth Config ---
const ADMIN_CONFIG = {
  password: 'luxetile@admin',
  securityQ1Answer: 'LUXETILE',
  securityQ2Answer: '2010'
};

let uploadedImageData = null; // base64 string
let previewScene, previewCamera, previewRenderer, previewControls, previewTile;

// ============================================
// AUTHENTICATION
// ============================================

function verifyPassword() {
  const input = document.getElementById('adminPassword').value;
  const errorEl = document.getElementById('passwordError');

  if (input === ADMIN_CONFIG.password) {
    errorEl.textContent = '';
    // Slide to step 2
    document.getElementById('stepPassword').classList.remove('active');
    document.getElementById('stepSecurity').classList.add('active');
    document.getElementById('secQ1').focus();
  } else {
    errorEl.textContent = '✕ Incorrect password. Please try again.';
    shakeElement(document.getElementById('loginCard'));
  }
}

function verifySecurity() {
  const q1 = document.getElementById('secQ1').value.trim().toUpperCase();
  const q2 = document.getElementById('secQ2').value.trim();
  const errorEl = document.getElementById('securityError');

  if (q1 === ADMIN_CONFIG.securityQ1Answer.toUpperCase() && q2 === ADMIN_CONFIG.securityQ2Answer) {
    errorEl.textContent = '';
    sessionStorage.setItem('luxetile_admin_auth', 'true');
    showDashboard();
  } else {
    let msg = '';
    if (q1 !== ADMIN_CONFIG.securityQ1Answer.toUpperCase()) msg += '✕ Answer 1 is incorrect. ';
    if (q2 !== ADMIN_CONFIG.securityQ2Answer) msg += '✕ Answer 2 is incorrect.';
    errorEl.textContent = msg;
    shakeElement(document.getElementById('loginCard'));
  }
}

function shakeElement(el) {
  el.classList.add('shake');
  setTimeout(() => el.classList.remove('shake'), 600);
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
  } else {
    input.type = 'password';
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  }
}

function adminLogout() {
  sessionStorage.removeItem('luxetile_admin_auth');
  location.reload();
}

function showDashboard() {
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('adminDashboard').style.display = 'block';
  loadDashboard();
}

// ============================================
// DASHBOARD
// ============================================

function loadDashboard() {
  updateStats();
  renderProductList();
  setupUploadArea();
}

function updateStats() {
  const all = getAllProducts();
  const custom = getCustomProducts();
  const cats = new Set(all.map(p => p.category));

  document.getElementById('statTotal').textContent = all.length;
  document.getElementById('statCustom').textContent = custom.length;
  document.getElementById('statCategories').textContent = cats.size;
}

// ============================================
// IMAGE UPLOAD
// ============================================

function setupUploadArea() {
  const area = document.getElementById('uploadArea');
  const input = document.getElementById('tileImageInput');

  // Click to upload
  area.addEventListener('click', (e) => {
    if (e.target.closest('.upload-remove')) return;
    input.click();
  });

  // Drag and drop
  area.addEventListener('dragover', (e) => {
    e.preventDefault();
    area.classList.add('drag-over');
  });

  area.addEventListener('dragleave', () => {
    area.classList.remove('drag-over');
  });

  area.addEventListener('drop', (e) => {
    e.preventDefault();
    area.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      processImage(file);
    }
  });
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (file) processImage(file);
}

function processImage(file) {
  if (file.size > 5 * 1024 * 1024) {
    alert('Image too large. Max 5MB.');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    uploadedImageData = e.target.result;

    // Show preview
    document.getElementById('uploadPlaceholder').style.display = 'none';
    document.getElementById('uploadPreview').style.display = 'flex';
    document.getElementById('previewImg').src = uploadedImageData;

    // Show & init 3D preview
    document.getElementById('form3dPreview').style.display = 'block';
    setTimeout(() => init3DPreview(uploadedImageData), 100);
  };
  reader.readAsDataURL(file);
}

function removeUpload() {
  uploadedImageData = null;
  document.getElementById('uploadPlaceholder').style.display = 'flex';
  document.getElementById('uploadPreview').style.display = 'none';
  document.getElementById('form3dPreview').style.display = 'none';
  document.getElementById('tileImageInput').value = '';

  // Cleanup 3D preview
  if (previewRenderer) {
    previewRenderer.dispose();
    previewRenderer = null;
  }
}

// ============================================
// 3D PREVIEW IN ADMIN
// ============================================

function init3DPreview(imageData) {
  const canvas = document.getElementById('previewCanvas');
  const container = document.getElementById('form3dPreview');
  if (!canvas || !container) return;

  // Cleanup old
  if (previewRenderer) {
    previewRenderer.dispose();
  }

  const width = container.clientWidth;
  const height = 280;

  previewScene = new THREE.Scene();
  previewScene.background = null;

  previewCamera = new THREE.PerspectiveCamera(35, width / height, 0.1, 50);
  previewCamera.position.set(3, 2.5, 3);

  previewRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  previewRenderer.setSize(width, height);
  previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  previewRenderer.shadowMap.enabled = true;
  previewRenderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Lights
  previewScene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const dirLight = new THREE.DirectionalLight(0xfff8f0, 1.0);
  dirLight.position.set(4, 6, 3);
  dirLight.castShadow = true;
  previewScene.add(dirLight);
  previewScene.add(new THREE.DirectionalLight(0xe0e8ff, 0.3).position.set(-3, 4, -2));

  // Ground
  const groundGeo = new THREE.PlaneGeometry(8, 8);
  const groundMat = new THREE.ShadowMaterial({ opacity: 0.1 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.07;
  ground.receiveShadow = true;
  previewScene.add(ground);

  // Tile
  const tileGeo = new THREE.BoxGeometry(2, 0.12, 2);
  const textureLoader = new THREE.TextureLoader();
  const texture = textureLoader.load(imageData);
  texture.anisotropy = 8;

  const finishVal = document.getElementById('prodFinish').value;
  const isGlossy = finishVal === 'Glossy' || finishVal === 'Polished';

  const topMat = new THREE.MeshStandardMaterial({
    map: texture,
    roughness: isGlossy ? 0.15 : 0.6,
    metalness: isGlossy ? 0.05 : 0.0,
  });
  const sideMat = new THREE.MeshStandardMaterial({ color: 0xb0a090, roughness: 0.7 });
  const bottomMat = new THREE.MeshStandardMaterial({ color: 0xd4c4a8, roughness: 0.9 });

  previewTile = new THREE.Mesh(tileGeo, [sideMat, sideMat, topMat, bottomMat, sideMat, sideMat]);
  previewTile.castShadow = true;
  previewTile.position.y = 0.06;
  previewScene.add(previewTile);

  // Controls
  previewControls = new THREE.OrbitControls(previewCamera, previewRenderer.domElement);
  previewControls.enableDamping = true;
  previewControls.dampingFactor = 0.08;
  previewControls.enablePan = false;
  previewControls.autoRotate = true;
  previewControls.autoRotateSpeed = 2;
  previewControls.minDistance = 2;
  previewControls.maxDistance = 6;
  previewControls.maxPolarAngle = Math.PI / 2 - 0.05;
  previewControls.target.set(0, 0, 0);

  function animatePreview() {
    if (!previewRenderer) return;
    requestAnimationFrame(animatePreview);
    previewControls.update();
    if (previewTile) {
      previewTile.position.y = 0.06 + Math.sin(Date.now() * 0.001) * 0.01;
    }
    previewRenderer.render(previewScene, previewCamera);
  }
  animatePreview();
}

// ============================================
// ADD NEW PRODUCT
// ============================================

function addNewProduct() {
  if (!uploadedImageData) {
    alert('Please upload a tile image first!');
    return;
  }

  const name = document.getElementById('prodName').value.trim();
  const category = document.getElementById('prodCategory').value;
  const price = parseInt(document.getElementById('prodPrice').value);
  const size = document.getElementById('prodSize').value.trim();
  const finish = document.getElementById('prodFinish').value;
  const material = document.getElementById('prodMaterial').value;

  if (!name || !category || !price || !size || !finish || !material) {
    alert('Please fill in all required fields!');
    return;
  }

  const newProduct = {
    id: getNextProductId(),
    name: name,
    category: category,
    price: price,
    size: size,
    finish: finish,
    material: material,
    description: document.getElementById('prodDescription').value.trim() || `Premium ${material.toLowerCase()} tile with ${finish.toLowerCase()} finish.`,
    image: uploadedImageData, // base64 image — auto becomes 3D texture
    colors: [
      document.getElementById('prodColor1').value,
      document.getElementById('prodColor2').value,
      document.getElementById('prodColor3').value,
    ],
    rating: 4.5 + Math.random() * 0.5,
    reviews: Math.floor(Math.random() * 50) + 5,
    badge: document.getElementById('prodBadge').value.trim(),
    thickness: document.getElementById('prodThickness').value.trim() || '10mm',
    waterAbsorption: document.getElementById('prodAbsorption').value.trim() || '<3%',
    usage: document.getElementById('prodUsage').value,
    isCustom: true
  };

  // Round rating
  newProduct.rating = Math.round(newProduct.rating * 10) / 10;

  // Save to localStorage
  const customProducts = getCustomProducts();
  customProducts.push(newProduct);
  saveCustomProducts(customProducts);

  // Show success
  const btn = document.getElementById('btnAddProduct');
  const origHTML = btn.innerHTML;
  btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Product Added!';
  btn.style.background = '#4CAF50';
  btn.style.borderColor = '#4CAF50';

  setTimeout(() => {
    btn.innerHTML = origHTML;
    btn.style.background = '';
    btn.style.borderColor = '';
  }, 2500);

  // Reset and reload
  resetForm();
  updateStats();
  renderProductList();
}

function resetForm() {
  document.getElementById('addProductForm').reset();
  removeUpload();
  document.getElementById('prodColor1').value = '#D4C4A8';
  document.getElementById('prodColor2').value = '#C4B08C';
  document.getElementById('prodColor3').value = '#B09B78';
}

// ============================================
// PRODUCT LIST IN ADMIN
// ============================================

function renderProductList() {
  const list = document.getElementById('adminProductList');
  const allProducts = getAllProducts();
  const customProducts = getCustomProducts();
  const customIds = new Set(customProducts.map(p => p.id));

  document.getElementById('productCountText').textContent = `Showing ${allProducts.length} products`;

  list.innerHTML = allProducts.map(product => `
    <div class="admin-product-item ${customIds.has(product.id) ? 'custom' : ''}">
      <div class="admin-product-thumb">
        <img src="${product.image}" alt="${product.name}" 
          onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, ${product.colors[0]}, ${product.colors[1]})'">
      </div>
      <div class="admin-product-info">
        <h4>${product.name}</h4>
        <span class="admin-product-meta">${product.category} · ${product.material} · ${product.size}</span>
      </div>
      <div class="admin-product-price">₹${product.price}/sq.ft</div>
      <div class="admin-product-badges">
        ${product.badge ? `<span class="badge-tag">${product.badge}</span>` : ''}
        ${customIds.has(product.id) ? '<span class="badge-custom">Custom</span>' : '<span class="badge-default">Default</span>'}
      </div>
      <div class="admin-product-actions">
        <a href="product.html?id=${product.id}" class="admin-btn-view" title="View 3D">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 9l7-4 7 4M5 9v6l7 4M5 9l7 4m7-4v6l-7 4m0-10v10"/></svg>
        </a>
        ${customIds.has(product.id) ? `
          <button class="admin-btn-delete" onclick="deleteProduct(${product.id})" title="Delete">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
          </button>
        ` : ''}
      </div>
    </div>
  `).join('');
}

function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this product?')) return;

  const customProducts = getCustomProducts().filter(p => p.id !== id);
  saveCustomProducts(customProducts);
  updateStats();
  renderProductList();
}

// ============================================
// INIT
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Check if already authenticated
  if (sessionStorage.getItem('luxetile_admin_auth') === 'true') {
    showDashboard();
  }
});

// Функция вызова красивого Toast-уведомления
function showToast(message) {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span class="toast-icon">✓</span> <span>${message}</span>`;
  
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/**
 * ECHO Store - Main Logic
 */

// Local Storage Helper
const Cart = {
  get() {
    return JSON.parse(localStorage.getItem('ECHO_CART')) || [];
  },
  add(item) {
    const cart = this.get();
    const existing = cart.find(i => i.id === item.id && i.color === item.color && i.size === item.size);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }
    localStorage.setItem('ECHO_CART', JSON.stringify(cart));
    this.updateBadge();
  },
  remove(index) {
    const cart = this.get();
    cart.splice(index, 1);
    localStorage.setItem('ECHO_CART', JSON.stringify(cart));
    this.updateBadge();
  },
  clear() {
    localStorage.removeItem('ECHO_CART');
    this.updateBadge();
  },
  updateBadge() {
    const badge = document.getElementById('cart-badge');
    if (!badge) return;
    const cart = this.get();
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    badge.textContent = totalCount;
  }
};

// Global Init
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateBadge();
  initPage();
});

function initPage() {
  const path = window.location.pathname;

  if (path.includes('catalog.html')) {
    initCatalog();
  } else if (path.includes('product.html')) {
    initProductPage();
  } else if (path.includes('cart.html')) {
    initCartPage();
  }
}

/* Catalog Filter System */
function initCatalog() {
  const grid = document.getElementById('catalog-grid');
  const searchInput = document.getElementById('filter-search');
  const categorySelect = document.getElementById('filter-category');
  const brandSelect = document.getElementById('filter-brand');
  const genderSelect = document.getElementById('filter-gender');

  function render() {
    if (!grid) return;
    grid.innerHTML = '';

    const query = searchInput ? searchInput.value.toLowerCase() : '';
    const cat = categorySelect ? categorySelect.value : '';
    const brand = brandSelect ? brandSelect.value : '';
    const gender = genderSelect ? genderSelect.value : '';

    const filtered = PRODUCTS.filter(p => {
      const matchQuery = p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query);
      const matchCat = !cat || p.category === cat;
      const matchBrand = !brand || p.brand === brand;
      const matchGender = !gender || p.gender === gender || p.gender === 'Унисекс';
      return matchQuery && matchCat && matchBrand && matchGender;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">Товары не найдены</div>';
      return;
    }

    // Drop 1 separator at the beginning
    const drop1 = document.createElement('div');
    drop1.className = 'drop-separator';
    drop1.innerHTML = '<h2>Drop 1</h2>';
    grid.appendChild(drop1);

    filtered.forEach((p, index) => {
      // Drop 2 separator after 14 products
      if (index === 14) {
        const drop2 = document.createElement('div');
        drop2.className = 'drop-separator';
        drop2.id = 'drop-2-anchor';
        drop2.innerHTML = '<h2>Drop 2</h2>';
        grid.appendChild(drop2);
      }

      const minPrice = Math.min(...p.variants.map(v => v.price));
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-image-container">
          <img src="${p.images[0]}" alt="${p.name}" loading="lazy" onerror="this.onerror=null; this.src='https://via.placeholder.com/400x400/141414/8E8E93?text=ECHO+DROP';">
        </div>
        <div class="product-details">
          <span class="product-brand">${p.brand}</span>
          <h3 class="product-name">${p.name}</h3>
          <div class="product-price">от ${minPrice.toLocaleString('ru-RU')} ₽</div>
          <a href="product.html?id=${p.id}" class="btn-secondary" style="width: 100%; text-align: center;">Подробнее</a>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  [searchInput, categorySelect, brandSelect, genderSelect].forEach(el => {
    if (el) el.addEventListener('input', render);
  });

  render();

  // Scroll to drop if specified in URL
  const params = new URLSearchParams(window.location.search);
  const drop = params.get('drop');
  if (drop === '2') {
    setTimeout(() => {
      const drop2Element = document.getElementById('drop-2-anchor');
      if (drop2Element) {
        drop2Element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  }
}

/* Product Detail Page Renderer */
function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    document.body.innerHTML = '<h2 style="text-align:center; margin-top:100px;">Товар не найден</h2>';
    return;
  }

  document.getElementById('product-brand').textContent = product.brand;
  document.getElementById('product-title').textContent = product.name;
  
  // Slider Logic
  const sliderWrapper = document.getElementById('slider-wrapper');
  const sliderDots = document.getElementById('slider-dots');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  
  let currentSlide = 0;
  // Фильтруем пустые значения и дубликаты, если они есть
  const images = (product.images || []).filter(img => img && img.trim() !== "");

  function initSlider() {
    sliderWrapper.innerHTML = '';
    sliderDots.innerHTML = '';
    
    if (images.length === 0) {
      // Если фото нет совсем, показываем одну заглушку
      const slide = document.createElement('div');
      slide.className = 'slider-slide';
      slide.innerHTML = `<img src="https://via.placeholder.com/600x600/141414/8E8E93?text=ECHO+PRODUCT" alt="${product.name}">`;
      sliderWrapper.appendChild(slide);
      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
      if (sliderDots) sliderDots.style.display = 'none';
      return;
    }

    images.forEach((img, idx) => {
      const slide = document.createElement('div');
      slide.className = 'slider-slide';
      slide.innerHTML = `<img src="${img}" alt="${product.name}">`;
      sliderWrapper.appendChild(slide);
      
      const dot = document.createElement('div');
      dot.className = `dot ${idx === 0 ? 'active' : ''}`;
      dot.onclick = () => goToSlide(idx);
      sliderDots.appendChild(dot);
    });

    if (images.length <= 1) {
      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
      if (sliderDots) sliderDots.style.display = 'none';
    } else {
      if (prevBtn) prevBtn.style.display = 'flex';
      if (nextBtn) nextBtn.style.display = 'flex';
      if (sliderDots) sliderDots.style.display = 'flex';
    }
  }

  function updateSlider() {
    const slideWidth = sliderWrapper.offsetWidth;
    sliderWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll('.slider-dots .dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlide);
    });
  }

  // Force recalculation on window resize
  window.addEventListener('resize', updateSlider);

  function goToSlide(idx) {
    if (images.length <= 1) return;
    currentSlide = idx;
    updateSlider();
  }

  function nextSlide() {
    if (images.length <= 1) return;
    currentSlide = (currentSlide + 1) % images.length;
    updateSlider();
  }

  function prevSlide() {
    if (images.length <= 1) return;
    currentSlide = (currentSlide - 1 + images.length) % images.length;
    updateSlider();
  }

  if (prevBtn) prevBtn.onclick = prevSlide;
  if (nextBtn) nextBtn.onclick = nextSlide;

  // Swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;
  
  const sliderContainer = document.getElementById('product-slider');
  if (sliderContainer) {
    sliderContainer.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, false);
    
    sliderContainer.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, false);
  }

  function handleSwipe() {
    if (touchEndX < touchStartX - 50) nextSlide();
    if (touchEndX > touchStartX + 50) prevSlide();
  }

  initSlider();

  // Извлекаем все уникальные цвета для конкретного товара
  const colors = [...new Set(product.variants.map(v => v.color))];
  let selectedColor = colors[0];
  let selectedSize = '';
  let selectedPrice = 0;

  const colorWrapper = document.getElementById('color-options');
  const colorGroup = document.getElementById('color-group');
  
  // Если у товара всего 1 цвет — скрываем переключатель цветов
  if (colors.length <= 1) {
    if (colorGroup) colorGroup.style.display = 'none';
  } else {
    if (colorGroup) colorGroup.style.display = 'block';
    colorWrapper.innerHTML = '';
    colors.forEach(c => {
      const btn = document.createElement('button');
      btn.className = `opt-btn ${c === selectedColor ? 'active' : ''}`;
      btn.textContent = c;
      btn.onclick = () => {
        selectedColor = c;
        document.querySelectorAll('#color-options .opt-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateSizes();
      };
      colorWrapper.appendChild(btn);
    });
  }

  // Динамическое обновление размеров и цен в зависимости от выбранного цвета
  function updateSizes() {
    const availableVariants = product.variants.filter(v => v.color === selectedColor);
    const sizeWrapper = document.getElementById('size-options');
    sizeWrapper.innerHTML = '';

    selectedSize = availableVariants[0].size;
    selectedPrice = availableVariants[0].price;

    availableVariants.forEach(v => {
      const btn = document.createElement('button');
      btn.className = `opt-btn ${v.size === selectedSize ? 'active' : ''}`;
      btn.textContent = v.size;
      btn.onclick = () => {
        selectedSize = v.size;
        selectedPrice = v.price;
        document.querySelectorAll('#size-options .opt-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('product-price').textContent = `${selectedPrice.toLocaleString('ru-RU')} ₽`;
      };
      sizeWrapper.appendChild(btn);
    });

    document.getElementById('product-price').textContent = `${selectedPrice.toLocaleString('ru-RU')} ₽`;
  }

  updateSizes();

  document.getElementById('add-to-cart-btn').onclick = () => {
    Cart.add({
      id: product.id,
      name: product.name,
      brand: product.brand,
      color: selectedColor,
      size: selectedSize,
      price: selectedPrice,
      image: product.images[0]
    });
    showToast(`Товар добавлен в корзину: ${selectedColor} / ${selectedSize}`);
  };
}

/* Cart & Checkout Logic */
function initCartPage() {
  const container = document.getElementById('cart-items');
  const totalPriceEl = document.getElementById('cart-total');
  const modal = document.getElementById('checkout-modal');
  const checkoutBtn = document.getElementById('checkout-btn');

  function renderCart() {
    const cart = Cart.get();
    if (!container) return;
    container.innerHTML = '';

    if (cart.length === 0) {
      container.innerHTML = '<p style="color: var(--text-muted);">Ваша корзина пуста</p>';
      if (totalPriceEl) totalPriceEl.textContent = '0 ₽';
      if (checkoutBtn) checkoutBtn.style.display = 'none';
      return;
    }

    if (checkoutBtn) checkoutBtn.style.display = 'block';
    let total = 0;

    cart.forEach((item, index) => {
      total += item.price * item.quantity;
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h4>${item.name}</h4>
          <p style="font-size:12px; color:var(--text-muted);">Цвет: ${item.color} | Размер: ${item.size}</p>
        </div>
        <div>Кол-во: ${item.quantity}</div>
        <div><strong>${(item.price * item.quantity).toLocaleString('ru-RU')} ₽</strong></div>
        <button onclick="removeItem(${index})" style="color: var(--accent-red); font-weight: bold;">✕</button>
      `;
      container.appendChild(row);
    });

    if (totalPriceEl) totalPriceEl.textContent = `${total.toLocaleString('ru-RU')} ₽`;
  }

  window.removeItem = (index) => {
    Cart.remove(index);
    renderCart();
  };

  if (checkoutBtn) {
    checkoutBtn.onclick = () => modal.classList.add('active');
  }

  window.closeModal = () => modal.classList.remove('active');

  window.sendOrder = (platform) => {
    const cart = Cart.get();
    let text = "Здравствуйте!\nХочу оформить заказ.\n\nТовары:\n";
    let total = 0;

    cart.forEach(i => {
      text += `• ${i.name} (${i.color}, ${i.size}) x${i.quantity} - ${i.price * i.quantity} ₽\n`;
      total += i.price * i.quantity;
    });

    text += `\nОбщая сумма: ${total.toLocaleString('ru-RU')} ₽`;

    const encoded = encodeURIComponent(text);

    if (platform === 'telegram') {
      window.open(`https://t.me/zakazonline12?text=${encoded}`, '_blank');
    } else if (platform === 'max') {
      window.open(`https://max.ru/u/f9LHodD0cOLMxpCIGCv_CK6TE8P1ViqG8c9FyyFg-lXuAgVlczqTOVm-am8`, '_blank');
    }
  };

  renderCart();
}
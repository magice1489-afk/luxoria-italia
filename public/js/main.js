/* ========================================
   LUXORIA ITALIA — Main JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ========================================
  // State
  // ========================================
  let menuData = {};
  let cart = JSON.parse(localStorage.getItem('luxoriaCart')) || [];
  let currentCategory = 'pasta';

  // ========================================
  // DOM Elements
  // ========================================
  const header = document.getElementById('header');
  const themeToggle = document.getElementById('themeToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('nav');
  const cartBtn = document.getElementById('cartBtn');
  const cartCount = document.getElementById('cartCount');
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartClose = document.getElementById('cartClose');
  const cartItems = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartFooter = document.getElementById('cartFooter');
  const cartTotal = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutOverlay = document.getElementById('checkoutOverlay');
  const checkoutClose = document.getElementById('checkoutClose');
  const checkoutForm = document.getElementById('checkoutForm');
  const checkoutItems = document.getElementById('checkoutItems');
  const checkoutTotal = document.getElementById('checkoutTotal');
  const paymentModal = document.getElementById('paymentModal');
  const paymentOverlay = document.getElementById('paymentOverlay');
  const paymentForm = document.getElementById('paymentForm');
  const paymentAmount = document.getElementById('paymentAmount');
  const successModal = document.getElementById('successModal');
  const successOverlay = document.getElementById('successOverlay');
  const successClose = document.getElementById('successClose');
  const orderNumber = document.getElementById('orderNumber');
  const chat = document.getElementById('chat');
  const chatToggle = document.getElementById('chatToggle');
  const chatWindow = document.getElementById('chatWindow');
  const chatClose = document.getElementById('chatClose');
  const chatMessages = document.getElementById('chatMessages');
  const chatQuickReplies = document.getElementById('chatQuickReplies');
  const menuGrid = document.getElementById('menuGrid');
  const menuTabs = document.querySelectorAll('.menu__tab');

  // ========================================
  // Theme Toggle
  // ========================================
  const savedTheme = localStorage.getItem('luxoriaTheme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('luxoriaTheme', newTheme);
  });

  // ========================================
  // Mobile Menu
  // ========================================
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    nav.classList.toggle('open');
  });

  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuBtn.classList.remove('active');
      nav.classList.remove('open');
    });
  });

  // ========================================
  // Header Scroll Effect
  // ========================================
  const handleHeaderScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();

  // ========================================
  // Fetch Menu
  // ========================================
  const fetchMenu = async () => {
    try {
      const response = await fetch('/api/menu');
      menuData = await response.json();
      renderMenu(currentCategory);
    } catch (error) {
      console.error('Error fetching menu:', error);
    }
  };

  // ========================================
  // Render Menu
  // ========================================
  const renderMenu = (category) => {
    const items = menuData[category] || [];
    menuGrid.innerHTML = items.map((item, index) => `
      <div class="menu-item" style="transition-delay: ${index * 50}ms">
        <div class="menu-item__image">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div class="menu-item__content">
          <h3 class="menu-item__name">${item.name}</h3>
          <p class="menu-item__description">${item.description}</p>
          <div class="menu-item__footer">
            <span class="menu-item__price">${item.price} ₽</span>
            <button class="menu-item__btn" data-id="${item.id}" data-category="${category}">
              В корзину
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Add click listeners to buttons
    document.querySelectorAll('.menu-item__btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        const category = e.target.dataset.category;
        const item = menuData[category].find(i => i.id === id);
        addToCart(item);
      });
    });

    // Trigger animation
    setTimeout(() => {
      document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.add('visible');
      });
    }, 100);
  };

  // ========================================
  // Menu Tabs
  // ========================================
  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      renderMenu(currentCategory);
    });
  });

  // ========================================
  // Cart Functions
  // ========================================
  const saveCart = () => {
    localStorage.setItem('luxoriaCart', JSON.stringify(cart));
    updateCartCount();
  };

  const updateCartCount = () => {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = count;
    cartCount.style.display = count > 0 ? 'flex' : 'none';
  };

  const addToCart = (item) => {
    const existingItem = cart.find(i => i.id === item.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({ ...item, quantity: 1 });
    }
    saveCart();
    renderCart();
    openCart();
  };

  const removeFromCart = (id) => {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
  };

  const updateQuantity = (id, delta) => {
    const item = cart.find(i => i.id === id);
    if (item) {
      item.quantity += delta;
      if (item.quantity <= 0) {
        removeFromCart(id);
      } else {
        saveCart();
        renderCart();
      }
    }
  };

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const renderCart = () => {
    if (cart.length === 0) {
      cartItems.innerHTML = '';
      cartEmpty.style.display = 'flex';
      cartFooter.style.display = 'none';
    } else {
      cartEmpty.style.display = 'none';
      cartFooter.style.display = 'block';
      cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
          <div class="cart-item__image">
            <img src="${item.image}" alt="${item.name}">
          </div>
          <div class="cart-item__content">
            <h4 class="cart-item__name">${item.name}</h4>
            <span class="cart-item__price">${item.price * item.quantity} ₽</span>
            <div class="cart-item__actions">
              <div class="cart-item__qty">
                <button onclick="updateQuantity('${item.id}', -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity('${item.id}', 1)">+</button>
              </div>
              <button class="cart-item__remove" onclick="removeFromCart('${item.id}')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      `).join('');
      cartTotal.textContent = `${getCartTotal()} ₽`;
    }
  };

  // Make functions global for onclick handlers
  window.updateQuantity = updateQuantity;
  window.removeFromCart = removeFromCart;

  // ========================================
  // Cart Sidebar
  // ========================================
  const openCart = () => {
    cartSidebar.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeCart = () => {
    cartSidebar.classList.remove('open');
    document.body.style.overflow = '';
  };

  cartBtn.addEventListener('click', openCart);
  cartOverlay.addEventListener('click', closeCart);
  cartClose.addEventListener('click', closeCart);

  // ========================================
  // Checkout Modal
  // ========================================
  const openCheckout = () => {
    if (cart.length === 0) return;
    
    checkoutItems.innerHTML = cart.map(item => `
      <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 0.875rem;">
        <span>${item.name} × ${item.quantity}</span>
        <span>${item.price * item.quantity} ₽</span>
      </div>
    `).join('');
    
    checkoutTotal.textContent = `${getCartTotal()} ₽`;
    checkoutModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeCheckout = () => {
    checkoutModal.classList.remove('open');
    document.body.style.overflow = '';
  };

  checkoutBtn.addEventListener('click', openCheckout);
  checkoutOverlay.addEventListener('click', closeCheckout);
  checkoutClose.addEventListener('click', closeCheckout);

  // ========================================
  // Checkout Form
  // ========================================
  checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(checkoutForm);
    const orderData = {
      items: cart,
      total: getCartTotal(),
      customer: {
        name: formData.get('name'),
        phone: formData.get('phone')
      },
      deliveryAddress: formData.get('address'),
      deliveryTime: formData.get('time'),
      paymentMethod: formData.get('payment')
    };

    // If paying by card, show payment modal
    if (orderData.paymentMethod === 'card') {
      paymentAmount.textContent = `${getCartTotal()} ₽`;
      closeCheckout();
      paymentModal.classList.add('open');
      return;
    }

    // Submit order
    await submitOrder(orderData);
  });

  // ========================================
  // Payment Form
  // ========================================
  paymentOverlay.addEventListener('click', () => {
    paymentModal.classList.remove('open');
  });

  paymentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Simulate payment processing
    const submitBtn = paymentForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Обработка...';
    submitBtn.disabled = true;

    await new Promise(resolve => setTimeout(resolve, 2000));

    paymentModal.classList.remove('open');
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    paymentForm.reset();

    // Submit order after payment
    const formData = new FormData(checkoutForm);
    await submitOrder({
      items: cart,
      total: getCartTotal(),
      customer: {
        name: formData.get('name'),
        phone: formData.get('phone')
      },
      deliveryAddress: formData.get('address'),
      deliveryTime: formData.get('time'),
      paymentMethod: 'card'
    });
  });

  // ========================================
  // Submit Order
  // ========================================
  const submitOrder = async (orderData) => {
    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
      });

      const result = await response.json();

      if (result.success) {
        // Clear cart
        cart = [];
        saveCart();
        renderCart();
        closeCheckout();

        // Show success modal
        orderNumber.textContent = `#${result.orderId}`;
        successModal.classList.add('open');
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      alert('Произошла ошибка при оформлении заказа. Попробуйте снова.');
    }
  };

  // ========================================
  // Success Modal
  // ========================================
  successOverlay.addEventListener('click', () => {
    successModal.classList.remove('open');
    document.body.style.overflow = '';
  });

  successClose.addEventListener('click', () => {
    successModal.classList.remove('open');
    document.body.style.overflow = '';
  });

  // ========================================
  // Chat
  // ========================================
  const chatResponses = {
    'Где мой заказ': 'Вы можете отслеживать статус заказа в личном кабинете или связаться с нами по телефону +7 (999) 000-00-00. Среднее время доставки — 45-60 минут.',
    'Сколько доставка': 'Доставка по Нижневартовску бесплатная при заказе от 3000₽. При меньшей сумме заказа — 300₽.',
    'Меню': 'Наше меню включает пасту, пиццу, ризотто, закуски и десерты. Перейдите в раздел "Меню" чтобы увидеть все блюда.'
  };

  const openChat = () => {
    chat.classList.add('open');
  };

  const closeChat = () => {
    chat.classList.remove('open');
  };

  const addMessage = (text, isUser = false) => {
    const message = document.createElement('div');
    message.className = `chat__message ${isUser ? 'chat__message--user' : 'chat__message--bot'}`;
    message.innerHTML = `<p>${text}</p>`;
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  chatToggle.addEventListener('click', openChat);
  chatClose.addEventListener('click', closeChat);

  chatQuickReplies.addEventListener('click', (e) => {
    if (e.target.classList.contains('chat__quick-reply')) {
      const message = e.target.dataset.message;
      addMessage(message, true);
      
      // Simulate bot response
      setTimeout(() => {
        const response = chatResponses[message] || 'Извините, я не понял вопрос. Пожалуйста, свяжитесь с нами по телефону.';
        addMessage(response);
      }, 500);
    }
  });

  // ========================================
  // Scroll Animations
  // ========================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in, .menu-item, .review-card, .contact-card, .feature').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });

  // ========================================
  // Phone Input Mask
  // ========================================
  const phoneInput = document.getElementById('customerPhone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 0) {
        if (value[0] === '7' || value[0] === '8') {
          value = value.slice(1);
        }
        value = '7' + value;
      }
      if (value.length > 11) value = value.slice(0, 11);
      
      let formatted = '+7';
      if (value.length > 1) formatted += ' (' + value.slice(1, 4);
      if (value.length > 4) formatted += ') ' + value.slice(4, 7);
      if (value.length > 7) formatted += '-' + value.slice(7, 9);
      if (value.length > 9) formatted += '-' + value.slice(9, 11);
      
      e.target.value = formatted;
    });
  };

  // ========================================
  // Card Input Formatting
  // ========================================
  const cardNumber = document.getElementById('cardNumber');
  const cardExpiry = document.getElementById('cardExpiry');
  const cardCvv = document.getElementById('cardCvv');

  if (cardNumber) {
    cardNumber.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      value = value.slice(0, 16);
      e.target.value = value.replace(/(.{4})/g, '$1 ').trim();
    });
  }

  if (cardExpiry) {
    cardExpiry.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      value = value.slice(0, 4);
      if (value.length >= 2) {
        e.target.value = value.slice(0, 2) + '/' + value.slice(2);
      } else {
        e.target.value = value;
      }
    });
  }

  if (cardCvv) {
    cardCvv.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
    });
  }

  // ========================================
  // Initialize
  // ========================================
  fetchMenu();
  updateCartCount();
  renderCart();
});

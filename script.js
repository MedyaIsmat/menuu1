// ====== Menu Data ======
const menuItems = {
    1: {
      id: 1,
      name: "شوربة الخضار",
      name_en: "Vegetable Soup",
      name_ku: "شۆربای سەوزە",
      description: "شوربة خضار طازجة مع أعشاب وتوابل خاصة",
      description_en: "Fresh vegetable soup with special herbs and spices",
      description_ku: "شۆربای سەوزەی تازە لەگەڵ گیاکان و بەهاراتی تایبەت",
      price: 3000,
      category: "starters",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    2: {
      id: 2,
      name: "خبز الثوم",
      name_en: "Garlic Bread",
      name_ku: "نانێک سیر",
      description: "خبز طازج بالثوم والأعشاب مع جبنة موزاريلا",
      description_en: "Fresh bread with garlic, herbs, and mozzarella cheese",
      description_ku: "نانێک تازە لەگەڵ سیر، گیاکان، و پەنیری موزارێلا",
      price: 2500,
      category: "starters",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d9d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    3: {
      id: 3,
      name: "سلطة لونا الخاصة",
      name_en: "Luna Special Salad",
      name_ku: "سەلاطەی تایبەتی لونا",
      description: "خليط من الخضار الطازجة مع صلصة خاصة",
      description_en: "Mix of fresh vegetables with special sauce",
      description_ku: "تێکەڵەیەک لە سەوزەی تازە لەگەڵ سۆسی تایبەت",
      price: 4500,
      category: "starters",
      image: "https://images.unsplash.com/photo-1608039630753-7cbd5adc0e8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    4: {
      id: 4,
      name: "دجاج مشوي",
      name_en: "Grilled Chicken",
      name_ku: "مریشکی برژاو",
      description: "دجاج مشوي مع أرز بسمتي وخضار مشكلة",
      description_en: "Grilled chicken with basmati rice and mixed vegetables",
      description_ku: "مریشکی برژاو لەگەڵ برنجی بەسماتی و سەوزەی تێکەڵ",
      price: 9000,
      category: "main",
      image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    5: {
        id: 5,
        name: "ستيك لحم",
        name_en: "Beef Steak",
        name_ku: "ستێیکی گۆشت",
        description: "ستيك لحم بقري مع صلصة الفلفل الأسود وبطاطس",
        description_en: "Beef steak with black pepper sauce and potatoes",
        description_ku: "ستێیکی گۆشتی مانگا لەگەڵ سۆسی بیبەری ڕەش و پتاتە",
        price: 12000,
        category: "main",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"  // CORRECT STEAK IMAGE
      },
    6: {
      id: 6,
      name: "سمك مشوي",
      name_en: "Grilled Fish",
      name_ku: "ماسی برژاو",
      description: "سمك مشوي مع صلصة الليمون والأعشاب",
      description_en: "Grilled fish with lemon sauce and herbs",
      description_ku: "ماسی برژاو لەگەڵ سۆسی لیمۆ و گیاکان",
      price: 8500,
      category: "main",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    7: {
      id: 7,
      name: "كباب لحم",
      name_en: "Beef Kebab",
      name_ku: "کەبابی گۆشت",
      description: "كباب لحم ضأن مع خبز عربي وصلصة خاصة",
      description_en: "Lamb kebab with Arabic bread and special sauce",
      description_ku: "کەبابی گۆشتی مەڕ لەگەڵ نانی عەرەبی و سۆسی تایبەت",
      price: 7500,
      category: "grill",
      image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    8: {
      id: 8,
      name: "شيش طاووق",
      name_en: "Chicken Shish",
      name_ku: "شیش طاووق",
      description: "دجاج مشوي مع صلصة الثوم والخبز",
      description_en: "Grilled chicken with garlic sauce and bread",
      description_ku: "مریشکی برژاو لەگەڵ سۆسی سیر و نان",
      price: 6500,
      category: "grill",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    9: {
      id: 9,
      name: "برغر لونا",
      name_en: "Luna Burger",
      name_ku: "بەرگەری لونا",
      description: "برغر لحم مع جبنة وخضار وصلصة خاصة",
      description_en: "Beef burger with cheese, vegetables, and special sauce",
      description_ku: "بەرگەری گۆشت لەگەڵ پەنیر، سەوزە، و سۆسی تایبەت",
      price: 6000,
      category: "sandwiches",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    10: {
      id: 10,
      name: "شاورما دجاج",
      name_en: "Chicken Shawarma",
      name_ku: "شاوەرمای مریشک",
      description: "شاورما دجاج مع ثوم ومخلل وصلصة الطحينة",
      description_en: "Chicken shawarma with garlic, pickles, and tahini sauce",
      description_ku: "شاوەرمای مریشک لەگەڵ سیر، ترشی، و سۆسی تەحینە",
      price: 4500,
      category: "sandwiches",
      image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    11: {
      id: 11,
      name: "بيتزا مارغريتا",
      name_en: "Margherita Pizza",
      name_ku: "پیتزای مارگیریتا",
      description: "بيتزا مع صلصة طماطم وجبنة موزاريلا وأوراق ريحان",
      description_en: "Pizza with tomato sauce, mozzarella cheese, and basil leaves",
      description_ku: "پیتزا لەگەڵ سۆسی تەماتە، پەنیری موزارێلا، و گەڵای ڕەیحان",
      price: 8000,
      category: "pizza",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    12: {
      id: 12,
      name: "بيتزا بيبروني",
      name_en: "Pepperoni Pizza",
      name_ku: "پیتزای بیبەرۆنی",
      description: "بيتزا مع بيبروني وجبنة وفلفل حار",
      description_en: "Pizza with pepperoni, cheese, and hot peppers",
      description_ku: "پیتزا لەگەڵ بیبەرۆنی، پەنیر، و بیبەری گەرم",
      price: 9500,
      category: "pizza",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    13: {
      id: 13,
      name: "كيك شوكولاتة",
      name_en: "Chocolate Cake",
      name_ku: "كێکی شوکولات",
      description: "كيك شوكولاتة طري مع طبقة غنية من الكريمة",
      description_en: "Soft chocolate cake with rich cream layer",
      description_ku: "كێکی شوکولاتەی نەرم لەگەڵ چەرمێکی دەوڵەمەند",
      price: 4000,
      category: "desserts",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    14: {
      id: 14,
      name: "تيراميسو",
      name_en: "Tiramisu",
      name_ku: "تیرامیسو",
      description: "تيراميسو إيطالي مع قهوة ومسحوق كاكاو",
      description_en: "Italian tiramisu with coffee and cocoa powder",
      description_ku: "تیرامیسوی ئیتالی لەگەڵ قاوە و تۆزی کاکاو",
      price: 5500,
      category: "desserts",
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    15: {
      id: 15,
      name: "آيس كريم لونا",
      name_en: "Luna Ice Cream",
      name_ku: "ئایس کریمی لونا",
      description: "ثلاث نكهات من الآيس كريم مع شوكولاتة ومكسرات",
      description_en: "Three ice cream flavors with chocolate and nuts",
      description_ku: "سێ تامی ئایس کریم لەگەڵ شوکولات و چەرەسەر",
      price: 3500,
      category: "desserts",
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    16: {
      id: 16,
      name: "بيبسي",
      name_en: "Cola",
      name_ku: "پێپسی",
      description: "مشروب غازي منعش",
      description_en: "Refreshing carbonated drink",
      description_ku: "خواردنەوەی گازی ئازوڕکرد",
      price: 1000,
      category: "drinks",
      image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    17: {
      id: 17,
      name: "عصير برتقال طازج",
      name_en: "Fresh Orange Juice",
      name_ku: "شیری پرتەقاڵی تازە",
      description: "عصير برتقال طازج 100% بدون سكر مضاف",
      description_en: "100% fresh orange juice with no added sugar",
      description_ku: "شیری پرتەقاڵی تازەی 100% بەبێ شەکر زیادکراو",
      price: 2500,
      category: "drinks",
      image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    18: {
      id: 18,
      name: "ليمون بالنعناع",
      name_en: "Lemon Mint",
      name_ku: "لیمۆن و پوونە",
      description: "ليمون طازج مع نعناع وشرائح خيار",
      description_en: "Fresh lemon with mint and cucumber slices",
      description_ku: "لیمۆنی تازە لەگەڵ پوونە و پەلەی خێار",
      price: 2000,
      category: "drinks",
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    19: {
      id: 19,
      name: "قهوة تركية",
      name_en: "Turkish Coffee",
      name_ku: "قاوەی تورکی",
      description: "قهوة تركية أصيلة مع هيل",
      description_en: "Authentic Turkish coffee with cardamom",
      description_ku: "قاوەی تورکی رەسەن لەگەڵ هێڵ",
      price: 1500,
      category: "coffee",
      image: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    20: {
      id: 20,
      name: "كابتشينو",
      name_en: "Cappuccino",
      name_ku: "کاپۆچینۆ",
      description: "كابتشينو إيطالي مع رغوة حليب",
      description_en: "Italian cappuccino with milk foam",
      description_ku: "کاپۆچینۆی ئیتالی لەگەڵ کەفیری شیر",
      price: 3000,
      category: "coffee",
      image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    21: {
      id: 21,
      name: "شاي عربي",
      name_en: "Arabic Tea",
      name_ku: "چای عەرەبی",
      description: "شاي عربي مع نعناع",
      description_en: "Arabic tea with mint",
      description_ku: "چای عەرەبی لەگەڵ پوونە",
      price: 1000,
      category: "coffee",
      image: "https://images.unsplash.com/photo-1568649929103-28ffbefaca1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  };
  
  // ====== State Management ======
  let cart = JSON.parse(localStorage.getItem('lunaCart')) || [];
  let currentLanguage = localStorage.getItem('language') || 'ar';
  let currentTheme = localStorage.getItem('theme') || 'light';
  
  // ====== DOM Elements ======
  const fabCart = document.getElementById('fabCart');
  const fabTheme = document.getElementById('fabTheme');
  const fabScroll = document.getElementById('fabScroll');
  const cartSidebar = document.getElementById('cartSidebar');
  const cartItems = document.getElementById('cartItems');
  const cartBadge = document.getElementById('cartBadge');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartTax = document.getElementById('cartTax');
  const cartTotal = document.getElementById('cartTotal');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  const navItems = document.querySelectorAll('.nav-item');
  const langButtons = document.querySelectorAll('.lang-btn');
  
  // ====== Initialize App ======
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    initCart();
    setupEventListeners();
    setupScrollSpy();
  });
  
  // ====== Theme Functions ======
  function initTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
  }
  
  function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
    showToast(getTranslation('تم تغيير المظهر'));
  }
  
  function updateThemeIcon() {
    const icon = fabTheme.querySelector('i');
    icon.className = currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
  }
  
  // ====== Language Functions ======
  function initLanguage() {
    // Set active language button
    langButtons.forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.lang === currentLanguage) {
        btn.classList.add('active');
      }
    });
    
    // Set initial language
    changeLanguage();
  }
  
  function changeLanguage(lang = currentLanguage) {
    currentLanguage = lang;
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === 'en' ? 'ltr' : 'rtl';
    
    // Update all translatable elements
    document.querySelectorAll('[data-ar]').forEach(el => {
      const translation = el.getAttribute(`data-${currentLanguage}`);
      if (translation) {
        el.textContent = translation;
      }
    });
    
    localStorage.setItem('language', currentLanguage);
    
    // Update cart display
    updateCartDisplay();
  }
  
  function getTranslation(key) {
    const translations = {
      'تم إضافة المنتج إلى السلة': {
        ar: 'تم إضافة المنتج إلى السلة',
        en: 'Product added to cart',
        ku: 'بەرھەم بۆ سەبەتە زیادکرا'
      },
      'تم تحديث السلة': {
        ar: 'تم تحديث السلة',
        en: 'Cart updated',
        ku: 'سەبەتە نوێکرایەوە'
      },
      'تم تغيير المظهر': {
        ar: 'تم تغيير المظهر',
        en: 'Theme changed',
        ku: 'ڕووکار گۆڕدرا'
      },
      'تم تأكيد الطلب': {
        ar: 'تم تأكيد الطلب',
        en: 'Order confirmed',
        ku: 'داواکاری دڵنیاکرایەوە'
      },
      'السلة فارغة': {
        ar: 'السلة فارغة',
        en: 'Cart is empty',
        ku: 'سەبەتە بەتاڵە'
      },
      'لا توجد طلبات بعد': {
        ar: 'لا توجد طلبات بعد',
        en: 'No orders yet',
        ku: 'هیچ داواکارییەک نییە'
      }
    };
    
    return translations[key]?.[currentLanguage] || translations[key]?.ar || key;
  }
  
  // ====== Cart Functions ======
  function initCart() {
    updateCartDisplay();
  }
  
  function addToCart(itemId) {
    const item = menuItems[itemId];
    if (!item) return;
    
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...item,
        quantity: 1
      });
    }
    
    saveCart();
    updateCartDisplay();
    showToast(getTranslation('تم إضافة المنتج إلى السلة'));
    
    // Open cart sidebar
    cartSidebar.classList.add('active');
  }
  
  function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartDisplay();
    showToast(getTranslation('تم تحديث السلة'));
  }
  
  function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
      removeFromCart(itemId);
    } else {
      saveCart();
      updateCartDisplay();
    }
  }
  
  function saveCart() {
    localStorage.setItem('lunaCart', JSON.stringify(cart));
  }
  
  function updateCartDisplay() {
    // Update cart badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    
    // Update cart items display
    updateCartItems();
    
    // Update totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    
    cartSubtotal.textContent = formatCurrency(subtotal);
    cartTax.textContent = formatCurrency(tax);
    cartTotal.textContent = formatCurrency(total);
  }
  
  function updateCartItems() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
      const emptyCart = document.createElement('div');
      emptyCart.className = 'empty-cart';
      emptyCart.innerHTML = `
        <i class="fas fa-shopping-basket"></i>
        <p>${getTranslation('لا توجد طلبات بعد')}</p>
      `;
      cartItems.appendChild(emptyCart);
      return;
    }
    
    cart.forEach(item => {
      const cartItem = document.createElement('div');
      cartItem.className = 'cart-item fade-in';
      cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
          <div class="cart-item-name">${getItemName(item)}</div>
          <div class="cart-item-price">${formatCurrency(item.price)}</div>
        </div>
        <div class="cart-item-controls">
          <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
          <span class="cart-item-quantity">${item.quantity}</span>
          <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          <button class="remove-item" onclick="removeFromCart(${item.id})">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      `;
      cartItems.appendChild(cartItem);
    });
  }
  
  function formatCurrency(amount) {
    return new Intl.NumberFormat('ar-IQ', {
      style: 'currency',
      currency: 'IQD',
      minimumFractionDigits: 0
    }).format(amount).replace('IQD', 'دينار');
  }
  
  function getItemName(item) {
    switch (currentLanguage) {
      case 'en': return item.name_en;
      case 'ku': return item.name_ku;
      default: return item.name;
    }
  }
  
  function checkout() {
    if (cart.length === 0) {
      showToast('السلة فارغة', 'error');
      return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = total * 0.05;
    const grandTotal = total + tax;
    
    const orderSummary = cart.map(item => 
      `${getItemName(item)} x${item.quantity} - ${formatCurrency(item.price * item.quantity)}`
    ).join('\n');
    
    const message = `🎯 طلب جديد من مطعم لونا:\n\n${orderSummary}\n\nالمجموع: ${formatCurrency(total)}\nالضريبة: ${formatCurrency(tax)}\nالإجمالي: ${formatCurrency(grandTotal)}`;
    
    // In a real app, this would send to your backend
    console.log('Order placed:', message);
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartDisplay();
    closeCart();
    
    showToast(getTranslation('تم تأكيد الطلب'));
  }
  
  // ====== Toast Notification ======
  function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    
    // Set color based on type
    if (type === 'error') {
      toast.style.background = 'var(--error)';
    } else if (type === 'warning') {
      toast.style.background = 'var(--warning)';
    } else {
      toast.style.background = 'var(--success)';
    }
    
    // Show toast
    toast.style.display = 'flex';
    
    // Hide after 3 seconds
    setTimeout(() => {
      toast.style.display = 'none';
    }, 3000);
  }
  
  // ====== Scroll Functions ======
  function setupScrollSpy() {
    const sections = document.querySelectorAll('.menu-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const category = entry.target.id;
            navItems.forEach(item => {
              item.classList.remove('active');
              if (item.getAttribute('href') === `#${category}`) {
                item.classList.add('active');
              }
            });
          }
        });
      },
      { threshold: 0.5 }
    );
    
    sections.forEach(section => observer.observe(section));
  }
  
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
  // ====== Event Listeners ======
  function setupEventListeners() {
    // FAB buttons
    fabCart.addEventListener('click', () => {
      cartSidebar.classList.add('active');
    });
    
    fabTheme.addEventListener('click', toggleTheme);
    fabScroll.addEventListener('click', scrollToTop);
    
    // Language buttons
    langButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        langButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        changeLanguage(btn.dataset.lang);
      });
    });
    
    // Navigation
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = item.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
          
          // Update active nav item
          navItems.forEach(nav => nav.classList.remove('active'));
          item.classList.add('active');
        }
      });
    });
    
    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
      if (cartSidebar.classList.contains('active') &&
          !cartSidebar.contains(e.target) &&
          !fabCart.contains(e.target)) {
        closeCart();
      }
    });
    
    // Show scroll FAB when scrolling
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        fabScroll.classList.add('visible');
      } else {
        fabScroll.classList.remove('visible');
      }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeCart();
      if (e.ctrlKey && e.key === 't') {
        e.preventDefault();
        toggleTheme();
      }
    });
  }
  
  // ====== Utility Functions ======
  function closeCart() {
    cartSidebar.classList.remove('active');
  }
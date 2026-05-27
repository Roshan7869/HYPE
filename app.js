/* ==========================================
   HYPE. PREMIUM WEB APPLICATION INTERACTION ENGINE
   ========================================== */

// 1. MOCK DATABASE OF EXCLUSIVE HYPE PRODUCTS
const productsDb = [
  {
    id: "mocha",
    title: "Air Jordan 1 Retro High OG 'Mocha'",
    category: "sneakers",
    brand: "Jordan",
    price: 18500,
    buyNowPrice: 28000,
    size: "UK 9",
    condition: "DS",
    watching: 1205,
    bidders: 340,
    timer: 8073, // in seconds
    image: "images/jordan_mocha.png",
    details: { market: 24500, retail: 16500, avg: 21500, lowestBid: 17500, highestBid: 22000 },
    bids: [14500, 15200, 16000, 16500, 17200, 18000, 18500]
  },
  {
    id: "chicago",
    title: "Air Jordan 1 Retro High OG 'Chicago'",
    category: "sneakers",
    brand: "Jordan",
    price: 28800,
    buyNowPrice: 42000,
    size: "UK 9 / US 10",
    condition: "DS",
    watching: 1425,
    bidders: 450,
    timer: 861,
    image: "images/jordan_chicago.png",
    details: { market: 33500, retail: 31500, avg: 28250, lowestBid: 28500, highestBid: 32000 },
    bids: [24500, 24850, 25850, 25500, 28000, 31500, 32000]
  },
  {
    id: "panda",
    title: "Nike Dunk Low Panda",
    category: "sneakers",
    brand: "Nike",
    price: 18500,
    buyNowPrice: 22000,
    size: "UK 9",
    condition: "DS",
    watching: 21,
    bidders: 14,
    timer: 42,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop",
    details: { market: 19500, retail: 9500, avg: 14250, lowestBid: 15500, highestBid: 20000 },
    bids: [12000, 13500, 15000, 16500, 17500, 18000, 18500]
  },
  {
    id: "beluga",
    title: "Yeezy 350 V2 Beluga",
    category: "sneakers",
    brand: "Adidas",
    price: 25200,
    buyNowPrice: 32000,
    size: "UK 9.5",
    condition: "VNDS",
    watching: 34,
    bidders: 19,
    timer: 72,
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=600&auto=format&fit=crop",
    details: { market: 28000, retail: 22000, avg: 24500, lowestBid: 21000, highestBid: 27500 },
    bids: [21000, 22200, 23000, 23500, 24000, 24800, 25200]
  },
  {
    id: "supreme",
    title: "Supreme Box Logo Hoodie",
    category: "apparel",
    brand: "Supreme",
    price: 31000,
    buyNowPrice: 45000,
    size: "L",
    condition: "DS",
    watching: 18,
    bidders: 11,
    timer: 135,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
    details: { market: 35000, retail: 15000, avg: 28000, lowestBid: 29000, highestBid: 34000 },
    bids: [26000, 27000, 28500, 29000, 29800, 30500, 31000]
  },
  {
    id: "jordan4",
    title: "Air Jordan 4 University Blue",
    category: "sneakers",
    brand: "Jordan",
    price: 28750,
    buyNowPrice: 36000,
    size: "UK 10",
    condition: "DS",
    watching: 12,
    bidders: 8,
    timer: 151,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop",
    details: { market: 32000, retail: 18500, avg: 26000, lowestBid: 24000, highestBid: 30000 },
    bids: [22000, 23500, 24500, 25000, 26800, 27500, 28750]
  },
  {
    id: "offwhite",
    title: "Off-White Air Jordan 1",
    category: "sneakers",
    brand: "Jordan",
    price: 28000,
    buyNowPrice: 95000,
    size: "UK 9",
    condition: "DS",
    watching: 16,
    bidders: 9,
    timer: 213,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
    details: { market: 85000, retail: 16000, avg: 72000, lowestBid: 68000, highestBid: 85000 },
    bids: [22000, 24000, 25500, 26000, 26500, 27200, 28000]
  },
  {
    id: "gazelle",
    title: "Adidas Gazelle Bold Pink",
    category: "sneakers",
    brand: "Adidas",
    price: 9800,
    buyNowPrice: 14000,
    size: "UK 7",
    condition: "DS",
    watching: 9,
    bidders: 5,
    timer: 260,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop",
    details: { market: 12000, retail: 10000, avg: 10500, lowestBid: 8500, highestBid: 11000 },
    bids: [7500, 8000, 8500, 8800, 9200, 9500, 9800]
  },
  // Expanded database items to enrich catalog
  {
    id: "nb990",
    title: "New Balance 990v6 Grey",
    category: "sneakers",
    brand: "New Balance",
    price: 24999,
    buyNowPrice: 28000,
    size: "UK 9",
    condition: "DS",
    watching: 45,
    bidders: 22,
    timer: 320,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=600&auto=format&fit=crop",
    details: { market: 26000, retail: 22000, avg: 23800, lowestBid: 22000, highestBid: 25000 },
    bids: [19000, 21000, 22500, 23000, 23800, 24200, 24999]
  },
  {
    id: "fogessentials",
    title: "Fear of God Essentials Hoodie",
    category: "apparel",
    brand: "Supreme",
    price: 8499,
    buyNowPrice: 12000,
    size: "M",
    condition: "DS",
    watching: 58,
    bidders: 28,
    timer: 190,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
    details: { market: 11000, retail: 8000, avg: 9200, lowestBid: 7800, highestBid: 10000 },
    bids: [6500, 7000, 7500, 7800, 8000, 8200, 8499]
  },
  {
    id: "bearbrick",
    title: "Bearbrick 100% & 400% Set",
    category: "collectibles",
    brand: "Other",
    price: 14999,
    buyNowPrice: 18000,
    size: "all",
    condition: "DS",
    watching: 88,
    bidders: 37,
    timer: 450,
    image: "https://images.unsplash.com/photo-1559251606-c623743a6d76?q=80&w=600&auto=format&fit=crop",
    details: { market: 18000, retail: 12000, avg: 14500, lowestBid: 13000, highestBid: 16500 },
    bids: [11000, 12000, 13000, 13500, 14000, 14500, 14999]
  }
];

// 2. STATE MANAGER
const appState = {
  currentView: "home",
  activeProductId: "chicago", // default selected detail product
  filters: {
    category: "all",
    brands: [],
    sizes: "all",
    conditions: ["DS"],
    priceRange: [0, 100000],
    searchQuery: ""
  },
  activeBiddersNames: [
    "Aarav", "Kabir", "Vihaan", "Aditya", "Rohan", "Siddharth",
    "Ishaan", "Arjun", "Diya", "Ananya", "Riya", "Kiara"
  ]
};

// 3. CURSOR ENGINE
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const follower = document.getElementById('custom-cursor-follower');
  
  if (!cursor || !follower) return;

  let mouseX = 0;
  let mouseY = 0;
  let followerX = 0;
  let followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Top dot fits mouse perfectly
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Smooth lerp follower loop
  function updateFollower() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    
    requestAnimationFrame(updateFollower);
  }
  updateFollower();

  // Hover scale trigger
  const hoverables = document.querySelectorAll('button, a, input, select, textarea, .product-card, .filter-dropdown');
  hoverables.forEach(elem => {
    elem.addEventListener('mouseenter', () => {
      cursor.style.width = '14px';
      cursor.style.height = '14px';
      follower.style.transform = 'translate(-50%, -50%) scale(1.4)';
      follower.style.borderColor = 'rgba(16, 185, 129, 0.6)';
    });
    elem.addEventListener('mouseleave', () => {
      cursor.style.width = '8px';
      cursor.style.height = '8px';
      follower.style.transform = 'translate(-50%, -50%) scale(1)';
      follower.style.borderColor = 'rgba(255, 255, 255, 0.3)';
    });
  });
}

// 4. SPA ROUTER ENGINE
function initRouting() {
  const navLinks = document.querySelectorAll('.nav-link, .nav-trigger, .nav-menu a');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const targetViewName = link.getAttribute('data-view') || link.getAttribute('href').substring(1);
      
      if (targetViewName) {
        switchView(targetViewName);
        
        // Push State to update Address Bar cleanly
        history.pushState({ view: targetViewName }, null, `#${targetViewName}`);
      }
    });
  });

  // Handle back/forward actions
  window.addEventListener('popstate', (e) => {
    if (e.state && e.state.view) {
      switchView(e.state.view, true);
    } else {
      switchView('home', true);
    }
  });

  // Direct load from hash
  const hash = window.location.hash.substring(1);
  if (hash && ["home", "shop", "product", "sell"].includes(hash)) {
    switchView(hash, true);
  } else {
    switchView("home", true);
  }
}

function switchView(viewId, skipState = false) {
  if (viewId === "about" || viewId === "contact") {
    // Scroll smoothly to details on the home screen
    switchView("home");
    setTimeout(() => {
      const section = document.querySelector(viewId === "about" ? ".how-it-works-section" : ".newsletter-section");
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }, 400);
    return;
  }

  const currentView = document.querySelector('.view.active');
  const targetView = document.getElementById(`${viewId}-view`);

  if (!targetView || currentView === targetView) return;

  appState.currentView = viewId;
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Update navbar styling active links
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('data-view') === viewId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Switch Theme Cursor styles depending on context (e.g. detail view needs black cursor details)
  if (viewId === "product") {
    document.body.classList.add('light-theme-cursor');
    // Change navigation header backdrop lines slightly for beige context
    document.getElementById('main-header').style.backgroundColor = '#ebdcd3ea';
    document.getElementById('main-header').style.borderColor = 'rgba(0, 0, 0, 0.05)';
    document.querySelectorAll('.logo, .nav-link, .btn-text, .search-bar-container input').forEach(el => {
      el.style.color = '#0c0c0c';
    });
    document.querySelector('.search-bar-container').style.borderColor = 'rgba(0,0,0,0.15)';
    document.querySelector('.search-bar-container').style.backgroundColor = 'rgba(0,0,0,0.03)';
    document.getElementById('btn-register').style.backgroundColor = '#0c0c0c';
    document.getElementById('btn-register').style.color = '#ebdcd3';
  } else {
    document.body.classList.remove('light-theme-cursor');
    document.getElementById('main-header').style.backgroundColor = '#0c0c0ced';
    document.getElementById('main-header').style.borderColor = 'rgba(255, 255, 255, 0.08)';
    document.querySelectorAll('.logo, .btn-text, .search-bar-container input').forEach(el => {
      el.style.color = '#f5f5f5';
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      if (!link.classList.contains('active')) {
        link.style.color = '#8c8c8c';
      } else {
        link.style.color = '#f5f5f5';
      }
    });
    document.querySelector('.search-bar-container').style.borderColor = 'rgba(255,255,255,0.1)';
    document.querySelector('.search-bar-container').style.backgroundColor = 'rgba(255,255,255,0.05)';
    document.getElementById('btn-register').style.backgroundColor = '#f5f5f5';
    document.getElementById('btn-register').style.color = '#070707';
  }

  // Animating transition via GSAP
  if (currentView) {
    gsap.to(currentView, {
      opacity: 0,
      y: 15,
      scale: 0.98,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        currentView.classList.remove('active');
        targetView.classList.add('active');
        
        // Bring target view in
        gsap.fromTo(targetView, 
          { opacity: 0, y: -15, scale: 1.02 },
          { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power2.out" }
        );
        
        // Trigger specific layouts updates
        if (viewId === "shop") {
          renderCatalogGrid();
        } else if (viewId === "product") {
          loadProductDetails(appState.activeProductId);
        }
      }
    });
  } else {
    targetView.classList.add('active');
    gsap.fromTo(targetView, 
      { opacity: 0 },
      { opacity: 1, duration: 0.4 }
    );
    if (viewId === "shop") renderCatalogGrid();
    if (viewId === "product") loadProductDetails(appState.activeProductId);
  }
}

// 5. GSAP DECORATIVE ANIMATIONS (HERO FLOAT + PARALLAX)
function initGsapAnimations() {
  // Letters staggered entrance for "BID. WIN. REPEAT."
  gsap.from('#hero-title span', {
    y: 100,
    opacity: 0,
    duration: 1.2,
    stagger: 0.2,
    ease: "power4.out"
  });

  // Sneaker floating loop animation
  gsap.to('#hero-sneaker', {
    y: -15,
    rotation: 2,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
  });

  gsap.to('#sneaker-shadow', {
    scale: 0.82,
    opacity: 0.08,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
  });

  // Parallax interactive mouse displacement on the hero shoe
  const visualWrapper = document.querySelector('.hero-visual');
  if (visualWrapper) {
    visualWrapper.addEventListener('mousemove', (e) => {
      const rect = visualWrapper.getBoundingClientRect();
      // Mouse coordinates relative to visual wrap center
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to('#hero-sneaker', {
        x: x * 0.12,
        y: y * 0.12 - 5,
        rotationY: x * 0.06,
        rotationX: -y * 0.06,
        duration: 0.5,
        ease: "power2.out"
      });
      
      gsap.to('#sneaker-shadow', {
        x: x * 0.08,
        duration: 0.5,
        ease: "power2.out"
      });
    });
    
    visualWrapper.addEventListener('mouseleave', () => {
      gsap.to('#hero-sneaker', {
        x: 0,
        y: 0,
        rotationY: 0,
        rotationX: 0,
        duration: 0.8,
        ease: "power2.out"
      });
      gsap.to('#sneaker-shadow', {
        x: 0,
        duration: 0.8,
        ease: "power2.out"
      });
    });
  }

  // Ticker animation loop using GSAP
  const tickerTrack = document.getElementById('ticker-track');
  if (tickerTrack) {
    // Duplicate to loop perfectly
    tickerTrack.innerHTML += tickerTrack.innerHTML;
    gsap.to(tickerTrack, {
      x: "-50%",
      duration: 35,
      ease: "none",
      repeat: -1
    });
  }

  // How Selling Works Metallic Badges hover 3D Tilt Effect
  const badgeCards = document.querySelectorAll('.badge-card');
  badgeCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Calculate rotation bounds (-15deg to +15deg)
      const rotateX = ((y / rect.height) - 0.5) * -12;
      const rotateY = ((x / rect.width) - 0.5) * 12;
      
      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        transformPerspective: 1000,
        duration: 0.3,
        ease: "power2.out"
      });
      
      // Shift gradient glow relative to cursor
      const glow = card.querySelector('.badge-glowing-effect');
      if (glow) {
        gsap.to(glow, {
          x: x - rect.width,
          y: y - rect.height,
          duration: 0.15
        });
      }
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: "power2.out"
      });
    });
  });

  // Entrance slide triggers on sections via ScrollTrigger
  gsap.utils.toArray('.step-card').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: ".how-it-works-section",
        start: "top 75%",
      },
      opacity: 0,
      y: 40,
      duration: 0.6,
      delay: index * 0.15,
      ease: "power2.out"
    });
  });
}

// 6. LIVE REAL-TIME SIMULATOR (BID TICKER + LIVE DECREMENTS)
function initLiveAuctionSimulators() {
  // Ticking countdown clocks
  setInterval(() => {
    // Home Hero Timer
    const heroTimerEl = document.getElementById('hero-timer');
    if (heroTimerEl) {
      let seconds = parseInt(heroTimerEl.getAttribute('data-time'));
      if (seconds > 0) {
        seconds--;
        heroTimerEl.setAttribute('data-time', seconds);
        document.getElementById('hero-hr').innerText = String(Math.floor(seconds / 3600)).padStart(2, '0');
        document.getElementById('hero-min').innerText = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
        document.getElementById('hero-sec').innerText = String(seconds % 60).padStart(2, '0');
      }
    }

    // Detail Product Page Timer
    const detailTimerEl = document.getElementById('detail-timer');
    if (detailTimerEl) {
      let seconds = parseInt(detailTimerEl.getAttribute('data-time'));
      if (seconds > 0) {
        seconds--;
        detailTimerEl.setAttribute('data-time', seconds);
        document.getElementById('detail-hr').innerText = String(Math.floor(seconds / 3600)).padStart(2, '0');
        document.getElementById('detail-min').innerText = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
        document.getElementById('detail-sec').innerText = String(seconds % 60).padStart(2, '0');
      }
    }

    // Update list card timers
    document.querySelectorAll('.card-timer').forEach(timerEl => {
      let seconds = parseInt(timerEl.getAttribute('data-time'));
      if (seconds > 0) {
        seconds--;
        timerEl.setAttribute('data-time', seconds);
        
        let hr = Math.floor(seconds / 3600);
        let min = Math.floor((seconds % 3600) / 60);
        let sec = seconds % 60;
        
        let timerStr = "";
        if (hr > 0) {
          timerStr = `${String(hr).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
        } else {
          timerStr = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
        }
        timerEl.querySelector('.timer-text').innerText = timerStr;
      }
    });
  }, 1000);

  // Background random bidding generator
  setInterval(() => {
    // Choose a random product in database
    const randomProduct = productsDb[Math.floor(Math.random() * productsDb.length)];
    
    // Choose a random bid size (₹300, ₹500, ₹1000)
    const bidIncrements = [300, 500, 1000];
    const increment = bidIncrements[Math.floor(Math.random() * bidIncrements.length)];
    
    randomProduct.price += increment;
    randomProduct.bidders += 1;
    randomProduct.watching += Math.floor(Math.random() * 5);
    
    // Push new bid to history array
    randomProduct.bids.push(randomProduct.price);
    
    // Dispatch Toast notification
    triggerLiveToastNotification(randomProduct, increment);

    // Update UI elements dynamically on active views
    // If updating current active product detail
    if (appState.currentView === "product" && appState.activeProductId === randomProduct.id) {
      updateActiveProductViewLive(randomProduct);
    }
    
    // Update live grid cards on home if visible
    if (appState.currentView === "home") {
      updateHomeGridCardLive(randomProduct);
    }
  }, 7000);
}

// Draw Bid notification box
function triggerLiveToastNotification(product, increment) {
  const container = document.getElementById('notification-container');
  if (!container) return;

  const bidderLetter = String.fromCharCode(65 + Math.floor(Math.random() * 12)); // A to L
  const bidderName = appState.activeBiddersNames[Math.floor(Math.random() * appState.activeBiddersNames.length)];
  
  // Random color themes for notification avatars
  const avatarColors = ["#f87171", "#34d399", "#60a5fa", "#c084fc", "#fb923c", "#fbbf24"];
  const selectedColor = avatarColors[Math.floor(Math.random() * avatarColors.length)];

  const toast = document.createElement('div');
  toast.className = 'live-notif';
  toast.innerHTML = `
    <div class="notif-avatar" style="background-color: ${selectedColor}">${bidderLetter}</div>
    <div class="notif-text">
      <div class="notif-title">${bidderName} placed a bid of <span>₹${product.price.toLocaleString()}</span></div>
      <div class="notif-meta">${product.title.split(' ')[0]} ${product.title.split(' ').slice(-1)} (+₹${increment})</div>
    </div>
  `;

  container.appendChild(toast);

  // Trigger scale entrance
  gsap.from(toast, { scale: 0.8, opacity: 0, duration: 0.3, ease: "back.out(1.7)" });

  // Auto remove after 3.5s
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 3500);
}

// 7. CATALOG FILTER SYSTEM
function initCatalogFilters() {
  // Listeners for Brand Search input
  const brandInput = document.getElementById('brand-search-input');
  if (brandInput) {
    brandInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('.brand-list-scroll label').forEach(label => {
        const text = label.querySelector('.label-text').innerText.toLowerCase();
        if (text.includes(q)) {
          label.style.display = 'flex';
        } else {
          label.style.display = 'none';
        }
      });
    });
  }

  // Radio button categories
  document.querySelectorAll('input[name="category-filter"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      appState.filters.category = e.target.value;
      updateFilterTags();
      renderCatalogGrid();
    });
  });

  // Checkboxes brands
  document.querySelectorAll('.brand-filter').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      const activeBrands = [];
      document.querySelectorAll('.brand-filter:checked').forEach(chk => {
        activeBrands.push(chk.value);
      });
      appState.filters.brands = activeBrands;
      updateFilterTags();
      renderCatalogGrid();
    });
  });

  // Size buttons grid
  const sizeBtns = document.querySelectorAll('#size-filter-grid .size-btn');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      appState.filters.sizes = btn.getAttribute('data-size');
      updateFilterTags();
      renderCatalogGrid();
    });
  });

  // Price range slider & inputs
  const priceSlider = document.getElementById('price-slider');
  const priceMin = document.getElementById('price-min');
  const priceMax = document.getElementById('price-max');

  if (priceSlider && priceMin && priceMax) {
    priceSlider.addEventListener('input', (e) => {
      priceMax.value = e.target.value;
      appState.filters.priceRange = [parseInt(priceMin.value), parseInt(e.target.value)];
      updateFilterTags();
      renderCatalogGrid();
    });

    [priceMin, priceMax].forEach(input => {
      input.addEventListener('change', () => {
        let min = parseInt(priceMin.value) || 0;
        let max = parseInt(priceMax.value) || 100000;
        
        if (min > max) { min = max; priceMin.value = min; }
        priceSlider.value = max;
        
        appState.filters.priceRange = [min, max];
        updateFilterTags();
        renderCatalogGrid();
      });
    });
  }

  // Global Header Search integration
  const globalSearch = document.getElementById('header-search');
  if (globalSearch) {
    globalSearch.addEventListener('input', (e) => {
      appState.filters.searchQuery = e.target.value;
      if (appState.currentView !== "shop") {
        switchView("shop");
      }
      renderCatalogGrid();
    });
  }

  // Clear All filter tags btn
  const clearBtn = document.getElementById('btn-clear-filters');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      resetAllFilters();
    });
  }

  // View toggle buttons Grid vs List
  const gridBtn = document.getElementById('view-grid-btn');
  const listBtn = document.getElementById('view-list-btn');
  const shopLayout = document.querySelector('.shop-layout');

  if (gridBtn && listBtn && shopLayout) {
    gridBtn.addEventListener('click', () => {
      gridBtn.classList.add('active');
      listBtn.classList.remove('active');
      shopLayout.classList.remove('list-view');
    });

    listBtn.addEventListener('click', () => {
      listBtn.classList.add('active');
      gridBtn.classList.remove('active');
      shopLayout.classList.add('list-view');
    });
  }
}

function resetAllFilters() {
  appState.filters.category = "all";
  appState.filters.brands = [];
  appState.filters.sizes = "all";
  appState.filters.priceRange = [0, 100000];
  appState.filters.searchQuery = "";

  // Reset checkboxes
  document.querySelectorAll('.brand-filter').forEach(chk => chk.checked = false);
  document.querySelector('input[name="category-filter"][value="all"]').checked = true;
  
  const sizeBtns = document.querySelectorAll('#size-filter-grid .size-btn');
  sizeBtns.forEach(b => b.classList.remove('active'));
  document.querySelector('#size-filter-grid .size-btn[data-size="all"]').classList.add('active');

  const priceSlider = document.getElementById('price-slider');
  const priceMin = document.getElementById('price-min');
  const priceMax = document.getElementById('price-max');
  if (priceSlider) priceSlider.value = 100000;
  if (priceMin) priceMin.value = 0;
  if (priceMax) priceMax.value = 100000;
  
  const globalSearch = document.getElementById('header-search');
  if (globalSearch) globalSearch.value = "";

  updateFilterTags();
  renderCatalogGrid();
}

function updateFilterTags() {
  const container = document.getElementById('active-filters-container');
  if (!container) return;

  // Clear existing tags keeping the clear button
  const clearBtn = document.getElementById('btn-clear-filters');
  container.innerHTML = "";

  // Category Tag
  if (appState.filters.category !== "all") {
    addTagEl(container, `Category: ${appState.filters.category}`, () => {
      appState.filters.category = "all";
      document.querySelector('input[name="category-filter"][value="all"]').checked = true;
      updateFilterTags();
      renderCatalogGrid();
    });
  }

  // Brands Tags
  appState.filters.brands.forEach(brand => {
    addTagEl(container, `Brand: ${brand}`, () => {
      appState.filters.brands = appState.filters.brands.filter(b => b !== brand);
      document.querySelector(`.brand-filter[value="${brand}"]`).checked = false;
      updateFilterTags();
      renderCatalogGrid();
    });
  });

  // Size Tag
  if (appState.filters.sizes !== "all") {
    addTagEl(container, `Size: UK ${appState.filters.sizes}`, () => {
      appState.filters.sizes = "all";
      document.querySelectorAll('#size-filter-grid .size-btn').forEach(b => b.classList.remove('active'));
      document.querySelector('#size-filter-grid .size-btn[data-size="all"]').classList.add('active');
      updateFilterTags();
      renderCatalogGrid();
    });
  }

  // Price Tag
  if (appState.filters.priceRange[0] > 0 || appState.filters.priceRange[1] < 100000) {
    addTagEl(container, `Price: < ₹${appState.filters.priceRange[1].toLocaleString()}`, () => {
      appState.filters.priceRange = [0, 100000];
      const priceSlider = document.getElementById('price-slider');
      const priceMax = document.getElementById('price-max');
      if (priceSlider) priceSlider.value = 100000;
      if (priceMax) priceMax.value = 100000;
      updateFilterTags();
      renderCatalogGrid();
    });
  }

  // Add the clear button back if tags exist
  if (container.children.length > 0) {
    container.appendChild(clearBtn);
    clearBtn.style.display = 'inline-block';
  } else {
    clearBtn.style.display = 'none';
  }
}

function addTagEl(container, text, removeCallback) {
  const tag = document.createElement('div');
  tag.className = 'filter-tag';
  tag.innerHTML = `${text} <span>✕</span>`;
  tag.addEventListener('click', removeCallback);
  container.appendChild(tag);
}

function renderCatalogGrid() {
  const grid = document.getElementById('catalog-products-grid');
  if (!grid) return;

  // Filter Logic
  const filtered = productsDb.filter(prod => {
    // Category Match
    if (appState.filters.category !== "all" && prod.category !== appState.filters.category) return false;
    
    // Brand Match
    if (appState.filters.brands.length > 0 && !appState.filters.brands.includes(prod.brand)) return false;
    
    // Size Match (simplified)
    if (appState.filters.sizes !== "all") {
      const sizeStr = String(prod.size).toLowerCase();
      if (!sizeStr.includes(String(appState.filters.sizes))) return false;
    }

    // Price Match
    if (prod.price < appState.filters.priceRange[0] || prod.price > appState.filters.priceRange[1]) return false;

    // Search Query Match
    if (appState.filters.searchQuery !== "") {
      const title = prod.title.toLowerCase();
      const q = appState.filters.searchQuery.toLowerCase();
      if (!title.includes(q) && !prod.brand.toLowerCase().includes(q)) return false;
    }

    return true;
  });

  // Sort Logic
  const sortSelect = document.getElementById('sort-selector');
  const sortBy = sortSelect ? sortSelect.value : 'newest';
  
  if (sortBy === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'popular') {
    filtered.sort((a, b) => b.watching - a.watching);
  }

  // Draw Grid
  grid.innerHTML = "";
  document.getElementById('results-count').innerText = `${filtered.length} results`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 6rem; color: #555;">No items match selected filters.</div>`;
    return;
  }

  filtered.forEach((prod, index) => {
    const card = document.createElement('div');
    card.className = 'product-card live';
    card.setAttribute('data-product', prod.id);
    card.innerHTML = `
      <div class="card-image-wrapper">
        <span class="card-live-badge">LIVE</span>
        <img src="${prod.image}" alt="${prod.title}" class="card-image">
      </div>
      <div class="card-info">
        <h3 class="card-title">${prod.title}</h3>
        <div class="card-bid-row">
          <div class="card-bid">
            <span class="bid-label">CURRENT BID</span>
            <span class="bid-val">₹${prod.price.toLocaleString()}</span>
          </div>
          <div class="card-timer ${prod.timer < 300 ? 'end-soon' : ''}" data-time="${prod.timer}">
            <span class="timer-icon">⏳</span>
            <span class="timer-text">${Math.floor(prod.timer/60)}m</span>
          </div>
        </div>
        <div class="card-footer">
          <span class="card-watching">${prod.watching} watching</span>
          <span class="card-spec">${prod.size} • ${prod.condition}</span>
        </div>
      </div>
    `;

    // Click handler to route to detail page
    card.addEventListener('click', () => {
      appState.activeProductId = prod.id;
      switchView("product");
    });

    grid.appendChild(card);
    
    // Quick entry scale reveal
    gsap.from(card, {
      opacity: 0,
      scale: 0.9,
      y: 20,
      duration: 0.4,
      delay: Math.min(index * 0.05, 0.4),
      ease: "power2.out"
    });
  });

  // Sort changes redraw grid
  if (sortSelect && !sortSelect.hasListener) {
    sortSelect.addEventListener('change', () => {
      renderCatalogGrid();
    });
    sortSelect.hasListener = true;
  }
}

// 8. PRODUCT BIDDING INTERACTIONS & SVG GRAPH DRAWING
function loadProductDetails(prodId) {
  const prod = productsDb.find(p => p.id === prodId) || productsDb[1]; // fallback Chicago
  
  // Breadcrumb
  document.getElementById('prod-bread-cat').innerText = prod.category.charAt(0).toUpperCase() + prod.category.slice(1);
  document.getElementById('prod-bread-title').innerText = prod.title;

  // Visual image loaded
  const detailImg = document.getElementById('prod-detail-img');
  if (detailImg) {
    detailImg.src = prod.image;
    detailImg.alt = prod.title;
  }

  // Titles
  document.getElementById('prod-detail-brand').innerText = prod.brand;
  document.getElementById('prod-detail-title').innerHTML = prod.title.split("'")[0] + "<br>" + (prod.title.includes("'") ? "'" + prod.title.split("'")[1] : "");
  
  // Specs
  document.getElementById('prod-detail-cond').innerText = prod.condition;
  document.getElementById('prod-detail-size').innerText = prod.size;

  // Stat Banners
  document.getElementById('prod-detail-bid-val').innerText = `₹${prod.price.toLocaleString()}`;
  document.getElementById('prod-detail-watchers').innerText = `${prod.watching.toLocaleString()} Watching`;
  document.getElementById('prod-detail-active-bidders').innerText = `${prod.bidders.toLocaleString()} Active`;

  // Countdown timer config
  const detailTimer = document.getElementById('detail-timer');
  if (detailTimer) {
    detailTimer.setAttribute('data-time', prod.timer);
  }

  // Bid Action limits
  const minNextBid = prod.price + 300;
  document.getElementById('bid-input-amount').value = minNextBid;
  document.getElementById('bid-input-amount').min = minNextBid;
  document.getElementById('bid-min-limit-text').innerText = `Minimum next: Rs. ${minNextBid.toLocaleString()}`;
  document.getElementById('prod-buy-now-price').innerText = `₹${prod.buyNowPrice.toLocaleString()}`;

  // Left Details list
  document.getElementById('detail-market-val').innerText = `₹${prod.details.market.toLocaleString()}`;
  document.getElementById('detail-retail-val').innerText = `₹${prod.details.retail.toLocaleString()}`;
  document.getElementById('detail-avg-val').innerText = `₹${prod.details.avg.toLocaleString()}`;
  document.getElementById('detail-lowest-bid').innerText = `₹${prod.details.lowestBid.toLocaleString()}`;
  document.getElementById('detail-highest-bid').innerText = `₹${prod.details.highestBid.toLocaleString()}`;

  // Insights Position slider
  // calculate placement of price within low/high limits (20k to 40k bounds)
  const percentOffset = Math.max(10, Math.min(90, ((prod.price - 20000) / 20000) * 100));
  document.getElementById('insights-pointer').style.left = `${percentOffset}%`;
  document.querySelector('.insights-fill').style.width = `${percentOffset - 10}%`;

  // Draw Price Chart
  drawPriceChart(prod.bids);

  // Render recent activity list
  renderRecentBidsTable(prod);

  // Load Similar items
  renderSimilarCarousel(prod);
}

// Re-plot prices list on SVG
function drawPriceChart(bidsList) {
  const chartLine = document.getElementById('chart-line-path');
  const chartFill = document.getElementById('chart-fill-path');
  const dotsGroup = document.getElementById('chart-dots-group');

  if (!chartLine || !chartFill || !dotsGroup) return;

  const width = 400;
  const height = 150;
  const paddingX = 10;
  const paddingY = 20;

  const pointsCount = bidsList.length;
  const spacingX = (width - paddingX * 2) / (pointsCount - 1 || 1);

  const minVal = Math.min(...bidsList) * 0.95;
  const maxVal = Math.max(...bidsList) * 1.05;
  const valRange = maxVal - minVal || 1;

  // Build points coordinate string
  let pathStr = "";
  let fillStr = "";
  dotsGroup.innerHTML = "";

  bidsList.forEach((bid, index) => {
    const x = paddingX + index * spacingX;
    // inverse height scaling for canvas space
    const y = height - paddingY - ((bid - minVal) / valRange) * (height - paddingY * 2);
    
    if (index === 0) {
      pathStr += `M ${x} ${y}`;
      fillStr += `M ${x} ${height} L ${x} ${y}`;
    } else {
      pathStr += ` L ${x} ${y}`;
    }

    // Draw coordinate dots
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", x);
    circle.setAttribute("cy", y);
    
    if (index === pointsCount - 1) {
      circle.setAttribute("r", 5);
      circle.setAttribute("fill", "#000");
      circle.setAttribute("stroke", "#ef4444");
      circle.setAttribute("stroke-width", "2");
      circle.id = "chart-latest-dot";
    } else {
      circle.setAttribute("r", 3.5);
      circle.setAttribute("fill", "#ef4444");
    }
    
    circle.setAttribute("data-val", bid);
    dotsGroup.appendChild(circle);
  });

  fillStr += pathStr + ` L ${paddingX + (pointsCount - 1) * spacingX} ${height} Z`;

  // Set SVG attributes
  chartLine.setAttribute('d', pathStr);
  chartFill.setAttribute('d', fillStr);

  // Stagger scale dot entrances
  gsap.from(dotsGroup.querySelectorAll('circle'), {
    scale: 0,
    transformOrigin: "center center",
    duration: 0.4,
    stagger: 0.05,
    ease: "back.out(1.7)"
  });
}

function renderRecentBidsTable(prod) {
  const list = document.getElementById('recent-bids-list');
  if (!list) return;

  list.innerHTML = "";

  // Reverse list to show newest on top
  const displayBids = [...prod.bids].reverse();
  
  displayBids.forEach((bid, idx) => {
    const row = document.createElement('div');
    row.className = 'bid-table-row';
    
    // pick mock user details
    const userIndex = (idx) % appState.activeBiddersNames.length;
    const name = appState.activeBiddersNames[userIndex];
    const label = idx === 0 ? "Highest bid" : "Active bid";

    row.innerHTML = `
      <span class="bidder-name">${name}</span>
      <span class="bid-desc">${label}</span>
      <span class="bid-amt font-semibold">₹${bid.toLocaleString()}</span>
    `;

    list.appendChild(row);
  });
}

// Bidding simulator trigger update details page details
function updateActiveProductViewLive(prod) {
  const bidValEl = document.getElementById('prod-detail-bid-val');
  if (!bidValEl) return;

  // Flash green animation on value increase
  gsap.fromTo(bidValEl, 
    { color: '#10b981', scale: 1.08 }, 
    { color: '#0f0f0f', scale: 1, duration: 0.6, ease: "power2.out" }
  );

  bidValEl.innerText = `₹${prod.price.toLocaleString()}`;
  document.getElementById('prod-detail-watchers').innerText = `${prod.watching.toLocaleString()} Watching`;
  document.getElementById('prod-detail-active-bidders').innerText = `${prod.bidders.toLocaleString()} Active`;

  // Update limit values
  const minNextBid = prod.price + 300;
  const inputEl = document.getElementById('bid-input-amount');
  if (inputEl && parseInt(inputEl.value) < minNextBid) {
    inputEl.value = minNextBid;
  }
  if (inputEl) {
    inputEl.min = minNextBid;
  }
  document.getElementById('bid-min-limit-text').innerText = `Minimum next: Rs. ${minNextBid.toLocaleString()}`;

  // Append new charts points
  drawPriceChart(prod.bids);

  // Redraw bids list
  renderRecentBidsTable(prod);
}

// Bidding simulator updates list grid cards live
function updateHomeGridCardLive(prod) {
  const card = document.querySelector(`.listings-grid .product-card[data-product="${prod.id}"]`);
  if (!card) return;

  const bidValEl = card.querySelector('.bid-val');
  if (bidValEl) {
    gsap.fromTo(bidValEl, 
      { color: '#10b981', scale: 1.1 }, 
      { color: '#f5f5f5', scale: 1, duration: 0.5 }
    );
    bidValEl.innerText = `₹${prod.price.toLocaleString()}`;
  }

  const watchingEl = card.querySelector('.card-watching');
  if (watchingEl) watchingEl.innerText = `${prod.watching} watching`;
}

// Detail View Bids inputs logic
function initBiddingActions() {
  const plusBtn = document.getElementById('btn-bid-plus');
  const minusBtn = document.getElementById('btn-bid-minus');
  const inputEl = document.getElementById('bid-input-amount');
  const submitBtn = document.getElementById('btn-submit-bid');
  const buyBtn = document.getElementById('btn-buy-now');

  if (!inputEl) return;

  plusBtn.addEventListener('click', () => {
    inputEl.value = parseInt(inputEl.value) + 500;
  });

  minusBtn.addEventListener('click', () => {
    const minVal = parseInt(inputEl.min);
    let val = parseInt(inputEl.value) - 500;
    if (val < minVal) val = minVal;
    inputEl.value = val;
  });

  // Quick increment buttons (+300, +500, +1000)
  document.querySelectorAll('.quick-increments button').forEach(btn => {
    btn.addEventListener('click', () => {
      const inc = parseInt(btn.getAttribute('data-inc'));
      inputEl.value = parseInt(inputEl.value) + inc;
    });
  });

  // Submit User Bid
  submitBtn.addEventListener('click', () => {
    const bidAmount = parseInt(inputEl.value);
    const prod = productsDb.find(p => p.id === appState.activeProductId);

    if (!prod) return;

    if (bidAmount < parseInt(inputEl.min)) {
      alert(`Your bid must be at least ₹${parseInt(inputEl.min).toLocaleString()}`);
      return;
    }

    // Update product stats
    prod.price = bidAmount;
    prod.bidders += 1;
    prod.bids.push(bidAmount);

    // Dynamic animation feedback
    gsap.fromTo(submitBtn, 
      { scale: 0.95 },
      { scale: 1, duration: 0.2, ease: "back.out(2)" }
    );

    // Push new bid locally
    updateActiveProductViewLive(prod);

    // Append user bid to active avatars count
    const avatarsContainer = document.getElementById('bidders-avatars-container');
    const newAvatar = document.createElement('span');
    newAvatar.className = 'avatar-dot avatar-green';
    newAvatar.innerText = "U";
    
    if (avatarsContainer) {
      // Animate entry of a new avatar badge
      avatarsContainer.prepend(newAvatar);
      gsap.from(newAvatar, { width: 0, opacity: 0, margin: 0, duration: 0.3 });
    }

    // Trigger toast confirming bid
    triggerSuccessBanner(`Successfully placed bid of ₹${bidAmount.toLocaleString()}!`);
  });

  // Buy Now simulation
  buyBtn.addEventListener('click', () => {
    const prod = productsDb.find(p => p.id === appState.activeProductId);
    if (!prod) return;

    const confirmBuy = confirm(`Are you sure you want to Buy Now ${prod.title} for ₹${prod.buyNowPrice.toLocaleString()}?`);
    if (confirmBuy) {
      triggerSuccessBanner(`Purchase successful! You now own the ${prod.title}.`);
      prod.timer = 0;
      loadProductDetails(prod.id);
    }
  });
}

function triggerSuccessBanner(text) {
  const container = document.getElementById('notification-container');
  if (!container) return;

  const successToast = document.createElement('div');
  successToast.className = 'live-notif';
  successToast.style.borderColor = 'var(--accent-green)';
  successToast.innerHTML = `
    <div class="notif-avatar" style="background-color: var(--accent-green)">✓</div>
    <div class="notif-text">
      <div class="notif-title" style="color: white">Success!</div>
      <div class="notif-meta" style="color: #bbb">${text}</div>
    </div>
  `;

  container.appendChild(successToast);
  gsap.from(successToast, { scale: 0.8, opacity: 0, duration: 0.3, ease: "back.out(1.7)" });

  setTimeout(() => {
    successToast.classList.add('fade-out');
    successToast.addEventListener('animationend', () => successToast.remove());
  }, 4000);
}

function renderSimilarCarousel(prod) {
  const grid = document.getElementById('similar-products-grid');
  if (!grid) return;

  grid.innerHTML = "";
  
  // Filter similar items (same category or others, excluding current)
  let similar = productsDb.filter(p => p.id !== prod.id && p.category === prod.category);
  
  // fallback if category has no other elements
  if (similar.length < 4) {
    similar = [...similar, ...productsDb.filter(p => p.id !== prod.id && p.category !== prod.category)];
  }

  // Slice to 4 elements
  similar = similar.slice(0, 4);

  similar.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card live';
    card.setAttribute('data-product', p.id);
    card.innerHTML = `
      <div class="card-image-wrapper">
        <span class="card-live-badge">LIVE</span>
        <img src="${p.image}" alt="${p.title}" class="card-image">
      </div>
      <div class="card-info">
        <h3 class="card-title">${p.title}</h3>
        <div class="card-bid-row">
          <div class="card-bid">
            <span class="bid-label">CURRENT BID</span>
            <span class="bid-val">₹${p.price.toLocaleString()}</span>
          </div>
          <div class="card-timer" data-time="${p.timer}">
            <span class="timer-icon">⏳</span>
            <span class="timer-text">${Math.floor(p.timer/60)}m</span>
          </div>
        </div>
        <div class="card-footer">
          <span class="card-watching">${p.watching} watching</span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => {
      appState.activeProductId = p.id;
      loadProductDetails(p.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    grid.appendChild(card);
  });
}

// 9. HEADER NAVIGATION DRAWER FOR MOBILE RESPONSIVENESS
function initMobileNavigation() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-menu');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('mobile-open');
      toggle.classList.toggle('active');
    });

    // Close when clicking nav links
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('mobile-open');
        toggle.classList.remove('active');
      });
    });
  }
}

// Load Hero Place bid trigger
function initHeroTriggers() {
  const bidBtn = document.getElementById('hero-btn-bid');
  if (bidBtn) {
    bidBtn.addEventListener('click', () => {
      appState.activeProductId = "mocha"; // Mocha shoe is hero product
      switchView("product");
    });
  }
}

// 10. INITIALIZATION TRIGGER
document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initRouting();
  initGsapAnimations();
  initCatalogFilters();
  initBiddingActions();
  initLiveAuctionSimulators();
  initMobileNavigation();
  initHeroTriggers();
});

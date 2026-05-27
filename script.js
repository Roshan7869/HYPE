/* ==========================================
   HYPE. LUXURY AUCTION HOUSE INTERACTION ENGINE
   ========================================== */

// 1. MOCK DATABASE OF EXCLUSIVE HYPE LOTS
const productsDb = [
  {
    id: "chicago",
    lot: "Lot 102",
    title: "Air Jordan 1 Retro High OG 'Chicago' (1985)",
    category: "sneakers",
    brand: "Jordan",
    price: 288000,
    buyNowPrice: 420000,
    size: "UK 9 / US 10",
    condition: "Deadstock (DS)",
    provenance: "Sourced from private collector, Chicago, IL. Includes original box, papers, and authentication certificates from Hype Curator House.",
    watching: 1425,
    bidders: 450,
    timer: 861, // in seconds
    image: "images/jordan_chicago.png",
    gallery: [
      "images/jordan_chicago.png",
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop"
    ],
    bids: [245000, 258000, 265000, 272000, 280000, 285000, 288000]
  },
  {
    id: "mocha",
    lot: "Lot 105",
    title: "Air Jordan 1 Retro High OG 'Mocha' Dark",
    category: "sneakers",
    brand: "Jordan",
    price: 185000,
    buyNowPrice: 280000,
    size: "UK 9",
    condition: "Deadstock (DS)",
    provenance: "Acquired at auction in Tokyo. Single owner. Pristine condition with absolute color preservation.",
    watching: 1205,
    bidders: 340,
    timer: 8073,
    image: "images/jordan_mocha.png",
    gallery: [
      "images/jordan_mocha.png",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop"
    ],
    bids: [155000, 160000, 165000, 170000, 175000, 180000, 185000]
  },
  {
    id: "bag",
    lot: "Lot 210",
    title: "Chanel Double Flap Quilted Shoulder Bag",
    category: "bags",
    brand: "Chanel",
    price: 485000,
    buyNowPrice: 620000,
    size: "Medium",
    condition: "Pristine / Grade A",
    provenance: "Purchased from Rue Cambon Boutique, Paris. Accompanied by original gold hardware guard, dust bag, serial card, and box.",
    watching: 890,
    bidders: 210,
    timer: 1240,
    image: "images/hype_sell_hero.png", // Quilted bag is inside sell hero image!
    gallery: [
      "images/hype_sell_hero.png",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop"
    ],
    bids: [430000, 445000, 455000, 465000, 470000, 480000, 485000]
  },
  {
    id: "rolex",
    lot: "Lot 314",
    title: "Rolex Submariner Date 'Starbucks' Green bezel",
    category: "watches",
    brand: "Rolex",
    price: 1280000,
    buyNowPrice: 1550000,
    size: "41mm Oystersteel",
    condition: "Unworn / Stickered (2024)",
    provenance: "Authorized Rolex dealer delivery, European Union. Fully boxed, papers, warranty card, and green tag.",
    watching: 2450,
    bidders: 680,
    timer: 2450,
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1622434641406-a158123450f9?q=80&w=600&auto=format&fit=crop"
    ],
    bids: [1150000, 1180000, 1200000, 1220000, 1240000, 1260000, 1280000]
  },
  {
    id: "panda",
    title: "Nike Dunk Low Panda Classic",
    category: "sneakers",
    brand: "Nike",
    price: 18500,
    buyNowPrice: 25000,
    size: "UK 9",
    condition: "Deadstock (DS)",
    provenance: "Hype verification certified. Original packaging.",
    watching: 180,
    bidders: 64,
    timer: 600,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop"],
    bids: [12000, 13500, 15000, 16500, 17500, 18000, 18500]
  },
  {
    id: "beluga",
    title: "Yeezy 350 V2 Beluga OG",
    category: "sneakers",
    brand: "Adidas",
    price: 25200,
    buyNowPrice: 35000,
    size: "UK 9.5",
    condition: "Near Deadstock (VNDS)",
    provenance: "Slight wear on soles. Box included.",
    watching: 340,
    bidders: 95,
    timer: 1800,
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=600&auto=format&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=600&auto=format&fit=crop"],
    bids: [21000, 22200, 23000, 23500, 24000, 24800, 25200]
  },
  {
    id: "supreme",
    title: "Supreme Box Logo Hoodie Charcoal",
    category: "apparel",
    brand: "Supreme",
    price: 31000,
    buyNowPrice: 42000,
    size: "Size L",
    condition: "Deadstock (DS)",
    provenance: "Direct release purchase from Supreme Online Shop. Sealed.",
    watching: 412,
    bidders: 110,
    timer: 900,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop"],
    bids: [26000, 27000, 28500, 29000, 29800, 30500, 31000]
  },
  {
    id: "jordan4",
    title: "Air Jordan 4 Retro University Blue",
    category: "sneakers",
    brand: "Jordan",
    price: 28750,
    buyNowPrice: 38000,
    size: "UK 10",
    condition: "Deadstock (DS)",
    provenance: "Nike SNKRS App order. 100% verified.",
    watching: 190,
    bidders: 78,
    timer: 1500,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop"],
    bids: [22000, 23500, 24500, 25000, 26800, 27500, 28750]
  },
  {
    id: "offwhite",
    title: "Off-White Air Jordan 1 Retro High",
    category: "sneakers",
    brand: "Jordan",
    price: 85000,
    buyNowPrice: 115000,
    size: "UK 9",
    condition: "Deadstock (DS)",
    provenance: "Sourced from prestigious sneaker exhibition. Absolute mint.",
    watching: 512,
    bidders: 180,
    timer: 2100,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop"],
    bids: [72000, 75000, 78000, 80000, 82000, 84000, 85000]
  }
];

// Active bidders list for simulator logs
const bidderNames = ["Aarav S.", "Rohan K.", "Aditya M.", "Vihaan P.", "Ishaan V.", "Kabir J.", "Diya R.", "Ananya B.", "Kiara T.", "Siddharth C."];

// 2. GLOBAL SYSTEM CONTROLLER
const HypeApp = {
  activeSlideIdx: 0,
  heroSlideInterval: null,
  activeFilterCategory: "all",
  activeFilterBrands: [],
  activeFilterSizes: "all",

  init() {
    this.initCursor();
    this.initHeroSpotlight();
    this.initScrollReveal();
    this.initPageRoutingHandlers();
    this.initBiddingTimers();
    this.initBiddingSimulation();
    this.initCatalogView();
    this.initProductDetailsView();
    this.initSellerSubmission();
  },

  // 3. LUXURY CURSOR
  initCursor() {
    const cursor = document.getElementById('custom-cursor');
    const follower = document.getElementById('custom-cursor-follower');
    if (!cursor || !follower) return;

    let mouseX = 0, mouseY = 0;
    let followX = 0, followY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    });

    function followLoop() {
      followX += (mouseX - followX) * 0.15;
      followY += (mouseY - followY) * 0.15;
      follower.style.left = `${followX}px`;
      follower.style.top = `${followY}px`;
      requestAnimationFrame(followLoop);
    }
    followLoop();

    // Elements hover binder
    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('a, button, input, select, textarea, .product-card, .slider-dot, .drag-drop-zone');
      if (target) {
        document.body.classList.add('cursor-hover');
      } else {
        document.body.classList.remove('cursor-hover');
      }
    });
  },

  // 4. SPOTLIGHT SLIDER (HOMEPAGE HERO)
  initHeroSpotlight() {
    const slides = document.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('hero-slider-dots');
    if (slides.length === 0) return;

    // Create pagination dots
    dotsContainer.innerHTML = "";
    slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
      dot.addEventListener('click', () => this.setSpotlightSlide(idx));
      dotsContainer.appendChild(dot);
    });

    // Start auto slider loop
    this.startSpotlightAutoPlay();
  },

  setSpotlightSlide(idx) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    if (slides.length === 0 || idx === this.activeSlideIdx) return;

    this.stopSpotlightAutoPlay();

    const currentSlide = slides[this.activeSlideIdx];
    const targetSlide = slides[idx];

    // GSAP Crossfade Out current slide
    gsap.to(currentSlide, {
      opacity: 0,
      duration: 0.35,
      onComplete: () => {
        currentSlide.classList.remove('active');
        targetSlide.classList.add('active');
        
        // GSAP Fade In target slide with minor visual shift
        gsap.fromTo(targetSlide,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
        );
        
        dots[this.activeSlideIdx].classList.remove('active');
        dots[idx].classList.add('active');
        this.activeSlideIdx = idx;
        
        this.startSpotlightAutoPlay();
      }
    });
  },

  startSpotlightAutoPlay() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length <= 1) return;
    this.heroSlideInterval = setInterval(() => {
      const nextIdx = (this.activeSlideIdx + 1) % slides.length;
      this.setSpotlightSlide(nextIdx);
    }, 4500); // 4.5 seconds interval
  },

  stopSpotlightAutoPlay() {
    if (this.heroSlideInterval) {
      clearInterval(this.heroSlideInterval);
    }
  },

  // 5. GSAP SCROLL ENTRANCES (ATMOSPHERIC)
  initScrollReveal() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    
    // Register scrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Fade-up sections
    gsap.utils.toArray('.product-grid, .how-it-works-grid, .editorial-grid, .seller-layout').forEach(container => {
      gsap.from(container, {
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out"
      });
    });
  },

  // 6. MULTI-PAGE REDIRECT SIMULATION
  initPageRoutingHandlers() {
    // Links to detail pages using product parameters ?id=xxx
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      if (card && card.getAttribute('data-product')) {
        e.preventDefault();
        const id = card.getAttribute('data-product');
        window.location.href = `product.html?id=${id}`;
      }

      // Link for Spotlight Hero Lot CTAs
      const spotlightBtn = e.target.closest('.btn-hero-bid');
      if (spotlightBtn && spotlightBtn.getAttribute('data-product')) {
        e.preventDefault();
        const id = spotlightBtn.getAttribute('data-product');
        window.location.href = `product.html?id=${id}`;
      }
    });

    // Header Search query pass
    const searchInput = document.getElementById('header-search');
    if (searchInput) {
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const query = encodeURIComponent(searchInput.value);
          window.location.href = `index.html?search=${query}#catalog`;
        }
      });
    }

    // Navigation drawer mobile menu
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('mobile-open');
      });
    }
  },

  // 7. COUNTDOWN TIMERS
  initBiddingTimers() {
    setInterval(() => {
      // Stagger countdown indicators
      document.querySelectorAll('[data-timer-seconds]').forEach(el => {
        let seconds = parseInt(el.getAttribute('data-timer-seconds'));
        if (seconds > 0) {
          seconds--;
          el.setAttribute('data-timer-seconds', seconds);

          const hr = Math.floor(seconds / 3600);
          const min = Math.floor((seconds % 3600) / 60);
          const sec = seconds % 60;

          // Target DOM elements inside the block
          const hrEl = el.querySelector('.time-hr');
          const minEl = el.querySelector('.time-min');
          const secEl = el.querySelector('.time-sec');

          if (hrEl) hrEl.innerText = String(hr).padStart(2, '0');
          if (minEl) minEl.innerText = String(min).padStart(2, '0');
          if (secEl) secEl.innerText = String(sec).padStart(2, '0');

          // If simple string timer
          const textEl = el.querySelector('.timer-text-digits');
          if (textEl) {
            if (hr > 0) {
              textEl.innerText = `${String(hr).padStart(2, '0')}:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
            } else {
              textEl.innerText = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
            }
          }

          // Urgency triggers
          if (seconds < 60) {
            el.closest('.card-timer, .hero-countdown, .detail-timer-box')?.classList.add('urgency');
          }
        } else {
          // Time Ended / Lot Sold
          const textEl = el.querySelector('.timer-text-digits');
          if (textEl) textEl.innerText = "LOT CLOSED";
        }
      });
    }, 1000);
  },

  // 8. LUXURY LIVE BID SIMULATOR (TOASTS)
  initBiddingSimulation() {
    setInterval(() => {
      // Pick a random product from database
      const prod = productsDb[Math.floor(Math.random() * productsDb.length)];
      
      // Increment range
      const increments = [1000, 5000, 10000];
      const increment = increments[Math.floor(Math.random() * increments.length)];
      
      prod.price += increment;
      prod.bidders += 1;
      prod.watching += Math.floor(Math.random() * 5);
      prod.bids.push(prod.price);

      // Trigger Toast notification
      this.showLiveToast(prod, increment);

      // Dynamically update product detail page if it is active
      const activeDetail = document.getElementById('product-detail-view');
      if (activeDetail && activeDetail.getAttribute('data-product-id') === prod.id) {
        this.updateProductDetailLive(prod);
      }

      // Dynamically update homepage listings if active
      const activeHome = document.getElementById('home-view');
      if (activeHome) {
        this.updateHomeListingsLive(prod);
      }
    }, 9000); // Trigger bid every 9 seconds
  },

  showLiveToast(product, increment) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const bidder = bidderNames[Math.floor(Math.random() * bidderNames.length)];
    const letter = bidder.charAt(0);

    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.innerHTML = `
      <div class="toast-avatar">${letter}</div>
      <div class="toast-body">
        <div class="toast-title">${bidder} bid <span>₹${product.price.toLocaleString()}</span></div>
        <div class="toast-meta">${product.title.split(' ')[0]} Lot (+₹${increment.toLocaleString()})</div>
      </div>
    `;

    container.appendChild(toast);
    
    // GSAP entrance slide
    gsap.fromTo(toast,
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, ease: "power2.out" }
    );

    // Auto remove toast
    setTimeout(() => {
      gsap.to(toast, {
        y: 30,
        opacity: 0,
        duration: 0.3,
        onComplete: () => toast.remove()
      });
    }, 4000);
  },

  // 9. HOMEPAGE SHOP CATALOG VIEW
  initCatalogView() {
    const catalogContainer = document.getElementById('catalog-products-grid');
    if (!catalogContainer) return;

    // Check search queries from URL
    const params = new URLSearchParams(window.location.search);
    const searchVal = params.get('search');
    
    // Bind listeners to Sidebar filters
    document.querySelectorAll('.filter-option').forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.preventDefault();
        const parent = opt.closest('.filter-block');
        const filterType = parent.getAttribute('data-filter-type');
        const value = opt.getAttribute('data-val');

        if (filterType === "category") {
          parent.querySelectorAll('.filter-option').forEach(o => o.classList.remove('active'));
          opt.classList.add('active');
          this.activeFilterCategory = value;
        }

        this.renderCatalog();
      });
    });

    if (searchVal) {
      document.getElementById('header-search').value = decodeURIComponent(searchVal);
      // Auto scroll to catalog anchor
      setTimeout(() => {
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }

    this.renderCatalog();
  },

  renderCatalog() {
    const grid = document.getElementById('catalog-products-grid');
    if (!grid) return;

    // Filter items
    let filtered = productsDb;

    // Category filter
    if (this.activeFilterCategory !== "all") {
      filtered = filtered.filter(p => p.category === this.activeFilterCategory);
    }

    // Search query match (header search value)
    const searchVal = document.getElementById('header-search')?.value.toLowerCase() || "";
    if (searchVal !== "") {
      filtered = filtered.filter(p => p.title.toLowerCase().includes(searchVal) || p.brand.toLowerCase().includes(searchVal));
    }

    grid.innerHTML = "";

    if (filtered.length === 0) {
      grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 8rem 0; color: var(--text-secondary); font-family: var(--font-display);">No Lots Curated in This Selection.</div>`;
      return;
    }

    // Max 9 items density rule
    const displayList = filtered.slice(0, 9);

    displayList.forEach((prod, index) => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.setAttribute('data-product', prod.id);
      
      const hr = Math.floor(prod.timer / 3600);
      const min = Math.floor((prod.timer % 3600) / 60);

      card.innerHTML = `
        <div class="card-media">
          <span class="card-badge"><span class="badge-pulse-dot"></span>LIVE NOW</span>
          <img src="${prod.image}" alt="${prod.title}" class="card-img">
        </div>
        <div class="card-details">
          <h3 class="card-name">${prod.title}</h3>
          <div class="card-meta-row">
            <div class="card-price-box">
              <div class="card-price-lbl">Current Bid</div>
              <div class="card-price-val">₹${prod.price.toLocaleString()}</div>
            </div>
            <div class="card-timer ${prod.timer < 60 ? 'urgency' : ''}" data-timer-seconds="${prod.timer}">
              <span class="timer-text-digits">${String(hr).padStart(2, '0')}:${String(min).padStart(2, '0')}</span>
            </div>
          </div>
          <button class="btn btn-gold btn-full">PLACE BID</button>
        </div>
      `;

      grid.appendChild(card);

      // GSAP card reveal
      gsap.fromTo(card,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, delay: index * 0.05, ease: "power2.out" }
      );
    });
  },

  // 10. PRODUCT DETAIL VIEW (product.html)
  initProductDetailsView() {
    const detailView = document.getElementById('product-detail-view');
    if (!detailView) return;

    // Get active lot ID from URL queries
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'chicago';
    appState.activeProductId = id;

    const prod = productsDb.find(p => p.id === id) || productsDb[0];
    detailView.setAttribute('data-product-id', prod.id);

    // Text mapping
    document.getElementById('det-lot-num').innerText = prod.lot;
    document.getElementById('det-title').innerText = prod.title;
    document.getElementById('det-desc').innerText = prod.provenance;
    document.getElementById('det-spec-size').innerText = prod.size;
    document.getElementById('det-spec-cond').innerText = prod.condition;
    document.getElementById('det-bid-amount').innerText = `₹${prod.price.toLocaleString()}`;

    // Large main image
    document.getElementById('det-stage-img').src = prod.image;
    document.getElementById('det-stage-img').alt = prod.title;

    // Config Bid input boundaries
    const minNext = prod.price + 5000;
    const bidInput = document.getElementById('bid-input-box');
    if (bidInput) {
      bidInput.value = minNext;
      bidInput.min = minNext;
      document.getElementById('det-min-bid-lbl').innerText = `Minimum Next Bid: Rs. ${minNext.toLocaleString()}`;
    }

    // Load Image Gallery Thumbnails
    const thumbsContainer = document.getElementById('det-thumbs-container');
    if (thumbsContainer && prod.gallery) {
      thumbsContainer.innerHTML = "";
      prod.gallery.forEach((url, index) => {
        const thumb = document.createElement('div');
        thumb.className = `detail-thumb ${index === 0 ? 'active' : ''}`;
        thumb.innerHTML = `<img src="${url}" alt="Product Detail Thumb">`;
        thumb.addEventListener('click', () => {
          document.querySelectorAll('.detail-thumb').forEach(t => t.classList.remove('active'));
          thumb.classList.add('active');
          document.getElementById('det-stage-img').src = url;
        });
        thumbsContainer.appendChild(thumb);
      });
    }

    // Set Detail Lot Bidding Timer
    const detailTimerBlock = document.getElementById('detail-timer-block');
    if (detailTimerBlock) {
      detailTimerBlock.setAttribute('data-timer-seconds', prod.timer);
    }

    // Render Bids History Feed
    this.renderProductBidsFeed(prod);

    // Bind Place Bid Submit Action
    const placeBidBtn = document.getElementById('btn-submit-detail-bid');
    if (placeBidBtn) {
      // Overwrite previous handlers
      const newBtn = placeBidBtn.cloneNode(true);
      placeBidBtn.parentNode.replaceChild(newBtn, placeBidBtn);
      
      newBtn.addEventListener('click', () => {
        const value = parseInt(bidInput.value);
        if (value < parseInt(bidInput.min)) {
          alert(`Your bid must be at least ₹${parseInt(bidInput.min).toLocaleString()}`);
          return;
        }

        // Shimmer visual animation on detail wrapper
        gsap.fromTo('.detail-bid-panel', 
          { backgroundColor: 'rgba(198,150,78,0.1)' },
          { backgroundColor: '#111111', duration: 0.6 }
        );

        prod.price = value;
        prod.bids.push(value);
        prod.bidders += 1;

        this.updateProductDetailLive(prod);
        
        // Show celebration overlay
        this.triggerWinOverlay(`Your bid of ₹${value.toLocaleString()} is now active.`);
      });
    }

    // Load related items (2 lots at bottom)
    this.renderRelatedLots(prod);
  },

  renderProductBidsFeed(prod) {
    const list = document.getElementById('det-bids-feed-list');
    if (!list) return;

    list.innerHTML = "";
    // Show newest on top
    const displayList = [...prod.bids].reverse();
    
    displayList.forEach((bid, idx) => {
      const row = document.createElement('div');
      row.className = 'bid-row';
      const nameIdx = idx % bidderNames.length;
      const bidder = bidderNames[nameIdx];
      const initial = bidder.charAt(0);

      row.innerHTML = `
        <div class="bidder-info">
          <div class="bidder-initial">${initial}</div>
          <span class="bidder-name">${bidder}</span>
        </div>
        <span class="bid-amount-text">₹${bid.toLocaleString()}</span>
      `;
      list.appendChild(row);
    });
  },

  updateProductDetailLive(prod) {
    const bidAmountEl = document.getElementById('det-bid-amount');
    if (bidAmountEl) {
      // Gold text flash
      gsap.fromTo(bidAmountEl,
        { color: '#ffffff', scale: 1.05 },
        { color: '#c6964e', scale: 1, duration: 0.5 }
      );
      bidAmountEl.innerText = `₹${prod.price.toLocaleString()}`;
    }

    const minNext = prod.price + 5000;
    const bidInput = document.getElementById('bid-input-box');
    if (bidInput) {
      bidInput.min = minNext;
      if (parseInt(bidInput.value) < minNext) {
        bidInput.value = minNext;
      }
      document.getElementById('det-min-bid-lbl').innerText = `Minimum Next Bid: Rs. ${minNext.toLocaleString()}`;
    }

    this.renderProductBidsFeed(prod);
  },

  updateHomeListingsLive(prod) {
    // Dynamic updates for homepage Spotlight lot values
    const spotlightSlide = document.querySelector(`.hero-slide[data-slide-id="${prod.id}"]`);
    if (spotlightSlide) {
      const bidVal = spotlightSlide.querySelector('.bid-val');
      if (bidVal) {
        gsap.fromTo(bidVal,
          { color: '#ffffff', scale: 1.05 },
          { color: '#c6964e', scale: 1, duration: 0.5 }
        );
        bidVal.innerText = `₹${prod.price.toLocaleString()}`;
      }
    }

    // Dynamic updates for catalog grid lot values
    const catalogCard = document.querySelector(`.product-card[data-product="${prod.id}"]`);
    if (catalogCard) {
      const cardPrice = catalogCard.querySelector('.card-price-val');
      if (cardPrice) {
        gsap.fromTo(cardPrice,
          { color: '#ffffff', scale: 1.08 },
          { color: '#c6964e', scale: 1, duration: 0.5 }
        );
        cardPrice.innerText = `₹${prod.price.toLocaleString()}`;
      }
    }
  },

  triggerWinOverlay(descriptionText) {
    const overlay = document.getElementById('success-overlay');
    const modal = document.querySelector('.success-modal');
    const closeBtn = document.getElementById('success-close-btn');

    if (!overlay || !modal) return;

    document.getElementById('success-description-text').innerText = descriptionText;
    
    overlay.style.display = 'flex';
    gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo(modal, { scale: 0.8, y: 30 }, { scale: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" });

    closeBtn.addEventListener('click', () => {
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          overlay.style.display = 'none';
        }
      });
    });
  },

  renderRelatedLots(currentProd) {
    const list = document.getElementById('det-related-lots-grid');
    if (!list) return;

    list.innerHTML = "";

    // Load related items (excluding current lot)
    let related = productsDb.filter(p => p.id !== currentProd.id && p.category === currentProd.category);
    if (related.length < 2) {
      related = [...related, ...productsDb.filter(p => p.id !== currentProd.id && p.category !== currentProd.category)];
    }

    related.slice(0, 3).forEach(prod => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.setAttribute('data-product', prod.id);

      const hr = Math.floor(prod.timer / 3600);
      const min = Math.floor((prod.timer % 3600) / 60);

      card.innerHTML = `
        <div class="card-media">
          <span class="card-badge"><span class="badge-pulse-dot"></span>LIVE NOW</span>
          <img src="${prod.image}" alt="${prod.title}" class="card-img">
        </div>
        <div class="card-details">
          <h3 class="card-name">${prod.title}</h3>
          <div class="card-meta-row">
            <div class="card-price-box">
              <div class="card-price-lbl">Current Bid</div>
              <div class="card-price-val">₹${prod.price.toLocaleString()}</div>
            </div>
            <div class="card-timer ${prod.timer < 60 ? 'urgency' : ''}" data-timer-seconds="${prod.timer}">
              <span class="timer-text-digits">${String(hr).padStart(2, '0')}:${String(min).padStart(2, '0')}</span>
            </div>
          </div>
          <button class="btn btn-gold btn-full">PLACE BID</button>
        </div>
      `;

      list.appendChild(card);
    });
  },

  // 11. SELLER FORM SUBMISSION (sell.html)
  initSellerSubmission() {
    const form = document.getElementById('seller-submission-form');
    if (!form) return;

    const inputName = document.getElementById('form-prod-name');
    const inputCategory = document.getElementById('form-prod-cat');
    const inputStarting = document.getElementById('form-prod-starting');

    // Mapped Elements on Preview Card
    const previewName = document.getElementById('prev-name');
    const previewCat = document.getElementById('prev-cat');
    const previewPrice = document.getElementById('prev-price');

    // Live preview update listeners
    inputName.addEventListener('input', (e) => {
      previewName.innerText = e.target.value || "Curated Asset Title";
    });

    inputCategory.addEventListener('change', (e) => {
      previewCat.innerText = e.target.options[e.target.selectedIndex].text.toUpperCase();
    });

    inputStarting.addEventListener('input', (e) => {
      const val = parseInt(e.target.value) || 0;
      previewPrice.innerText = `₹${val.toLocaleString()}`;
    });

    // Form submit action
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Show confirmation dialog overlay
      this.triggerWinOverlay("Thank you. Your lot application is under verification. Our catalog curation team will contact you in 24 hours.");
      
      // Reset form
      form.reset();
      previewName.innerText = "Curated Asset Title";
      previewCat.innerText = "SNEAKERS";
      previewPrice.innerText = "₹0";
    });
  }
};

// Start
document.addEventListener('DOMContentLoaded', () => {
  HypeApp.init();
});

/* ==========================================================================
   DEAR UMAI — Interactive Menu, Search, Cart & WhatsApp Checkout
   ========================================================================== */

(() => {
  const CONFIG = window.DEAR_UMAI_CONFIG;
  function loadStorefrontMenu() {
    try {
      const saved = localStorage.getItem("dear_umai_cms_products_v1");
      if (saved !== null) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  }
  let MENU = loadStorefrontMenu();
  let isStoreLoading = true;
  function loadStorefrontCategories() {
    try {
      const saved = localStorage.getItem("dear_umai_cms_categories_v1");
      if (saved !== null) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  }
  let CUSTOM_CATEGORIES = loadStorefrontCategories();
  const CATEGORY_THEMES = { ...(window.DEAR_UMAI_CATEGORY_THEMES || {}) };
  function applyCategoryThemes(catList) {
    if (!catList) return;
    catList.forEach((c) => {
      CATEGORY_THEMES[c.slug] = {
        label: c.label,
        cardBg: c.cardBg || "#e2b0d1",
        titleColor: c.titleColor || "#6d3d32",
      };
    });
  }
  applyCategoryThemes(CUSTOM_CATEGORIES);
  function loadStorefrontTestimonials() {
    try {
      const saved = localStorage.getItem("dear_umai_cms_testimonials_v1");
      if (saved !== null) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  }
  let TESTIMONIALS = loadStorefrontTestimonials();

  const urlParams = new URLSearchParams(window.location.search);
  const isGtechUser = (urlParams.get("customer") || "").trim().toLowerCase() === "gtech";
  if (isGtechUser) {
    document.body.classList.add("mode-gtech");
  }

  const state = {
    filter: "all",
    search: "",
    cart: loadCart(),
    activeTestimonial: 0,
  };

  // DOM Elements
  const menuGrid = document.getElementById("menuGrid");
  const testimonialStage = document.getElementById("testimonialStage");
  const testimonialDots = document.getElementById("testimonialDots");
  const prevTestimonialBtn = document.getElementById("prevTestimonialBtn");
  const nextTestimonialBtn = document.getElementById("nextTestimonialBtn");
  const filterButtons = document.querySelectorAll(".filter-pill");
  const cartBadge = document.getElementById("cartBadge");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartFooter = document.getElementById("cartFooter");
  const backdrop = document.getElementById("backdrop");
  const navDrawer = document.getElementById("navDrawer");
  const cartDrawer = document.getElementById("cartDrawer");
  const optionModal = document.getElementById("optionModal");
  const optionModalImg = document.getElementById("optionModalImg");
  const optionModalName = document.getElementById("optionModalName");
  const optionModalDesc = document.getElementById("optionModalDesc");
  const optionModalLabel = document.getElementById("optionModalLabel");
  const optionChoices = document.getElementById("optionChoices");
  const optionQtyValue = document.getElementById("optionQtyValue");
  const confirmOptionBtn = document.getElementById("confirmOptionBtn");
  const confirmOptionBtnLabel = document.getElementById("confirmOptionBtnLabel");
  const gtechOrderModal = document.getElementById("gtechOrderModal");
  const gtechOrderText = document.getElementById("gtechOrderText");
  const copyAndOpenGdcBtn = document.getElementById("copyAndOpenGdcBtn");
  const openDirectIlhamTeamsBtn = document.getElementById("openDirectIlhamTeamsBtn");
  const toastEl = document.getElementById("toast");

  const optionState = {
    item: null,
    selectedOption: null,
    qty: 1,
  };

  let toastTimer = null;

  function formatRupiah(amount) {
    return "Rp" + Number(amount).toLocaleString("id-ID");
  }

  function loadCart() {
    try {
      const saved = localStorage.getItem("dear_umai_cart_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem("dear_umai_cart_v1", JSON.stringify(state.cart));
    } catch {
      // Ignore storage errors in private mode
    }
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  const ALLOWED_BADGES = {
    "best seller": { label: "BEST SELLER", className: "product-card__badge--best-seller" },
    favorit: { label: "FAVORIT", className: "product-card__badge--favorit" },
    baru: { label: "BARU", className: "product-card__badge--baru" },
    limited: { label: "LIMITED", className: "product-card__badge--limited" },
    "sold out": { label: "SOLD OUT", className: "product-card__badge--sold-out" },
  };

  function getNormalizedBadges(item) {
    const raw = Array.isArray(item.badges) ? item.badges : item.badge ? [item.badge] : [];
    return raw
      .map((label) => ALLOWED_BADGES[label.trim().toLowerCase()])
      .filter(Boolean);
  }

  function isSoldOut(item) {
    return getNormalizedBadges(item).some((b) => b.label === "SOLD OUT");
  }

  function renderBadges(item) {
    const badges = getNormalizedBadges(item);
    if (badges.length === 0) return "";

    return `
      <div class="product-card__badges">
        ${badges
          .map((b) => `<span class="product-card__badge ${b.className}">${b.label}</span>`)
          .join("")}
      </div>
    `;
  }

  function interleaveByCategory(items) {
    const groups = new Map();
    items.forEach((item) => {
      if (!groups.has(item.category)) groups.set(item.category, []);
      groups.get(item.category).push(item);
    });
    const buckets = Array.from(groups.values());
    const result = [];
    let index = 0;
    while (true) {
      let added = false;
      for (const bucket of buckets) {
        if (index < bucket.length) {
          result.push(bucket[index]);
          added = true;
        }
      }
      if (!added) break;
      index += 1;
    }
    return result;
  }

  function getDummyImage(item) {
    const isDrink = item.productType === "minuman" || item.category === "minuman";
    return isDrink ? "assets/dummy-minuman.jpg" : "assets/dummy-makanan.jpg";
  }

  function getCardPriceLabel(item) {
    if (Array.isArray(item.options) && item.options.length > 0) {
      const prices = item.options.map((o) => o.price);
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);
      if (minPrice !== maxPrice) {
        return `Mulai ${formatRupiah(minPrice)}`;
      }
      return formatRupiah(minPrice);
    }
    return formatRupiah(item.price);
  }

  // Render Menu Cards
  function renderMenu() {
    document.body.classList.toggle("no-products", !isStoreLoading && MENU.length === 0);
    if (isStoreLoading && MENU.length === 0) {
      menuGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 16px;">
          <p style="font-family: var(--font-display); font-size: 1.35rem; color: var(--cobalt);">
            Memuat menu terbaru...
          </p>
        </div>
      `;
      return;
    }
    const query = state.search.trim().toLowerCase();
    let filtered = MENU.filter((item) => {
      const matchCategory = query || state.filter === "all" || item.category === state.filter;
      const matchQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return matchCategory && matchQuery;
    });

    if (!query && state.filter === "all") {
      filtered = interleaveByCategory(filtered);
    }

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 16px;">
          <p style="font-family: var(--font-display); font-size: 1.5rem; color: var(--cobalt); margin-bottom: 8px;">
            ${MENU.length === 0 ? "Belum ada menu tersedia saat ini 🍽️" : "Menu tidak ditemukan 😅"}
          </p>
          <p style="color: #4f5678;">
            ${MENU.length === 0 ? "Nantikan menu fresh terbaru dari dapur Dear Umai ya!" : "Coba pilih tab kategori lainnya."}
          </p>
        </div>
      `;
      return;
    }

    menuGrid.innerHTML = filtered
      .map((item) => {
        const soldOut = isSoldOut(item);
        const theme = CATEGORY_THEMES[item.category] || { cardBg: "#82d8e7", titleColor: "#6d3d32" };
        const cardBg = item.cardBg || theme.cardBg;
        const titleColor = item.titleColor || theme.titleColor;
        const dummySrc = getDummyImage(item);
        return `
      <article class="product-card ${soldOut ? "is-sold-out" : ""}" ${soldOut ? 'aria-disabled="true"' : ""} style="background-color: ${cardBg};">
        ${renderBadges(item)}
        <div>
          <div class="product-card__media">
            <img src="${item.image || dummySrc}" alt="${item.name}" class="product-card__img" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null; this.src='${dummySrc}';" />
          </div>
          <div class="product-card__unit">${item.categoryLabel} • ${item.unit}</div>
          <h3 class="product-card__title" style="color: ${titleColor};">${item.name}</h3>
          <p class="product-card__desc">${item.description}</p>
        </div>
        <div class="product-card__footer">
          <span class="product-card__price">${getCardPriceLabel(item)}</span>
          ${
            soldOut
              ? `<button class="btn-add" disabled aria-label="${item.name} sedang habis">Habis</button>`
              : `<button class="btn-add" data-add-id="${item.id}" aria-label="Tambah ${item.name} ke keranjang">+ Tambah</button>`
          }
        </div>
      </article>
    `;
      })
      .join("");
  }

  // Render Testimonials Focus Slider (Partake "Certified Tasty" style)
  function getSlidePosition(index, activeIndex, total) {
    if (index === activeIndex) return "active";
    if (index === (activeIndex - 1 + total) % total) return "prev";
    if (index === (activeIndex + 1) % total) return "next";
    return "hidden";
  }

  function renderTestimonials() {
    if (!TESTIMONIALS || TESTIMONIALS.length === 0) {
      testimonialStage.innerHTML = `
        <div style="text-align:center;color:var(--cream);padding:64px 20px;font-family:var(--font-display);font-size:1.4rem;">
          Belum ada testimoni ditampilkan.
        </div>
      `;
      testimonialDots.innerHTML = "";
      prevTestimonialBtn.style.display = "none";
      nextTestimonialBtn.style.display = "none";
      return;
    }
    prevTestimonialBtn.style.display = "";
    nextTestimonialBtn.style.display = "";

    const burstTopLeft = `
      <svg class="slide-burst slide-burst--tl" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <polygon points="10,4 22,18 14,22" fill="#ffcd78" />
        <polygon points="2,24 18,28 15,36" fill="#ffebc1" />
      </svg>
    `;
    const burstBottomRight = `
      <svg class="slide-burst slide-burst--br" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <polygon points="34,22 46,34 36,38" fill="#ffcd78" />
        <polygon points="24,32 34,46 25,46" fill="#ffebc1" />
      </svg>
    `;

    testimonialStage.innerHTML = TESTIMONIALS.map((t, idx) => {
      const rating = Math.max(1, Math.min(5, Number(t.rating) || 5));
      const starsText = "★".repeat(rating) + "☆".repeat(5 - rating);
      return `
      <article
        class="testimonial-slide"
        data-slide-idx="${idx}"
        data-pos="${getSlidePosition(idx, state.activeTestimonial, TESTIMONIALS.length)}"
        style="background-color: ${t.cardBg || "#ff7700"}; color: ${t.textColor || "#fff6eb"}; box-shadow: 8px 8px 0 0 ${t.shadowColor || "#fdcd00"};"
      >
        ${burstTopLeft}
        ${burstBottomRight}
        <div class="testimonial-stars" aria-label="Rating ${rating} dari 5 bintang">${starsText}</div>
        <p class="testimonial-quote">"${t.quote}"</p>
        <div class="testimonial-author">— ${t.author}</div>
      </article>
    `;
    }).join("");

    testimonialDots.innerHTML = TESTIMONIALS.map(
      (_, idx) => `
      <button
        class="testimonial-dot ${idx === state.activeTestimonial ? "is-active" : ""}"
        data-dot-idx="${idx}"
        aria-label="Tampilkan testimoni ${idx + 1}"
        aria-current="${idx === state.activeTestimonial ? "true" : "false"}"
      ></button>
    `
    ).join("");
  }

  function updateTestimonialSlider(nextIndex) {
    const total = TESTIMONIALS.length;
    state.activeTestimonial = (nextIndex + total) % total;

    testimonialStage.querySelectorAll(".testimonial-slide").forEach((slide) => {
      const idx = Number(slide.dataset.slideIdx);
      slide.dataset.pos = getSlidePosition(idx, state.activeTestimonial, total);
    });

    testimonialDots.querySelectorAll(".testimonial-dot").forEach((dot) => {
      const idx = Number(dot.dataset.dotIdx);
      const isActive = idx === state.activeTestimonial;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-current", isActive ? "true" : "false");
    });
  }

  prevTestimonialBtn.addEventListener("click", () => {
    updateTestimonialSlider(state.activeTestimonial - 1);
  });

  nextTestimonialBtn.addEventListener("click", () => {
    updateTestimonialSlider(state.activeTestimonial + 1);
  });

  testimonialStage.addEventListener("click", (e) => {
    const slide = e.target.closest(".testimonial-slide");
    if (!slide) return;
    if (slide.dataset.pos === "prev") {
      updateTestimonialSlider(state.activeTestimonial - 1);
    } else if (slide.dataset.pos === "next") {
      updateTestimonialSlider(state.activeTestimonial + 1);
    }
  });

  testimonialDots.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-dot-idx]");
    if (dot) {
      updateTestimonialSlider(Number(dot.dataset.dotIdx));
    }
  });

  // Touch swipe support on testimonial slider
  let touchStartX = 0;
  testimonialStage.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  testimonialStage.addEventListener(
    "touchend",
    (e) => {
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 45) {
        updateTestimonialSlider(state.activeTestimonial + (deltaX < 0 ? 1 : -1));
      }
    },
    { passive: true }
  );

  // Option Picker Modal
  function updateOptionConfirmButton() {
    optionQtyValue.textContent = optionState.qty;
    if (!optionState.selectedOption) {
      confirmOptionBtn.disabled = true;
      confirmOptionBtnLabel.textContent = "PILIH OPSI DULU";
      return;
    }
    const subtotal = optionState.selectedOption.price * optionState.qty;
    confirmOptionBtn.disabled = false;
    confirmOptionBtnLabel.textContent = `TAMBAH KE KERANJANG • ${formatRupiah(subtotal)}`;
  }

  function openOptionModal(item) {
    closeAllOverlays();
    optionState.item = item;
    optionState.selectedOption = null;
    optionState.qty = 1;

    const dummySrc = getDummyImage(item);
    optionModalImg.onerror = () => {
      optionModalImg.onerror = null;
      optionModalImg.src = dummySrc;
    };
    optionModalImg.src = item.image || dummySrc;
    optionModalImg.alt = item.name;
    optionModalName.textContent = item.name;
    optionModalDesc.textContent = item.description;
    optionModalLabel.textContent = `${item.optionLabel || "Pilih Opsi"} (Wajib)`;

    optionChoices.innerHTML = item.options
      .map(
        (opt) => `
      <button type="button" class="option-choice" data-option-id="${opt.id}" role="radio" aria-checked="false">
        <span class="option-choice__left">
          <span class="option-choice__radio" aria-hidden="true"></span>
          <span>${opt.label}</span>
        </span>
        <span class="option-choice__price">${formatRupiah(opt.price)}</span>
      </button>
    `
      )
      .join("");

    updateOptionConfirmButton();
    backdrop.classList.add("is-open");
    optionModal.classList.add("is-open");
  }

  // Cart Operations
  function getCartEntryKey(id, optionId) {
    return optionId ? `${id}::${optionId}` : id;
  }

  function addToCart(id, selectedOption = null, qtyToAdd = 1) {
    const item = MENU.find((m) => m.id === id);
    if (!item || isSoldOut(item)) return;

    // Require option selection if product has options
    if (!selectedOption && Array.isArray(item.options) && item.options.length > 0) {
      openOptionModal(item);
      return;
    }

    const key = getCartEntryKey(item.id, selectedOption ? selectedOption.id : null);
    const existing = state.cart.find((c) => (c.key || c.id) === key);
    if (existing) {
      existing.qty += qtyToAdd;
    } else {
      state.cart.push({
        key,
        id: item.id,
        optionId: selectedOption ? selectedOption.id : null,
        optionLabel: selectedOption ? selectedOption.label : null,
        unitPrice: selectedOption ? selectedOption.price : item.price,
        qty: qtyToAdd,
      });
    }

    saveCart();
    renderCart();
    cartBadge.classList.add("bump");
    setTimeout(() => cartBadge.classList.remove("bump"), 280);
    const labelSuffix = selectedOption ? ` (${selectedOption.label})` : "";
    showToast(`✓ ${item.name}${labelSuffix} masuk keranjang!`);
  }

  function updateQty(key, delta) {
    const entry = state.cart.find((c) => (c.key || c.id) === key);
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) {
      state.cart = state.cart.filter((c) => (c.key || c.id) !== key);
    }
    saveCart();
    renderCart();
  }

  function renderCart() {
    // Automatically prune stale cart items whose products no longer exist in MENU
    const validCart = state.cart.filter((entry) => {
      const item = MENU.find((m) => m.id === entry.id);
      return Boolean(item) && !isSoldOut(item);
    });
    if (validCart.length !== state.cart.length) {
      state.cart = validCart;
      saveCart();
    }

    const totalCount = state.cart.reduce((sum, c) => sum + c.qty, 0);
    cartBadge.textContent = totalCount;
    cartBadge.classList.toggle("is-empty", totalCount === 0);

    if (state.cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty__emoji">🍪🧋</div>
          <p style="font-family: var(--font-display); font-size: 1.3rem; color: var(--cobalt); margin-bottom: 6px;">
            Keranjang masih kosong!
          </p>
          <p>Yuk pilih cemilan &amp; minuman favoritmu dari katalog Dear Umai.</p>
        </div>
      `;
      cartFooter.style.display = "none";
      return;
    }

    cartFooter.style.display = "block";
    let subtotal = 0;

    cartItemsContainer.innerHTML = state.cart
      .map((entry) => {
        const item = MENU.find((m) => m.id === entry.id);
        if (!item) return "";
        const entryKey = entry.key || entry.id;
        const unitPrice = entry.unitPrice ?? item.price;
        const dummySrc = getDummyImage(item);
        subtotal += unitPrice * entry.qty;
        return `
        <div class="cart-item">
          <img src="${item.image || dummySrc}" alt="${item.name}" class="cart-item__img" referrerpolicy="no-referrer" onerror="this.onerror=null; this.src='${dummySrc}';" />
          <div>
            <div class="cart-item__name">${item.name}</div>
            ${entry.optionLabel ? `<div class="cart-item__option">${entry.optionLabel}</div>` : ""}
            <div class="cart-item__price">${formatRupiah(unitPrice)}</div>
          </div>
          <div class="qty-control">
            <button class="qty-btn" data-qty-key="${entryKey}" data-delta="-1" aria-label="Kurangi">−</button>
            <strong>${entry.qty}</strong>
            <button class="qty-btn" data-qty-key="${entryKey}" data-delta="1" aria-label="Tambah">+</button>
          </div>
        </div>
      `;
      })
      .join("");

    cartTotalEl.textContent = formatRupiah(subtotal);
    syncCheckoutButtonState();
  }

  let SOCIALS_LIST = [];
  try {
    const savedSoc = JSON.parse(localStorage.getItem("dear_umai_cms_socials_v1") || "null");
    if (Array.isArray(savedSoc)) SOCIALS_LIST = savedSoc;
  } catch {
    // ignore
  }

  function extractWhatsappNumber(socials) {
    if (Array.isArray(socials)) {
      const waEntry = socials.find((s) => {
        const name = (s.name || "").toLowerCase();
        const url = (s.url || "").toLowerCase();
        return s.icon === "whatsapp" || name.includes("whatsapp") || name === "wa" || url.includes("wa.me") || url.includes("whatsapp.com");
      });
      if (waEntry && waEntry.url) {
        const phoneParamMatch = waEntry.url.match(/[?&]phone=(\+?\d+)/i);
        const pathMatch = waEntry.url.match(/wa\.me\/(\+?\d+)/i);
        const digitsMatch = phoneParamMatch || pathMatch || waEntry.url.match(/(\+?\d{8,15})/);
        if (digitsMatch) {
          let num = digitsMatch[1].replace(/\D/g, "");
          if (num.startsWith("0")) num = "62" + num.slice(1);
          if (num.length >= 8) return num;
        }
      }
    }
    return CONFIG.whatsappNumber;
  }

  // WhatsApp Checkout
  function buildWhatsAppUrl(text) {
    const waNumber = extractWhatsappNumber(SOCIALS_LIST);
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  }

  const customerNameInput = document.getElementById("customerName");
  const checkoutWaBtnEl = document.getElementById("checkoutWaBtn");

  function syncCheckoutButtonState() {
    if (!checkoutWaBtnEl || !customerNameInput) return;
    const hasName = customerNameInput.value.trim().length > 0;
    checkoutWaBtnEl.disabled = !hasName || state.cart.length === 0;
    if (hasName) {
      customerNameInput.classList.remove("is-invalid");
    }
  }

  if (customerNameInput) {
    customerNameInput.addEventListener("input", syncCheckoutButtonState);
  }

  function copyTextReliable(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopyText(text));
    }
    fallbackCopyText(text);
    return Promise.resolve();
  }

  function fallbackCopyText(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.top = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    temp.setSelectionRange(0, temp.value.length);
    try {
      document.execCommand("copy");
    } catch {
      // ignore
    }
    document.body.removeChild(temp);
  }

  function checkoutViaWhatsApp() {
    if (state.cart.length === 0) return;

    const name = customerNameInput ? customerNameInput.value.trim() : "";
    if (!name) {
      if (customerNameInput) {
        customerNameInput.classList.add("is-invalid");
        customerNameInput.focus();
      }
      showToast("⚠ Isi nama kamu dulu sebelum memesan!");
      return;
    }
    const method = document.getElementById("deliveryMethod").value;
    const note = document.getElementById("customerNote").value.trim();

    let subtotal = 0;
    const lines = state.cart.map((entry, idx) => {
      const item = MENU.find((m) => m.id === entry.id);
      if (!item) return "";
      const unitPrice = entry.unitPrice ?? item.price;
      const lineTotal = unitPrice * entry.qty;
      subtotal += lineTotal;
      const optText = entry.optionLabel ? ` [${entry.optionLabel}]` : "";
      return `${idx + 1}. ${item.name}${optText} x${entry.qty} — ${formatRupiah(lineTotal)}`;
    });

    const message = [
      `Halo ${isGtechUser ? "Ilham / GDC" : CONFIG.brandName}! 👋`,
      `Saya mau pesan menu Dear Umai berikut:`,
      "",
      ...lines,
      "",
      `*Total: ${formatRupiah(subtotal)}*`,
      `Nama: ${name}`,
      isGtechUser ? `Pengiriman: Kurir Ilham (GTech)` : `Pengambilan: ${method}`,
      note ? `Catatan${isGtechUser ? "" : "/Alamat"}: ${note}` : null,
      "",
      `Terima kasih! 💛`,
    ]
      .filter(Boolean)
      .join("\n");

    if (isGtechUser) {
      gtechOrderText.value = message;
      openDirectIlhamTeamsBtn.href =
        "https://teams.microsoft.com/l/chat/0/0?users=ilham.anugrah@gtech.digital&message=" +
        encodeURIComponent(message);
      closeAllOverlays();
      backdrop.classList.add("is-open");
      gtechOrderModal.classList.add("is-open");
      copyTextReliable(message);
      showToast("✓ Teks pesanan sudah disalin! Klik tombol untuk buka GDC");
    } else {
      window.open(buildWhatsAppUrl(message), "_blank", "noopener");
    }
  }

  // Drawers & Overlays
  function closeAllOverlays() {
    backdrop.classList.remove("is-open");
    navDrawer.classList.remove("is-open");
    cartDrawer.classList.remove("is-open");
    optionModal.classList.remove("is-open");
    if (gtechOrderModal) gtechOrderModal.classList.remove("is-open");
  }

  function openDrawer(drawer) {
    closeAllOverlays();
    backdrop.classList.add("is-open");
    drawer.classList.add("is-open");
  }

  // Option Modal Listeners
  optionChoices.addEventListener("click", (e) => {
    const choiceBtn = e.target.closest("[data-option-id]");
    if (!choiceBtn || !optionState.item) return;
    const optId = choiceBtn.dataset.optionId;
    optionState.selectedOption = optionState.item.options.find((o) => o.id === optId) || null;

    optionChoices.querySelectorAll(".option-choice").forEach((btn) => {
      const selected = btn.dataset.optionId === optId;
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-checked", selected ? "true" : "false");
    });

    updateOptionConfirmButton();
  });

  document.getElementById("optionQtyMinus").addEventListener("click", () => {
    if (optionState.qty > 1) {
      optionState.qty -= 1;
      updateOptionConfirmButton();
    }
  });

  document.getElementById("optionQtyPlus").addEventListener("click", () => {
    optionState.qty += 1;
    updateOptionConfirmButton();
  });

  confirmOptionBtn.addEventListener("click", () => {
    if (!optionState.item || !optionState.selectedOption) return;
    addToCart(optionState.item.id, optionState.selectedOption, optionState.qty);
    closeAllOverlays();
  });

  document.getElementById("closeOptionModalBtn").addEventListener("click", closeAllOverlays);

  const closeGtechOrderBtn = document.getElementById("closeGtechOrderBtn");
  if (closeGtechOrderBtn) {
    closeGtechOrderBtn.addEventListener("click", closeAllOverlays);
  }
  if (copyAndOpenGdcBtn) {
    copyAndOpenGdcBtn.addEventListener("click", () => {
      copyTextReliable(gtechOrderText.value);
      showToast("✓ Teks disalin! Tinggal Paste (Ctrl+V / Cmd+V) di GDC");
      window.open(gtechTeamsUrl, "_blank", "noopener");
    });
  }

  // Sync custom categories into storefront filter tabs (only categories that have >= 1 product)
  const filterBarEl = document.querySelector(".filter-bar");
  function renderStorefrontFilterTabs() {
    if (!filterBarEl) return;
    if (MENU.length === 0) {
      filterBarEl.innerHTML = "";
      return;
    }
    if (!CUSTOM_CATEGORIES) return;
    const usedSlugs = new Set(MENU.map((m) => m.category).filter(Boolean));
    const activeCategories = CUSTOM_CATEGORIES.filter((c) => usedSlugs.has(c.slug));
    if (state.filter !== "all" && !usedSlugs.has(state.filter)) {
      state.filter = "all";
    }
    filterBarEl.innerHTML = [
      `<button class="filter-pill ${state.filter === "all" ? "is-active" : ""}" data-filter="all" role="tab" aria-selected="${state.filter === "all"}">Semua Menu</button>`,
      ...activeCategories.map(
        (c) =>
          `<button class="filter-pill ${state.filter === c.slug ? "is-active" : ""}" data-filter="${c.slug}" role="tab" aria-selected="${state.filter === c.slug}">${c.label}</button>`
      ),
    ].join("");
  }
  renderStorefrontFilterTabs();

  // Event Listeners (delegated so dynamically added category tabs work seamlessly)
  if (filterBarEl) {
    filterBarEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      filterBarEl.querySelectorAll(".filter-pill").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      state.filter = btn.dataset.filter;
      renderMenu();
    });
  }

  menuGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      addToCart(addBtn.dataset.addId);
    }
  });

  cartItemsContainer.addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-qty-key]");
    if (qtyBtn) {
      updateQty(qtyBtn.dataset.qtyKey, Number(qtyBtn.dataset.delta));
    }
  });

  document.getElementById("openMenuBtn").addEventListener("click", () => openDrawer(navDrawer));
  document.getElementById("openCartBtn").addEventListener("click", () => openDrawer(cartDrawer));
  document.getElementById("openCartFromMenu").addEventListener("click", () => openDrawer(cartDrawer));
  backdrop.addEventListener("click", closeAllOverlays);

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", closeAllOverlays);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllOverlays();
  });

  document.getElementById("checkoutWaBtn").addEventListener("click", checkoutViaWhatsApp);

  // Direct WhatsApp links (or Microsoft Teams to Ilham for ?customer=gtech)
  const defaultWaText = `Halo ${CONFIG.brandName}! Saya ingin tanya-tanya menu & jadwal PO hari ini 😊`;
  const gtechTeamsUrl =
    CONFIG.gtechTeamsUrl ||
    "https://teams.microsoft.com/l/chat/0/0?users=ilham.anugrah@gtech.digital&topicName=GDC%20(GTech%20Development%20Canteen)";

  const heroOrderBtn = document.getElementById("heroOrderBtn");
  const directWaBtn = document.getElementById("directWaBtn");
  const footerWaCircle = document.getElementById("footerWaCircle");

  function syncDirectOrderLinks() {
    const directWaUrl = buildWhatsAppUrl(defaultWaText);
    if (isGtechUser) {
      if (footerWaCircle) {
        footerWaCircle.href = directWaUrl;
        footerWaCircle.target = "_blank";
        footerWaCircle.rel = "noopener";
      }
    } else {
      [directWaBtn, footerWaCircle].forEach((el) => {
        if (el) {
          el.href = directWaUrl;
          el.target = "_blank";
          el.rel = "noopener";
        }
      });
    }
  }

  if (isGtechUser) {
    const channelsSubtitle = document.getElementById("channelsSubtitle");
    if (channelsSubtitle) {
      channelsSubtitle.textContent =
        "Mau ngemil sendiri, traktir teman kantor, atau kirim hampers spesial? Dear Umai siap antar via kurir Ilham♡~!";
    }
    const checkoutWaBtn = document.getElementById("checkoutWaBtn");
    if (checkoutWaBtn) {
      const face = checkoutWaBtn.querySelector(".btn-partake__face");
      if (face) face.textContent = "PESAN VIA ILHAM →";
    }
    const customerNoteInput = document.getElementById("customerNote");
    if (customerNoteInput) {
      customerNoteInput.placeholder = "Catatan (cth: less sugar, ekstra pedas)";
    }
    document.querySelectorAll(".bayar-link").forEach((link) => {
      link.href = "bayar/?customer=gtech";
    });
    [heroOrderBtn, directWaBtn].forEach((btn) => {
      if (!btn) return;
      btn.href = "#menu";
      btn.removeAttribute("target");
      btn.removeAttribute("rel");
      const face = btn.querySelector(".btn-partake__face");
      if (face) face.textContent = "PESAN VIA ILHAM";
    });
  }
  syncDirectOrderLinks();

  function syncInstagramHandle(socials) {
    const igLink = document.getElementById("igHandleLink");
    if (!igLink) return;
    let igUrl = CONFIG.instagramUrl;
    let igHandle = CONFIG.instagramHandle;

    if (Array.isArray(socials)) {
      const igEntry = socials.find((s) => {
        const name = (s.name || "").toLowerCase();
        const url = (s.url || "").toLowerCase();
        return s.icon === "instagram" || name.includes("instagram") || name === "ig" || url.includes("instagram.com");
      });
      if (igEntry && igEntry.url) {
        igUrl = igEntry.url;
        const match = igEntry.url.match(/instagram\.com\/([^/?#]+)/i);
        if (match && match[1]) {
          igHandle = `@${match[1].replace(/^@/, "")}`;
        }
      }
    }

    igLink.href = igUrl;
    igLink.textContent = `IKUTI KAMI DI INSTAGRAM ${igHandle.toUpperCase()} →`;
  }

  // Announcement & Social handle sync from CONFIG + Sosmed Management
  document.getElementById("announcementLink").textContent = isGtechUser
    ? CONFIG.announcementTextGtech
    : CONFIG.announcementText;
  syncInstagramHandle(SOCIALS_LIST);

  // Newsletter Form (optional)
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("newsletterInput");
      const msg = document.getElementById("newsletterMsg");
      if (!input.value.trim()) return;
      msg.textContent = "🎉 Makasih sudah daftar! Info promo & PO terbaru Dear Umai akan segera menyapa kamu.";
      input.value = "";
    });
  }

  // Sticky Header Scroll State
  const header = document.getElementById("siteHeader");
  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    },
    { passive: true }
  );

  // Initial Render
  renderMenu();
  renderTestimonials();
  renderCart();

  const STOREFRONT_SOCIAL_ICONS = {
    instagram: { bg: "#be008b", color: "#ffffff", svg: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>' },
    whatsapp: { bg: "#25d366", color: "#181b48", svg: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>' },
    tiktok: { bg: "#82d8e7", color: "#181b48", svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>' },
    facebook: { bg: "#1877f2", color: "#ffffff", svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>' },
    youtube: { bg: "#ef4444", color: "#ffffff", svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>' },
    x: { bg: "#181b48", color: "#ffffff", svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>' },
    shopee: { bg: "#ff7700", color: "#ffffff", svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>' },
    website: { bg: "#6d3d32", color: "#fff6eb", svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>' },
  };

  function renderStorefrontSocials(list) {
    const container = document.querySelector(".social-icons");
    if (!container) return;
    if (!Array.isArray(list) || list.length === 0) {
      container.innerHTML = "";
      return;
    }
    container.innerHTML = list
      .map((s) => {
        if (s.logoMode === "upload" && s.logoImage) {
          return `<a href="${s.url}" target="_blank" rel="noopener" class="social-circle" style="background:#fff6eb;overflow:hidden;padding:0;" aria-label="${s.name}"><img src="${s.logoImage}" alt="${s.name}" style="width:100%;height:100%;object-fit:cover;" /></a>`;
        }
        const meta = STOREFRONT_SOCIAL_ICONS[s.icon] || STOREFRONT_SOCIAL_ICONS.website;
        return `<a href="${s.url}" target="_blank" rel="noopener" class="social-circle" style="background-color:${meta.bg};color:${meta.color};" aria-label="${s.name}">${meta.svg}</a>`;
      })
      .join("");
  }

  renderStorefrontSocials(SOCIALS_LIST);

  let GALLERY_LIST = [];
  try {
    const savedGal = JSON.parse(localStorage.getItem("dear_umai_cms_gallery_v1") || "null");
    if (Array.isArray(savedGal)) GALLERY_LIST = savedGal;
  } catch {
    // ignore
  }

  function renderStorefrontGallery() {
    const container = document.getElementById("socialGalleryContainer");
    const track = document.getElementById("socialMarqueeTrack");
    if (!container || !track) return;

    const photos = GALLERY_LIST.map((g) => ({ img: g.image, alt: "Momen Manis Dear Umai" })).filter((p) => Boolean(p.img));

    if (photos.length === 0) {
      container.style.display = "none";
      track.innerHTML = "";
      return;
    }

    container.style.display = "";

    // Ensure at least 6 tiles per marquee group so scrolling stays seamless
    const padded = [];
    while (padded.length < Math.max(6, photos.length)) {
      padded.push(...photos);
    }
    const finalTiles = padded.slice(0, Math.max(6, photos.length));

    const groupHtml = finalTiles
      .map(
        (p) =>
          `<div class="social-tile"><img src="${p.img}" alt="${p.alt.replace(/"/g, "&quot;")}" loading="lazy" decoding="async" referrerpolicy="no-referrer" /></div>`
      )
      .join("");

    track.innerHTML = `<div class="social-marquee__group">${groupHtml}</div><div class="social-marquee__group" aria-hidden="true">${groupHtml}</div>`;
  }

  renderStorefrontGallery();

  // Always pull latest CMS products, categories, testimonials, socials & gallery from Supabase (single source of truth)
  let lastStoreFetchAt = 0;
  function fetchAndApplyStore() {
    lastStoreFetchAt = Date.now();
    const storefrontFetch = window.DearUmaiDB
      ? window.DearUmaiDB.fetchStore()
      : fetch("/api/store", { cache: "no-store" })
          .then((res) => (res.ok ? res.json() : null))
          .then((json) => (json && json.ok ? json.data : null));

    return storefrontFetch
      .then((data) => {
        isStoreLoading = false;
        if (data && typeof data === "object") {
          CUSTOM_CATEGORIES = Array.isArray(data.categories) ? data.categories : [];
          applyCategoryThemes(CUSTOM_CATEGORIES);
          MENU = Array.isArray(data.products) ? data.products : [];
          TESTIMONIALS = Array.isArray(data.testimonials) ? data.testimonials : [];
          state.activeTestimonial = 0;
          SOCIALS_LIST = Array.isArray(data.socials) ? data.socials : [];
          GALLERY_LIST = Array.isArray(data.gallery) ? data.gallery : [];

          try {
            localStorage.setItem("dear_umai_cms_categories_v1", JSON.stringify(CUSTOM_CATEGORIES));
            localStorage.setItem("dear_umai_cms_products_v1", JSON.stringify(MENU));
            localStorage.setItem("dear_umai_cms_testimonials_v1", JSON.stringify(TESTIMONIALS));
            localStorage.setItem("dear_umai_cms_socials_v1", JSON.stringify(SOCIALS_LIST));
            localStorage.setItem("dear_umai_cms_gallery_v1", JSON.stringify(GALLERY_LIST));
            if (Array.isArray(data.payments)) {
              localStorage.setItem("dear_umai_cms_payments_v1", JSON.stringify(data.payments));
            }
          } catch {
            // ignore storage quota errors
          }
        }
        renderTestimonials();
        renderStorefrontSocials(SOCIALS_LIST);
        syncDirectOrderLinks();
        syncInstagramHandle(SOCIALS_LIST);
        renderStorefrontGallery();
        renderStorefrontFilterTabs();
        renderMenu();
        renderCart();
      })
      .catch(() => {
        isStoreLoading = false;
        renderStorefrontFilterTabs();
        renderMenu();
      });
  }

  fetchAndApplyStore();

  // Re-sync with Supabase whenever user returns to the tab after >= 15s
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && Date.now() - lastStoreFetchAt >= 15000) {
      fetchAndApplyStore();
    }
  });

  // Load Google Fonts asynchronously AFTER initial page load so it never blocks rendering
  window.addEventListener("load", () => {
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(fontLink);
  });
})();

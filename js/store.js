// Reactive shared state across Customer, Pelayan, and Manager Pengawas
(function () {
  const STORAGE_KEY = 'otf_prototype_state_v1';

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function createInitialState() {
    return {
      activeRole: 'customer', // 'customer' | 'pelayan' | 'manager'
      contextKey: 'peak', // 'peak' | 'normal' | 'rainy'

      // Customer state
      customerTab: 'home', // 'home' | 'menu' | 'cart' | 'status'
      customerSearch: '',
      customerCategory: 'Semua',
      selectedMode: 'takeaway', // 'takeaway' | 'dinein' | 'gate'
      tableLocation: 'Meja No. 7 (Outdoor)',
      customerName: 'Dimas (Karyawan PLTU)',
      cart: [
        {
          uid: 'cart-1',
          id: 'kopi-susu-gula-aren',
          name: 'Kopi Susu Gula Aren',
          detail: 'Iced, Less Sugar',
          qty: 1,
          price: 18000,
          cupCount: 1,
          isBundle: false
        }
      ],
      cartNote: '',
      paymentMethod: 'QRIS', // 'QRIS' | 'Kasir'
      activeCustomerOrderId: 'OTF-084',
      countdownSeconds: 225, // 03:45 live countdown for active order
      showQrisModal: false,
      bundleCustomizer: null, // { bundleId, temp, sugar, mode }
      orderAlertPulse: false,

      // Pelayan state
      waiterTab: 'incoming', // 'incoming' | 'pos' | 'board'
      waiterFilter: 'Semua', // 'Semua' | 'Baru'
      waiterSearch: '',
      selectedOrderId: 'OTF-084',
      posCategory: 'Semua',
      posCart: [
        { id: 'espresso', name: 'Espresso', price: 18000, qty: 1, cupCount: 1 },
        { id: 'caramel-macchiato', name: 'Caramel Macchiato', price: 28000, qty: 1, cupCount: 1 }
      ],
      posCustomerName: '',
      posTable: 'Meja 1',
      posPayment: 'Tunai',

      // Manager state
      managerTab: 'sla', // 'sla' | 'products' | 'promos' | 'analytics'
      managerSearch: '',
      managerCategoryFilter: 'Semua',
      managerStatusFilter: 'Semua',
      analyticsPeriod: 'Harian', // 'Harian' | 'Mingguan'
      showAddProductModal: false,
      editingProductId: null,
      showAddPromoModal: false,

      // Shared core data
      menuItems: deepClone(window.OTF_DATA.menuItems),
      promos: deepClone(window.OTF_DATA.promos),
      orders: deepClone(window.OTF_DATA.initialOrders),
      nextOrderSeq: 85,
      nextShortSeq: 25
    };
  }

  let state = createInitialState();
  const listeners = new Set();

  function formatRupiah(num) {
    return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
  }

  function getContext() {
    return window.OTF_DATA.contextPresets[state.contextKey] || window.OTF_DATA.contextPresets.peak;
  }

  // Hitung jumlah gelas aktif di antrean Barista (BARU + PROSES)
  function getActiveCupCount() {
    return state.orders
      .filter(o => o.status === 'BARU' || o.status === 'PROSES')
      .reduce((acc, o) => {
        const orderCups = o.items.reduce((s, it) => s + ((it.cupCount || 0) * it.qty), 0);
        return acc + orderCups;
      }, 0);
  }

  // Dynamic Queue ETA (Konsep A)
  function getDynamicEtaMinutes(modeId) {
    const ctx = getContext();
    const activeCups = getActiveCupCount();
    const prep = ctx.basePrepMin + activeCups * ctx.perCupMin;
    const modeObj = window.OTF_DATA.orderModes.find(m => m.id === (modeId || state.selectedMode));
    const extra = modeObj ? modeObj.extraMinutes : 0;
    return Math.max(2, Math.round(prep + extra));
  }

  // Hitung target jam siap saji (mis. "07:44 WIB")
  function computeTargetTimeLabel(etaMinutes) {
    const ctx = getContext();
    const [hh, mm] = ctx.time.replace(' WIB', '').split(':').map(Number);
    const totalMin = hh * 60 + mm + etaMinutes;
    const targetH = String(Math.floor(totalMin / 60) % 24).padStart(2, '0');
    const targetM = String(totalMin % 60).padStart(2, '0');
    return `${targetH}:${targetM} WIB`;
  }

  // Metrics untuk Pengawasan SLA (NSM <= 5.0 menit)
  function getSlaMetrics() {
    const activeOrders = state.orders.filter(o => o.status !== 'BATAL');
    const qrisAutoCount = activeOrders.filter(o => o.paymentMethod === 'QRIS' && o.paymentVerified).length;
    const qrisRate = activeOrders.length ? Math.round((qrisAutoCount / activeOrders.length) * 100) : 100;
    const currentEta = getDynamicEtaMinutes('takeaway');
    const gateEta = getDynamicEtaMinutes('gate');
    const avgWaitCurrent = Math.min(5.0, Math.max(3.1, Number((currentEta * 0.92).toFixed(1))));
    return {
      activeCups: getActiveCupCount(),
      currentEta,
      gateEta,
      avgWaitCurrent,
      baselineWait: 13.6,
      baselineGateWait: 16.8,
      nsmTarget: 5.0,
      qrisAutoRate: qrisRate,
      totalOrders: state.orders.length,
      baruCount: state.orders.filter(o => o.status === 'BARU').length,
      prosesCount: state.orders.filter(o => o.status === 'PROSES').length,
      siapCount: state.orders.filter(o => o.status === 'SIAP_ANTAR').length,
      selesaiCount: state.orders.filter(o => o.status === 'SELESAI').length
    };
  }

  function notify() {
    listeners.forEach(fn => fn(state));
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const colors = {
      success: 'bg-emerald-600 text-white border-emerald-500',
      warning: 'bg-amber-500 text-white border-amber-400',
      info: 'bg-[#0C2D3E] text-white border-slate-700',
      danger: 'bg-rose-600 text-white border-rose-500'
    };
    const el = document.createElement('div');
    el.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-lg border text-xs font-medium transition-all duration-300 translate-y-2 opacity-0 ${colors[type] || colors.info}`;
    el.innerHTML = `<span>${message}</span>`;
    container.appendChild(el);
    requestAnimationFrame(() => {
      el.classList.remove('translate-y-2', 'opacity-0');
    });
    setTimeout(() => {
      el.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => el.remove(), 300);
    }, 3200);
  }

  function setState(patch) {
    Object.assign(state, patch);
    notify();
  }

  function addMenuItemToCart(menuId, customDetail) {
    const item = state.menuItems.find(m => m.id === menuId);
    if (!item || !item.available) return;
    if (item.stock !== null && item.stock <= 0) {
      showToast(`Maaf, stok ${item.name} sedang habis`, 'warning');
      return;
    }

    const ctx = getContext();
    const detail = customDetail || (item.isBeverage ? `${ctx.recommendedTemp}, Normal Sugar` : item.subtitle);
    const existing = state.cart.find(c => c.id === item.id && c.detail === detail && !c.isBundle);
    if (existing) {
      if (item.stock !== null && existing.qty >= item.stock) {
        showToast(`Maksimal sisa stok ${item.name} (${item.stock})`, 'warning');
        return;
      }
      existing.qty += 1;
    } else {
      state.cart.push({
        uid: 'cart-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        id: item.id,
        name: item.name,
        detail,
        qty: 1,
        price: item.price,
        cupCount: item.isBeverage ? 1 : 0,
        isBundle: false
      });
    }
    showToast(`+ ${item.name} masuk keranjang`, 'success');
    notify();
  }

  function addRacikanToCart(racikanId) {
    const r = window.OTF_DATA.racikanSpesial.find(x => x.id === racikanId);
    if (!r) return;
    const existing = state.cart.find(c => c.id === r.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        uid: 'cart-' + Date.now(),
        id: r.id,
        name: r.name,
        detail: r.subtitle,
        qty: 1,
        price: r.price,
        cupCount: 1,
        isBundle: false
      });
    }
    showToast(`+ ${r.name} ditambahkan`, 'success');
    notify();
  }

  function addBundleToCart(bundleId, options) {
    const bundle = window.OTF_DATA.smartBundles.find(b => b.id === bundleId);
    if (!bundle) return;

    // Check pastry stock if bundle includes croissant
    for (const comp of bundle.components) {
      const m = state.menuItems.find(x => x.id === comp.menuId);
      if (m && m.stock !== null && m.stock < comp.qty) {
        showToast(`Stok ${m.name} tidak mencukupi untuk paket ini`, 'warning');
        return;
      }
    }

    const ctx = getContext();
    const temp = (options && options.temp) || ctx.recommendedTemp;
    const sugar = (options && options.sugar) || 'Normal Sugar';
    const mode = (options && options.mode) || state.selectedMode;
    state.selectedMode = mode;

    const cupCount = bundle.components.reduce((sum, c) => {
      const m = state.menuItems.find(x => x.id === c.menuId);
      return sum + (m && m.isBeverage ? c.qty : 0);
    }, 0);

    const detail = `${temp}, ${sugar} • ${bundle.itemsSummary}`;
    const existing = state.cart.find(c => c.id === bundle.id && c.detail === detail);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        uid: 'cart-' + Date.now(),
        id: bundle.id,
        name: bundle.name,
        detail,
        qty: 1,
        price: bundle.price,
        cupCount,
        isBundle: true,
        components: bundle.components
      });
    }
    state.bundleCustomizer = null;
    showToast(`Paket 1-Klik "${bundle.name}" ditambahkan (Hemat ${formatRupiah(bundle.savings)})`, 'success');
    notify();
  }

  function updateCartQty(uid, delta) {
    const idx = state.cart.findIndex(c => c.uid === uid);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    notify();
  }

  function getCartTotals() {
    const subtotal = state.cart.reduce((s, c) => s + c.price * c.qty, 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax;
    const count = state.cart.reduce((s, c) => s + c.qty, 0);
    return { subtotal, tax, total, count };
  }

  function deductStockForItems(items) {
    items.forEach(item => {
      if (item.isBundle && item.components) {
        item.components.forEach(comp => {
          const m = state.menuItems.find(x => x.id === comp.menuId);
          if (m) {
            m.sold += comp.qty * item.qty;
            if (m.stock !== null) m.stock = Math.max(0, m.stock - comp.qty * item.qty);
          }
        });
      } else {
        const m = state.menuItems.find(x => x.id === item.id);
        if (m) {
          m.sold += item.qty;
          if (m.stock !== null) m.stock = Math.max(0, m.stock - item.qty);
        }
      }
    });
  }

  function submitCustomerOrder(autoVerifyQris) {
    if (state.cart.length === 0) {
      showToast('Keranjang masih kosong', 'warning');
      return;
    }
    const totals = getCartTotals();
    const etaMin = getDynamicEtaMinutes(state.selectedMode);
    const modeObj = window.OTF_DATA.orderModes.find(m => m.id === state.selectedMode);
    const location = state.selectedMode === 'dinein' ? state.tableLocation : modeObj.locationLabel;

    const newOrderId = `OTF-${String(state.nextOrderSeq).padStart(3, '0')}`;
    const newShort = `#${String(state.nextShortSeq).padStart(3, '0')}`;
    state.nextOrderSeq += 1;
    state.nextShortSeq += 1;

    const isQris = state.paymentMethod === 'QRIS';
    const order = {
      id: newOrderId,
      shortCode: newShort,
      customerName: state.customerName || 'Pelanggan PLTU',
      mode: state.selectedMode,
      location,
      status: isQris && autoVerifyQris ? 'BARU' : 'BARU',
      paymentMethod: state.paymentMethod,
      paymentVerified: isQris ? !!autoVerifyQris : false,
      createdAt: getContext().time.replace(' WIB', ''),
      minutesAgo: 0,
      etaMinutes: etaMin,
      targetTime: computeTargetTimeLabel(etaMin),
      note: state.cartNote,
      items: deepClone(state.cart),
      subtotal: totals.subtotal,
      tax: totals.tax,
      total: totals.total
    };

    deductStockForItems(state.cart);
    state.orders.unshift(order);
    state.activeCustomerOrderId = order.id;
    state.selectedOrderId = order.id;
    state.countdownSeconds = etaMin * 60;
    state.cart = [];
    state.cartNote = '';
    state.showQrisModal = false;
    state.customerTab = 'status';

    showToast(
      isQris && autoVerifyQris
        ? `QRIS Terverifikasi Otomatis! Pesanan ${order.id} langsung masuk antrean barista.`
        : `Pesanan ${order.id} dibuat. Silakan selesaikan pembayaran di kasir.`,
      'success'
    );
    notify();
  }

  function updateOrderStatus(orderId, newStatus) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;
    order.status = newStatus;
    if (newStatus === 'SELESAI') {
      order.paymentVerified = true;
      order.etaMinutes = 0;
    }
    if (order.id === state.activeCustomerOrderId && newStatus === 'SIAP_ANTAR') {
      state.orderAlertPulse = true;
      setTimeout(() => {
        state.orderAlertPulse = false;
        notify();
      }, 4500);
    }
    const labels = {
      BARU: 'Diterima',
      PROSES: 'Sedang Diracik Barista',
      SIAP_ANTAR: order.mode === 'gate' ? 'Kurir Menuju Gerbang PLTU' : 'Siap Diambil / Diantar',
      SELESAI: 'Pesanan Selesai',
      BATAL: 'Dibatalkan'
    };
    showToast(`${order.shortCode} (${order.customerName}) -> ${labels[newStatus] || newStatus}`, 'info');
    notify();
  }

  function verifyKasirPayment(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;
    order.paymentVerified = true;
    showToast(`Pembayaran ${order.shortCode} dikonfirmasi Lunas`, 'success');
    notify();
  }

  // Waiter POS actions
  function addPosItem(menuId) {
    const item = state.menuItems.find(m => m.id === menuId);
    if (!item || !item.available) return;
    const existing = state.posCart.find(c => c.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.posCart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        qty: 1,
        cupCount: item.isBeverage ? 1 : 0
      });
    }
    notify();
  }

  function updatePosQty(menuId, delta) {
    const idx = state.posCart.findIndex(c => c.id === menuId);
    if (idx === -1) return;
    state.posCart[idx].qty += delta;
    if (state.posCart[idx].qty <= 0) state.posCart.splice(idx, 1);
    notify();
  }

  function submitPosOrder() {
    if (state.posCart.length === 0) {
      showToast('Struk kasir masih kosong', 'warning');
      return;
    }
    const subtotal = state.posCart.reduce((s, c) => s + c.price * c.qty, 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax;
    const newOrderId = `OTF-${String(state.nextOrderSeq).padStart(3, '0')}`;
    const newShort = `#${String(state.nextShortSeq).padStart(3, '0')}`;
    state.nextOrderSeq += 1;
    state.nextShortSeq += 1;

    const etaMin = getDynamicEtaMinutes('dinein');
    const order = {
      id: newOrderId,
      shortCode: newShort,
      customerName: state.posCustomerName || `Tamu ${state.posTable}`,
      mode: 'dinein',
      location: state.posTable,
      status: 'PROSES',
      paymentMethod: state.posPayment,
      paymentVerified: true,
      createdAt: getContext().time.replace(' WIB', ''),
      minutesAgo: 0,
      etaMinutes: etaMin,
      targetTime: computeTargetTimeLabel(etaMin),
      note: 'Input via Layanan Kasir',
      items: state.posCart.map(c => ({ ...c, detail: 'Pesanan Kasir' })),
      subtotal,
      tax,
      total
    };

    deductStockForItems(state.posCart);
    state.orders.unshift(order);
    state.posCart = [];
    state.posCustomerName = '';
    state.selectedOrderId = order.id;
    showToast(`Struk ${order.shortCode} (${formatRupiah(total)}) berhasil diproses ke Barista`, 'success');
    notify();
  }

  // Manager actions
  function toggleProductAvailability(menuId) {
    const m = state.menuItems.find(x => x.id === menuId);
    if (!m) return;
    m.available = !m.available;
    if (m.available && m.stock === 0) m.stock = 5;
    showToast(`${m.name}: ${m.available ? 'Tersedia' : 'Nonaktif'}`, 'info');
    notify();
  }

  function saveProduct(productData) {
    if (state.editingProductId) {
      const m = state.menuItems.find(x => x.id === state.editingProductId);
      if (m) {
        m.name = productData.name;
        m.category = productData.category;
        m.price = Number(productData.price);
        m.subtitle = productData.subtitle;
        m.stock = productData.stock === '' ? null : Number(productData.stock);
        m.available = productData.available;
      }
      showToast(`Produk "${productData.name}" diperbarui`, 'success');
    } else {
      const id = productData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString().slice(-3);
      state.menuItems.unshift({
        id,
        name: productData.name,
        category: productData.category,
        subtitle: productData.subtitle || 'Menu baru OTF',
        price: Number(productData.price),
        available: true,
        stock: productData.stock === '' ? null : Number(productData.stock),
        sold: 0,
        bestSeller: false,
        isHotBadge: false,
        isBeverage: productData.category === 'Kopi' || productData.category === 'Non Kopi',
        gradient: 'from-sky-600 via-cyan-600 to-teal-500',
        iconType: productData.category === 'Makanan' || productData.category === 'Dessert' ? 'croissant' : 'cup-iced'
      });
      showToast(`Produk "${productData.name}" ditambahkan ke katalog`, 'success');
    }
    state.showAddProductModal = false;
    state.editingProductId = null;
    notify();
  }

  function deleteProduct(menuId) {
    const m = state.menuItems.find(x => x.id === menuId);
    state.menuItems = state.menuItems.filter(x => x.id !== menuId);
    if (m) showToast(`Produk "${m.name}" dihapus`, 'warning');
    notify();
  }

  function togglePromoActive(promoId) {
    const p = state.promos.find(x => x.id === promoId);
    if (!p) return;
    p.active = !p.active;
    if (!p.active) p.showOnHome = false;
    else p.showOnHome = true;
    showToast(`Promo "${p.title}" ${p.active ? 'diaktifkan' : 'dinonaktifkan'}`, 'info');
    notify();
  }

  function togglePromoHome(promoId) {
    const p = state.promos.find(x => x.id === promoId);
    if (!p) return;
    p.showOnHome = !p.showOnHome;
    notify();
  }

  function addPromo(promoData) {
    state.promos.unshift({
      id: 'promo-' + Date.now(),
      title: promoData.title,
      subtitle: promoData.subtitle,
      priceText: promoData.priceText || 'Promo Spesial',
      strikePriceText: '',
      type: promoData.type || 'Bundle',
      validPeriod: promoData.validPeriod || 'Hari Ini',
      active: true,
      showOnHome: true,
      theme: promoData.theme || 'navy',
      badge: 'BARU'
    });
    state.showAddPromoModal = false;
    showToast(`Promo "${promoData.title}" ditayangkan ke Home Customer`, 'success');
    notify();
  }

  function simulateIncomingOjolOrder() {
    const seq = state.nextOrderSeq;
    const short = state.nextShortSeq;
    state.nextOrderSeq += 1;
    state.nextShortSeq += 1;
    const eta = getDynamicEtaMinutes('gate');
    const order = {
      id: `OTF-${String(seq).padStart(3, '0')}`,
      shortCode: `#${String(short).padStart(3, '0')}`,
      customerName: 'Ojol ShopeeFood (Gerbang)',
      mode: 'gate',
      location: 'Pos Gerbang Utama PLTU',
      status: 'BARU',
      paymentMethod: 'QRIS',
      paymentVerified: true,
      createdAt: getContext().time.replace(' WIB', ''),
      minutesAgo: 0,
      etaMinutes: eta,
      targetTime: computeTargetTimeLabel(eta),
      note: 'Simulasi antrean masuk: Kopi Susu Gula Aren x2',
      items: [
        {
          id: 'bundle-berdua',
          name: 'Paket Beli Berdua',
          detail: '2x Kopi Susu Gula Aren (Iced, Less Sugar)',
          qty: 1,
          price: 34000,
          cupCount: 2
        }
      ],
      subtotal: 34000,
      tax: 3400,
      total: 37400
    };
    state.orders.unshift(order);
    showToast(`Simulasi: Pesanan baru ${order.shortCode} masuk antrean (+2 gelas, ETA diperbarui)`, 'info');
    notify();
  }

  function resetDemo() {
    localStorage.removeItem(STORAGE_KEY);
    state = createInitialState();
    showToast('Data demo dikembalikan ke kondisi awal', 'info');
    notify();
  }

  // Live countdown ticker every second for Active Order Tracker
  setInterval(() => {
    const active = state.orders.find(o => o.id === state.activeCustomerOrderId);
    if (active && (active.status === 'BARU' || active.status === 'PROSES') && state.countdownSeconds > 0) {
      state.countdownSeconds -= 1;
      // Update only countdown text node directly if present to avoid heavy re-renders
      const el = document.getElementById('live-countdown-clock');
      if (el) {
        const m = String(Math.floor(state.countdownSeconds / 60)).padStart(2, '0');
        const s = String(state.countdownSeconds % 60).padStart(2, '0');
        el.textContent = `${m} : ${s}`;
      }
    }
  }, 1000);

  window.OTF_STORE = {
    getState: () => state,
    subscribe: fn => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    setState,
    formatRupiah,
    getContext,
    getActiveCupCount,
    getDynamicEtaMinutes,
    computeTargetTimeLabel,
    getSlaMetrics,
    showToast,
    addMenuItemToCart,
    addRacikanToCart,
    addBundleToCart,
    updateCartQty,
    getCartTotals,
    submitCustomerOrder,
    updateOrderStatus,
    verifyKasirPayment,
    addPosItem,
    updatePosQty,
    submitPosOrder,
    toggleProductAvailability,
    saveProduct,
    deleteProduct,
    togglePromoActive,
    togglePromoHome,
    addPromo,
    simulateIncomingOjolOrder,
    resetDemo
  };
})();

// Tampilan Customer (Mobile-First Smart Pre-Order, Dynamic ETA, Smart Bundling & Live Order Tracker)
window.OTF_CUSTOMER = {
  render(state) {
    const store = window.OTF_STORE;
    const ctx = store.getContext();
    const totals = store.getCartTotals();
    const activeCups = store.getActiveCupCount();
    const etaMin = store.getDynamicEtaMinutes(state.selectedMode);
    const targetTime = store.computeTargetTimeLabel(etaMin);

    return `
      <div class="flex flex-col items-center justify-start py-4 px-2 sm:px-4">
        <!-- Info Strip Konteks Persona -->
        <div class="w-full max-w-[430px] mb-3 flex items-center justify-between bg-white border border-slate-200 rounded-2xl px-3.5 py-2 shadow-sm text-xs">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="font-semibold text-slate-700">Simulasi Mobile Customer</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="OTF_CUSTOMER.quickPersona('dimas')" class="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-[#0C2D3E] hover:text-white text-slate-700 font-medium transition">Dimas (Takeaway)</button>
            <button onclick="OTF_CUSTOMER.quickPersona('nadia')" class="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-[#0C2D3E] hover:text-white text-slate-700 font-medium transition">Nadia (Meja)</button>
            <button onclick="OTF_CUSTOMER.quickPersona('hendra')" class="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-[#0C2D3E] hover:text-white text-slate-700 font-medium transition">Hendra (Ojol)</button>
          </div>
        </div>

        <!-- Phone Frame (Lampiran 2 Aesthetic) -->
        <div class="relative w-full max-w-[430px] bg-[#F4F6F9] rounded-[34px] border-[8px] border-[#0C2D3E] shadow-2xl overflow-hidden flex flex-col" style="min-height: 760px; max-height: 830px;">
          <!-- Scrollable Content -->
          <div id="customer-scroll" class="flex-1 overflow-y-auto pb-24">
            ${state.customerTab === 'home' ? this.renderHome(state, ctx, activeCups, etaMin, targetTime) : ''}
            ${state.customerTab === 'menu' ? this.renderMenu(state, ctx, etaMin, targetTime, totals) : ''}
            ${state.customerTab === 'cart' ? this.renderCart(state, ctx, etaMin, targetTime, totals) : ''}
            ${state.customerTab === 'status' ? this.renderStatus(state) : ''}
          </div>

          <!-- Bottom Navigation Bar (Lampiran 2) -->
          <div class="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-slate-200 px-3 py-2 flex items-center justify-around z-20">
            ${this.renderNavBtn('home', 'Home', 'home', state.customerTab === 'home')}
            ${this.renderNavBtn('menu', 'Menu', 'coffee', state.customerTab === 'menu')}
            ${this.renderNavBtn('cart', 'Pesanan', 'shopping-bag', state.customerTab === 'cart', totals.count)}
            ${this.renderNavBtn('status', 'Status', 'clock', state.customerTab === 'status', state.orders.some(o => o.id === state.activeCustomerOrderId && o.status !== 'SELESAI') ? '•' : 0)}
          </div>

          ${state.bundleCustomizer ? this.renderBundleCustomizerModal(state, ctx) : ''}
          ${state.showQrisModal ? this.renderQrisModal(state, totals, etaMin, targetTime) : ''}
        </div>
      </div>
    `;
  },

  renderNavBtn(tab, label, icon, active, badgeCount) {
    return `
      <button onclick="OTF_STORE.setState({customerTab: '${tab}'})" class="relative flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition ${active ? 'text-[#0C2D3E]' : 'text-slate-400 hover:text-slate-600'}">
        <div class="relative">
          <i data-lucide="${icon}" class="w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.8]'}"></i>
          ${badgeCount ? `<span class="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow">${badgeCount}</span>` : ''}
        </div>
        <span class="text-[11px] font-semibold">${label}</span>
        ${active ? '<span class="w-4 h-0.5 rounded-full bg-[#0C2D3E] mt-0.5"></span>' : ''}
      </button>
    `;
  },

  renderHome(state, ctx, activeCups, etaMin, targetTime) {
    const store = window.OTF_STORE;
    const activePromos = state.promos.filter(p => p.active && p.showOnHome);
    const bestSellers = state.menuItems.filter(m => m.bestSeller && m.available).slice(0, 4);

    return `
      <!-- Hero Header PLN Adipala / Coworking Space (Lampiran 2) -->
      <div class="bg-gradient-to-br from-[#0C2D3E] via-[#113A4F] to-[#164A63] text-white px-5 pt-5 pb-6 rounded-b-[26px] shadow-md">
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="text-[10px] tracking-wider uppercase font-bold text-sky-300/90">PLN INDONESIA POWER • UBP JAWA TENGAH 2 ADIPALA</p>
            <h1 class="text-[22px] leading-tight font-extrabold mt-1.5">Good Ideas<br>Start With Coffee.</h1>
          </div>
          <div class="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
            <i data-lucide="coffee" class="w-5 h-5 text-amber-300"></i>
          </div>
        </div>
        <p class="text-xs text-slate-200/90 mt-2.5 leading-relaxed">
          Selamat datang di On The Flow (OTF) Coworking Space. Pesan cepat tanpa antre kasir dengan estimasi siap saji real-time.
        </p>

        <!-- Konsep A: Live Status Antrean & Dynamic ETA Card -->
        <div class="mt-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
          <div class="flex items-center justify-between text-[11px] text-sky-200">
            <span class="flex items-center gap-1.5 font-semibold">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              STATUS ANTREAN (${ctx.time})
            </span>
            <span class="px-2 py-0.5 rounded-full bg-white/15 text-white font-medium">${ctx.weather}</span>
          </div>
          <div class="mt-2.5 flex items-center justify-between">
            <div>
              <div class="text-xs text-slate-300">Beban Barista: <strong class="text-white">${activeCups} Gelas Aktif</strong></div>
              <div class="text-lg font-extrabold text-white mt-0.5 flex items-center gap-2">
                <span>ETA Siap Saji: ~${etaMin} Menit</span>
                <span class="text-[10px] px-2 py-0.5 rounded-full ${etaMin <= 5 ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40' : 'bg-amber-500/25 text-amber-200'} font-bold">
                  ${etaMin <= 5 ? 'NSM <= 5 mnt' : 'Jam Sibuk'}
                </span>
              </div>
            </div>
            <div class="text-right">
              <div class="text-[10px] text-slate-300">Estimasi Siap</div>
              <div class="text-sm font-bold text-amber-300">${targetTime}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="px-4 space-y-5 mt-4">
        <!-- Konsep A: Pilih Mode Pesanan (3 Kanal Persona) -->
        <section>
          <div class="flex items-center justify-between mb-2">
            <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500">Pilih Mode Pesanan</h2>
            <span class="text-[11px] font-semibold text-sky-700">Auto-Verified QRIS</span>
          </div>
          <div class="space-y-2">
            ${window.OTF_DATA.orderModes.map(m => {
              const isSelected = state.selectedMode === m.id;
              const modeEta = store.getDynamicEtaMinutes(m.id);
              return `
                <button onclick="OTF_CUSTOMER.selectMode('${m.id}')" class="w-full text-left p-3 rounded-2xl border transition flex items-center justify-between ${isSelected ? 'bg-[#0C2D3E] text-white border-[#0C2D3E] shadow-md' : 'bg-white text-slate-800 border-slate-200 hover:border-sky-300'}">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl flex items-center justify-center ${isSelected ? 'bg-white/15 text-amber-300' : 'bg-slate-100 text-[#0C2D3E]'}">
                      <i data-lucide="${m.icon}" class="w-4 h-4"></i>
                    </div>
                    <div>
                      <div class="text-xs font-bold flex items-center gap-1.5">
                        ${m.title}
                        <span class="text-[10px] px-1.5 py-0.5 rounded-md ${isSelected ? 'bg-emerald-500/20 text-emerald-200' : 'bg-emerald-50 text-emerald-700'} font-semibold">${m.badge}</span>
                      </div>
                      <p class="text-[11px] ${isSelected ? 'text-slate-300' : 'text-slate-500'} mt-0.5">${m.subtitle}</p>
                    </div>
                  </div>
                  <div class="text-right shrink-0 ml-2">
                    <div class="text-xs font-extrabold ${isSelected ? 'text-amber-300' : 'text-[#0C2D3E]'}">~${modeEta} mnt</div>
                    <div class="text-[10px] ${isSelected ? 'text-slate-300' : 'text-slate-400'}">${isSelected ? 'Dipilih' : 'Pilih'}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Konsep B: Smart Bundling & Context-Aware Menu Recommender -->
        <section>
          <div class="flex items-center justify-between mb-2">
            <div>
              <h2 class="text-sm font-extrabold text-slate-800">Rekomendasi Paket 1-Klik</h2>
              <p class="text-[11px] text-slate-500">Cuaca ${ctx.weather} • Saran: <strong>${ctx.recommendedTemp}</strong></p>
            </div>
            <span class="text-[10px] font-bold px-2 py-1 rounded-full bg-amber-100 text-amber-800">Market Basket POS</span>
          </div>
          <div class="space-y-2.5">
            ${window.OTF_DATA.smartBundles.map(b => {
              const croissant = state.menuItems.find(x => x.id === 'butter-croissant');
              const stockInfo = b.id === 'bundle-sarapan' && croissant ? `Sisa ${croissant.stock} Croissant` : 'Ready Cepat';
              return `
                <div class="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-sm">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <div class="flex items-center gap-1.5 flex-wrap">
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#0C2D3E] text-white">Lift ${b.liftRatio}</span>
                        <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700">${b.receiptShare}</span>
                        <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">${stockInfo}</span>
                      </div>
                      <h3 class="text-sm font-extrabold text-slate-900 mt-1.5">${b.name}</h3>
                      <p class="text-[11px] text-slate-500">${b.itemsSummary}</p>
                    </div>
                    <div class="text-right shrink-0">
                      <div class="text-[10px] text-slate-400 line-through">${store.formatRupiah(b.normalPrice)}</div>
                      <div class="text-sm font-extrabold text-[#0C2D3E]">${store.formatRupiah(b.price)}</div>
                    </div>
                  </div>
                  <div class="mt-3 flex items-center gap-2">
                    <button onclick="OTF_STORE.addBundleToCart('${b.id}')" class="flex-1 py-2 px-3 rounded-xl bg-[#0C2D3E] hover:bg-[#14435B] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition">
                      <i data-lucide="zap" class="w-3.5 h-3.5 text-amber-300"></i>
                      + Tambah Paket 1-Klik
                    </button>
                    <button onclick="OTF_CUSTOMER.openBundleCustomizer('${b.id}')" class="py-2 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition">
                      Atur Gula/Es
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Promo Hari Ini (Lampiran 2, synced with Manager) -->
        <section>
          <div class="flex items-center justify-between mb-2">
            <h2 class="text-sm font-extrabold text-slate-800">Promo Hari Ini</h2>
            <button onclick="OTF_STORE.setState({customerTab: 'menu'})" class="text-xs font-semibold text-sky-700 hover:underline">Lihat semua →</button>
          </div>
          <div class="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
            ${activePromos.map(p => {
              const bgClass = p.theme === 'amber'
                ? 'from-amber-500 to-orange-500'
                : 'from-[#0C2D3E] to-[#1D4E68]';
              return `
                <div class="min-w-[230px] rounded-2xl bg-gradient-to-br ${bgClass} text-white p-4 shadow-md shrink-0 flex flex-col justify-between">
                  <div>
                    <span class="inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-white/20">${p.badge}</span>
                    <h3 class="text-base font-extrabold mt-2 leading-snug">${p.title}</h3>
                    <p class="text-[11px] text-white/85 mt-0.5">${p.subtitle}</p>
                  </div>
                  <div class="mt-3 flex items-center justify-between">
                    <div>
                      <span class="text-sm font-extrabold">${p.priceText}</span>
                      ${p.strikePriceText ? `<span class="text-[11px] line-through text-white/60 ml-1">${p.strikePriceText}</span>` : ''}
                    </div>
                    <button onclick="OTF_STORE.setState({customerTab: 'menu'})" class="px-2.5 py-1 rounded-lg bg-white text-[#0C2D3E] text-[11px] font-bold">Pesan</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Best Seller (Lampiran 2) -->
        <section>
          <div class="flex items-center justify-between mb-2">
            <h2 class="text-sm font-extrabold text-slate-800">Best Seller</h2>
            <button onclick="OTF_STORE.setState({customerTab: 'menu'})" class="text-xs font-semibold text-sky-700 hover:underline">Menu lengkap →</button>
          </div>
          <div class="grid grid-cols-2 gap-3">
            ${bestSellers.map(m => this.renderMenuCard(m)).join('')}
          </div>
        </section>
      </div>
    `;
  },

  renderMenu(state, ctx, etaMin, targetTime, totals) {
    const store = window.OTF_STORE;
    const categories = ['Semua', 'Kopi', 'Non Kopi', 'Makanan', 'Dessert'];
    const q = state.customerSearch.toLowerCase();
    const filtered = state.menuItems.filter(m => {
      const matchCat = state.customerCategory === 'Semua' || m.category === state.customerCategory;
      const matchQuery = !q || m.name.toLowerCase().includes(q) || m.subtitle.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
    const activeMode = window.OTF_DATA.orderModes.find(x => x.id === state.selectedMode);

    return `
      <!-- Header Menu (Lampiran 2) -->
      <div class="bg-[#0C2D3E] text-white px-4 pt-4 pb-4 sticky top-0 z-10 shadow">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <button onclick="OTF_STORE.setState({customerTab: 'home'})" class="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20">
              <i data-lucide="chevron-left" class="w-4 h-4"></i>
            </button>
            <div>
              <h1 class="text-base font-extrabold leading-none">Menu</h1>
              <p class="text-[11px] text-sky-200 mt-0.5">${activeMode.title} • Est. ~${etaMin} mnt (${targetTime})</p>
            </div>
          </div>
          <span class="text-[10px] px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-200 font-semibold border border-emerald-400/30">${ctx.weather.split(' ')[0]} ${ctx.recommendedTemp}</span>
        </div>

        <div class="mt-3 relative">
          <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-2.5"></i>
          <input type="text" value="${state.customerSearch}" oninput="OTF_STORE.setState({customerSearch: this.value})" placeholder="Cari menu kopi, matcha, croissant..." class="w-full bg-white text-slate-800 text-xs rounded-xl pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400" />
        </div>

        <div class="flex gap-1.5 overflow-x-auto mt-3 pb-0.5 no-scrollbar">
          ${categories.map(cat => `
            <button onclick="OTF_STORE.setState({customerCategory: '${cat}'})" class="px-3 py-1 rounded-full text-[11px] font-bold shrink-0 transition ${state.customerCategory === cat ? 'bg-amber-400 text-[#0C2D3E]' : 'bg-white/10 text-white hover:bg-white/20'}">
              ${cat}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="px-4 mt-3 space-y-4">
        <!-- Konsep B Integrasi: Paket 1-Klik di bagian atas Layar Menu (Sesuai Laporan 3.4 C) -->
        <div class="bg-gradient-to-r from-amber-50 to-sky-50 border border-amber-200/80 rounded-2xl p-3">
          <div class="flex items-center justify-between mb-2">
            <span class="text-[11px] font-extrabold text-[#0C2D3E] flex items-center gap-1">
              <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-500"></i>
              Paket Cepat 1-Klik (Saran ${ctx.time})
            </span>
            <span class="text-[10px] font-semibold text-amber-700">Hemat s.d Rp 5.000</span>
          </div>
          <div class="grid grid-cols-2 gap-2">
            ${window.OTF_DATA.smartBundles.map(b => `
              <button onclick="OTF_STORE.addBundleToCart('${b.id}')" class="text-left bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-2.5 shadow-sm transition">
                <div class="text-[11px] font-extrabold text-slate-800 leading-tight">${b.name}</div>
                <div class="text-[10px] text-slate-500 mt-0.5 line-clamp-1">${b.itemsSummary}</div>
                <div class="mt-1.5 flex items-center justify-between">
                  <span class="text-xs font-extrabold text-[#0C2D3E]">${store.formatRupiah(b.price)}</span>
                  <span class="text-[10px] font-bold text-emerald-600">+ 1-Klik</span>
                </div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Daftar Menu 2 Kolom -->
        <div>
          <div class="flex items-center gap-2 mb-2.5">
            <span class="w-1 h-4 rounded-full bg-[#0C2D3E]"></span>
            <h2 class="text-xs font-extrabold uppercase tracking-wider text-slate-700">${state.customerCategory === 'Semua' ? 'Semua Menu' : state.customerCategory} (${filtered.length})</h2>
          </div>
          <div class="grid grid-cols-2 gap-3">
            ${filtered.map(m => this.renderMenuCard(m)).join('')}
          </div>
        </div>
      </div>

      ${totals.count > 0 ? `
        <div class="sticky bottom-16 mx-4 mt-4 bg-[#0C2D3E] text-white rounded-2xl px-4 py-3 shadow-xl flex items-center justify-between border border-white/10">
          <div>
            <div class="text-[11px] text-sky-200">${totals.count} Item • Est. Siap ${targetTime}</div>
            <div class="text-sm font-extrabold">${store.formatRupiah(totals.subtotal)}</div>
          </div>
          <button onclick="OTF_STORE.setState({customerTab: 'cart'})" class="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0C2D3E] text-xs font-extrabold transition">
            BAYAR / PESAN →
          </button>
        </div>
      ` : ''}
    `;
  },

  renderMenuCard(m) {
    const store = window.OTF_STORE;
    const isOut = !m.available || (m.stock !== null && m.stock <= 0);
    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-2.5 shadow-sm flex flex-col justify-between ${isOut ? 'opacity-60' : ''}">
        <div>
          <div class="relative h-24 rounded-xl bg-gradient-to-br ${m.gradient} flex items-center justify-center overflow-hidden">
            ${window.OTF_ICONS.renderProductGraphic(m.iconType, 'w-14 h-14')}
            ${m.bestSeller ? `<span class="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-rose-600 text-white text-[9px] font-extrabold">TERLARIS</span>` : ''}
            ${m.isHotBadge && !m.bestSeller ? `<span class="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-orange-500 text-white text-[9px] font-extrabold">+ HOT</span>` : ''}
            ${m.stock !== null ? `<span class="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-black/60 text-white text-[9px] font-bold">Sisa ${m.stock}</span>` : ''}
          </div>
          <h3 class="text-xs font-extrabold text-slate-900 mt-2 leading-snug">${m.name}</h3>
          <p class="text-[10px] text-slate-500 mt-0.5 line-clamp-1">${m.subtitle}</p>
        </div>
        <div class="mt-2.5 flex items-center justify-between">
          <span class="text-xs font-extrabold text-[#0C2D3E]">${store.formatRupiah(m.price)}</span>
          ${isOut
            ? `<span class="text-[10px] font-bold text-rose-600 px-2 py-1 bg-rose-50 rounded-lg">Habis</span>`
            : `<button onclick="OTF_STORE.addMenuItemToCart('${m.id}')" class="w-7 h-7 rounded-full bg-[#0C2D3E] hover:bg-[#164A63] text-white flex items-center justify-center shadow transition">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i>
               </button>`
          }
        </div>
      </div>
    `;
  },

  renderCart(state, ctx, etaMin, targetTime, totals) {
    const store = window.OTF_STORE;
    const activeMode = window.OTF_DATA.orderModes.find(x => x.id === state.selectedMode);
    const hasCroissant = state.cart.some(c => c.id === 'butter-croissant' || c.id === 'bundle-sarapan');
    const croissant = state.menuItems.find(x => x.id === 'butter-croissant');

    return `
      <!-- Header Pesanan Saya (Lampiran 2) -->
      <div class="bg-[#0C2D3E] text-white px-4 pt-4 pb-4 sticky top-0 z-10 shadow">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <button onclick="OTF_STORE.setState({customerTab: 'menu'})" class="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20">
              <i data-lucide="chevron-left" class="w-4 h-4"></i>
            </button>
            <div>
              <h1 class="text-base font-extrabold leading-none">Pesanan Saya</h1>
              <p class="text-[11px] text-sky-200 mt-0.5">${activeMode.title} • ETA ~${etaMin} mnt (${targetTime})</p>
            </div>
          </div>
          <span class="text-[10px] font-bold px-2 py-1 rounded-lg bg-white/10">Antrian #0${state.nextShortSeq}</span>
        </div>
      </div>

      <div class="px-4 mt-4 space-y-4">
        <!-- Info Pelanggan & Lokasi -->
        <div class="bg-white rounded-2xl border border-slate-200 p-3.5 space-y-2.5 shadow-sm">
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="text-[10px] font-bold uppercase text-slate-400">Nama Pemesan</label>
              <input type="text" value="${state.customerName}" oninput="OTF_STORE.setState({customerName: this.value})" class="w-full mt-0.5 text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-[#0C2D3E]" />
            </div>
            <div>
              <label class="text-[10px] font-bold uppercase text-slate-400">Kanal / Titik Ambil</label>
              <select onchange="OTF_CUSTOMER.selectMode(this.value)" class="w-full mt-0.5 text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-2 py-1.5 focus:outline-none">
                ${window.OTF_DATA.orderModes.map(m => `<option value="${m.id}" ${state.selectedMode === m.id ? 'selected' : ''}>${m.title}</option>`).join('')}
              </select>
            </div>
          </div>
          ${state.selectedMode === 'dinein' ? `
            <div>
              <label class="text-[10px] font-bold uppercase text-slate-400">Pilih Meja (Indoor / Outdoor)</label>
              <select onchange="OTF_STORE.setState({tableLocation: this.value})" class="w-full mt-0.5 text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5">
                <option ${state.tableLocation === 'Meja No. 7 (Outdoor)' ? 'selected' : ''}>Meja No. 7 (Outdoor)</option>
                <option ${state.tableLocation === 'Meja No. 3 (Indoor AC)' ? 'selected' : ''}>Meja No. 3 (Indoor AC)</option>
                <option ${state.tableLocation === 'Meja No. 5 (Diskusi)' ? 'selected' : ''}>Meja No. 5 (Diskusi)</option>
                <option ${state.tableLocation === 'Meja No. 1 (Indoor AC)' ? 'selected' : ''}>Meja No. 1 (Indoor AC)</option>
              </select>
            </div>
          ` : ''}
        </div>

        <!-- Daftar Item Keranjang -->
        ${state.cart.length === 0 ? `
          <div class="bg-white rounded-2xl border border-dashed border-slate-300 p-6 text-center">
            <i data-lucide="shopping-bag" class="w-8 h-8 text-slate-300 mx-auto"></i>
            <p class="text-xs font-semibold text-slate-500 mt-2">Keranjang pesanan masih kosong</p>
            <button onclick="OTF_STORE.setState({customerTab: 'menu'})" class="mt-3 px-4 py-2 rounded-xl bg-[#0C2D3E] text-white text-xs font-bold">Pilih Menu Kopi</button>
          </div>
        ` : `
          <div class="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 shadow-sm">
            ${state.cart.map(c => `
              <div class="p-3 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-xs font-extrabold text-slate-900 truncate">${c.name}</div>
                  <div class="text-[10px] text-slate-500 truncate">${c.detail}</div>
                  <div class="text-xs font-bold text-[#0C2D3E] mt-1">${store.formatRupiah(c.price)}</div>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <button onclick="OTF_STORE.updateCartQty('${c.uid}', -1)" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm flex items-center justify-center">-</button>
                  <span class="text-xs font-extrabold w-4 text-center">${c.qty}</span>
                  <button onclick="OTF_STORE.updateCartQty('${c.uid}', 1)" class="w-7 h-7 rounded-lg bg-[#0C2D3E] text-white font-bold text-sm flex items-center justify-center">+</button>
                </div>
              </div>
            `).join('')}
          </div>
        `}

        <!-- Konsep B: Cross-Sell "Sering Dibeli Bersama" -->
        <div class="bg-sky-50 border border-sky-200 rounded-2xl p-3">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-extrabold uppercase tracking-wider text-sky-800">Sering Dibeli Bersama (POS Insight)</span>
            <span class="text-[10px] font-bold text-sky-700">Lift ${hasCroissant ? '2,12x' : '2,38x'}</span>
          </div>
          ${!hasCroissant && croissant && croissant.stock > 0 ? `
            <div class="mt-2 flex items-center justify-between gap-2">
              <div>
                <div class="text-xs font-bold text-slate-800">Tambah Butter Croissant? (Sisa ${croissant.stock})</div>
                <div class="text-[11px] text-slate-600">Pasangan paling laris untuk kopi pagi (24,5% struk)</div>
              </div>
              <button onclick="OTF_STORE.addMenuItemToCart('butter-croissant')" class="px-3 py-1.5 rounded-xl bg-[#0C2D3E] text-white text-[11px] font-bold shrink-0">+ Rp 18rb</button>
            </div>
          ` : `
            <div class="mt-2 flex items-center justify-between gap-2">
              <div>
                <div class="text-xs font-bold text-slate-800">Tambah 1x Kopi Susu untuk rekan kerja?</div>
                <div class="text-[11px] text-slate-600">21,0% pelanggan diskusi memesan beli berdua</div>
              </div>
              <button onclick="OTF_STORE.addMenuItemToCart('kopi-susu-gula-aren')" class="px-3 py-1.5 rounded-xl bg-[#0C2D3E] text-white text-[11px] font-bold shrink-0">+ Rp 18rb</button>
            </div>
          `}
        </div>

        <!-- Catatan Pesanan (Lampiran 2) -->
        <div class="bg-white rounded-2xl border border-slate-200 p-3 shadow-sm">
          <label class="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <i data-lucide="file-text" class="w-3.5 h-3.5 text-slate-500"></i>
            Catatan Pesanan
          </label>
          <input type="text" value="${state.cartNote}" oninput="OTF_STORE.setState({cartNote: this.value})" placeholder="Contoh: gula sedikit, tanpa es, titip pos satpam..." class="w-full mt-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-[#0C2D3E]" />
        </div>

        <!-- Racikan Spesial (Lampiran 2) -->
        <div>
          <h3 class="text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
            <i data-lucide="coffee" class="w-3.5 h-3.5 text-amber-600"></i>
            Racikan Spesial (Tambah Cepat)
          </h3>
          <div class="grid grid-cols-3 gap-2">
            ${window.OTF_DATA.racikanSpesial.map(r => `
              <button onclick="OTF_STORE.addRacikanToCart('${r.id}')" class="bg-white hover:bg-sky-50 border border-slate-200 rounded-xl p-2 text-center shadow-sm transition">
                <div class="text-[10px] font-extrabold text-slate-800 leading-tight">${r.name}</div>
                <div class="text-[10px] font-bold text-sky-700 mt-1">${store.formatRupiah(r.price)}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Metode Pembayaran: Auto-Verified QRIS vs Kasir -->
        <div class="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-sm space-y-2.5">
          <div class="text-xs font-bold text-slate-800">Metode Pembayaran</div>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="OTF_STORE.setState({paymentMethod: 'QRIS'})" class="p-2.5 rounded-xl border text-left transition ${state.paymentMethod === 'QRIS' ? 'border-emerald-500 bg-emerald-50/70' : 'border-slate-200'}">
              <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold text-slate-900">QRIS Dinamis</span>
                <i data-lucide="qr-code" class="w-4 h-4 text-emerald-600"></i>
              </div>
              <div class="text-[10px] text-emerald-700 font-semibold mt-0.5">Auto-Verified (Tanpa Antre)</div>
            </button>
            <button onclick="OTF_STORE.setState({paymentMethod: 'Kasir'})" class="p-2.5 rounded-xl border text-left transition ${state.paymentMethod === 'Kasir' ? 'border-[#0C2D3E] bg-slate-100' : 'border-slate-200'}">
              <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold text-slate-900">Bayar di Kasir</span>
                <i data-lucide="wallet" class="w-4 h-4 text-slate-600"></i>
              </div>
              <div class="text-[10px] text-slate-500 mt-0.5">Verifikasi manual kasir</div>
            </button>
          </div>
        </div>

        <!-- Ringkasan & CTA -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-1.5">
          <div class="flex justify-between text-xs text-slate-500"><span>Subtotal</span><span>${store.formatRupiah(totals.subtotal)}</span></div>
          <div class="flex justify-between text-xs text-slate-500"><span>PPN (10%)</span><span>${store.formatRupiah(totals.tax)}</span></div>
          <div class="flex justify-between text-base font-extrabold text-[#0C2D3E] pt-1.5 border-t border-slate-100">
            <span>Total</span><span>${store.formatRupiah(totals.total)}</span>
          </div>
          <button onclick="OTF_CUSTOMER.checkout()" ${state.cart.length === 0 ? 'disabled' : ''} class="w-full mt-3 py-3 rounded-xl bg-[#0C2D3E] hover:bg-[#14435B] disabled:opacity-40 text-white text-xs font-extrabold shadow-md transition">
            ${state.paymentMethod === 'QRIS' ? `Bayar QRIS Otomatis • ${store.formatRupiah(totals.total)}` : `Buat Pesanan (Bayar di Kasir)`}
          </button>
        </div>
      </div>
    `;
  },

  renderStatus(state) {
    const store = window.OTF_STORE;
    const order = state.orders.find(o => o.id === state.activeCustomerOrderId) || state.orders[0];
    if (!order) return '<div class="p-6 text-center text-xs text-slate-500">Belum ada pesanan aktif.</div>';

    const m = String(Math.floor(state.countdownSeconds / 60)).padStart(2, '0');
    const s = String(state.countdownSeconds % 60).padStart(2, '0');
    const modeLabel = order.mode === 'gate'
      ? 'Kurir Menuju Pos Gerbang PLTU'
      : order.mode === 'dinein'
        ? `Diantar ke ${order.location}`
        : 'Siap di Konter Ambil Cepat';

    const stepIndex = {
      BARU: 1,
      PROSES: 2,
      SIAP_ANTAR: 3,
      SELESAI: 4,
      BATAL: 0
    }[order.status] ?? 1;

    const steps = [
      { title: order.paymentVerified ? 'Pesanan & QRIS Terverifikasi' : 'Pesanan Diterima (Menunggu Kasir)', desc: `${order.createdAt} WIB • ${order.paymentVerified ? 'Auto-Verified tanpa cek manual kasir' : 'Silakan bayar di kasir'}` },
      { title: 'Dikonfirmasi Sistem & Waiter', desc: 'Tiket otomatis masuk antrean layar Barista' },
      { title: 'Sedang Diracik Barista', desc: 'Minuman sedang disiapkan sesuai catatan Anda' },
      { title: modeLabel, desc: order.mode === 'gate' ? 'Sinkronisasi kurir internal ke Pos Utama PLTU' : 'Notifikasi getar & layar aktif saat siap' },
      { title: 'Selesai', desc: 'Pesanan telah diterima pelanggan' }
    ];

    return `
      <!-- Header Status (Lampiran 2 + Live Order Tracker Konsep A) -->
      <div class="bg-[#0C2D3E] text-white px-4 pt-4 pb-5 rounded-b-[24px] shadow">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <button onclick="OTF_STORE.setState({customerTab: 'home'})" class="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center">
              <i data-lucide="chevron-left" class="w-4 h-4"></i>
            </button>
            <div>
              <h1 class="text-base font-extrabold leading-none">Pesanan ${order.id}</h1>
              <p class="text-[11px] text-sky-200 mt-0.5">${order.shortCode} • ${order.location}</p>
            </div>
          </div>
          <select onchange="OTF_STORE.setState({activeCustomerOrderId: this.value})" class="text-[11px] font-bold bg-white/15 text-white rounded-lg px-2 py-1 border border-white/20 focus:outline-none">
            ${state.orders.slice(0, 6).map(o => `<option class="text-slate-900" value="${o.id}" ${o.id === order.id ? 'selected' : ''}>${o.id} (${o.shortCode})</option>`).join('')}
          </select>
        </div>

        <!-- Estimasi Selesai Dalam Countdown (Wireframe Konsep A Layar 4) -->
        <div class="mt-4 bg-white/10 border border-white/15 rounded-2xl p-4 text-center">
          <div class="text-[10px] uppercase tracking-widest text-sky-200 font-bold">
            ${order.status === 'SELESAI' ? 'PESANAN SELESAI' : order.status === 'SIAP_ANTAR' ? 'KOPI SUDAH SIAP!' : 'ESTIMASI SELESAI DALAM'}
          </div>
          <div id="live-countdown-clock" class="text-3xl font-black tracking-wider text-amber-300 mt-1">
            ${order.status === 'SELESAI' ? '00 : 00' : order.status === 'SIAP_ANTAR' ? 'SIAP!' : `${m} : ${s}`}
          </div>
          <div class="text-xs text-slate-200 mt-1">
            ${order.status === 'SIAP_ANTAR' ? `${modeLabel} • Tidak perlu antre kasir` : `Target Siap Pukul ${order.targetTime}`}
          </div>
        </div>
      </div>

      <div class="px-4 mt-4 space-y-4">
        ${order.status === 'SIAP_ANTAR' ? `
          <div class="bg-emerald-600 text-white rounded-2xl p-3.5 shadow-lg flex items-center gap-3 ${state.orderAlertPulse ? 'animate-bounce' : ''}">
            <div class="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <i data-lucide="bell-ring" class="w-5 h-5"></i>
            </div>
            <div>
              <div class="text-xs font-extrabold">Notifikasi Real-Time Aktif!</div>
              <div class="text-[11px] text-emerald-100">${order.mode === 'gate' ? 'Kurir internal OTF sedang menuju Pos Gerbang PLTU.' : 'Pesanan Anda siap diambil tanpa menunggu panggilan suara.'}</div>
            </div>
          </div>
        ` : ''}

        <!-- Stepper Tracking Pesanan -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div class="flex items-center justify-between mb-3">
            <h2 class="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
              <i data-lucide="map-pin" class="w-3.5 h-3.5 text-rose-500"></i>
              Tracking Pesanan Real-Time
            </h2>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${order.paymentVerified ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">
              ${order.paymentVerified ? 'QRIS Auto-Verified' : 'Menunggu Pembayaran'}
            </span>
          </div>
          <div class="space-y-3">
            ${steps.map((st, idx) => {
              const done = idx < stepIndex || order.status === 'SELESAI';
              const active = idx === stepIndex && order.status !== 'SELESAI';
              return `
                <div class="flex items-start gap-3">
                  <div class="flex flex-col items-center">
                    <div class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${done ? 'bg-emerald-500 text-white' : active ? 'bg-sky-600 text-white ring-4 ring-sky-100' : 'bg-slate-100 text-slate-400'}">
                      ${done ? '✓' : idx + 1}
                    </div>
                    ${idx < steps.length - 1 ? `<div class="w-0.5 h-5 ${done ? 'bg-emerald-300' : 'bg-slate-200'} mt-1"></div>` : ''}
                  </div>
                  <div class="pb-1">
                    <div class="text-xs font-bold ${done || active ? 'text-slate-900' : 'text-slate-400'}">${st.title}</div>
                    <div class="text-[10px] ${done || active ? 'text-slate-500' : 'text-slate-400'}">${st.desc}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Ringkasan Pesanan -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h3 class="text-xs font-extrabold text-slate-800 mb-2">Ringkasan Pesanan (${order.customerName})</h3>
          <div class="space-y-1.5 text-xs">
            ${order.items.map(it => `
              <div class="flex justify-between gap-2">
                <span class="text-slate-700">${it.qty}x ${it.name}</span>
                <span class="font-bold text-slate-900">${store.formatRupiah(it.price * it.qty)}</span>
              </div>
            `).join('')}
            <div class="border-t border-slate-100 pt-2 mt-2 flex justify-between font-extrabold text-[#0C2D3E]">
              <span>Total (${order.paymentMethod})</span>
              <span>${store.formatRupiah(order.total)}</span>
            </div>
          </div>
          ${!order.paymentVerified ? `
            <button onclick="OTF_STORE.verifyKasirPayment('${order.id}')" class="w-full mt-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
              Simulasikan Konfirmasi Bayar Sekarang
            </button>
          ` : ''}
        </div>
      </div>
    `;
  },

  renderBundleCustomizerModal(state, ctx) {
    const bc = state.bundleCustomizer;
    const bundle = window.OTF_DATA.smartBundles.find(b => b.id === bc.bundleId);
    if (!bundle) return '';
    return `
      <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-xs z-30 flex items-end justify-center p-3">
        <div class="w-full bg-white rounded-3xl p-4 shadow-2xl space-y-3.5 animate-fade-in">
          <div class="flex items-start justify-between">
            <div>
              <span class="text-[10px] font-bold uppercase text-amber-600">Kustomisasi Cepat (Konsep B)</span>
              <h3 class="text-sm font-extrabold text-slate-900">${bundle.name}</h3>
            </div>
            <button onclick="OTF_STORE.setState({bundleCustomizer: null})" class="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">✕</button>
          </div>
          <div>
            <label class="text-[11px] font-bold text-slate-700">Pilihan Suhu Minuman</label>
            <div class="grid grid-cols-2 gap-2 mt-1.5">
              <button onclick="OTF_CUSTOMER.updateCustomizer({temp: 'Iced'})" class="py-2 px-3 rounded-xl border text-xs font-bold ${bc.temp === 'Iced' ? 'bg-[#0C2D3E] text-white border-[#0C2D3E]' : 'border-slate-200 text-slate-700'}">
                Iced ${ctx.recommendedTemp === 'Iced' ? '(Saran Cuaca)' : ''}
              </button>
              <button onclick="OTF_CUSTOMER.updateCustomizer({temp: 'Hot'})" class="py-2 px-3 rounded-xl border text-xs font-bold ${bc.temp === 'Hot' ? 'bg-[#0C2D3E] text-white border-[#0C2D3E]' : 'border-slate-200 text-slate-700'}">
                Hot ${ctx.recommendedTemp === 'Hot' ? '(Saran Cuaca)' : ''}
              </button>
            </div>
          </div>
          <div>
            <label class="text-[11px] font-bold text-slate-700">Tingkat Gula</label>
            <div class="grid grid-cols-3 gap-2 mt-1.5">
              ${['Normal Sugar', 'Less Sugar', 'No Sugar'].map(sg => `
                <button onclick="OTF_CUSTOMER.updateCustomizer({sugar: '${sg}'})" class="py-2 px-2 rounded-xl border text-[11px] font-bold ${bc.sugar === sg ? 'bg-[#0C2D3E] text-white border-[#0C2D3E]' : 'border-slate-200 text-slate-700'}">${sg.replace(' Sugar', '')}</button>
              `).join('')}
            </div>
          </div>
          <button onclick="OTF_CUSTOMER.confirmBundleCustomizer()" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">
            Simpan & Masuk Keranjang • ${OTF_STORE.formatRupiah(bundle.price)}
          </button>
        </div>
      </div>
    `;
  },

  renderQrisModal(state, totals, etaMin, targetTime) {
    const store = window.OTF_STORE;
    return `
      <div class="absolute inset-0 bg-slate-900/70 backdrop-blur-xs z-30 flex items-center justify-center p-4">
        <div class="w-full bg-white rounded-3xl p-5 shadow-2xl text-center space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">Auto-Verified QRIS</span>
            <button onclick="OTF_STORE.setState({showQrisModal: false})" class="text-slate-400 hover:text-slate-600 text-sm font-bold">✕</button>
          </div>
          <h3 class="text-base font-extrabold text-[#0C2D3E]">QRIS Dinamis OTF</h3>
          <div class="text-xl font-black text-slate-900">${store.formatRupiah(totals.total)}</div>
          <div class="mx-auto w-44 h-44 bg-slate-50 border-2 border-slate-200 rounded-2xl p-3 flex items-center justify-center">
            <svg viewBox="0 0 100 100" class="w-full h-full text-[#0C2D3E]">
              <rect x="6" y="6" width="26" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="5"/>
              <rect x="13" y="13" width="12" height="12" fill="currentColor"/>
              <rect x="68" y="6" width="26" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="5"/>
              <rect x="75" y="13" width="12" height="12" fill="currentColor"/>
              <rect x="6" y="68" width="26" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="5"/>
              <rect x="13" y="75" width="12" height="12" fill="currentColor"/>
              <rect x="40" y="10" width="8" height="8" fill="currentColor"/>
              <rect x="52" y="18" width="8" height="8" fill="currentColor"/>
              <rect x="40" y="40" width="20" height="20" rx="3" fill="#059669"/>
              <rect x="12" y="44" width="10" height="10" fill="currentColor"/>
              <rect x="26" y="50" width="8" height="8" fill="currentColor"/>
              <rect x="68" y="42" width="10" height="10" fill="currentColor"/>
              <rect x="82" y="52" width="10" height="10" fill="currentColor"/>
              <rect x="44" y="70" width="12" height="12" fill="currentColor"/>
              <rect x="68" y="70" width="22" height="10" fill="currentColor"/>
              <rect x="78" y="84" width="12" height="10" fill="currentColor"/>
            </svg>
          </div>
          <p class="text-[11px] text-slate-500">
            Verifikasi otomatis tanpa cek manual kasir. Estimasi siap saji: <strong>~${etaMin} menit (${targetTime})</strong>.
          </p>
          <button onclick="OTF_STORE.submitCustomerOrder(true)" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-lg transition">
            SIMULASI BAYAR QRIS BERHASIL →
          </button>
        </div>
      </div>
    `;
  },

  selectMode(modeId) {
    OTF_STORE.setState({ selectedMode: modeId });
  },

  quickPersona(persona) {
    if (persona === 'dimas') {
      OTF_STORE.setState({
        selectedMode: 'takeaway',
        customerName: 'Dimas (Eng. PLTU)',
        customerTab: 'home'
      });
      OTF_STORE.showToast('Mode Dimas: Takeaway Kilat (<= 5 menit)', 'info');
    } else if (persona === 'nadia') {
      OTF_STORE.setState({
        selectedMode: 'dinein',
        tableLocation: 'Meja No. 7 (Outdoor)',
        customerName: 'Nadia (Tim Diskusi)',
        customerTab: 'home'
      });
      OTF_STORE.showToast('Mode Nadia: Dine-In Meja 7 Outdoor + Notif Digital', 'info');
    } else if (persona === 'hendra') {
      OTF_STORE.setState({
        selectedMode: 'gate',
        customerName: 'Hendra (Ojol GrabFood)',
        customerTab: 'status'
      });
      OTF_STORE.showToast('Mode Hendra: Pantau Sinkronisasi Pos Gerbang PLTU', 'info');
    }
  },

  openBundleCustomizer(bundleId) {
    const ctx = OTF_STORE.getContext();
    const state = OTF_STORE.getState();
    OTF_STORE.setState({
      bundleCustomizer: {
        bundleId,
        temp: ctx.recommendedTemp,
        sugar: 'Normal Sugar',
        mode: state.selectedMode
      }
    });
  },

  updateCustomizer(patch) {
    const state = OTF_STORE.getState();
    OTF_STORE.setState({
      bundleCustomizer: { ...state.bundleCustomizer, ...patch }
    });
  },

  confirmBundleCustomizer() {
    const bc = OTF_STORE.getState().bundleCustomizer;
    if (!bc) return;
    OTF_STORE.addBundleToCart(bc.bundleId, bc);
  },

  checkout() {
    const state = OTF_STORE.getState();
    if (state.paymentMethod === 'QRIS') {
      OTF_STORE.setState({ showQrisModal: true });
    } else {
      OTF_STORE.submitCustomerOrder(false);
    }
  }
};

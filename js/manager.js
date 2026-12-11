// Tampilan Manager Pengawas — Lampiran 2 Page 3 + Pengawasan SLA NSM <= 5 Menit & Market Basket POS
window.OTF_MANAGER = {
  render(state) {
    return `
      <div class="max-w-[1400px] mx-auto p-3 sm:p-5">
        <div class="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden flex flex-col md:flex-row min-h-[760px]">
          <!-- Left Full Sidebar (Lampiran 2 Page 3) -->
          <aside class="w-full md:w-64 bg-[#0C2D3E] text-white flex flex-col justify-between p-4 shrink-0">
            <div>
              <div class="flex items-center gap-3 pb-4 border-b border-white/10">
                <div class="w-10 h-10 rounded-xl bg-white/15 border border-white/15 flex items-center justify-center font-black text-sm">CS</div>
                <div>
                  <div class="text-sm font-extrabold leading-tight">Coworking Space</div>
                  <div class="text-[11px] text-sky-300">Manager Pengawas</div>
                </div>
              </div>

              <div class="mt-4">
                <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">Menu Utama</div>
                <nav class="space-y-1">
                  ${this.renderNav('sla', 'shield-check', 'Pengawasan SLA & NSM', state.managerTab === 'sla')}
                  ${this.renderNav('products', 'package', 'Produk & Menu', state.managerTab === 'products')}
                  ${this.renderNav('promos', 'tag', 'Manajemen Promo', state.managerTab === 'promos')}
                  ${this.renderNav('analytics', 'bar-chart-3', 'Analitik & Laporan', state.managerTab === 'analytics')}
                </nav>
              </div>
            </div>

            <div class="pt-4 mt-4 border-t border-white/10 flex items-center gap-3">
              <div class="w-9 h-9 rounded-full bg-sky-500 flex items-center justify-center font-extrabold text-xs">M</div>
              <div>
                <div class="text-xs font-bold">Manager Pengawas</div>
                <div class="text-[10px] text-slate-300">PLTU Adipala • OTF</div>
              </div>
            </div>
          </aside>

          <!-- Main Content -->
          <div class="flex-1 bg-[#F4F6F9] flex flex-col min-w-0">
            ${state.managerTab === 'sla' ? this.renderSlaMonitor(state) : ''}
            ${state.managerTab === 'products' ? this.renderProducts(state) : ''}
            ${state.managerTab === 'promos' ? this.renderPromos(state) : ''}
            ${state.managerTab === 'analytics' ? this.renderAnalytics(state) : ''}
          </div>
        </div>
      </div>
      ${state.showAddProductModal ? this.renderProductModal(state) : ''}
      ${state.showAddPromoModal ? this.renderPromoModal() : ''}
    `;
  },

  renderNav(tab, icon, label, active) {
    return `
      <button onclick="OTF_STORE.setState({managerTab: '${tab}'})" class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition ${active ? 'bg-white text-[#0C2D3E] shadow' : 'text-slate-300 hover:bg-white/10'}">
        <i data-lucide="${icon}" class="w-4 h-4"></i>
        <span>${label}</span>
      </button>
    `;
  },

  renderSlaMonitor(state) {
    const store = window.OTF_STORE;
    const ctx = store.getContext();
    const sla = store.getSlaMetrics();
    const activeOrders = state.orders.filter(o => o.status !== 'SELESAI' && o.status !== 'BATAL');

    return `
      <header class="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-lg font-extrabold text-slate-900">Pengawasan Operasional & SLA (NSM &le; 5,0 Menit)</h1>
          <p class="text-xs text-slate-500">Pemantauan waktu tunggu jam sibuk pagi (07.30–09.30 WIB), Auto-QRIS, dan sinkronisasi Gerbang PLTU</p>
        </div>
        <div class="flex items-center gap-2">
          <span class="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            ● ${ctx.time} • ${ctx.weather}
          </span>
          <button onclick="OTF_STORE.simulateIncomingOjolOrder()" class="px-3 py-1.5 rounded-xl bg-[#0C2D3E] text-white text-xs font-bold hover:bg-[#14435B] transition">
            + Uji Beban Antrean
          </button>
        </div>
      </header>

      <div class="p-6 space-y-5 overflow-y-auto">
        <!-- 4 KPI North Star Metric -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div class="flex items-center justify-between text-xs text-slate-500 font-semibold">
              <span>Rata-rata Waktu Tunggu</span>
              <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold">Target &le; 5.0 mnt</span>
            </div>
            <div class="text-2xl font-black text-[#0C2D3E] mt-2">${sla.avgWaitCurrent} Menit</div>
            <div class="text-[11px] text-emerald-600 font-semibold mt-1">↓ Turun dari ${sla.baselineWait} mnt (sebelum sistem)</div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div class="flex items-center justify-between text-xs text-slate-500 font-semibold">
              <span>Beban Barista Aktif</span>
              <span class="px-2 py-0.5 rounded-full bg-sky-100 text-sky-700 text-[10px] font-extrabold">Dynamic ETA</span>
            </div>
            <div class="text-2xl font-black text-slate-900 mt-2">${sla.activeCups} Gelas</div>
            <div class="text-[11px] text-slate-500 mt-1">ETA Konter Ambil Cepat: <strong class="text-[#0C2D3E]">~${sla.currentEta} Menit</strong></div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div class="flex items-center justify-between text-xs text-slate-500 font-semibold">
              <span>Auto-Verified QRIS</span>
              <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold">Zero Kasir Queue</span>
            </div>
            <div class="text-2xl font-black text-emerald-600 mt-2">${sla.qrisAutoRate}%</div>
            <div class="text-[11px] text-slate-500 mt-1">Pesanan terverifikasi otomatis tanpa antre kasir</div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div class="flex items-center justify-between text-xs text-slate-500 font-semibold">
              <span>ETA Gerbang PLTU (Ojol)</span>
              <span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">Pos Utama</span>
            </div>
            <div class="text-2xl font-black text-slate-900 mt-2">~${sla.gateEta} Menit</div>
            <div class="text-[11px] text-emerald-600 font-semibold mt-1">↓ Dari ${sla.baselineGateWait} mnt tunggu tanpa kepastian</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <!-- Live Pengawasan Antrean per Kanal -->
          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div class="flex items-center justify-between mb-3">
              <div>
                <h2 class="text-sm font-extrabold text-slate-900">Monitor Antrean Real-Time & Pengantaran</h2>
                <p class="text-xs text-slate-500">Awasi pesanan lintas kanal (Takeaway, Meja Indoor/Outdoor, Gerbang PLTU)</p>
              </div>
              <button onclick="OTF_STORE.setState({activeRole: 'pelayan'})" class="text-xs font-bold text-sky-700 hover:underline">Buka Layar Pelayan →</button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="text-[10px] uppercase text-slate-400 border-b border-slate-100">
                  <tr>
                    <th class="py-2">Order</th>
                    <th class="py-2">Kanal / Titik</th>
                    <th class="py-2">Pembayaran</th>
                    <th class="py-2">Target</th>
                    <th class="py-2">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${activeOrders.length === 0 ? '<tr><td colspan="5" class="py-6 text-center text-slate-400">Semua antrean telah selesai dilayani</td></tr>' : activeOrders.map(o => `
                    <tr>
                      <td class="py-2.5 font-extrabold text-slate-900">${o.shortCode} <span class="font-normal text-slate-500">(${o.customerName})</span></td>
                      <td class="py-2.5">${window.OTF_WAITER.modeBadge(o.mode)} <span class="text-[11px] text-slate-500 ml-1">${o.location}</span></td>
                      <td class="py-2.5">
                        <span class="font-semibold ${o.paymentVerified ? 'text-emerald-600' : 'text-amber-600'}">
                          ${o.paymentMethod} ${o.paymentVerified ? '✓' : '(Pending)'}
                        </span>
                      </td>
                      <td class="py-2.5 font-bold text-slate-700">${o.targetTime}</td>
                      <td class="py-2.5">${window.OTF_WAITER.statusBadge(o.status)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Evaluasi Adopsi Konsep B & Jam Sibuk POS (Laporan 3.2) -->
          <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div>
              <h2 class="text-sm font-extrabold text-slate-900">Insight POS & Adopsi Smart Bundling</h2>
              <p class="text-xs text-slate-500">Berdasarkan 2.880 log transaksi POS OTF Adipala</p>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div class="flex justify-between text-xs font-bold text-slate-800">
                <span>Kepadatan Jam Sibuk (07.30–09.30 WIB)</span>
                <span class="text-amber-600">46,0% Transaksi</span>
              </div>
              <div class="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
                <div class="h-full bg-amber-500 rounded-full" style="width: 46%"></div>
              </div>
              <p class="text-[11px] text-slate-500">68,5% pelanggan adalah karyawan tetap PLTU (88,5% total struk).</p>
            </div>

            <div class="space-y-2.5">
              <div class="text-xs font-bold text-slate-700">Performa Paket 1-Klik (Market Basket Analysis)</div>
              ${window.OTF_DATA.smartBundles.map(b => `
                <div class="p-3 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <div class="text-xs font-extrabold text-slate-900">${b.name}</div>
                    <div class="text-[11px] text-slate-500">${b.itemsSummary}</div>
                  </div>
                  <div class="text-right shrink-0 ml-2">
                    <span class="inline-block px-2 py-0.5 rounded-md bg-[#0C2D3E] text-white text-[10px] font-bold">Lift ${b.liftRatio}</span>
                    <div class="text-[10px] text-sky-700 font-semibold mt-0.5">${b.receiptShare}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderProducts(state) {
    const store = window.OTF_STORE;
    const total = state.menuItems.length;
    const activeCount = state.menuItems.filter(m => m.available).length;
    const inactiveCount = total - activeCount;
    const categories = ['Semua', 'Kopi', 'Non Kopi', 'Makanan', 'Dessert'];

    const q = state.managerSearch.toLowerCase();
    const filtered = state.menuItems.filter(m => {
      const mCat = state.managerCategoryFilter === 'Semua' || m.category === state.managerCategoryFilter;
      const mStat = state.managerStatusFilter === 'Semua'
        || (state.managerStatusFilter === 'Tersedia' && m.available)
        || (state.managerStatusFilter === 'Nonaktif' && !m.available);
      const mQ = !q || m.name.toLowerCase().includes(q);
      return mCat && mStat && mQ;
    });

    return `
      <header class="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-lg font-extrabold text-slate-900">Produk & Menu</h1>
          <p class="text-xs text-slate-500">Kelola kategori, harga, stok roti real-time, dan ketersediaan produk</p>
        </div>
        <div class="flex items-center gap-2.5">
          <input type="text" value="${state.managerSearch}" oninput="OTF_STORE.setState({managerSearch: this.value})" placeholder="Cari produk..." class="text-xs bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none" />
          <button onclick="OTF_STORE.setState({showAddProductModal: true, editingProductId: null})" class="px-4 py-2 rounded-xl bg-[#0C2D3E] hover:bg-[#14435B] text-white text-xs font-bold transition">
            + Tambah Produk
          </button>
        </div>
      </header>

      <div class="p-6 space-y-5 overflow-y-auto">
        <!-- 4 KPI Cards (Lampiran 2 Page 3) -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4">
            <div class="text-[11px] font-bold uppercase text-slate-400">Total Produk</div>
            <div class="text-2xl font-black text-slate-900 mt-1">${total}</div>
            <div class="text-[11px] text-emerald-600 mt-1">Sinkron ke Customer & Kasir</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4">
            <div class="text-[11px] font-bold uppercase text-slate-400">Aktif</div>
            <div class="text-2xl font-black text-emerald-600 mt-1">${activeCount}</div>
            <div class="text-[11px] text-slate-500 mt-1">${Math.round((activeCount / total) * 100)}% dari total</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4">
            <div class="text-[11px] font-bold uppercase text-slate-400">Nonaktif</div>
            <div class="text-2xl font-black text-rose-500 mt-1">${inactiveCount}</div>
            <div class="text-[11px] text-slate-500 mt-1">Stok habis / dijeda</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4">
            <div class="text-[11px] font-bold uppercase text-slate-400">Kategori</div>
            <div class="text-2xl font-black text-sky-600 mt-1">4</div>
            <div class="text-[11px] text-slate-500 mt-1">Kopi, Non Kopi, Makanan, Dessert</div>
          </div>
        </div>

        <!-- Product Table -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 class="text-sm font-extrabold text-slate-900">Daftar Produk (${filtered.length})</h2>
            <div class="flex gap-2">
              <select onchange="OTF_STORE.setState({managerCategoryFilter: this.value})" class="text-xs border border-slate-200 rounded-xl px-3 py-1.5 bg-slate-50">
                ${categories.map(c => `<option ${state.managerCategoryFilter === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
              <select onchange="OTF_STORE.setState({managerStatusFilter: this.value})" class="text-xs border border-slate-200 rounded-xl px-3 py-1.5 bg-slate-50">
                ${['Semua', 'Tersedia', 'Nonaktif'].map(s => `<option ${state.managerStatusFilter === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="text-[10px] uppercase text-slate-400 border-b border-slate-200">
                <tr>
                  <th class="py-2.5">Produk</th>
                  <th class="py-2.5">Kategori</th>
                  <th class="py-2.5">Harga</th>
                  <th class="py-2.5">Stok Live</th>
                  <th class="py-2.5">Ketersediaan</th>
                  <th class="py-2.5">Terjual</th>
                  <th class="py-2.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${filtered.map(m => `
                  <tr class="hover:bg-slate-50/70">
                    <td class="py-3 font-extrabold text-slate-900 flex items-center gap-2.5">
                      <div class="w-8 h-8 rounded-lg bg-gradient-to-br ${m.gradient} flex items-center justify-center shrink-0">
                        ${window.OTF_ICONS.renderProductGraphic(m.iconType, 'w-5 h-5')}
                      </div>
                      <div>
                        <div>${m.name}</div>
                        <div class="text-[10px] font-normal text-slate-400">${m.subtitle}</div>
                      </div>
                    </td>
                    <td class="py-3">
                      <span class="px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 font-bold text-[10px]">${m.category}</span>
                    </td>
                    <td class="py-3 font-bold text-slate-800">${store.formatRupiah(m.price)}</td>
                    <td class="py-3">${m.stock !== null ? `<span class="font-bold ${m.stock <= 5 ? 'text-amber-600' : 'text-slate-700'}">Sisa ${m.stock}</span>` : '<span class="text-slate-400">Made-to-order</span>'}</td>
                    <td class="py-3">
                      <button onclick="OTF_STORE.toggleProductAvailability('${m.id}')" class="inline-flex items-center gap-1.5 text-[11px] font-bold ${m.available ? 'text-emerald-600' : 'text-slate-400'}">
                        <span class="w-8 h-4 rounded-full p-0.5 transition flex items-center ${m.available ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'}">
                          <span class="w-3 h-3 rounded-full bg-white shadow"></span>
                        </span>
                        ${m.available ? 'Tersedia' : 'Nonaktif'}
                      </button>
                    </td>
                    <td class="py-3 font-bold text-slate-700">${m.sold}</td>
                    <td class="py-3 text-right space-x-2">
                      <button onclick="OTF_STORE.setState({showAddProductModal: true, editingProductId: '${m.id}'})" class="text-sky-600 font-bold hover:underline">Edit</button>
                      <button onclick="OTF_STORE.deleteProduct('${m.id}')" class="text-rose-500 font-bold hover:underline">Hapus</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },

  renderPromos(state) {
    return `
      <header class="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-lg font-extrabold text-slate-900">Manajemen Promo</h1>
          <p class="text-xs text-slate-500">Kelola banner promo yang langsung tampil di halaman Home Customer</p>
        </div>
        <button onclick="OTF_STORE.setState({showAddPromoModal: true})" class="px-4 py-2 rounded-xl bg-[#0C2D3E] hover:bg-[#14435B] text-white text-xs font-bold transition">
          + Tambah Promo
        </button>
      </header>

      <div class="p-6 space-y-5 overflow-y-auto">
        <!-- Banner Cards Grid (Lampiran 2 Page 3) -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${state.promos.map(p => {
            const bg = p.theme === 'amber' ? 'from-amber-500 to-orange-500' : p.theme === 'slate' ? 'from-slate-500 to-slate-600' : 'from-[#0C2D3E] to-[#1C4D66]';
            return `
              <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between">
                <div class="h-32 bg-gradient-to-br ${bg} text-white p-4 flex flex-col justify-between relative">
                  <div class="flex justify-between items-center">
                    <span class="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold">${p.badge}</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${p.active ? 'bg-emerald-400 text-[#0C2D3E]' : 'bg-white/20 text-white'}">${p.active ? 'LIVE' : 'OFF'}</span>
                  </div>
                  <div>
                    <div class="text-base font-extrabold">${p.title}</div>
                    <div class="text-[11px] text-white/85">${p.subtitle}</div>
                  </div>
                </div>
                <div class="p-3.5 space-y-3">
                  <div class="flex items-center justify-between">
                    <div>
                      <div class="text-xs font-extrabold text-slate-900">${p.title}</div>
                      <div class="text-[10px] text-slate-500">${p.validPeriod}</div>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${p.active ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">${p.active ? 'AKTIF' : 'NONAKTIF'}</span>
                  </div>
                  <div class="flex gap-2">
                    <button onclick="OTF_STORE.togglePromoActive('${p.id}')" class="flex-1 py-1.5 rounded-xl border text-xs font-bold transition ${p.active ? 'border-rose-200 text-rose-600 hover:bg-rose-50' : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'}">
                      ${p.active ? 'Nonaktifkan' : 'Aktifkan'}
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Riwayat Promo Table -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 class="text-sm font-extrabold text-slate-900 mb-3">Riwayat & Visibilitas Promo</h2>
          <table class="w-full text-left text-xs">
            <thead class="text-[10px] uppercase text-slate-400 border-b border-slate-200">
              <tr>
                <th class="py-2">Nama Promo</th>
                <th class="py-2">Tipe</th>
                <th class="py-2">Berlaku</th>
                <th class="py-2">Status</th>
                <th class="py-2">Tampilkan di Home</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${state.promos.map(p => `
                <tr>
                  <td class="py-3 font-extrabold text-slate-900">${p.title}</td>
                  <td class="py-3 text-slate-600">${p.type}</td>
                  <td class="py-3 text-slate-600">${p.validPeriod}</td>
                  <td class="py-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${p.active ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">${p.active ? 'AKTIF' : 'NONAKTIF'}</span></td>
                  <td class="py-3">
                    <button onclick="OTF_STORE.togglePromoHome('${p.id}')" class="w-9 h-5 rounded-full p-0.5 transition flex items-center ${p.showOnHome ? 'bg-[#0C2D3E] justify-end' : 'bg-slate-300 justify-start'}">
                      <span class="w-4 h-4 rounded-full bg-white shadow"></span>
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  renderAnalytics(state) {
    const store = window.OTF_STORE;
    const sorted = [...state.menuItems].sort((a, b) => b.sold - a.sold);
    const totalSold = sorted.reduce((s, m) => s + m.sold, 0);
    const totalRevenue = sorted.reduce((s, m) => s + m.sold * m.price, 0);
    const best = sorted[0];

    const bars = state.analyticsPeriod === 'Harian'
      ? [65, 72, 58, 84, 70, 92, 60, 48, 76, 88, 95, 79, 64, 83]
      : [420, 485, 510, 560];
    const maxBar = Math.max(...bars);

    return `
      <header class="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-lg font-extrabold text-slate-900">Analitik & Laporan</h1>
          <p class="text-xs text-slate-500">Pantau performa produk, tren penjualan, dan ringkasan pendapatan</p>
        </div>
        <button onclick="OTF_STORE.showToast('Laporan PDF Analitik OTF siap diunduh', 'success')" class="px-4 py-2 rounded-xl bg-[#0C2D3E] text-white text-xs font-bold hover:bg-[#14435B]">
          Export PDF
        </button>
      </header>

      <div class="p-6 space-y-5 overflow-y-auto">
        <!-- 4 KPI Cards (Lampiran 2 Page 3) -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4">
            <div class="text-[11px] font-bold uppercase text-slate-400">Total Pendapatan</div>
            <div class="text-2xl font-black text-slate-900 mt-1">${store.formatRupiah(totalRevenue)}</div>
            <div class="text-[11px] text-emerald-600 mt-1 font-semibold">↑ 12.5% vs bulan lalu</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4">
            <div class="text-[11px] font-bold uppercase text-slate-400">Total Item Terjual</div>
            <div class="text-2xl font-black text-slate-900 mt-1">${totalSold}</div>
            <div class="text-[11px] text-emerald-600 mt-1 font-semibold">↑ 8.3% vs bulan lalu</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4">
            <div class="text-[11px] font-bold uppercase text-slate-400">Avg. Order Value</div>
            <div class="text-2xl font-black text-slate-900 mt-1">Rp 29.400</div>
            <div class="text-[11px] text-sky-600 mt-1 font-semibold">Didorong Smart Bundling</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4">
            <div class="text-[11px] font-bold uppercase text-slate-400">Best Seller</div>
            <div class="text-lg font-black text-[#0C2D3E] mt-1 truncate">${best ? best.name : '-'}</div>
            <div class="text-[11px] text-slate-500 mt-1">${best ? best.sold : 0} terjual bulan ini</div>
          </div>
        </div>

        <!-- Charts Row -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <!-- Donut Chart Rasio Best Seller -->
          <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h2 class="text-sm font-extrabold text-slate-900 mb-4">Rasio Produk Best Seller</h2>
            <div class="flex items-center gap-6">
              <svg viewBox="0 0 120 120" class="w-36 h-36 shrink-0">
                <circle cx="60" cy="60" r="42" fill="none" stroke="#E2E8F0" stroke-width="18"/>
                <circle cx="60" cy="60" r="42" fill="none" stroke="#0C2D3E" stroke-width="18" stroke-dasharray="95 264" stroke-dashoffset="0"/>
                <circle cx="60" cy="60" r="42" fill="none" stroke="#0EA5E9" stroke-width="18" stroke-dasharray="60 264" stroke-dashoffset="-95"/>
                <circle cx="60" cy="60" r="42" fill="none" stroke="#F59E0B" stroke-width="18" stroke-dasharray="55 264" stroke-dashoffset="-155"/>
                <circle cx="60" cy="60" r="42" fill="none" stroke="#10B981" stroke-width="18" stroke-dasharray="54 264" stroke-dashoffset="-210"/>
              </svg>
              <div class="space-y-2 text-xs flex-1">
                <div class="flex justify-between"><span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-[#0C2D3E]"></span>Kopi Susu Aren</span><strong>34%</strong></div>
                <div class="flex justify-between"><span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-sky-500"></span>Caramel Macchiato</span><strong>24%</strong></div>
                <div class="flex justify-between"><span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>Butter Croissant</span><strong>21%</strong></div>
                <div class="flex justify-between"><span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>Matcha & Lainnya</span><strong>21%</strong></div>
              </div>
            </div>
          </div>

          <!-- Bar Chart Pendapatan -->
          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-extrabold text-slate-900">Tren Pendapatan (${state.analyticsPeriod})</h2>
              <div class="flex bg-slate-100 rounded-xl p-0.5 text-[11px] font-bold">
                <button onclick="OTF_STORE.setState({analyticsPeriod: 'Harian'})" class="px-2.5 py-1 rounded-lg ${state.analyticsPeriod === 'Harian' ? 'bg-[#0C2D3E] text-white' : 'text-slate-600'}">Harian</button>
                <button onclick="OTF_STORE.setState({analyticsPeriod: 'Mingguan'})" class="px-2.5 py-1 rounded-lg ${state.analyticsPeriod === 'Mingguan' ? 'bg-[#0C2D3E] text-white' : 'text-slate-600'}">Mingguan</button>
              </div>
            </div>
            <div class="h-40 flex items-end gap-2 pt-4">
              ${bars.map((val, i) => `
                <div class="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div class="w-full rounded-t-lg bg-gradient-to-t from-[#0C2D3E] to-sky-500 transition-all" style="height: ${Math.round((val / maxBar) * 100)}%"></div>
                  <span class="text-[10px] text-slate-400 font-semibold">${state.analyticsPeriod === 'Harian' ? i + 1 : 'M' + (i + 1)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Performa Produk Leaderboard -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 class="text-sm font-extrabold text-slate-900 mb-3">Performa Produk Bulan Ini</h2>
          <table class="w-full text-left text-xs">
            <thead class="text-[10px] uppercase text-slate-400 border-b border-slate-200">
              <tr>
                <th class="py-2">Rank</th>
                <th class="py-2">Produk</th>
                <th class="py-2">Kategori</th>
                <th class="py-2">Terjual</th>
                <th class="py-2">Pendapatan</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${sorted.slice(0, 6).map((m, idx) => `
                <tr>
                  <td class="py-2.5 font-extrabold"><span class="w-6 h-6 rounded-full inline-flex items-center justify-center ${idx === 0 ? 'bg-amber-400 text-[#0C2D3E]' : 'bg-slate-100 text-slate-700'}">${idx + 1}</span></td>
                  <td class="py-2.5 font-extrabold text-slate-900">${m.name}</td>
                  <td class="py-2.5 text-slate-500">${m.category}</td>
                  <td class="py-2.5 font-bold">${m.sold}</td>
                  <td class="py-2.5 font-extrabold text-[#0C2D3E]">${store.formatRupiah(m.sold * m.price)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  renderProductModal(state) {
    const editing = state.editingProductId ? state.menuItems.find(m => m.id === state.editingProductId) : null;
    return `
      <div class="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
        <form onsubmit="OTF_MANAGER.handleSaveProduct(event)" class="w-full max-w-md bg-white rounded-2xl p-5 shadow-2xl space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-extrabold text-slate-900">${editing ? 'Edit Produk' : 'Tambah Produk Baru'}</h3>
            <button type="button" onclick="OTF_STORE.setState({showAddProductModal: false, editingProductId: null})" class="text-slate-400 hover:text-slate-600 font-bold">✕</button>
          </div>
          <div>
            <label class="text-xs font-bold text-slate-700">Nama Produk</label>
            <input id="prod-name" required value="${editing ? editing.name : ''}" class="w-full mt-1 text-xs border border-slate-200 rounded-xl px-3 py-2" placeholder="Contoh: Aren Oat Latte" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-xs font-bold text-slate-700">Kategori</label>
              <select id="prod-cat" class="w-full mt-1 text-xs border border-slate-200 rounded-xl px-3 py-2">
                ${['Kopi', 'Non Kopi', 'Makanan', 'Dessert'].map(c => `<option ${editing && editing.category === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="text-xs font-bold text-slate-700">Harga (Rp)</label>
              <input id="prod-price" type="number" required value="${editing ? editing.price : 25000}" class="w-full mt-1 text-xs border border-slate-200 rounded-xl px-3 py-2" />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-xs font-bold text-slate-700">Deskripsi Singkat</label>
              <input id="prod-sub" value="${editing ? editing.subtitle : ''}" class="w-full mt-1 text-xs border border-slate-200 rounded-xl px-3 py-2" placeholder="Espresso + Oat Milk" />
            </div>
            <div>
              <label class="text-xs font-bold text-slate-700">Stok Live (opsional)</label>
              <input id="prod-stock" type="number" value="${editing && editing.stock !== null ? editing.stock : ''}" class="w-full mt-1 text-xs border border-slate-200 rounded-xl px-3 py-2" placeholder="Kosongkan = unlimited" />
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" onclick="OTF_STORE.setState({showAddProductModal: false, editingProductId: null})" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold">Batal</button>
            <button type="submit" class="px-4 py-2 rounded-xl bg-[#0C2D3E] text-white text-xs font-bold">Simpan Produk</button>
          </div>
        </form>
      </div>
    `;
  },

  renderPromoModal() {
    return `
      <div class="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
        <form onsubmit="OTF_MANAGER.handleSavePromo(event)" class="w-full max-w-md bg-white rounded-2xl p-5 shadow-2xl space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-extrabold text-slate-900">Tambah Promo Baru</h3>
            <button type="button" onclick="OTF_STORE.setState({showAddPromoModal: false})" class="text-slate-400 hover:text-slate-600 font-bold">✕</button>
          </div>
          <div>
            <label class="text-xs font-bold text-slate-700">Judul Promo</label>
            <input id="promo-title" required class="w-full mt-1 text-xs border border-slate-200 rounded-xl px-3 py-2" placeholder="Contoh: Morning Energy Combo!" />
          </div>
          <div>
            <label class="text-xs font-bold text-slate-700">Subjudul</label>
            <input id="promo-sub" required class="w-full mt-1 text-xs border border-slate-200 rounded-xl px-3 py-2" placeholder="Berlaku pukul 07.00 - 09.30 WIB" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-xs font-bold text-slate-700">Label Harga</label>
              <input id="promo-price" value="Hemat 20%" class="w-full mt-1 text-xs border border-slate-200 rounded-xl px-3 py-2" />
            </div>
            <div>
              <label class="text-xs font-bold text-slate-700">Tema Banner</label>
              <select id="promo-theme" class="w-full mt-1 text-xs border border-slate-200 rounded-xl px-3 py-2">
                <option value="navy">Navy PLTU</option>
                <option value="amber">Amber / Oranye</option>
              </select>
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" onclick="OTF_STORE.setState({showAddPromoModal: false})" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold">Batal</button>
            <button type="submit" class="px-4 py-2 rounded-xl bg-[#0C2D3E] text-white text-xs font-bold">Terbitkan Promo</button>
          </div>
        </form>
      </div>
    `;
  },

  handleSaveProduct(e) {
    e.preventDefault();
    OTF_STORE.saveProduct({
      name: document.getElementById('prod-name').value.trim(),
      category: document.getElementById('prod-cat').value,
      price: document.getElementById('prod-price').value,
      subtitle: document.getElementById('prod-sub').value.trim(),
      stock: document.getElementById('prod-stock').value,
      available: true
    });
  },

  handleSavePromo(e) {
    e.preventDefault();
    OTF_STORE.addPromo({
      title: document.getElementById('promo-title').value.trim(),
      subtitle: document.getElementById('promo-sub').value.trim(),
      priceText: document.getElementById('promo-price').value.trim(),
      theme: document.getElementById('promo-theme').value
    });
  }
};

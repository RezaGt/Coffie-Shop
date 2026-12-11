// Tampilan Pelayan (Waiter, Barista & Kasir) — Lampiran 2 Page 2 + Fitur Laporan
window.OTF_WAITER = {
  render(state) {
    const store = window.OTF_STORE;
    const ctx = store.getContext();
    const sla = store.getSlaMetrics();

    return `
      <div class="max-w-[1400px] mx-auto p-3 sm:p-5">
        <div class="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden flex min-h-[760px]">
          <!-- Slim Dark Navy Sidebar (Lampiran 2 Page 2) -->
          <aside class="w-16 sm:w-20 bg-[#0C2D3E] text-white flex flex-col items-center justify-between py-4 shrink-0">
            <div class="flex flex-col items-center gap-5 w-full">
              <div class="w-10 h-10 rounded-xl bg-white/15 border border-white/15 flex items-center justify-center font-black text-sm tracking-tight">CS</div>
              <nav class="flex flex-col items-center gap-2.5 w-full px-2">
                ${this.renderSidebarBtn('incoming', 'inbox', 'Pesanan', state.waiterTab === 'incoming', sla.baruCount)}
                ${this.renderSidebarBtn('pos', 'calculator', 'Kasir', state.waiterTab === 'pos', 0)}
                ${this.renderSidebarBtn('board', 'layout-grid', 'Status', state.waiterTab === 'board', sla.prosesCount + sla.siapCount)}
              </nav>
            </div>
            <div class="flex flex-col items-center gap-2">
              <div class="w-9 h-9 rounded-full bg-sky-500/30 border border-sky-300/40 flex items-center justify-center font-bold text-xs">W</div>
              <span class="text-[10px] text-slate-300 font-medium hidden sm:block">Waiter 1</span>
            </div>
          </aside>

          <!-- Main Content -->
          <div class="flex-1 bg-[#F4F6F9] flex flex-col min-w-0">
            <!-- Top Header Bar -->
            <header class="bg-white border-b border-slate-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 class="text-lg font-extrabold text-slate-900">
                  ${state.waiterTab === 'incoming' ? 'Pesanan Masuk' : state.waiterTab === 'pos' ? 'Layanan Kasir' : 'Update Status Pesanan'}
                </h1>
                <p class="text-xs text-slate-500">
                  ${state.waiterTab === 'incoming' ? `Live Queue • ${ctx.time} (${ctx.weather})` : state.waiterTab === 'pos' ? 'Order manual untuk pelanggan di kasir' : 'Ubah status pesanan secara real-time (sinkron ke Customer & Gerbang PLTU)'}
                </p>
              </div>
              <div class="flex items-center gap-2.5 flex-wrap">
                <div class="px-3 py-1.5 rounded-xl bg-slate-100 text-xs font-bold text-slate-700 flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Beban Barista: ${sla.activeCups} Gelas • ETA ~${sla.currentEta} mnt</span>
                </div>
                <button onclick="OTF_STORE.simulateIncomingOjolOrder()" class="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition">
                  + Simulasi Order Masuk
                </button>
                <div class="flex items-center gap-2 pl-2 border-l border-slate-200">
                  <div class="relative p-1.5 rounded-lg bg-slate-100 text-slate-700">
                    <i data-lucide="bell" class="w-4 h-4"></i>
                    ${sla.baruCount > 0 ? `<span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">${sla.baruCount}</span>` : ''}
                  </div>
                  <span class="px-2.5 py-1 rounded-full bg-[#0C2D3E] text-white text-xs font-bold">Waiter 1</span>
                </div>
              </div>
            </header>

            <div class="flex-1 p-4 sm:p-5 overflow-y-auto">
              ${state.waiterTab === 'incoming' ? this.renderIncoming(state) : ''}
              ${state.waiterTab === 'pos' ? this.renderPos(state) : ''}
              ${state.waiterTab === 'board' ? this.renderBoard(state, sla) : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderSidebarBtn(tab, icon, label, active, badge) {
    return `
      <button onclick="OTF_STORE.setState({waiterTab: '${tab}'})" title="${label}" class="relative w-full py-2.5 rounded-xl flex flex-col items-center justify-center gap-1 transition ${active ? 'bg-white text-[#0C2D3E] shadow-md' : 'text-slate-300 hover:bg-white/10'}">
        <i data-lucide="${icon}" class="w-4 h-4"></i>
        <span class="text-[9px] font-bold">${label}</span>
        ${badge > 0 ? `<span class="absolute top-1 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">${badge}</span>` : ''}
      </button>
    `;
  },

  statusBadge(status) {
    const map = {
      BARU: 'bg-amber-100 text-amber-800 border-amber-200',
      PROSES: 'bg-sky-100 text-sky-800 border-sky-200',
      SIAP_ANTAR: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      SELESAI: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      BATAL: 'bg-rose-100 text-rose-700 border-rose-200'
    };
    const text = {
      BARU: 'BARU',
      PROSES: 'PROSES',
      SIAP_ANTAR: 'SIAP ANTAR',
      SELESAI: 'SELESAI',
      BATAL: 'BATAL'
    };
    return `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${map[status] || map.BARU}">${text[status] || status}</span>`;
  },

  modeBadge(mode) {
    const map = {
      takeaway: { label: 'Takeaway Kilat', cls: 'bg-emerald-50 text-emerald-700' },
      dinein: { label: 'Dine-In Meja', cls: 'bg-slate-100 text-slate-700' },
      gate: { label: 'Gerbang PLTU', cls: 'bg-amber-50 text-amber-800' }
    };
    const m = map[mode] || map.dinein;
    return `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${m.cls}">${m.label}</span>`;
  },

  renderIncoming(state) {
    const store = window.OTF_STORE;
    const q = state.waiterSearch.toLowerCase();
    const filtered = state.orders.filter(o => {
      const matchTab = state.waiterFilter === 'Semua' || o.status === 'BARU';
      const matchQ = !q || o.shortCode.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q) || o.location.toLowerCase().includes(q);
      return matchTab && matchQ;
    });
    const selected = state.orders.find(o => o.id === state.selectedOrderId) || filtered[0] || state.orders[0];

    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 h-full">
        <!-- Left Master List -->
        <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-3.5 flex flex-col gap-3 shadow-sm">
          <div class="flex items-center gap-2">
            <div class="relative flex-1">
              <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5"></i>
              <input type="text" value="${state.waiterSearch}" oninput="OTF_STORE.setState({waiterSearch: this.value})" placeholder="Cari pesanan / meja..." class="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-[#0C2D3E]" />
            </div>
            <div class="flex bg-slate-100 rounded-xl p-0.5 text-[11px] font-bold">
              <button onclick="OTF_STORE.setState({waiterFilter: 'Semua'})" class="px-2.5 py-1 rounded-lg ${state.waiterFilter === 'Semua' ? 'bg-[#0C2D3E] text-white' : 'text-slate-600'}">Semua</button>
              <button onclick="OTF_STORE.setState({waiterFilter: 'Baru'})" class="px-2.5 py-1 rounded-lg ${state.waiterFilter === 'Baru' ? 'bg-[#0C2D3E] text-white' : 'text-slate-600'}">Baru</button>
            </div>
          </div>

          <div class="space-y-2 overflow-y-auto max-h-[600px] pr-1">
            ${filtered.map(o => {
              const isSel = selected && o.id === selected.id;
              return `
                <button onclick="OTF_STORE.setState({selectedOrderId: '${o.id}'})" class="w-full text-left p-3 rounded-xl border transition ${isSel ? 'border-[#0C2D3E] bg-sky-50/60 shadow-sm' : 'border-slate-200 hover:bg-slate-50'}">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-extrabold text-slate-900">${o.shortCode} – ${o.location}</span>
                    ${this.statusBadge(o.status)}
                  </div>
                  <div class="flex items-center gap-1.5 mt-1">
                    ${this.modeBadge(o.mode)}
                    <span class="text-[10px] text-slate-500">${o.createdAt} WIB • ${o.customerName}</span>
                  </div>
                  <p class="text-[11px] text-slate-600 mt-1.5 truncate">${o.items.map(i => `${i.qty}x ${i.name}`).join(', ')}</p>
                  <div class="mt-2 flex items-center justify-between text-xs">
                    <span class="font-extrabold text-[#0C2D3E]">${store.formatRupiah(o.total)}</span>
                    <span class="text-[10px] font-semibold ${o.paymentVerified ? 'text-emerald-600' : 'text-amber-600'}">
                      ${o.paymentMethod} ${o.paymentVerified ? '• Lunas Otomatis' : '• Pending'}
                    </span>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Right Detail Pane -->
        <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          ${selected ? `
            <div class="space-y-4">
              <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <div class="flex items-center gap-2">
                    <h2 class="text-xl font-extrabold text-slate-900">${selected.shortCode} – ${selected.location}</h2>
                    ${this.modeBadge(selected.mode)}
                  </div>
                  <p class="text-xs text-slate-500 mt-1">
                    Masuk: ${selected.createdAt} WIB • Pelanggan: <strong>${selected.customerName}</strong> • Target Siap: <strong class="text-sky-700">${selected.targetTime}</strong>
                  </p>
                </div>
                ${this.statusBadge(selected.status)}
              </div>

              <!-- Detail Item -->
              <div>
                <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">Detail Item</h3>
                <div class="bg-slate-50 rounded-xl border border-slate-200 divide-y divide-slate-200">
                  ${selected.items.map(it => `
                    <div class="p-3 flex items-center justify-between gap-2">
                      <div>
                        <div class="text-xs font-extrabold text-slate-900">${it.qty}x ${it.name}</div>
                        <div class="text-[11px] text-slate-500">${it.detail || ''}</div>
                      </div>
                      <div class="text-xs font-extrabold text-slate-900">${store.formatRupiah(it.price * it.qty)}</div>
                    </div>
                  `).join('')}
                </div>
                ${selected.note ? `<div class="mt-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900"><strong>Catatan:</strong> ${selected.note}</div>` : ''}
              </div>

              <!-- Ringkasan Harga -->
              <div class="bg-slate-50 rounded-xl p-3.5 space-y-1 text-xs">
                <div class="flex justify-between text-slate-500"><span>Subtotal</span><span>${store.formatRupiah(selected.subtotal)}</span></div>
                <div class="flex justify-between text-slate-500"><span>PPN (10%)</span><span>${store.formatRupiah(selected.tax)}</span></div>
                <div class="flex justify-between text-sm font-extrabold text-[#0C2D3E] pt-1 border-t border-slate-200">
                  <span>Total</span><span>${store.formatRupiah(selected.total)}</span>
                </div>
              </div>

              <!-- Pembayaran (Auto-Verified QRIS vs Kasir Manual) -->
              <div>
                <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">Pembayaran</h3>
                <div class="p-3.5 rounded-xl border flex items-center justify-between ${selected.paymentVerified ? 'bg-emerald-50/70 border-emerald-200' : 'bg-amber-50/70 border-amber-200'}">
                  <div>
                    <div class="text-xs font-extrabold text-slate-900">${selected.paymentMethod} ${selected.paymentMethod === 'QRIS' ? '(Auto-Verified)' : ''}</div>
                    <div class="text-[11px] text-slate-600">${selected.paymentVerified ? 'Terverifikasi otomatis sistem — tidak perlu cek mutasi kasir' : 'Belum bayar di kasir'}</div>
                  </div>
                  ${selected.paymentVerified
                    ? `<span class="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold">LUNAS</span>`
                    : `<button onclick="OTF_STORE.verifyKasirPayment('${selected.id}')" class="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold">Konfirmasi Bayar</button>`
                  }
                </div>
              </div>
            </div>

            <!-- Tindakan (Lampiran 2 Page 2) -->
            <div class="pt-4 mt-4 border-t border-slate-100">
              <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">Tindakan Pelayan / Barista</h3>
              <div class="grid grid-cols-2 gap-2.5">
                <button onclick="OTF_STORE.updateOrderStatus('${selected.id}', 'PROSES')" class="py-2.5 px-3 rounded-xl bg-[#0C2D3E] hover:bg-[#14435B] text-white text-xs font-bold transition">
                  Terima & Proses Barista
                </button>
                <button onclick="OTF_STORE.updateOrderStatus('${selected.id}', 'SIAP_ANTAR')" class="py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition">
                  ${selected.mode === 'gate' ? 'Kirim Kurir ke Gerbang PLTU' : 'Siap Diambil / Diantar'}
                </button>
                <button onclick="OTF_STORE.updateOrderStatus('${selected.id}', 'SELESAI')" class="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
                  Tandai Selesai
                </button>
                <button onclick="OTF_STORE.updateOrderStatus('${selected.id}', 'BATAL')" class="py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition">
                  Batalkan Pesanan
                </button>
              </div>
            </div>
          ` : '<div class="text-center text-xs text-slate-400 py-10">Pilih pesanan di sebelah kiri</div>'}
        </div>
      </div>
    `;
  },

  renderPos(state) {
    const store = window.OTF_STORE;
    const categories = ['Semua', 'Kopi', 'Non Kopi', 'Makanan', 'Dessert'];
    const items = state.menuItems.filter(m => state.posCategory === 'Semua' || m.category === state.posCategory);
    const subtotal = state.posCart.reduce((s, c) => s + c.price * c.qty, 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax;

    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <!-- Menu Grid Kasir -->
        <div class="lg:col-span-8 space-y-3">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex gap-1.5 flex-wrap">
              ${categories.map(cat => `
                <button onclick="OTF_STORE.setState({posCategory: '${cat}'})" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${state.posCategory === cat ? 'bg-[#0C2D3E] text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}">
                  ${cat}
                </button>
              `).join('')}
            </div>
            <span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">● Kasir Aktif</span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            ${items.map(m => `
              <button onclick="OTF_STORE.addPosItem('${m.id}')" ${!m.available ? 'disabled' : ''} class="text-left bg-white rounded-2xl border border-slate-200 p-3 shadow-sm hover:border-sky-400 transition disabled:opacity-50">
                <div class="h-20 rounded-xl bg-gradient-to-br ${m.gradient} flex items-center justify-center relative">
                  ${window.OTF_ICONS.renderProductGraphic(m.iconType, 'w-12 h-12')}
                  ${m.stock !== null ? `<span class="absolute bottom-1 right-1.5 px-1.5 py-0.5 rounded bg-black/60 text-white text-[9px] font-bold">Sisa ${m.stock}</span>` : ''}
                </div>
                <div class="text-xs font-extrabold text-slate-900 mt-2 truncate">${m.name}</div>
                <div class="text-xs font-bold text-sky-700 mt-0.5">${store.formatRupiah(m.price)}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Struk Kasir -->
        <div class="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between">
          <div class="space-y-3">
            <div class="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <h3 class="text-sm font-extrabold text-slate-900">Struk Kasir</h3>
              <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-bold">#0${state.nextShortSeq}</span>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <input type="text" value="${state.posCustomerName}" oninput="OTF_STORE.setState({posCustomerName: this.value})" placeholder="Nama pelanggan..." class="text-xs bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 focus:outline-none" />
              <select onchange="OTF_STORE.setState({posTable: this.value})" class="text-xs bg-slate-50 border border-slate-200 rounded-xl px-2 py-1.5">
                ${['Meja 1', 'Meja 2', 'Meja 3', 'Meja 5', 'Meja 7 (Outdoor)', 'Takeaway'].map(t => `<option ${state.posTable === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
            </div>
            <div class="divide-y divide-slate-100 max-h-[280px] overflow-y-auto">
              ${state.posCart.length === 0 ? '<p class="text-xs text-slate-400 py-6 text-center">Klik menu untuk menambahkan item</p>' : state.posCart.map(c => `
                <div class="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <div class="text-xs font-bold text-slate-900">${c.name}</div>
                    <div class="text-[11px] text-slate-500">${store.formatRupiah(c.price)}</div>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <button onclick="OTF_STORE.updatePosQty('${c.id}', -1)" class="w-6 h-6 rounded bg-slate-100 text-xs font-bold">-</button>
                    <span class="text-xs font-bold w-4 text-center">${c.qty}</span>
                    <button onclick="OTF_STORE.updatePosQty('${c.id}', 1)" class="w-6 h-6 rounded bg-[#0C2D3E] text-white text-xs font-bold">+</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="pt-3 border-t border-slate-100 space-y-2.5">
            <div class="space-y-1 text-xs">
              <div class="flex justify-between text-slate-500"><span>Subtotal</span><span>${store.formatRupiah(subtotal)}</span></div>
              <div class="flex justify-between text-slate-500"><span>PPN 10%</span><span>${store.formatRupiah(tax)}</span></div>
              <div class="flex justify-between text-sm font-extrabold text-[#0C2D3E]"><span>Total</span><span>${store.formatRupiah(total)}</span></div>
            </div>
            <div class="grid grid-cols-3 gap-1.5">
              ${['Tunai', 'Debit', 'QRIS'].map(pm => `
                <button onclick="OTF_STORE.setState({posPayment: '${pm}'})" class="py-1.5 rounded-xl border text-xs font-bold ${state.posPayment === pm ? 'bg-[#0C2D3E] text-white border-[#0C2D3E]' : 'border-slate-200 text-slate-600'}">${pm}</button>
              `).join('')}
            </div>
            <button onclick="OTF_STORE.submitPosOrder()" class="w-full py-2.5 rounded-xl bg-[#0C2D3E] hover:bg-[#14435B] text-white text-xs font-extrabold transition">
              Proses Pembayaran
            </button>
            <button onclick="OTF_STORE.setState({posCart: []})" class="w-full text-center text-[11px] font-semibold text-rose-600 hover:underline">
              Hapus Semua
            </button>
          </div>
        </div>
      </div>
    `;
  },

  renderBoard(state, sla) {
    return `
      <div class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${state.orders.slice(0, 6).map(o => `
            <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="flex items-center gap-2">
                    <h3 class="text-sm font-extrabold text-slate-900">${o.shortCode} – ${o.location}</h3>
                    ${this.modeBadge(o.mode)}
                  </div>
                  <p class="text-xs text-slate-500 mt-0.5">${o.items.map(i => `${i.qty}x ${i.name}`).join(', ')}</p>
                  <p class="text-[11px] text-sky-700 font-semibold mt-0.5">Pelanggan: ${o.customerName} • Target: ${o.targetTime}</p>
                </div>
                ${this.statusBadge(o.status)}
              </div>
              <div class="grid grid-cols-4 gap-2 pt-1">
                <button onclick="OTF_STORE.updateOrderStatus('${o.id}', 'BARU')" class="py-2 rounded-xl text-xs font-bold transition ${o.status === 'BARU' ? 'bg-amber-500 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}">Terima</button>
                <button onclick="OTF_STORE.updateOrderStatus('${o.id}', 'PROSES')" class="py-2 rounded-xl text-xs font-bold transition ${o.status === 'PROSES' ? 'bg-sky-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}">Proses</button>
                <button onclick="OTF_STORE.updateOrderStatus('${o.id}', 'SIAP_ANTAR')" class="py-2 rounded-xl text-xs font-bold transition ${o.status === 'SIAP_ANTAR' ? 'bg-indigo-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}">${o.mode === 'gate' ? 'Gerbang' : 'Siap Antar'}</button>
                <button onclick="OTF_STORE.updateOrderStatus('${o.id}', 'SELESAI')" class="py-2 rounded-xl text-xs font-bold transition ${o.status === 'SELESAI' ? 'bg-emerald-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}">Selesai</button>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Bottom KPI Bar (Lampiran 2 Page 2) -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 text-center">
            <div class="text-2xl font-black text-slate-900">${sla.totalOrders}</div>
            <div class="text-xs text-slate-500 mt-0.5">Total Pesanan</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4 text-center">
            <div class="text-2xl font-black text-amber-500">${sla.baruCount}</div>
            <div class="text-xs text-slate-500 mt-0.5">Baru Masuk</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4 text-center">
            <div class="text-2xl font-black text-sky-600">${sla.prosesCount + sla.siapCount}</div>
            <div class="text-xs text-slate-500 mt-0.5">Diproses / Antar</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4 text-center">
            <div class="text-2xl font-black text-emerald-600">${sla.selesaiCount}</div>
            <div class="text-xs text-slate-500 mt-0.5">Selesai</div>
          </div>
        </div>
      </div>
    `;
  }
};

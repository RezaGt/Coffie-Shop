// Controller utama untuk berpindah antar 3 tampilan (Customer, Pelayan, Manager Pengawas)
(function () {
  function renderTopBar(state) {
    const store = window.OTF_STORE;
    const sla = store.getSlaMetrics();
    const roles = [
      { id: 'customer', label: 'Tampilan Customer', sub: 'Mobile Pre-Order & ETA', icon: 'smartphone' },
      { id: 'pelayan', label: 'Tampilan Pelayan', sub: 'Pesanan, Kasir & Barista', icon: 'concierge-bell', badge: sla.baruCount },
      { id: 'manager', label: 'Manager Pengawas', sub: 'SLA <= 5 mnt, Menu & Analitik', icon: 'shield-check' }
    ];

    return `
      <div class="sticky top-0 z-40 bg-[#071D28] text-white border-b border-white/10 shadow-md">
        <div class="max-w-[1440px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <!-- Brand Identity -->
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-[#071D28] flex items-center justify-center font-black text-sm shadow">OTF</div>
            <div>
              <div class="text-xs sm:text-sm font-extrabold tracking-tight flex items-center gap-2">
                <span>On The Flow (OTF) Coffee Shop</span>
                <span class="hidden sm:inline-block text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-bold">
                  NSM: ${sla.avgWaitCurrent} mnt (&le; 5 mnt)
                </span>
              </div>
              <div class="text-[10px] text-sky-300">Prototipe UI/UX Interaktif • PLTU Adipala</div>
            </div>
          </div>

          <!-- 3-Role Switcher -->
          <div class="flex items-center bg-white/10 p-1 rounded-2xl gap-1 overflow-x-auto">
            ${roles.map(r => {
              const active = state.activeRole === r.id;
              return `
                <button onclick="OTF_STORE.setState({activeRole: '${r.id}'})" class="relative flex items-center gap-2 px-3 py-1.5 rounded-xl text-left transition shrink-0 ${active ? 'bg-white text-[#0C2D3E] shadow' : 'text-slate-200 hover:bg-white/10'}">
                  <i data-lucide="${r.icon}" class="w-4 h-4 ${active ? 'text-[#0C2D3E]' : 'text-amber-300'}"></i>
                  <div>
                    <div class="text-xs font-extrabold leading-none">${r.label}</div>
                    <div class="text-[9px] ${active ? 'text-slate-500' : 'text-slate-300'} hidden md:block mt-0.5">${r.sub}</div>
                  </div>
                  ${r.badge > 0 ? `<span class="ml-0.5 px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-extrabold">${r.badge}</span>` : ''}
                </button>
              `;
            }).join('')}
          </div>

          <!-- Context Simulator (Waktu & Cuaca Pesisir Adipala) -->
          <div class="flex items-center gap-2">
            <select onchange="OTF_STORE.setState({contextKey: this.value})" title="Simulasi Konteks Jam & Cuaca" class="text-[11px] font-bold bg-white/10 hover:bg-white/15 text-white border border-white/15 rounded-xl px-2.5 py-1.5 focus:outline-none">
              ${Object.values(window.OTF_DATA.contextPresets).map(c => `
                <option class="text-slate-900" value="${c.id}" ${state.contextKey === c.id ? 'selected' : ''}>${c.label}</option>
              `).join('')}
            </select>
            <button onclick="OTF_STORE.resetDemo()" title="Reset Demo" class="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 transition">
              <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderApp() {
    const state = window.OTF_STORE.getState();
    const scrollEl = document.getElementById('customer-scroll');
    const prevScroll = scrollEl ? scrollEl.scrollTop : 0;

    // Preserve active input focus if typing
    const activeEl = document.activeElement;
    const activeId = activeEl && activeEl.tagName === 'INPUT' ? activeEl.getAttribute('placeholder') : null;
    const selStart = activeEl && activeEl.selectionStart;

    let bodyHtml = '';
    if (state.activeRole === 'customer') {
      bodyHtml = window.OTF_CUSTOMER.render(state);
    } else if (state.activeRole === 'pelayan') {
      bodyHtml = window.OTF_WAITER.render(state);
    } else {
      bodyHtml = window.OTF_MANAGER.render(state);
    }

    const root = document.getElementById('app-root');
    root.innerHTML = renderTopBar(state) + `<main>${bodyHtml}</main>`;

    if (window.lucide) {
      window.lucide.createIcons();
    }

    const newScrollEl = document.getElementById('customer-scroll');
    if (newScrollEl && prevScroll) {
      newScrollEl.scrollTop = prevScroll;
    }

    if (activeId) {
      const target = root.querySelector(`input[placeholder="${activeId}"]`);
      if (target) {
        target.focus();
        if (typeof selStart === 'number') target.setSelectionRange(selStart, selStart);
      }
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    window.OTF_STORE.subscribe(renderApp);
    renderApp();
  });
})();

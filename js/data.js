// Data awal & katalog On The Flow (OTF) Coffee Shop — PLTU Adipala
window.OTF_DATA = {
  contextPresets: {
    peak: {
      id: 'peak',
      label: 'Jam Sibuk Pagi (07:40 WIB)',
      time: '07:40 WIB',
      weather: 'Cerah 29°C Adipala',
      recommendedTemp: 'Iced',
      isPeakHour: true,
      basePrepMin: 1.5,
      perCupMin: 0.75,
      gateDeliveryMin: 2
    },
    normal: {
      id: 'normal',
      label: 'Jam Normal (10:15 WIB)',
      time: '10:15 WIB',
      weather: 'Cerah Berawan 31°C Adipala',
      recommendedTemp: 'Iced',
      isPeakHour: false,
      basePrepMin: 1.0,
      perCupMin: 0.5,
      gateDeliveryMin: 2
    },
    rainy: {
      id: 'rainy',
      label: 'Sore Hujan Pesisir (16:20 WIB)',
      time: '16:20 WIB',
      weather: 'Hujan Ringan 25°C Adipala',
      recommendedTemp: 'Hot',
      isPeakHour: false,
      basePrepMin: 1.0,
      perCupMin: 0.6,
      gateDeliveryMin: 3
    }
  },

  orderModes: [
    {
      id: 'takeaway',
      title: 'Takeaway Kilat',
      subtitle: 'Ambil di Konter Cepat tanpa antre kasir',
      locationLabel: 'Konter Ambil Cepat',
      badge: 'Target <= 5 mnt',
      extraMinutes: 0,
      icon: 'zap'
    },
    {
      id: 'dinein',
      title: 'Dine-In (QR Meja)',
      subtitle: 'Indoor AC / Outdoor Smoking + notif digital',
      locationLabel: 'Meja No. 7 (Outdoor)',
      badge: 'Antar ke Meja',
      extraMinutes: 0,
      icon: 'armchair'
    },
    {
      id: 'gate',
      title: 'Delivery Gerbang PLTU',
      subtitle: 'Sinkronisasi kurir internal ke Pos Gerbang Utama',
      locationLabel: 'Pos Gerbang Utama PLTU',
      badge: 'Khusus Ojol / Tamu',
      extraMinutes: 2,
      icon: 'bike'
    }
  ],

  smartBundles: [
    {
      id: 'bundle-sarapan',
      name: 'Paket Sarapan Kilat',
      itemsSummary: '1x Kopi Susu Gula Aren + 1x Butter Croissant',
      normalPrice: 36000,
      price: 31000,
      savings: 5000,
      liftRatio: '2,38x',
      receiptShare: '24,5% struk',
      tag: 'Paling Sering Dibeli Pagi',
      components: [
        { menuId: 'kopi-susu-gula-aren', qty: 1 },
        { menuId: 'butter-croissant', qty: 1 }
      ],
      hasTempOption: true,
      hasSugarOption: true,
      personaHint: 'Ideal untuk Takeaway Kilat'
    },
    {
      id: 'bundle-berdua',
      name: 'Paket Beli Berdua',
      itemsSummary: '2x Kopi Susu Gula Aren (Hemat Diskusi)',
      normalPrice: 36000,
      price: 34000,
      savings: 2000,
      liftRatio: '2,12x',
      receiptShare: '21,0% struk',
      tag: 'Favorit Tim Diskusi',
      components: [
        { menuId: 'kopi-susu-gula-aren', qty: 2 }
      ],
      hasTempOption: true,
      hasSugarOption: true,
      personaHint: 'Ideal untuk Meja Diskusi'
    }
  ],

  menuItems: [
    {
      id: 'kopi-susu-gula-aren',
      name: 'Kopi Susu Gula Aren',
      category: 'Kopi',
      subtitle: 'Espresso + Aren + Fresh Milk',
      price: 18000,
      available: true,
      stock: null,
      sold: 64,
      bestSeller: true,
      isHotBadge: false,
      isBeverage: true,
      gradient: 'from-amber-800 via-amber-700 to-amber-900',
      iconType: 'cup-iced'
    },
    {
      id: 'caramel-macchiato',
      name: 'Caramel Macchiato',
      category: 'Kopi',
      subtitle: 'Espresso + Caramel',
      price: 28000,
      available: true,
      stock: null,
      sold: 48,
      bestSeller: true,
      isHotBadge: true,
      isBeverage: true,
      gradient: 'from-orange-400 via-amber-400 to-yellow-300',
      iconType: 'cup-hot'
    },
    {
      id: 'espresso',
      name: 'Espresso',
      category: 'Kopi',
      subtitle: 'Single shot Arabica',
      price: 18000,
      available: true,
      stock: null,
      sold: 12,
      bestSeller: false,
      isHotBadge: false,
      isBeverage: true,
      gradient: 'from-stone-700 via-stone-600 to-stone-500',
      iconType: 'espresso'
    },
    {
      id: 'cappuccino',
      name: 'Cappuccino',
      category: 'Kopi',
      subtitle: 'Espresso + Foam',
      price: 25000,
      available: true,
      stock: null,
      sold: 21,
      bestSeller: false,
      isHotBadge: false,
      isBeverage: true,
      gradient: 'from-amber-200 via-orange-200 to-amber-300',
      iconType: 'cup-hot'
    },
    {
      id: 'americano',
      name: 'Americano',
      category: 'Kopi',
      subtitle: 'Espresso + Water',
      price: 20000,
      available: true,
      stock: null,
      sold: 26,
      bestSeller: false,
      isHotBadge: false,
      isBeverage: true,
      gradient: 'from-sky-900 via-slate-800 to-sky-950',
      iconType: 'cup-iced'
    },
    {
      id: 'cold-brew',
      name: 'Cold Brew',
      category: 'Kopi',
      subtitle: 'Slow Steeped 18h',
      price: 30000,
      available: true,
      stock: null,
      sold: 15,
      bestSeller: false,
      isHotBadge: false,
      isBeverage: true,
      gradient: 'from-blue-950 via-blue-900 to-indigo-900',
      iconType: 'bottle'
    },
    {
      id: 'latte',
      name: 'Latte',
      category: 'Kopi',
      subtitle: 'Espresso + Milk',
      price: 25000,
      available: true,
      stock: null,
      sold: 18,
      bestSeller: false,
      isHotBadge: false,
      isBeverage: true,
      gradient: 'from-amber-100 via-stone-200 to-amber-200',
      iconType: 'cup-hot'
    },
    {
      id: 'matcha-latte',
      name: 'Matcha Latte',
      category: 'Non Kopi',
      subtitle: 'Matcha + Fresh Milk',
      price: 26000,
      available: true,
      stock: null,
      sold: 34,
      bestSeller: true,
      isHotBadge: false,
      isBeverage: true,
      gradient: 'from-emerald-400 via-green-400 to-teal-300',
      iconType: 'cup-iced'
    },
    {
      id: 'chocolate',
      name: 'Chocolate',
      category: 'Non Kopi',
      subtitle: 'Belgian Cocoa + Milk',
      price: 24000,
      available: true,
      stock: null,
      sold: 19,
      bestSeller: false,
      isHotBadge: false,
      isBeverage: true,
      gradient: 'from-amber-900 via-orange-950 to-stone-800',
      iconType: 'cup-hot'
    },
    {
      id: 'taro-latte',
      name: 'Taro Latte',
      category: 'Non Kopi',
      subtitle: 'Sweet Taro + Milk',
      price: 26000,
      available: true,
      stock: null,
      sold: 16,
      bestSeller: false,
      isHotBadge: false,
      isBeverage: true,
      gradient: 'from-purple-400 via-violet-400 to-fuchsia-300',
      iconType: 'cup-iced'
    },
    {
      id: 'butter-croissant',
      name: 'Butter Croissant',
      category: 'Makanan',
      subtitle: 'Freshly baked flaky pastry',
      price: 18000,
      available: true,
      stock: 6,
      sold: 38,
      bestSeller: false,
      isHotBadge: true,
      isBeverage: false,
      gradient: 'from-amber-400 via-yellow-400 to-orange-300',
      iconType: 'croissant'
    },
    {
      id: 'sandwich-tuna',
      name: 'Sandwich Tuna',
      category: 'Makanan',
      subtitle: 'Whole wheat + Tuna Mayo',
      price: 22000,
      available: true,
      stock: 8,
      sold: 14,
      bestSeller: false,
      isHotBadge: false,
      isBeverage: false,
      gradient: 'from-lime-300 via-emerald-200 to-amber-200',
      iconType: 'sandwich'
    },
    {
      id: 'french-fries',
      name: 'French Fries',
      category: 'Makanan',
      subtitle: 'Crispy shoestring + Sauce',
      price: 15000,
      available: true,
      stock: 14,
      sold: 22,
      bestSeller: false,
      isHotBadge: false,
      isBeverage: false,
      gradient: 'from-yellow-400 via-amber-300 to-orange-300',
      iconType: 'fries'
    },
    {
      id: 'cheesecake',
      name: 'Cheesecake',
      category: 'Dessert',
      subtitle: 'Burnt Basque slice',
      price: 26000,
      available: false,
      stock: 0,
      sold: 9,
      bestSeller: false,
      isHotBadge: false,
      isBeverage: false,
      gradient: 'from-rose-200 via-amber-100 to-orange-200',
      iconType: 'cake'
    }
  ],

  racikanSpesial: [
    { id: 'racikan-signature', name: 'Signature Blend', price: 32000, subtitle: 'House Arabica + Vanilla' },
    { id: 'racikan-original', name: 'Original Mix', price: 28000, subtitle: 'Balanced Espresso + Milk' },
    { id: 'racikan-secret', name: 'Secret Recipe', price: 35000, subtitle: 'Cold Foam + Sea Salt' },
    { id: 'racikan-summer', name: 'Summer Mix', price: 30000, subtitle: 'Citrus Espresso Tonic' },
    { id: 'racikan-tropical', name: 'Tropical Mix', price: 27000, subtitle: 'Coconut Cold Brew' },
    { id: 'racikan-classic', name: 'Classic Mix', price: 29000, subtitle: 'Dark Roast Mocha' }
  ],

  promos: [
    {
      id: 'promo-1',
      title: 'Buy 2 Get 1 FREE!',
      subtitle: 'Berlaku untuk semua varian Latte',
      priceText: 'Rp 35.000',
      strikePriceText: 'Rp 52.500',
      type: 'Bundle',
      validPeriod: '1 Nov – 30 Nov 2026',
      active: true,
      showOnHome: true,
      theme: 'navy',
      badge: 'PROMO'
    },
    {
      id: 'promo-2',
      title: 'Diskon 20% Snack',
      subtitle: 'Setiap Sabtu & Minggu',
      priceText: 'Hemat 20%',
      strikePriceText: '',
      type: 'Diskon %',
      validPeriod: 'Setiap Sabtu & Minggu',
      active: true,
      showOnHome: true,
      theme: 'amber',
      badge: 'WEEKEND'
    },
    {
      id: 'promo-3',
      title: 'Hari Kemerdekaan',
      subtitle: 'Promo spesial minuman merah putih',
      priceText: 'Rp 17.000',
      strikePriceText: 'Rp 25.000',
      type: 'Event',
      validPeriod: '17 Agt 2026',
      active: false,
      showOnHome: false,
      theme: 'slate',
      badge: 'EVENT'
    }
  ],

  initialOrders: [
    {
      id: 'OTF-084',
      shortCode: '#024',
      customerName: 'Dimas (Eng. PLTU)',
      mode: 'takeaway',
      location: 'Konter Ambil Cepat',
      status: 'BARU', // BARU | PROSES | SIAP_ANTAR | SELESAI | BATAL
      paymentMethod: 'QRIS',
      paymentVerified: true, // Auto-Verified QRIS
      createdAt: '07:38',
      minutesAgo: 1,
      etaMinutes: 4,
      targetTime: '07:42 WIB',
      note: 'Ambil cepat sebelum briefing pagi',
      items: [
        {
          id: 'bundle-sarapan',
          name: 'Paket Sarapan Kilat',
          detail: 'Kopi Susu Gula Aren (Iced, Less Sugar) + Butter Croissant',
          qty: 1,
          price: 31000,
          cupCount: 1
        }
      ],
      subtotal: 31000,
      tax: 0,
      total: 31000
    },
    {
      id: 'OTF-083',
      shortCode: '#023',
      customerName: 'Nadia (Tim Diskusi)',
      mode: 'dinein',
      location: 'Meja 7 (Outdoor Smoking)',
      status: 'PROSES',
      paymentMethod: 'QRIS',
      paymentVerified: true,
      createdAt: '07:35',
      minutesAgo: 4,
      etaMinutes: 3,
      targetTime: '07:41 WIB',
      note: 'Jangan panggil suara, kirim notif layar',
      items: [
        {
          id: 'bundle-berdua',
          name: 'Paket Beli Berdua',
          detail: '2x Kopi Susu Gula Aren (Iced, Normal Sugar)',
          qty: 1,
          price: 34000,
          cupCount: 2
        },
        {
          id: 'sandwich-tuna',
          name: 'Sandwich Tuna',
          detail: 'Potong jadi 2 bagian',
          qty: 1,
          price: 22000,
          cupCount: 0
        }
      ],
      subtotal: 56000,
      tax: 5600,
      total: 61600
    },
    {
      id: 'OTF-082',
      shortCode: '#022',
      customerName: 'Hendra (Ojol GrabFood)',
      mode: 'gate',
      location: 'Pos Gerbang Utama PLTU',
      status: 'SIAP_ANTAR',
      paymentMethod: 'QRIS',
      paymentVerified: true,
      createdAt: '07:33',
      minutesAgo: 6,
      etaMinutes: 2,
      targetTime: '07:40 WIB',
      note: 'Driver Hendra nunggu di Pos Security 1',
      items: [
        {
          id: 'caramel-macchiato',
          name: 'Caramel Macchiato',
          detail: 'Hot, Less Sugar',
          qty: 1,
          price: 28000,
          cupCount: 1
        },
        {
          id: 'butter-croissant',
          name: 'Butter Croissant',
          detail: 'Hangatkan sebentar',
          qty: 1,
          price: 18000,
          cupCount: 0
        }
      ],
      subtotal: 46000,
      tax: 4600,
      total: 50600
    },
    {
      id: 'OTF-081',
      shortCode: '#021',
      customerName: 'Raka (Meja 3)',
      mode: 'dinein',
      location: 'Meja 3 (Indoor AC)',
      status: 'PROSES',
      paymentMethod: 'Kasir',
      paymentVerified: false,
      createdAt: '07:31',
      minutesAgo: 8,
      etaMinutes: 3,
      targetTime: '07:41 WIB',
      note: '',
      items: [
        { id: 'matcha-latte', name: 'Matcha Latte', detail: 'Iced, Normal Sugar', qty: 1, price: 26000, cupCount: 1 },
        { id: 'americano', name: 'Americano', detail: 'Iced, No Sugar', qty: 1, price: 20000, cupCount: 1 },
        { id: 'french-fries', name: 'French Fries', detail: 'Saos sambal terpisah', qty: 1, price: 15000, cupCount: 0 }
      ],
      subtotal: 61000,
      tax: 6100,
      total: 67100
    },
    {
      id: 'OTF-080',
      shortCode: '#020',
      customerName: 'Budi (Meja 1)',
      mode: 'dinein',
      location: 'Meja 1 (Indoor AC)',
      status: 'SELESAI',
      paymentMethod: 'QRIS',
      paymentVerified: true,
      createdAt: '07:22',
      minutesAgo: 17,
      etaMinutes: 0,
      targetTime: '07:26 WIB',
      note: '',
      items: [
        { id: 'cold-brew', name: 'Cold Brew', detail: 'Botol 250ml', qty: 1, price: 30000, cupCount: 1 }
      ],
      subtotal: 30000,
      tax: 3000,
      total: 33000
    }
  ]
};

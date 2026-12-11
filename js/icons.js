// Helper ilustrasi visual menu & icon badge (sesuai tema Lampiran 2)
window.OTF_ICONS = {
  renderProductGraphic(iconType, sizeClass = 'w-12 h-12') {
    const graphics = {
      'cup-hot': `
        <svg viewBox="0 0 64 64" class="${sizeClass} drop-shadow-sm" fill="none">
          <ellipse cx="32" cy="52" rx="16" ry="4" fill="rgba(0,0,0,0.12)"/>
          <path d="M18 24h24l-3 22c-.4 3-2.9 5-5.9 5h-6.2c-3 0-5.5-2-5.9-5L18 24z" fill="#FFFFFF"/>
          <path d="M20 26h20l-2 15H22l-2-15z" fill="#C28858" opacity="0.25"/>
          <path d="M42 28h4a4 4 0 0 1 0 8h-4.8" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M25 17c0-3 3-4 3-7M33 17c0-3 3-4 3-7" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>
        </svg>`,
      'cup-iced': `
        <svg viewBox="0 0 64 64" class="${sizeClass} drop-shadow-sm" fill="none">
          <ellipse cx="32" cy="53" rx="14" ry="3.5" fill="rgba(0,0,0,0.14)"/>
          <path d="M21 20h22l-2.5 29c-.2 2.2-2 4-4.2 4h-8.6c-2.2 0-4-1.8-4.2-4L21 20z" fill="#FFFFFF" fill-opacity="0.92"/>
          <path d="M23 29h18l-1.8 18c-.1 1.4-1.3 2.5-2.7 2.5h-9c-1.4 0-2.6-1.1-2.7-2.5L23 29z" fill="#8B5E3C" fill-opacity="0.35"/>
          <rect x="25" y="23" width="6" height="6" rx="1.5" transform="rotate(-12 25 23)" fill="#E0F2FE"/>
          <rect x="33" y="24" width="6" height="6" rx="1.5" transform="rotate(14 33 24)" fill="#E0F2FE"/>
          <path d="M35 10l-3 18" stroke="#0C2D3E" stroke-width="3" stroke-linecap="round"/>
        </svg>`,
      'espresso': `
        <svg viewBox="0 0 64 64" class="${sizeClass} drop-shadow-sm" fill="none">
          <ellipse cx="32" cy="49" rx="18" ry="4" fill="#FFFFFF" fill-opacity="0.4"/>
          <path d="M20 28h22l-2.5 15c-.4 2.5-2.6 4.5-5.1 4.5h-6.8c-2.5 0-4.7-2-5.1-4.5L20 28z" fill="#FFFFFF"/>
          <ellipse cx="31" cy="28" rx="11" ry="3" fill="#5C3A21"/>
          <path d="M42 31h3.5a3.5 3.5 0 0 1 0 7H41" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        </svg>`,
      'bottle': `
        <svg viewBox="0 0 64 64" class="${sizeClass} drop-shadow-sm" fill="none">
          <rect x="26" y="10" width="12" height="6" rx="2" fill="#E2E8F0"/>
          <path d="M26 16h12l4 10v24a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V26l4-10z" fill="#FFFFFF" fill-opacity="0.92"/>
          <rect x="24" y="30" width="16" height="16" rx="2" fill="#0C2D3E" fill-opacity="0.85"/>
          <text x="32" y="40" text-anchor="middle" fill="#FFFFFF" font-size="6.5" font-weight="bold">OTF</text>
        </svg>`,
      'croissant': `
        <svg viewBox="0 0 64 64" class="${sizeClass} drop-shadow-sm" fill="none">
          <ellipse cx="32" cy="48" rx="18" ry="4" fill="rgba(0,0,0,0.12)"/>
          <path d="M12 37c2-9 10-16 20-16s18 7 20 16c-5 4-12 5-20 5s-15-1-20-5z" fill="#FDE68A"/>
          <path d="M22 22c3 4 4 12 2 19M42 22c-3 4-4 12-2 19M32 21v21" stroke="#B45309" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`,
      'sandwich': `
        <svg viewBox="0 0 64 64" class="${sizeClass} drop-shadow-sm" fill="none">
          <path d="M14 38l18-16 18 16v8H14v-8z" fill="#FEF3C7"/>
          <path d="M14 38l18-16 18 16H14z" fill="#FDE68A"/>
          <path d="M14 38h36" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M16 42h32" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`,
      'fries': `
        <svg viewBox="0 0 64 64" class="${sizeClass} drop-shadow-sm" fill="none">
          <rect x="20" y="14" width="4" height="18" rx="1.5" fill="#FACC15"/>
          <rect x="26" y="11" width="4" height="21" rx="1.5" fill="#FDE047"/>
          <rect x="32" y="13" width="4" height="19" rx="1.5" fill="#FACC15"/>
          <rect x="38" y="15" width="4" height="17" rx="1.5" fill="#EAB308"/>
          <path d="M17 28h30l-4 22H21l-4-22z" fill="#DC2626"/>
          <circle cx="32" cy="39" r="4" fill="#FEF08A"/>
        </svg>`,
      'cake': `
        <svg viewBox="0 0 64 64" class="${sizeClass} drop-shadow-sm" fill="none">
          <path d="M14 34l22-12 14 12v14H14V34z" fill="#FFFBEB"/>
          <path d="M14 34l22-12 14 12H14z" fill="#F59E0B" fill-opacity="0.75"/>
          <circle cx="34" cy="24" r="3.5" fill="#E11D48"/>
        </svg>`
    };
    return graphics[iconType] || graphics['cup-hot'];
  }
};

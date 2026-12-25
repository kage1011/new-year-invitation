/**
 * svg-assets.ts — Bộ SVG tự vẽ (không dùng ảnh ngoài) và icon UI Lucide-style
 */
export const ICONS = {
    train: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 18-2 3"/><path d="m16 18 2 3"/><circle cx="8.5" cy="14.5" r="1"/><circle cx="15.5" cy="14.5" r="1"/></svg>`,
    chevronLeft: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
    chevronRight: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    arrowRight: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    calendar: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M12 14v4"/><path d="M10 16h4"/></svg>`,
    clock: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    mapPin: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    car: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 16h14l-1.5-6a2 2 0 0 0-2-1.5h-7a2 2 0 0 0-2 1.5L5 16Z"/><path d="M3 16h18v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3Z"/><circle cx="7.5" cy="13" r=".8"/><circle cx="16.5" cy="13" r=".8"/></svg>`,
    ticket: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 6 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-6Z"/><path d="M13 7v2"/><path d="M13 15v2"/><path d="M13 11v2"/></svg>`,
    sparkles: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    music: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    musicOff: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="m3 3 18 18"/></svg>`,
    link: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1.1"/></svg>`,
    copy: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    search: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    gift: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 1 1 0-5C10.5 3 12 8 12 8s1.5-5 4.5-5a2.5 2.5 0 1 1 0 5"/></svg>`,
    shirt: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"/></svg>`,
    settings: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
    mail: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    externalLink: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    utensils: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7a3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V2"/><path d="M6 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
    camera: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/></svg>`,
    image: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>`,
    users: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    plus: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`,
    trash: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>`,
    edit: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    download: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>`,
    upload: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/></svg>`,
    refresh: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M8 16H3v5"/></svg>`,
    lock: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
    save: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/></svg>`,
    eye: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    compass: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    info: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`
};
export function renderLocomotiveSvg() {
    return `
  <svg class="locomotive-svg" viewBox="0 0 560 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minh họa đầu tàu Chuyến tàu Tất Niên 2026 hướng về 2027">
    <defs>
      <linearGradient id="locoBody" x1="120" y1="60" x2="430" y2="170" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF6B42"/>
        <stop offset="55%" stop-color="#E64628"/>
        <stop offset="100%" stop-color="#B82C1D"/>
      </linearGradient>
      <linearGradient id="locoCab" x1="90" y1="42" x2="210" y2="165" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#273262"/>
        <stop offset="100%" stop-color="#141A38"/>
      </linearGradient>
      <linearGradient id="headlightBeam" x1="455" y1="118" x2="560" y2="118" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFD166" stop-opacity="0.58"/>
        <stop offset="100%" stop-color="#FFD166" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#FFE69A"/>
        <stop offset="50%" stop-color="#FFD166"/>
        <stop offset="100%" stop-color="#F4A236"/>
      </linearGradient>
      <linearGradient id="windowGlow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFF5C8"/>
        <stop offset="100%" stop-color="#FFD166"/>
      </linearGradient>
      <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FF8C42" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#FF5A36" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <polygon points="452,102 560,64 560,172 452,132" fill="url(#headlightBeam)" />

    <g class="svg-smoke-group" opacity="0.72">
      <circle class="smoke-puff puff-1" cx="378" cy="48" r="14" fill="#FFF8EC" fill-opacity="0.24"/>
      <circle class="smoke-puff puff-2" cx="348" cy="34" r="19" fill="#FFD166" fill-opacity="0.16"/>
      <circle class="smoke-puff puff-3" cx="308" cy="24" r="24" fill="#FFF8EC" fill-opacity="0.13"/>
    </g>

    <g transform="translate(468, 70)">
      <g class="svg-lantern">
        <circle cx="0" cy="24" r="20" fill="url(#lanternGlow)"/>
        <line x1="0" y1="0" x2="0" y2="12" stroke="#FFD166" stroke-width="2"/>
        <ellipse cx="0" cy="24" rx="10" ry="12" fill="#FF5A36" stroke="#FFD166" stroke-width="1.6"/>
        <line x1="-10" y1="24" x2="10" y2="24" stroke="#FFD166" stroke-opacity="0.7" stroke-width="1.2"/>
        <rect x="-4" y="11" width="8" height="3" rx="1" fill="#FFD166"/>
        <rect x="-4" y="35" width="8" height="3" rx="1" fill="#FFD166"/>
        <line x1="0" y1="38" x2="0" y2="48" stroke="#FFD166" stroke-width="1.8"/>
      </g>
    </g>

    <rect x="46" y="148" width="44" height="10" rx="4" fill="#2A3566" stroke="#FFD166" stroke-opacity="0.45" stroke-width="1.5"/>
    <circle cx="44" cy="153" r="6" fill="#FFD166"/>

    <rect x="86" y="54" width="128" height="108" rx="14" fill="url(#locoCab)" stroke="#FFD166" stroke-opacity="0.6" stroke-width="2"/>
    <path d="M74 56C74 46 82 38 92 38H206C216 38 224 46 224 56V62H74V56Z" fill="#FF5A36"/>
    <rect x="76" y="58" width="146" height="5" rx="2.5" fill="url(#goldTrim)"/>

    <rect x="104" y="76" width="42" height="38" rx="8" fill="url(#windowGlow)"/>
    <rect x="156" y="76" width="42" height="38" rx="8" fill="url(#windowGlow)"/>
    <path d="M104 94H146" stroke="#182042" stroke-opacity="0.2" stroke-width="2"/>
    <path d="M156 94H198" stroke="#182042" stroke-opacity="0.2" stroke-width="2"/>
    <text x="150" y="141" text-anchor="middle" fill="#FFF8EC" font-family="Be Vietnam Pro, sans-serif" font-size="14" font-weight="800" letter-spacing="1.5">2026 → 2027</text>

    <rect x="206" y="84" width="234" height="78" rx="18" fill="url(#locoBody)" stroke="#FFD166" stroke-opacity="0.65" stroke-width="2"/>
    <rect x="252" y="84" width="8" height="78" fill="url(#goldTrim)"/>
    <rect x="330" y="84" width="8" height="78" fill="url(#goldTrim)"/>
    <rect x="404" y="84" width="8" height="78" fill="url(#goldTrim)"/>
    <rect x="206" y="128" width="232" height="7" rx="3.5" fill="url(#goldTrim)" opacity="0.9"/>

    <path d="M276 84C276 66 290 58 302 58C314 58 328 66 328 84H276Z" fill="#FFD166"/>
    <path d="M364 84L370 50H400L406 84H364Z" fill="#182042" stroke="#FFD166" stroke-width="2"/>
    <rect x="360" y="44" width="50" height="10" rx="5" fill="url(#goldTrim)"/>

    <path d="M430 92H448C456 92 462 98 462 106V146C462 154 456 160 448 160H430V92Z" fill="#182042" stroke="#FFD166" stroke-opacity="0.65" stroke-width="2"/>
    <circle cx="452" cy="117" r="10" fill="#FFF7CC" stroke="#FFD166" stroke-width="2.5"/>
    <path d="M448 158L494 186H442V158H448Z" fill="#2A3566" stroke="#FFD166" stroke-width="1.8" stroke-linejoin="round"/>
    <line x1="454" y1="162" x2="454" y2="186" stroke="#FFD166" stroke-opacity="0.7" stroke-width="2"/>
    <line x1="468" y1="170" x2="468" y2="186" stroke="#FFD166" stroke-opacity="0.7" stroke-width="2"/>

    <rect x="82" y="156" width="376" height="14" rx="7" fill="#0F152D" stroke="#FFD166" stroke-opacity="0.4" stroke-width="1.5"/>

    <g class="train-wheel" transform="translate(152, 178)">
      <circle r="26" fill="#141A38" stroke="#FFD166" stroke-width="4.5"/>
      <circle r="19" fill="none" stroke="#FF5A36" stroke-width="2" stroke-dasharray="6 5"/>
      <line x1="-18" y1="0" x2="18" y2="0" stroke="#FFD166" stroke-width="2.5"/>
      <line x1="0" y1="-18" x2="0" y2="18" stroke="#FFD166" stroke-width="2.5"/>
      <circle r="6" fill="#FFF8EC"/>
    </g>

    <g class="train-wheel" transform="translate(262, 178)">
      <circle r="26" fill="#141A38" stroke="#FFD166" stroke-width="4.5"/>
      <circle r="19" fill="none" stroke="#FF5A36" stroke-width="2" stroke-dasharray="6 5"/>
      <line x1="-18" y1="0" x2="18" y2="0" stroke="#FFD166" stroke-width="2.5"/>
      <line x1="0" y1="-18" x2="0" y2="18" stroke="#FFD166" stroke-width="2.5"/>
      <circle r="6" fill="#FFF8EC"/>
    </g>

    <g class="train-wheel" transform="translate(362, 182)">
      <circle r="22" fill="#141A38" stroke="#FFD166" stroke-width="4"/>
      <line x1="-15" y1="0" x2="15" y2="0" stroke="#FFD166" stroke-width="2.2"/>
      <line x1="0" y1="-15" x2="0" y2="15" stroke="#FFD166" stroke-width="2.2"/>
      <circle r="5" fill="#FFF8EC"/>
    </g>

    <g class="train-wheel" transform="translate(422, 186)">
      <circle r="18" fill="#141A38" stroke="#FFD166" stroke-width="3.6"/>
      <line x1="-12" y1="0" x2="12" y2="0" stroke="#FFD166" stroke-width="2"/>
      <line x1="0" y1="-12" x2="0" y2="12" stroke="#FFD166" stroke-width="2"/>
      <circle r="4.5" fill="#FFF8EC"/>
    </g>

    <rect class="coupling-rod" x="148" y="175" width="218" height="6" rx="3" fill="#FFD166" opacity="0.92"/>
    <g opacity="0.85">
      <rect x="0" y="204" width="560" height="5" rx="2.5" fill="#465288"/>
      <rect x="0" y="204" width="560" height="2" rx="1" fill="#FFD166" fill-opacity="0.55"/>
    </g>
  </svg>`;
}
export function renderBlossomSvg(variant = 'gold', size = 44) {
    const petalColor = variant === 'coral' ? '#FF7A59' : '#FFD166';
    const centerColor = variant === 'coral' ? '#FFD166' : '#FF5A36';
    return `
  <svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <g transform="translate(32,32)">
      <ellipse cx="0" cy="-15" rx="8" ry="12" fill="${petalColor}" fill-opacity="0.85"/>
      <ellipse cx="0" cy="-15" rx="8" ry="12" fill="${petalColor}" fill-opacity="0.85" transform="rotate(72)"/>
      <ellipse cx="0" cy="-15" rx="8" ry="12" fill="${petalColor}" fill-opacity="0.85" transform="rotate(144)"/>
      <ellipse cx="0" cy="-15" rx="8" ry="12" fill="${petalColor}" fill-opacity="0.85" transform="rotate(216)"/>
      <ellipse cx="0" cy="-15" rx="8" ry="12" fill="${petalColor}" fill-opacity="0.85" transform="rotate(288)"/>
      <circle cx="0" cy="0" r="6" fill="${centerColor}"/>
      <circle cx="-2" cy="-2" r="1.4" fill="#FFF8EC"/>
      <circle cx="3" cy="-1" r="1.2" fill="#FFF8EC"/>
      <circle cx="0" cy="3" r="1.2" fill="#FFF8EC"/>
    </g>
  </svg>`;
}
export function renderLanternSvg(size = 38) {
    return `
  <svg width="${size}" height="${size * 1.45}" viewBox="0 0 40 58" fill="none" aria-hidden="true">
    <line x1="20" y1="0" x2="20" y2="12" stroke="#FFD166" stroke-width="2"/>
    <rect x="13" y="10" width="14" height="4" rx="2" fill="#FFD166"/>
    <ellipse cx="20" cy="27" rx="13" ry="15" fill="#FF5A36" stroke="#FFD166" stroke-width="1.6"/>
    <path d="M12 16C16 24 16 30 12 38" stroke="#FFD166" stroke-opacity="0.55" stroke-width="1.2"/>
    <path d="M28 16C24 24 24 30 28 38" stroke="#FFD166" stroke-opacity="0.55" stroke-width="1.2"/>
    <rect x="13" y="40" width="14" height="4" rx="2" fill="#FFD166"/>
    <line x1="20" y1="44" x2="20" y2="55" stroke="#FFD166" stroke-width="2"/>
    <circle cx="20" cy="55" r="2.2" fill="#FFD166"/>
  </svg>`;
}
export function renderEnvelopeSealSvg() {
    return `
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <circle cx="28" cy="28" r="25" fill="#FFD166" stroke="#FFF8EC" stroke-width="2"/>
    <circle cx="28" cy="28" r="19" fill="none" stroke="#B82C1D" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="28" y="32" text-anchor="middle" fill="#B82C1D" font-family="Be Vietnam Pro, sans-serif" font-size="13" font-weight="800">2027</text>
  </svg>`;
}
export function renderMiniTrainSvg() {
    return `
  <svg width="34" height="18" viewBox="0 0 34 18" fill="none" aria-hidden="true">
    <rect x="2" y="4" width="10" height="9" rx="2" fill="#273262" stroke="#FFD166" stroke-width="1.2"/>
    <rect x="10" y="6" width="18" height="7" rx="2.5" fill="#FF5A36"/>
    <rect x="22" y="2" width="4" height="5" rx="1" fill="#FFD166"/>
    <circle cx="8" cy="14" r="2.5" fill="#FFD166"/>
    <circle cx="17" cy="14" r="2.5" fill="#FFD166"/>
    <circle cx="24" cy="14" r="2.5" fill="#FFD166"/>
  </svg>`;
}
/** Tranh minh họa Tết 2027 & Chuyến tàu đêm dành cho ảnh treo trên thiệp lời nhắn */
export function renderHangingCardArtSvg() {
    return `
  <svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minh họa Tết 2027 và chuyến tàu đêm">
    <defs>
      <linearGradient id="artSky" x1="0" y1="0" x2="220" y2="150" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#131B3A"/>
        <stop offset="60%" stop-color="#1F2958"/>
        <stop offset="100%" stop-color="#3B2145"/>
      </linearGradient>
      <radialGradient id="artMoon" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5C8"/>
        <stop offset="70%" stop-color="#FFD166"/>
        <stop offset="100%" stop-color="#FFD166" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="220" height="150" rx="8" fill="url(#artSky)"/>
    <!-- Trăng & sao -->
    <circle cx="164" cy="40" r="24" fill="url(#artMoon)" opacity="0.45"/>
    <circle cx="164" cy="40" r="13" fill="#FFE8A3"/>
    <circle cx="36" cy="28" r="1.6" fill="#FFF8EC" opacity="0.8"/>
    <circle cx="72" cy="18" r="1.2" fill="#FFD166" opacity="0.9"/>
    <circle cx="112" cy="34" r="1.5" fill="#FFF8EC" opacity="0.7"/>
    <circle cx="196" cy="24" r="1.4" fill="#FFD166" opacity="0.85"/>
    <!-- Pháo hoa nhỏ -->
    <g stroke="#FF7A59" stroke-width="1.5" stroke-linecap="round" opacity="0.9">
      <line x1="60" y1="48" x2="60" y2="36"/>
      <line x1="60" y1="48" x2="70" y2="40"/>
      <line x1="60" y1="48" x2="71" y2="52"/>
      <line x1="60" y1="48" x2="50" y2="40"/>
      <line x1="60" y1="48" x2="49" y2="52"/>
    </g>
    <circle cx="60" cy="48" r="2.5" fill="#FFD166"/>
    <!-- Đèn lồng treo -->
    <line x1="28" y1="0" x2="28" y2="18" stroke="#FFD166" stroke-width="1.5"/>
    <ellipse cx="28" cy="28" rx="9" ry="11" fill="#FF5A36" stroke="#FFD166" stroke-width="1.4"/>
    <line x1="28" y1="39" x2="28" y2="47" stroke="#FFD166" stroke-width="1.5"/>
    <!-- Đồi & đường ray -->
    <path d="M0 116 Q70 96 140 112 T220 106 L220 150 L0 150 Z" fill="#0E142D"/>
    <rect x="0" y="128" width="220" height="3" fill="#FFD166" opacity="0.55"/>
    <!-- Đoàn tàu mini -->
    <rect x="52" y="102" width="44" height="22" rx="4" fill="#273262" stroke="#FFD166" stroke-width="1.3"/>
    <rect x="60" y="107" width="10" height="8" rx="2" fill="#FFE8A3"/>
    <rect x="76" y="107" width="10" height="8" rx="2" fill="#FFE8A3"/>
    <rect x="102" y="98" width="58" height="26" rx="6" fill="#FF5A36" stroke="#FFD166" stroke-width="1.4"/>
    <rect x="142" y="88" width="8" height="10" rx="2" fill="#182042" stroke="#FFD166" stroke-width="1.2"/>
    <circle cx="158" cy="111" r="4" fill="#FFF7CC"/>
    <circle cx="64" cy="126" r="4.5" fill="#141A38" stroke="#FFD166" stroke-width="1.8"/>
    <circle cx="84" cy="126" r="4.5" fill="#141A38" stroke="#FFD166" stroke-width="1.8"/>
    <circle cx="116" cy="126" r="5.5" fill="#141A38" stroke="#FFD166" stroke-width="2"/>
    <circle cx="144" cy="126" r="5.5" fill="#141A38" stroke="#FFD166" stroke-width="2"/>
    <text x="18" y="143" fill="#FFD166" font-family="Be Vietnam Pro, sans-serif" font-size="10" font-weight="800" letter-spacing="0.8">TẾT ĐINH MÙI 2027</text>
  </svg>`;
}

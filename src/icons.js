/* One icon family: 24px grid, 1.8 stroke. */
const P = {
  note: '<path d="M6 3.500h12v17l-3-1.800-3 1.800-3-1.800-3 1.800zM9 8h6M9 11.500h6M9 15h3.500"/>', pot: '<path d="M5 10h14v6.500a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM3 10h18M9 6.500c0-1.500 1.200-1.500 1.200-3M13.500 6.500c0-1.500 1.200-1.500 1.200-3"/>', plate: '<path d="M4 16h16M6 16a6 6 0 0 1 12 0M12 10V8.500M3.500 19.500h17"/>',
  fish: '<path d="M3 12c3-5 9-6 13-1.500L21 7v10l-5-3.500C12 18 6 17 3 12z"/><circle cx="8" cy="11" r=".9" fill="currentColor"/>', flame: '<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4.500.5 1.500 1.200 2 2 2.200C10.500 8 11 5.500 12 3z"/>', helmet: '<path d="M4 15a8 8 0 0 1 16 0v1.500H4zM12 7v5M7.500 8.500l1.500 4M16.500 8.500l-1.500 4M4 19.500h9"/>', pump: '<circle cx="12" cy="14" r="6"/><circle cx="12" cy="14" r="1.500"/><path d="M12 8V3.500M9.500 3.500h5"/>',
  heart: '<path d="M12 20s-7.500-4.500-7.500-10A4.300 4.300 0 0 1 12 7.200 4.300 4.300 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z"/>', me: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>', home: '<path d="M4 11.500L12 4.500l8 7M6 10v10h12V10M10 20v-5.500h4V20"/>', hands: '<path d="M4 8h16v11.500H4zM9 8V5h6v3M4 13h16"/>', moon: '<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>',
  spark: '<path d="M13.500 3L5.500 13.500h5.500L10 21l8.500-11H13z" fill="currentColor" stroke-width="1"/>',
  euro: '<path d="M18 6.5A7.5 7.5 0 1 0 18 17.5"/><path d="M4 10.4h9M4 13.6h8"/>',
  star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.500 9.700l5.900-.8z"/>',
  shield: '<path d="M12 3l7.500 2.800v5.400c0 4.600-3 8-7.500 9.800-4.500-1.800-7.500-5.200-7.500-9.800V5.800z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
  pause: '<path d="M8.500 5v14M15.500 5v14" stroke-width="3"/>', play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
  bike: '<circle cx="6" cy="16" r="3.700"/><circle cx="18" cy="16" r="3.700"/><path d="M6 16l3.800-7h5.400L18 16M9.800 9l3.400 7H6M8.300 7h2.500M15.200 9l-.7-2.500H17"/>',
  fork: '<path d="M7 3v7a2.500 2.500 0 0 0 5 0V3M9.500 3v18M17 21V3c-2 1-3 3.500-3 6.500V13h3"/>',
  wrench: '<path d="M14.700 6.300a4.600 4.600 0 0 1 5.600-1.500l-3 3 .4 2.500 2.500.4 1.400-1.400a4.600 4.600 0 0 1-6.300 4.700L8.500 20.800a2.200 2.200 0 0 1-3.200-3.200l6.800-6.800a4.600 4.600 0 0 1 2.600-4.500z"/>',
  bread: '<path d="M4 11c0-3 3.500-5 8-5s8 2 8 5c0 1.200-.8 2-2 2v5H6v-5c-1.200 0-2-.8-2-2zM9.500 9.500l1 2M14 9.500l1 2"/>',
  boat: '<path d="M3 15h18l-2.500 5h-13zM11 12V3l7 9zM8.500 12V7L5 12z"/>',
  bed: '<path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6M6.500 12.500a1.600 1.600 0 1 0 0-3.200 1.600 1.600 0 0 0 0 3.200z"/>',
  crate: '<path d="M4 8l8-4 8 4v8.500L12 21l-8-4.500zM4 8l8 4.300L20 8M12 12.300V21"/>',
  gear: '<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>',
  ferry: '<path d="M3 14h18l-2 5H5zM6 14V9.500h12V14M9 9.500V6h5v3.500"/>', van: '<path d="M3 16V7h11v9M14 10h4l3 3v3h-2.500M9.500 16h5"/><circle cx="7" cy="16.800" r="2"/><circle cx="16.800" cy="16.800" r="2"/>',
  wind: '<path d="M3 9h11a2.700 2.700 0 1 0-2.600-3.500M3 13h15.500a2.700 2.700 0 1 1-2.600 3.500M3 17h7"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>',
  cloud: '<path d="M7 18a4 4 0 0 1-.4-8 5.500 5.500 0 0 1 10.600 1.300A3.400 3.400 0 0 1 17 18z"/>', bolt: '<path d="M7 14a4 4 0 0 1 0-7.500 5.500 5.500 0 0 1 10.300 1.200A3.300 3.300 0 0 1 17 14M12.800 11l-2.600 4.500h3.600L11.500 20"/>',
  book: '<path d="M5 19V5.500A2 2 0 0 1 7 3.500h12v14H7a2 2 0 0 0-2 2 1.800 1.800 0 0 0 1.800 1.500H19M9 8h6M9 11.500h4"/>', lock: '<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>', check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', warn: '<path d="M12 4l9 16H3zM12 10v4.500M12 17.300v.2"/>',
  up: '<path d="M12 19V6M6 11.500L12 5.500l6 6"/>', flag: '<path d="M6 21V4h11l-2.500 4L17 12H6"/>', sound: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', anchor: '<circle cx="12" cy="5.500" r="2"/><path d="M12 7.500V21M8 11h8M4.500 14a7.500 7.500 0 0 0 15 0"/>',
  horizon: '<path d="M3 13h18M6 17.500c1.500-1.300 2.500-1.300 4 0s2.500 1.300 4 0 2.500-1.300 4 0M7.500 13a4.500 4.500 0 0 1 9 0M12 4v1.500M5 7l1 1M19 7l-1 1"/>',
  needle: '<path d="M12 2.500l5 17-5-3.500-5 3.500z" fill="currentColor" stroke="none"/>', eye: '<path d="M4 12l8-7 8 7M6 10.500V20h12v-9.500"/>'
};
export const icon = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
export const WXI = { sunny: 'sun', jugo: 'cloud', bura: 'wind', storm: 'bolt' };

/* the two characters, for the HUD */
export const face = (g) => g === 'f' ? '<svg class="face" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="#7fc3cf"/><path d="M9 34c-1-12-1-25 11-25s12 13 11 25z" fill="#7a5230"/><circle cx="20" cy="7.500" r="4" fill="#7a5230"/><path d="M7 42c1-9 6-12 13-12s12 3 13 12z" fill="#f6f1e4"/><rect x="17" y="25" width="6" height="7" rx="3" fill="#d29f76"/><ellipse cx="20" cy="20" rx="7.200" ry="8.600" fill="#e2b48c"/><path d="M12.500 18c1-5 5-7 9-7 3.500 0 5.800 2.500 6 7-3-1-5-2.500-6.500-4.500-2 2.500-5 4-8.500 4.500z" fill="#7a5230"/><circle cx="17.200" cy="20.500" r="1" fill="#2a1d16"/><circle cx="22.800" cy="20.500" r="1" fill="#2a1d16"/><path d="M17.500 24.600c1.500 1.300 3.500 1.300 5 0" stroke="#a8584a" stroke-width="1.200" fill="none" stroke-linecap="round"/></svg>'
  : '<svg class="face" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="#f0c46f"/><path d="M6 42c1-9 6-12 14-12s13 3 14 12z" fill="#2f7f86"/><rect x="16.500" y="25" width="7" height="7.500" rx="3" fill="#d29f76"/><ellipse cx="20" cy="19.500" rx="7.800" ry="9" fill="#e2b48c"/><path d="M11.500 18c-.6-7 3-10 8.500-10s9.300 3 8.500 10c-1-3-2.200-4.300-3.500-5-3.500 1-7 .8-10 0-1.500 1-2.600 2.500-3.500 5z" fill="#4a3122"/><circle cx="17" cy="20" r="1" fill="#2a1d16"/><circle cx="23" cy="20" r="1" fill="#2a1d16"/><path d="M17 24.500c1.800 1.400 4.200 1.400 6 0" stroke="#a8584a" stroke-width="1.200" fill="none" stroke-linecap="round"/></svg>';

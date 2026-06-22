// Thin-stroke line icons (1.4 stroke) drawn on a 24px grid. No icon fonts/emoji.
const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const IconMenu = (p) => (
  <svg {...base} {...p}><path d="M3 6h18M3 12h18M3 18h18" /></svg>
);
export const IconClose = (p) => (
  <svg {...base} {...p}><path d="M5 5l14 14M19 5L5 19" /></svg>
);
export const IconBag = (p) => (
  <svg {...base} {...p}>
    <path d="M6 8h12l-.9 11.1A2 2 0 0 1 15.1 21H8.9a2 2 0 0 1-2-1.9L6 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);
export const IconSearch = (p) => (
  <svg {...base} {...p}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg>
);
export const IconChevronDown = (p) => (
  <svg {...base} {...p}><path d="M6 9l6 6 6-6" /></svg>
);
export const IconArrowRight = (p) => (
  <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const IconMinus = (p) => (
  <svg {...base} {...p}><path d="M5 12h14" /></svg>
);
export const IconPlus = (p) => (
  <svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>
);
export const IconPhone = (p) => (
  <svg {...base} {...p}>
    <path d="M5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5V20a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />
  </svg>
);
export const IconMail = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M3 7l9 6 9-6" />
  </svg>
);
export const IconPin = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const IconWhatsApp = (p) => (
  <svg {...base} {...p}>
    <path d="M3.5 20.5l1.4-4.6a8 8 0 1 1 3.2 3.1l-4.6 1.5Z" />
    <path d="M9 9.2c.2-.6.5-.6.8-.6h.6c.2 0 .4 0 .6.5l.7 1.6c.1.2 0 .4-.1.5l-.5.6c-.1.2-.2.4 0 .7a6 6 0 0 0 2.4 2.1c.3.1.5.1.7-.1l.5-.6c.2-.2.3-.2.5-.1l1.5.8c.2.1.3.3.3.5s-.2 1-.5 1.2c-.3.3-1 .6-1.6.6a7 7 0 0 1-6-5c-.1-.6.1-1.4.4-1.7Z" fill="currentColor" stroke="none" />
  </svg>
);
export const IconCheck = (p) => (
  <svg {...base} {...p}><path d="M5 12l4.5 4.5L19 7" /></svg>
);

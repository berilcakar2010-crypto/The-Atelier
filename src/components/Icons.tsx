/** Small ink line icons for navigation and controls (original, 20×20 grid). */
const base = {
  width: 18,
  height: 18,
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.45,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export const Icon = {
  overview: () => (
    <svg {...base}>
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M7 13l2-4 4-2-2 4z" />
    </svg>
  ),
  catalog: () => (
    <svg {...base}>
      <path d="M3 9l9-5 9 5" />
      <path d="M5 9v9M9.5 9v9M14.5 9v9M19 9v9" />
      <path d="M3 20h18" />
    </svg>
  ),
  ap: () => (
    <svg {...base}>
      <path d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.4 6.7 19.1l1-5.8L3.5 9.2l5.9-.9z" />
    </svg>
  ),
  academy: () => (
    <svg {...base}>
      <path d="M2 7.5 10 3.5l8 4-8 4z" />
      <path d="M5 9.2v4.3c1.6 1.4 3.2 2 5 2s3.4-.6 5-2V9.2M18 7.5v5" />
    </svg>
  ),
  paths: () => (
    <svg {...base}>
      <circle cx="4" cy="5" r="2" />
      <circle cx="16" cy="5" r="2" />
      <circle cx="10" cy="15.5" r="2" />
      <path d="M5.5 6.4 9 13.8M14.5 6.4 11 13.8M6 5h8" />
    </svg>
  ),
  study: () => (
    <svg {...base}>
      <path d="M10 5.5C8 4 5 3.6 2.5 4v11c2.5-.4 5.5 0 7.5 1.5 2-1.5 5-1.9 7.5-1.5V4C15 3.6 12 4 10 5.5zM10 5.5v11" />
    </svg>
  ),
  lab: () => (
    <svg {...base}>
      <path d="M7.5 2.5h5M8.5 2.5v5L3.8 15.3c-.6 1 .1 2.2 1.3 2.2h9.8c1.2 0 1.9-1.2 1.3-2.2L11.5 7.5v-5" />
      <path d="M5.6 12.5h8.8" />
    </svg>
  ),
  assess: () => (
    <svg {...base}>
      <rect x="3.5" y="2.5" width="13" height="15" rx="1" />
      <path d="M6.5 7l1.3 1.3L10.5 5.6M6.5 12.5l1.3 1.3 2.7-2.7M12.5 7.2h1.5M12.5 12.8h1.5" />
    </svg>
  ),
  library: () => (
    <svg {...base}>
      <path d="M3 3.5h3v13H3zM7 3.5h3v13H7zM11.2 4.2l2.9-.8 3.4 12.6-2.9.8z" />
    </svg>
  ),
  notebook: () => (
    <svg {...base}>
      <rect x="4" y="2.5" width="12.5" height="15" rx="1" />
      <path d="M2.5 6h3M2.5 10h3M2.5 14h3M8 6.5h6M8 9.5h6M8 12.5h4" />
    </svg>
  ),
  analytics: () => (
    <svg {...base}>
      <path d="M2.5 17.5h15M5 14.5V10M9 14.5V5.5M13 14.5v-6M17 14.5V3" />
    </svg>
  ),
  settings: () => (
    <svg {...base}>
      <circle cx="10" cy="10" r="2.6" />
      <path d="M10 2.5v2.2M10 15.3v2.2M2.5 10h2.2M15.3 10h2.2M4.7 4.7l1.6 1.6M13.7 13.7l1.6 1.6M4.7 15.3l1.6-1.6M13.7 6.3l1.6-1.6" />
    </svg>
  ),
  menu: () => (
    <svg {...base}>
      <path d="M3 5.5h14M3 10h14M3 14.5h14" />
    </svg>
  ),
  plus: () => (
    <svg {...base} width={14} height={14}>
      <path d="M10 4v12M4 10h12" />
    </svg>
  ),
  up: () => (
    <svg {...base} width={14} height={14}>
      <path d="M5 12l5-5 5 5" />
    </svg>
  ),
  down: () => (
    <svg {...base} width={14} height={14}>
      <path d="M5 8l5 5 5-5" />
    </svg>
  ),
  bookmark: ({ filled }: { filled?: boolean }) => (
    <svg {...base} width={16} height={16} fill={filled ? 'currentColor' : 'none'}>
      <path d="M5.5 2.5h9v15L10 13.8l-4.5 3.7z" />
    </svg>
  ),
  search: () => (
    <svg {...base} width={16} height={16}>
      <circle cx="8.5" cy="8.5" r="5.5" />
      <path d="M12.5 12.5l5 5" />
    </svg>
  ),
};

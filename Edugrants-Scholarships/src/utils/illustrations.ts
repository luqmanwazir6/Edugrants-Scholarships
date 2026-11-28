function encodeSvg(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function makeCampusIllustration(
  title: string,
  primary: string,
  secondary: string,
): string {
  const safeTitle = title.replace(/[<>&'"]/g, '');
  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" fill="none">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="800" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${primary}" />
          <stop offset="100%" stop-color="${secondary}" />
        </linearGradient>
      </defs>
      <rect width="800" height="420" fill="url(#bg)" />
      <circle cx="670" cy="95" r="78" fill="#FFC928" fill-opacity="0.22" />
      <circle cx="670" cy="95" r="46" fill="#FFC928" fill-opacity="0.4" />
      <circle cx="130" cy="70" r="110" fill="#FFFFFF" fill-opacity="0.08" />
      <path d="M0 320 Q200 280 420 315 T800 295 L800 420 L0 420 Z" fill="#14213D" fill-opacity="0.24" />
      <g fill="#FFFFFF" fill-opacity="0.92">
        <rect x="190" y="195" width="420" height="135" rx="6" fill-opacity="0.16" />
        <polygon points="400,115 215,195 585,195" fill-opacity="0.26" />
        <rect x="245" y="210" width="22" height="105" rx="2" fill-opacity="0.35" />
        <rect x="310" y="210" width="22" height="105" rx="2" fill-opacity="0.35" />
        <rect x="389" y="210" width="22" height="105" rx="2" fill-opacity="0.35" />
        <rect x="468" y="210" width="22" height="105" rx="2" fill-opacity="0.35" />
        <rect x="533" y="210" width="22" height="105" rx="2" fill-opacity="0.35" />
        <rect x="170" y="315" width="460" height="16" rx="4" fill-opacity="0.35" />
      </g>
      <text x="48" y="382" fill="#FFFFFF" fill-opacity="0.88" font-family="Inter, sans-serif" font-size="20" font-weight="600">${safeTitle}</text>
    </svg>
  `);
}

export function makeCountryIllustration(
  countryName: string,
  accentA: string,
  accentB: string,
): string {
  const safeName = countryName.replace(/[<>&'"]/g, '');
  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" fill="none">
      <defs>
        <linearGradient id="cbg" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${accentA}" />
          <stop offset="100%" stop-color="${accentB}" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#cbg)" />
      <circle cx="530" cy="80" r="65" fill="#FFFFFF" fill-opacity="0.16" />
      <circle cx="110" cy="290" r="95" fill="#FFC928" fill-opacity="0.16" />
      <path d="M60 280 L110 210 L155 245 L215 160 L275 230 L345 140 L415 225 L485 175 L560 250 L640 280 L640 360 L0 360 Z" fill="#14213D" fill-opacity="0.22" />
      <rect x="40" y="40" width="120" height="32" rx="16" fill="#FFFFFF" fill-opacity="0.22" />
      <text x="58" y="61" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="14" font-weight="700">${safeName}</text>
    </svg>
  `);
}

export function makeAvatarIllustration(initials: string, bg: string): string {
  const safe = initials.slice(0, 2).toUpperCase();
  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
      <rect width="120" height="120" rx="60" fill="${bg}" />
      <circle cx="92" cy="24" r="24" fill="#FFC928" fill-opacity="0.28" />
      <text x="60" y="70" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="40" font-weight="700">${safe}</text>
    </svg>
  `);
}

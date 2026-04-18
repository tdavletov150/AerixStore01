// Красивые SVG-плейсхолдеры на случай, если изображение не загрузится

// Плейсхолдер для логотипа Aerix Store (стилизованная буква A с крыльями)
export const LOGO_FALLBACK = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="silver" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f5f5f5"/>
      <stop offset="50%" stop-color="#a8a8a8"/>
      <stop offset="100%" stop-color="#666"/>
    </linearGradient>
  </defs>
  <g fill="url(#silver)" stroke="url(#silver)" stroke-width="2">
    <path d="M100 40 L60 150 L75 150 L85 125 L115 125 L125 150 L140 150 Z M92 110 L100 85 L108 110 Z"/>
    <path d="M120 60 Q150 50 165 70 Q145 65 130 80 Z" opacity="0.8"/>
    <path d="M125 75 Q155 70 170 90 Q150 82 135 95 Z" opacity="0.6"/>
  </g>
  <text x="100" y="180" text-anchor="middle" fill="url(#silver)" font-family="Arial" font-size="14" font-weight="bold" letter-spacing="2">AERIX</text>
</svg>
`)}`;

// Плейсхолдер для фото товара (силуэт очков)
export const PRODUCT_FALLBACK = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1a1a1a"/>
      <stop offset="100%" stop-color="#0a0a0a"/>
    </linearGradient>
    <linearGradient id="frame" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3a3a3a"/>
      <stop offset="100%" stop-color="#1a1a1a"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#bg)"/>
  <g transform="translate(200, 200)">
    <ellipse cx="-55" cy="0" rx="65" ry="45" fill="url(#frame)" stroke="#888" stroke-width="3"/>
    <ellipse cx="55" cy="0" rx="65" ry="45" fill="url(#frame)" stroke="#888" stroke-width="3"/>
    <line x1="10" y1="0" x2="-10" y2="0" stroke="#888" stroke-width="3"/>
    <circle cx="-55" cy="-30" r="4" fill="#c0c0c0"/>
    <circle cx="55" cy="-30" r="4" fill="#c0c0c0"/>
  </g>
  <text x="200" y="340" text-anchor="middle" fill="#666" font-family="Arial" font-size="14" letter-spacing="3">AERIX STORE</text>
  <text x="200" y="360" text-anchor="middle" fill="#444" font-family="Arial" font-size="10">Фото загружается...</text>
</svg>
`)}`;

// Обработчик ошибки для логотипа
export const handleLogoError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const target = e.currentTarget;
  if (target.src !== LOGO_FALLBACK) {
    target.src = LOGO_FALLBACK;
  }
};

// Обработчик ошибки для фото товара
export const handleProductImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const target = e.currentTarget;
  if (target.src !== PRODUCT_FALLBACK) {
    target.src = PRODUCT_FALLBACK;
  }
};

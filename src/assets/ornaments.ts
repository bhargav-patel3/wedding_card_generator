// Wedding Card Illustrations — Gemini AI-generated transparent PNGs + crisp Gujarati Calligraphy SVG

// 1. Shubh Vivah Calligraphic Header (Red brush calligraphy + figure-8 Lotus-Ganesha motif)
export const shubhVivahLotusTitleSvg = `
<svg viewBox="0 0 420 175" width="330" height="138" class="shubh-vivah-logo" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="svRed" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8B0E1C"/>
      <stop offset="45%" stop-color="#B5202E"/>
      <stop offset="100%" stop-color="#C2185B"/>
    </linearGradient>
    <filter id="svShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="1" dy="1.5" stdDeviation="2" flood-color="#B5202E" flood-opacity="0.25"/>
    </filter>
  </defs>

  <!-- Lotus-Ganesha Figure-8 Motif (centered at top) -->
  <g transform="translate(210, 44)" filter="url(#svShadow)">
    <path d="M0,-38 C-5,-28 -4,-16 0,-8 C4,-16 5,-28 0,-38Z" fill="#B5202E"/>
    <path d="M-10,-36 C-16,-24 -11,-12 -4,-8 C-2,-16 -6,-28 -10,-36Z" fill="#B5202E"/>
    <path d="M10,-36 C16,-24 11,-12 4,-8 C2,-16 6,-28 10,-36Z" fill="#B5202E"/>
    <path d="M-19,-30 C-24,-18 -16,-6 -8,-4 C-7,-12 -14,-24 -19,-30Z" fill="#B5202E" opacity="0.85"/>
    <path d="M19,-30 C24,-18 16,-6 8,-4 C7,-12 14,-24 19,-30Z" fill="#B5202E" opacity="0.85"/>
    <circle cx="0" cy="-40" r="2.5" fill="#B5202E"/>

    <ellipse cx="0" cy="-6" rx="20" ry="15" fill="none" stroke="#B5202E" stroke-width="3.5"/>
    <ellipse cx="0" cy="-6" rx="10" ry="7.5" fill="none" stroke="#B5202E" stroke-width="2"/>
    <circle cx="0" cy="10" r="5" fill="#B5202E"/>

    <path d="M-20,12 C-40,10 -46,30 -28,38 C-10,46 0,28 0,10"
          fill="none" stroke="#B5202E" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M20,12 C40,10 46,30 28,38 C10,46 0,28 0,10"
          fill="none" stroke="#B5202E" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="-34" cy="30" r="2" fill="#B5202E"/>
    <circle cx="34" cy="30" r="2" fill="#B5202E"/>
  </g>

  <!-- Sweeping Calligraphic Arch cleanly above Vivah -->
  <path d="M180,58 Q255,40 315,62 Q335,72 332,92"
        fill="none" stroke="url(#svRed)" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>

  <!-- Main Gujarati Calligraphy "શુભ વિવાહ" -->
  <text x="210" y="126"
        text-anchor="middle"
        font-family="'Noto Serif Gujarati Local','Noto Serif Gujarati','Rasa Local','Rasa',serif"
        font-weight="900"
        font-size="64"
        fill="url(#svRed)"
        letter-spacing="2"
        filter="url(#svShadow)">
    શુભ વિવાહ
  </text>

  <!-- Decorative Underline Swashes -->
  <path d="M125,140 Q210,137 295,140" stroke="#B5202E" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  <path d="M142,148 Q210,145 278,148" stroke="#B5202E" stroke-width="1.8" fill="none" stroke-linecap="round"/>
</svg>
`;

// 2. Sacred Havan Fire Couple (Gemini AI Generated PNG)
export const coupleFireHavanSvg = `
<img src="./images/couple-havan.webp" alt="Sacred Hast Melap" class="couple-havan-art" style="width:175px;height:171px;object-fit:contain;display:block;" />
`;

// 3. Mirrored Baraat Procession (Gemini AI Generated PNG)
export const baraatProcessionSvg = (flip = false) => `
<img src="./images/baraat-${flip ? 'right' : 'left'}.webp" alt="Baraat Procession" class="baraat-svg ${flip ? 'right' : 'left'}" style="width:130px;height:113px;object-fit:contain;display:block;" />
`;

// 4. Top-Left: Cascading Pink-Magenta Bougainvillea Garland (Gemini AI Generated PNG)
export const flowersTopLeftSvg = `
<img src="./images/flowers-top-left.webp" alt="Bougainvillea Flowers" class="bougainvillea-garland" style="width:205px;height:202px;object-fit:contain;display:block;" />
`;

// 5. Top-Right: Cascading Yellow Amaltas Blossoms (Gemini AI Generated PNG)
export const flowersTopRightSvg = `
<img src="./images/flowers-top-right.webp" alt="Amaltas Flowers" class="amaltas-garland" style="width:205px;height:218px;object-fit:contain;display:block;" />
`;

// 6. Bottom-Left: Peacock on White Classical Stone Balustrade + Pink Orchids (Gemini AI Generated PNG)
export const peacockBalustradeBottomLeftSvg = `
<img src="./images/peacock-balustrade.webp" alt="Peacock on Balustrade" class="peacock-balustrade-art" style="width:210px;height:279px;object-fit:contain;display:block;" />
`;

// 7. Bottom-Right: Matching Watercolor Bougainvillea Corner Spray (cohesive with top-left)
export const coupleBotanicalBottomRightSvg = `
<img src="./images/flowers-top-left.webp" alt="Floral Corner" class="couple-plants-art" style="width:190px;height:187px;object-fit:contain;display:block;transform:rotate(180deg);" />
`;

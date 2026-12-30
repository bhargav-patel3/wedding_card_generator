// Exact SVG Artwork for "Floral Lotus Wedding Invite" Reference Design

// 1. Damask Patterned Background + Ivory Arch with Thin Gold Rim
export const damaskArchBgSvg = `
<svg viewBox="0 0 740 1050" width="740" height="1050" class="lotus-bg-svg" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="damaskTile" width="90" height="90" patternUnits="userSpaceOnUse">
      <rect width="90" height="90" fill="#F6ECE0"/>
      <g fill="none" stroke="#E5D3BC" stroke-width="1.2" opacity="0.75">
        <path d="M45,6 C58,18 58,34 45,45 C32,34 32,18 45,6 Z"/>
        <path d="M45,84 C58,72 58,56 45,45 C32,56 32,72 45,84 Z"/>
        <path d="M6,45 C18,32 34,32 45,45 C34,58 18,58 6,45 Z"/>
        <path d="M84,45 C72,32 56,32 45,45 C56,58 72,58 84,45 Z"/>
        <circle cx="45" cy="45" r="5" fill="#E9D9C4" stroke="none"/>
        <path d="M12,12 Q25,22 20,35" stroke-linecap="round"/>
        <path d="M78,12 Q65,22 70,35" stroke-linecap="round"/>
        <path d="M12,78 Q25,68 20,55" stroke-linecap="round"/>
        <path d="M78,78 Q65,68 70,55" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="8" />
        <circle cx="90" cy="0" r="8" />
        <circle cx="0" cy="90" r="8" />
        <circle cx="90" cy="90" r="8" />
      </g>
    </pattern>
    <linearGradient id="archFill" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FDF8F0"/>
      <stop offset="100%" stop-color="#FAF1E6"/>
    </linearGradient>
  </defs>

  <!-- Damask Outer Background -->
  <rect width="740" height="1050" fill="url(#damaskTile)"/>

  <!-- Soft Vignette Overlay -->
  <rect width="740" height="1050" fill="#FDF8F0" opacity="0.22"/>

  <!-- Central Archway -->
  <path d="M54,1050 L54,375 C54,170 190,42 370,42 C550,42 686,170 686,375 L686,1050 Z"
        fill="url(#archFill)" stroke="#E3C393" stroke-width="2.2"/>
</svg>
`;

// 2. Four Hanging Golden Lanterns (2 Left, 2 Right)
const singleLantern = (x: number, chainLen: number, idSuffix: string) => `
  <g transform="translate(${x}, 0)">
    <defs>
      <radialGradient id="lglow${idSuffix}" cx="50%" cy="55%" r="50%">
        <stop offset="0%" stop-color="#FFFDE7" stop-opacity="0.95"/>
        <stop offset="45%" stop-color="#FFD54F" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#FFB300" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="lgold${idSuffix}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#B88028"/>
        <stop offset="50%" stop-color="#F6D365"/>
        <stop offset="100%" stop-color="#A66D19"/>
      </linearGradient>
    </defs>
    <!-- Chain -->
    <line x1="0" y1="0" x2="0" y2="${chainLen}" stroke="#C9973E" stroke-width="1.6" stroke-dasharray="4 2"/>
    <circle cx="0" cy="${chainLen}" r="3.5" fill="none" stroke="#C9973E" stroke-width="1.5"/>
    <!-- Lantern Body -->
    <g transform="translate(0, ${chainLen + 3})">
      <circle cx="0" cy="44" r="38" fill="url(#lglow${idSuffix})"/>
      <!-- Top Dome -->
      <path d="M-12,16 Q0,2 12,16 Z" fill="url(#lgold${idSuffix})" stroke="#8C5811" stroke-width="0.8"/>
      <rect x="-15" y="16" width="30" height="5" rx="1.5" fill="url(#lgold${idSuffix})" stroke="#8C5811" stroke-width="0.7"/>
      <!-- Glowing Glass Chamber -->
      <rect x="-13" y="21" width="26" height="36" fill="#FFF8DC" stroke="#A66D19" stroke-width="1.2"/>
      <rect x="-10" y="24" width="20" height="30" fill="#FFFDE7"/>
      <!-- Lattice Bars -->
      <line x1="-5" y1="21" x2="-5" y2="57" stroke="#C9973E" stroke-width="1"/>
      <line x1="5" y1="21" x2="5" y2="57" stroke="#C9973E" stroke-width="1"/>
      <path d="M-13,32 Q0,27 13,32" fill="none" stroke="#C9973E" stroke-width="0.9"/>
      <path d="M-13,46 Q0,41 13,46" fill="none" stroke="#C9973E" stroke-width="0.9"/>
      <!-- Bottom Base & Finial -->
      <rect x="-15" y="57" width="30" height="4.5" rx="1" fill="url(#lgold${idSuffix})" stroke="#8C5811" stroke-width="0.7"/>
      <path d="M-11,61.5 L11,61.5 L0,73 Z" fill="url(#lgold${idSuffix})" stroke="#8C5811" stroke-width="0.8"/>
      <circle cx="0" cy="75" r="2.2" fill="#C9973E"/>
    </g>
  </g>
`;

export const hangingLanternsSvg = `
<svg viewBox="0 0 740 420" width="740" height="420" class="lotus-lanterns-svg" xmlns="http://www.w3.org/2000/svg">
  ${singleLantern(82, 272, '1')}
  ${singleLantern(134, 174, '2')}
  ${singleLantern(606, 174, '3')}
  ${singleLantern(658, 272, '4')}
</svg>
`;

// 3. Ganesha Emblem (User-uploaded transparent PNG, slightly larger to fill arch top)
export const ganeshaLineArtSvg = `
<img src="./images/ganesha-lotus.webp" alt="Shree Ganesha" class="lotus-ganesha-img" style="width:112px;height:128px;object-fit:contain;display:block;" />
`;

// 4. Left & Right Side Pink Lotus + Calla Lilies (User-uploaded transparent PNGs)
export const leftLotusStemsSvg = `
<img src="./images/lotus-left.webp" alt="Left Lotus Flowers" class="lotus-left-img" style="width:195px;height:621px;object-fit:contain;display:block;" />
`;

export const rightLotusCallaSvg = `
<img src="./images/lotus-right.webp" alt="Right Lotus Flowers" class="lotus-right-img" style="width:196px;height:621px;object-fit:contain;display:block;" />
`;

// 5. Bottom-Left Romantic Couple (User-uploaded transparent PNG)
export const bottomLeftCoupleSvg = `
<img src="./images/couple-lotus.webp" alt="Bride and Groom" class="lotus-couple-img" style="width:190px;height:330px;object-fit:contain;display:block;" />
`;

import QRCode from 'qrcode';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { weddingConfig, type WeddingDetailsLanguage } from '../config/wedding-details.config';
import {
  damaskArchBgSvg,
  hangingLanternsSvg,
  ganeshaLineArtSvg,
  leftLotusStemsSvg,
  rightLotusCallaSvg,
  bottomLeftCoupleSvg,
} from '../assets/lotus-ornaments';

export type CardLanguage = 'en' | 'gu';

export interface CardRenderOptions {
  lang: CardLanguage;
  guestName: string;
}

export interface GeneratedCardData {
  page1Html: string;
  websiteQrDataUrl: string;
  mapQrDataUrl: string;
}

export async function prepareCardData(options: CardRenderOptions): Promise<GeneratedCardData> {
  const { lang, guestName } = options;
  const details: WeddingDetailsLanguage = weddingConfig.details[lang];
  const isGu = lang === 'gu';

  /* High-contrast QR codes matching the warm bronze-brown palette */
  const websiteQrDataUrl = await QRCode.toDataURL(details.websiteUrl, {
    margin: 1,
    width: 140,
    color: { dark: '#7A4319', light: '#FFFCF6' },
  });
  const mapQrDataUrl = await QRCode.toDataURL(details.mapLink, {
    margin: 1,
    width: 140,
    color: { dark: '#7A4319', light: '#FFFCF6' },
  });

  const displayGuestName = guestName.trim() || (isGu ? 'શ્રી સ્નેહીજન' : 'Respected Guest');

  const stripTitle = (name: string) => name.replace(/^(ચિ\.|Chi\.)\s*/i, '').trim();
  const firstName = stripTitle(details.groomFirst ? details.groom.name : details.bride.name);
  const secondName = stripTitle(details.groomFirst ? details.bride.name : details.groom.name);

  const monthText = isGu ? 'ફેબ્રુઆરી' : 'FEBRUARY';
  const dayNameText = isGu ? 'મંગળવાર' : 'TUESDAY';
  const dayNumText = isGu ? '૦૯' : '09';
  const timeText = details.functionTime;
  const yearText = isGu ? '૨૦૨૭' : '2027';

  const withFamilyText = isGu ? '॥ શ્રી ગણેશાય નમઃ ॥' : '॥ Shree Ganeshaya Namah ॥';
  const venueLabelText = isGu ? 'સ્થળ:' : 'Venue:';
  const parentsCompactText = isGu
    ? `(${details.groom.parents} તથા ${details.bride.parents})`
    : `(${details.groom.parents} & ${details.bride.parents})`;

  const page1Html = `
    <div class="lotus-card ${lang}" data-page="1">
      <!-- Background Damask + Arch -->
      <div class="lotus-layer lotus-layer-bg">${damaskArchBgSvg}</div>

      <!-- Left & Right Pink Lotus Flowers + Bottom-Right Calla Lilies -->
      <div class="lotus-layer lotus-layer-left-lotus">${leftLotusStemsSvg}</div>
      <div class="lotus-layer lotus-layer-right-lotus">${rightLotusCallaSvg}</div>

      <!-- 4 Hanging Glowing Lanterns -->
      <div class="lotus-layer lotus-layer-lanterns">${hangingLanternsSvg}</div>

      <!-- Bottom-Left Couple Illustration -->
      <div class="lotus-layer lotus-layer-couple">${bottomLeftCoupleSvg}</div>

      <!-- Centered Invitation Content -->
      <div class="lotus-content">

        <!-- 1. Ganesha Line-Art Emblem -->
        <div class="lotus-ganesha-wrap">
          ${ganeshaLineArtSvg}
        </div>

        <!-- 2. With Family Header -->
        <p class="lotus-with-family">${withFamilyText}</p>

        <!-- 3. Guest Name Slot -->
        <div class="lotus-guest-slot">
          <span class="lotus-guest-label">${details.guestLabel}</span>
          <span class="lotus-guest-name">${displayGuestName}</span>
        </div>

        <!-- 4. Couple Names Hero -->
        <div class="lotus-couple-block">
          <div class="lotus-person-name">${firstName}</div>
          <div class="lotus-ampersand">&amp;</div>
          <div class="lotus-person-name">${secondName}</div>
          <p class="lotus-parents-compact">${parentsCompactText}</p>
        </div>

        <!-- 5. Invitation Line -->
        <p class="lotus-invite-msg">${details.invitationMessage}</p>

        <!-- 6. Reception Title (above Date, same font size as Month) -->
        <div class="lotus-function-title">${isGu ? details.functionTitle : details.functionTitle.toUpperCase()}</div>

        <!-- 7. Date & Time Block (Month / Day | Date | Time / Year) -->
        <div class="lotus-date-section">
          <div class="lotus-month">${monthText}</div>
          <div class="lotus-date-row">
            <div class="lotus-date-wing">${dayNameText}</div>
            <div class="lotus-day-num">${dayNumText}</div>
            <div class="lotus-date-wing">${timeText}</div>
          </div>
          <div class="lotus-year">${yearText}</div>
        </div>

        <!-- 8. Venue & Hosts -->
        <div class="lotus-venue-block">
          <span class="lotus-venue-label">${venueLabelText}</span>
          <h3 class="lotus-venue-name">${details.venueName}</h3>
          <p class="lotus-venue-address">${details.venueAddress}</p>
          <p class="lotus-hosts-line">${isGu ? 'નિમંત્રક' : 'Hosts'}: ${details.hosts.name} • ${isGu ? 'મો.' : 'Mo.'} ${details.hosts.phone}</p>
        </div>

        <!-- 8. Interactive Map & Website QR Chips -->
        <div class="lotus-qr-row">
          <a href="${details.mapLink}" target="_blank" rel="noopener noreferrer" class="lotus-qr-chip map-theme">
            <img src="${mapQrDataUrl}" alt="Venue Map QR" class="lotus-qr-img" />
            <div class="lotus-qr-text">
              <span class="lotus-qr-title">${isGu ? 'સ્થળ નકશો ↗' : 'Location Map ↗'}</span>
              <span class="lotus-qr-sub">Google Maps</span>
            </div>
          </a>
          <a href="${details.websiteUrl}" target="_blank" rel="noopener noreferrer" class="lotus-qr-chip web-theme">
            <img src="${websiteQrDataUrl}" alt="Website QR" class="lotus-qr-img" />
            <div class="lotus-qr-text">
              <span class="lotus-qr-title">${isGu ? 'લગ્ન વેબસાઇટ ↗' : 'Wedding Website ↗'}</span>
              <span class="lotus-qr-sub">jinalwedsbhargav</span>
            </div>
          </a>
        </div>

        <!-- 9. Closing Blessing -->
        <p class="lotus-closing-msg">${details.closingMessage}</p>

      </div>
    </div>
  `;

  return { page1Html, websiteQrDataUrl, mapQrDataUrl };
}

export async function generateInvitationPdf(
  cardElement: HTMLElement,
  options: CardRenderOptions,
): Promise<{ blob: Blob; fileName: string; pdfUrl: string }> {
  const { lang, guestName } = options;
  const details = weddingConfig.details[lang];
  const fileName = weddingConfig.getFileName(guestName);

  await document.fonts.ready;
  await new Promise((r) => setTimeout(r, 250));

  /* A5 Portrait (148 × 210 mm), matches 740 × 1050 px (1:1.4189) */
  const pdfWidthMm = 148;
  const pdfHeightMm = 210;

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: [pdfWidthMm, pdfHeightMm],
    compress: true,
  });

  const canvas = await html2canvas(cardElement, {
    scale: 2.5,
    useCORS: true,
    backgroundColor: '#F6ECE0',
    logging: false,
    onclone: (clonedDoc) => {
      const el = clonedDoc.querySelector('.lotus-card') as HTMLElement | null;
      if (el) {
        el.style.transform = 'none';
        el.style.opacity = '1';
      }
    },
  });

  pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, pdfWidthMm, pdfHeightMm);

  /* Clickable Link Annotations — dynamically measured on the QR chips */
  const cardBox = (cardElement.querySelector('.lotus-card') as HTMLElement) ?? cardElement;
  const cardRect = cardBox.getBoundingClientRect();

  const addLink = (selector: string, url: string) => {
    const el = cardElement.querySelector(selector) as HTMLElement | null;
    if (!el || cardRect.width <= 0) return;
    const r = el.getBoundingClientRect();
    const x = ((r.left - cardRect.left) / cardRect.width) * pdfWidthMm;
    const y = ((r.top - cardRect.top) / cardRect.height) * pdfHeightMm;
    const w = (r.width / cardRect.width) * pdfWidthMm;
    const h = (r.height / cardRect.height) * pdfHeightMm;
    if (x >= 0 && y >= 0 && w > 0 && h > 0) {
      pdf.link(x, y, w, h, { url });
    }
  };

  addLink('.lotus-qr-chip.map-theme', details.mapLink);
  addLink('.lotus-qr-chip.web-theme', details.websiteUrl);

  const blob = pdf.output('blob');
  const pdfUrl = URL.createObjectURL(blob);
  return { blob, fileName, pdfUrl };
}

import { weddingConfig } from './config/wedding-details.config';
import { prepareCardData, generateInvitationPdf, type CardLanguage } from './pdf/card-renderer';

// Application State
let currentLang: CardLanguage = 'gu';
let guestName: string = '';
let currentPdfBlob: Blob | null = null;
let currentPdfFileName: string = '';
let isGeneratingPdf = false;

// DOM Elements
const screenLanguage = document.getElementById('screen-language')!;
const screenName = document.getElementById('screen-name')!;
const screenPreview = document.getElementById('screen-preview')!;

const headerLangSwitch = document.getElementById('header-lang-switch')!;
const btnBackToLang = document.getElementById('btn-back-to-lang')!;
const guestNameInput = document.getElementById('guest-name-input') as HTMLInputElement;
const nameError = document.getElementById('name-error')!;
const samplePillsContainer = document.getElementById('sample-pills-container')!;
const btnSubmitName = document.getElementById('btn-submit-name')!;

const previewStage = document.getElementById('preview-stage')!;
const offscreenTarget = document.getElementById('offscreen-render-target')!;
const toastElement = document.getElementById('toast')!;

const tabBtn1 = document.getElementById('tab-page-1')!;
const tabBtn2 = document.getElementById('tab-page-2')!;
const tabBtnAll = document.getElementById('tab-page-all')!;

const btnWhatsappShare = document.getElementById('btn-whatsapp-share')!;
const btnDownloadPdf = document.getElementById('btn-download-pdf')!;
const btnEditName = document.getElementById('btn-edit-name')!;
const btnPrintCard = document.getElementById('btn-print-card')!;
const btnMakeAnother = document.getElementById('btn-make-another')!;
const pdfFilenameDisplay = document.getElementById('pdf-filename-display')!;

// Screen Nav Labels
const backLangLabel = document.getElementById('back-lang-label')!;
const stepCounterText = document.getElementById('step-counter-text')!;
const nameScreenTitle = document.getElementById('name-screen-title')!;
const nameScreenSubtitle = document.getElementById('name-screen-subtitle')!;
const inputLabelText = document.getElementById('input-label-text')!;
const sampleTitleText = document.getElementById('sample-title-text')!;
const btnSubmitLabel = document.getElementById('btn-submit-label')!;
const previewScreenTitle = document.getElementById('preview-screen-title')!;
const previewScreenSub = document.getElementById('preview-screen-sub')!;
const btnWhatsappLabel = document.getElementById('btn-whatsapp-label')!;
const btnDownloadLabel = document.getElementById('btn-download-label')!;
const btnEditLabel = document.getElementById('btn-edit-label')!;
const btnPrintLabel = document.getElementById('btn-print-label')!;
const btnAnotherLabel = document.getElementById('btn-another-label')!;

const sampleNames = {
  gu: [
    'શ્રી કનુભાઈ વાડદોરીયા',
    'શ્રી રમેશભાઈ પટેલ અને સહપરિવાર',
    'શ્રી હાર્દિકભાઈ પટેલ',
    'સૌ. કિંજલબેન અને પરિવાર',
  ],
  en: [
    'Shri Kanubhai Vadodariya',
    'Shri Rameshbhai Patel & Family',
    'Shri Hardikbhai Patel',
    'Mrs. Kinjalben & Family',
  ],
};

function showToast(message: string, duration = 3500) {
  toastElement.textContent = message;
  toastElement.classList.add('show');
  setTimeout(() => {
    toastElement.classList.remove('show');
  }, duration);
}

function setScreen(screen: 'language' | 'name' | 'preview') {
  screenLanguage.classList.remove('active');
  screenName.classList.remove('active');
  screenPreview.classList.remove('active');

  if (screen === 'language') {
    screenLanguage.classList.add('active');
  } else if (screen === 'name') {
    screenName.classList.add('active');
    updateNameScreenStrings();
    guestNameInput.focus();
  } else if (screen === 'preview') {
    screenPreview.classList.add('active');
    updatePreviewScreenStrings();
  }
}

function updateNameScreenStrings() {
  const isGu = currentLang === 'gu';
  backLangLabel.textContent = isGu ? 'પાછા / Back' : 'Back / પાછા';
  stepCounterText.textContent = isGu ? 'પગલું ૨/૩' : 'Step 2 of 3';
  nameScreenTitle.textContent = isGu ? 'આમંત્રિત મહેમાનનું નામ' : "Invited Guest's Name";
  nameScreenSubtitle.textContent = isGu 
    ? 'કંકોત્રી પર છાપવા માટે મહેમાન અથવા પરિવારનું નામ લખો'
    : 'Enter guest or family name to personalize the card';
  inputLabelText.textContent = isGu ? 'મહેમાનનું નામ (Guest Name):' : "Guest's Name (To):";
  guestNameInput.placeholder = isGu ? 'દા.ત. શ્રી કનુભાઈ વાડદોરીયા' : 'e.g. Shri Kanubhai Vadodariya';
  sampleTitleText.textContent = isGu ? 'ઉદાહરણ તરીકે પસંદ કરો (Quick Examples):' : 'Click to use sample name:';
  btnSubmitLabel.textContent = isGu ? 'કંકોત્રી જુઓ (Preview Invitation)' : 'Preview Invitation';

  // Render Sample Pills
  samplePillsContainer.innerHTML = '';
  sampleNames[currentLang].forEach((sample) => {
    const pill = document.createElement('button');
    pill.className = 'sample-pill-btn';
    pill.textContent = sample;
    pill.type = 'button';
    pill.addEventListener('click', () => {
      guestNameInput.value = sample;
      nameError.classList.remove('show');
    });
    samplePillsContainer.appendChild(pill);
  });
}

function updatePreviewScreenStrings() {
  const isGu = currentLang === 'gu';
  previewScreenTitle.textContent = isGu ? 'તમારી કંકોત્રી તૈયાર છે' : 'Your Invitation is Ready';
  previewScreenSub.textContent = isGu 
    ? 'નીચે કંકોત્રી ચકાસો અને WhatsApp પર PDF શેર કરો'
    : 'Review your personalized invitation below and share on WhatsApp';

  tabBtn1.textContent = isGu ? 'પાનું ૧ (Cover)' : 'Page 1 (Cover)';
  tabBtn2.textContent = isGu ? 'પાનું ૨ (Details)' : 'Page 2 (Details)';
  tabBtnAll.textContent = isGu ? 'બંને પાના (Both)' : 'Both Pages';

  btnWhatsappLabel.textContent = isGu ? 'WhatsApp પર PDF મોકલો' : 'Share PDF on WhatsApp';
  btnDownloadLabel.textContent = isGu ? 'PDF ડાઉનલોડ કરો' : 'Download PDF';
  btnEditLabel.textContent = isGu ? 'નામ બદલો' : 'Edit Name';
  btnPrintLabel.textContent = isGu ? 'પ્રિન્ટ કરો' : 'Print';
  btnAnotherLabel.textContent = isGu ? 'બીજું કાર્ડ બનાવો' : 'Make Another';
}

async function renderCardPreview() {
  previewStage.innerHTML = '<div style="padding: 40px; color: #7A1F2B; font-weight: 700;"><span class="spinner"></span> કંકોત્રી તૈયાર થઈ રહી છે...</div>';

  try {
    const cardData = await prepareCardData({
      lang: currentLang,
      guestName,
    });

    // Populate preview stage (1-page card)
    previewStage.innerHTML = `
      <div id="preview-page-1" class="preview-page-wrapper">
        ${cardData.page1Html}
      </div>
    `;

    // Populate offscreen target for high-res PDF generation
    offscreenTarget.innerHTML = `
      <div id="pdf-render-page-1">${cardData.page1Html}</div>
    `;

    currentPdfFileName = weddingConfig.getFileName(guestName);
    pdfFilenameDisplay.textContent = `📄 ${currentPdfFileName}`;

    // Generate PDF in background so share and download are instant
    generatePdfInBackground();
  } catch (err) {
    console.error('Error rendering card preview:', err);
    previewStage.innerHTML = '<p style="color: red;">Error preparing card. Please try again.</p>';
  }
}

async function generatePdfInBackground() {
  if (isGeneratingPdf) return;
  isGeneratingPdf = true;

  try {
    const p1El = document.getElementById('pdf-render-page-1') as HTMLElement;

    if (p1El) {
      const result = await generateInvitationPdf(p1El, {
        lang: currentLang,
        guestName,
      });
      currentPdfBlob = result.blob;
      currentPdfFileName = result.fileName;
    }
  } catch (e) {
    console.error('Background PDF generation error:', e);
  } finally {
    isGeneratingPdf = false;
  }
}

async function handleDownloadPdf() {
  const btn = btnDownloadPdf;
  const originalHtml = btn.innerHTML;
  btn.innerHTML = `<span class="spinner"></span> <span>${currentLang === 'gu' ? 'તૈયાર થાય છે...' : 'Preparing...'}</span>`;
  btn.style.pointerEvents = 'none';

  try {
    if (!currentPdfBlob) {
      const p1El = document.getElementById('pdf-render-page-1') as HTMLElement;
      const result = await generateInvitationPdf(p1El, { lang: currentLang, guestName });
      currentPdfBlob = result.blob;
      currentPdfFileName = result.fileName;
    }

    const downloadUrl = URL.createObjectURL(currentPdfBlob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = currentPdfFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(currentLang === 'gu' ? 'PDF સફળતાપૂર્વક ડાઉનલોડ થઈ ગઈ!' : 'PDF downloaded successfully!');
  } catch (err) {
    console.error('Download error:', err);
    showToast(currentLang === 'gu' ? 'ડાઉનલોડમાં ક્ષતિ આવી.' : 'Download failed. Please try again.');
  } finally {
    btn.innerHTML = originalHtml;
    btn.style.pointerEvents = 'auto';
  }
}

async function handleWhatsappShare() {
  const btn = btnWhatsappShare;
  const originalHtml = btn.innerHTML;
  btn.innerHTML = `<span class="spinner"></span> <span>${currentLang === 'gu' ? 'શેર થાય છે...' : 'Sharing...'}</span>`;
  btn.style.pointerEvents = 'none';

  try {
    if (!currentPdfBlob) {
      const p1El = document.getElementById('pdf-render-page-1') as HTMLElement;
      const result = await generateInvitationPdf(p1El, { lang: currentLang, guestName });
      currentPdfBlob = result.blob;
      currentPdfFileName = result.fileName;
    }

    const fileName = currentPdfFileName;
    const file = new File([currentPdfBlob], fileName, { type: 'application/pdf' });
    const websiteUrl = weddingConfig.details[currentLang].websiteUrl;
    
    const shareText = currentLang === 'gu'
      ? `સ્નેહીજન, ચિ. ભાર્ગવ અને ચિ. જીનલના શુભ લગ્ન પ્રસંગ (ભોજન સમારંભ) નું હાર્દિક નિમંત્રણ કંકોત્રી.\nતારીખ: ૦૯-૦૨-૨૦૨૭, અવસર પાર્ટી પ્લોટ, વિજાપુર.\nવેબસાઇટ: ${websiteUrl}`
      : `Warm wedding invitation of Chi. Bhargav & Chi. Jinal (Reception).\nDate: 09-02-2027 at Avasar Party Plot, Vijapur.\nWebsite: ${websiteUrl}`;

    // Test if device supports sharing PDF files directly via Web Share API
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: fileName.replace('.pdf', ''),
          text: shareText,
        });
        showToast(currentLang === 'gu' ? 'WhatsApp પર કંકોત્રી શેર થઈ ગઈ!' : 'Shared successfully!');
        return;
      } catch (shareErr) {
        if ((shareErr as Error).name === 'AbortError') {
          return;
        }
        console.warn('Direct file sharing aborted or failed, falling back:', shareErr);
      }
    }

    // Fallback for Desktop browsers or browsers where file sharing is not supported:
    // 1. Download the personalized PDF automatically
    const downloadUrl = URL.createObjectURL(currentPdfBlob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // 2. Open WhatsApp Web / App with message
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(waUrl, '_blank');
    showToast(
      currentLang === 'gu'
        ? `"${fileName}" ડાઉનલોડ થઈ ગઈ છે! WhatsApp ખુલી ગયું છે, ફાઇલ અટેચ કરીને મોકલો.`
        : `"${fileName}" downloaded! WhatsApp opened; attach the file to send.`
    );
  } catch (err) {
    console.error('WhatsApp share error:', err);
    showToast(currentLang === 'gu' ? 'શેર કરવામાં મુશ્કેલી આવી.' : 'Share action failed.');
  } finally {
    btn.innerHTML = originalHtml;
    btn.style.pointerEvents = 'auto';
  }
}

function handlePrint() {
  window.print();
}

// Event Listeners
document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const target = (e.currentTarget as HTMLElement).dataset.lang as CardLanguage;
    currentLang = target;
    setScreen('name');
  });
});

headerLangSwitch.addEventListener('click', () => {
  currentLang = currentLang === 'gu' ? 'en' : 'gu';
  showToast(currentLang === 'gu' ? 'ગુજરાતી ભાષા પસંદ કરી' : 'English language selected');
  if (screenName.classList.contains('active')) {
    updateNameScreenStrings();
  } else if (screenPreview.classList.contains('active')) {
    updatePreviewScreenStrings();
    renderCardPreview();
  }
});

btnBackToLang.addEventListener('click', () => {
  setScreen('language');
});

btnSubmitName.addEventListener('click', () => {
  const val = guestNameInput.value.trim();
  if (!val) {
    nameError.textContent = currentLang === 'gu' 
      ? 'કૃપા કરીને મહેમાનનું નામ લખો.' 
      : 'Please enter guest name.';
    nameError.classList.add('show');
    guestNameInput.focus();
    return;
  }
  nameError.classList.remove('show');
  guestName = val;
  setScreen('preview');
  renderCardPreview();
});

guestNameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    btnSubmitName.click();
  } else {
    nameError.classList.remove('show');
  }
});

btnDownloadPdf.addEventListener('click', handleDownloadPdf);
btnWhatsappShare.addEventListener('click', handleWhatsappShare);
btnPrintCard.addEventListener('click', handlePrint);

btnEditName.addEventListener('click', () => {
  setScreen('name');
});

btnMakeAnother.addEventListener('click', () => {
  guestNameInput.value = '';
  guestName = '';
  currentPdfBlob = null;
  setScreen('name');
});

// Initialize on Load
setScreen('language');

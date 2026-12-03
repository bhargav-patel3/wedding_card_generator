export interface WeddingDetailsLanguage {
  invocation: string;
  shloka: string;
  familyBlessings: string;
  invitationMessage: string;
  groom: {
    name: string;
    parents: string;
    nativePlace: string;
  };
  bride: {
    name: string;
    parents: string;
    nativePlace: string;
  };
  groomFirst: boolean;
  functionTitle: string;
  functionDate: string;
  functionTime: string;
  venueName: string;
  venueAddress: string;
  mapLink: string;
  websiteUrl: string;
  hosts: {
    name: string;
    address: string;
    phone: string;
  };
  closingMessage: string;
  guestLabel: string;
}

export interface WeddingConfig {
  coupleTitle: {
    en: string;
    gu: string;
  };
  eventDate: {
    en: string;
    gu: string;
  };
  defaultFileName: string;
  getFileName: (guestName?: string) => string;
  details: {
    en: WeddingDetailsLanguage;
    gu: WeddingDetailsLanguage;
  };
  // Design tokens
  typography: {
    displayFont: string;
    headingFont: string;
    bodyFont: string;
    gujaratiDisplayFont: string;
    gujaratiBodyFont: string;
    lineHeight: string;
  };
  colours: {
    paperBg: string;
    textPrimary: string;
    textSecondary: string;
    accentGold: string;
    accentGoldEnhanced: string;
    accentGoldRich: string;
    accentEmerald: string;
    accentEmeraldDeep: string;
    accentRose: string;
    borderSubtle: string;
  };
  layout: {
    cardWidth: number;
    cardHeight: number;
    safeMargin: number;
    nameSlotWidth: number;
    nameSlotHeight: number;
    toranHeight: number;
    cornerOrnamentSize: number;
  };
}

export const weddingConfig: WeddingConfig = {
  coupleTitle: {
    en: 'Chi. Bhargav & Chi. Jinal',
    gu: 'ચિ. ભાર્ગવ અને ચિ. જીનલ',
  },
  eventDate: {
    en: 'Tuesday, 09 February 2027',
    gu: 'મંગળવાર, ૦૯ ફેબ્રુઆરી ૨૦૨૭',
  },
  defaultFileName: 'Invitation By Jasvantbhai Patel',
  getFileName: (guestName?: string) => {
    const clean = guestName ? guestName.trim().replace(/[\\/:*?"<>|]/g, '') : '';
    if (clean) {
      return `Invitation By Jasvantbhai Patel - ${clean}.pdf`;
    }
    return 'Invitation By Jasvantbhai Patel.pdf';
  },
  typography: {
    displayFont: "'Great Vibes', cursive",
    headingFont: "'Cormorant Garamond', serif",
    bodyFont: "'Playfair Display', serif",
    gujaratiDisplayFont: "'AMSDarsh', serif",
    gujaratiBodyFont: "'Noto Serif Gujarati', serif",
    lineHeight: '1.3',
  },
  colours: {
    paperBg: '#FBF6EC',
    textPrimary: '#2E1F1A',
    textSecondary: '#7A1F2B',
    accentGold: '#B8892D',
    accentGoldEnhanced: '#D4AF37',
    accentGoldRich: '#E6C85C',
    accentEmerald: '#1F5C45',
    accentEmeraldDeep: '#0A6E5C',
    accentRose: '#C58F6B',
    borderSubtle: 'rgba(184, 137, 45, 0.3)',
  },
  layout: {
    cardWidth: 148,
    cardHeight: 210,
    safeMargin: 8,
    nameSlotWidth: 110,
    nameSlotHeight: 18,
    toranHeight: 12,
    cornerOrnamentSize: 20,
  },
  details: {
    en: {
      invocation: '॥ Shri Ganeshaya Namah ॥  ॥ Shri Umiya Mataye Namah ॥',
      shloka: 'O Lord Ganesha of the curved trunk, radiant as a million suns, remove all obstacles from all my undertakings',
      familyBlessings: 'With the divine blessings of our revered grandparents\nShri Sankabhai Patel & Shrimati Menaben Patel',
      invitationMessage: 'With the grace of the Almighty, we joyfully invite you and your family to bless the wedding of our beloved children. Your presence will make the occasion complete.',
      groomFirst: true,
      groom: {
        name: 'Chi. Bhargav',
        parents: "Smt. Gitaben & Shri Jasvantbhai Patel's son",
        nativePlace: 'Resident of Sundarpur',
      },
      bride: {
        name: 'Chi. Jinal',
        parents: "Smt. Anjanaben & Shri Jagdishbhai Patel's daughter",
        nativePlace: 'Resident of Sundarpur',
      },
      functionTitle: 'Reception',
      functionDate: 'Tuesday, 09-02-2027 (9 February 2027)',
      functionTime: 'Evening 6:00 pm',
      venueName: 'Avasar Party Plot',
      venueAddress: 'Bhavsor Chokdi, Vijapur-Visnagar Road, Vijapur - 382870',
      mapLink: 'https://maps.app.goo.gl/iQbsweJDTccwT8jm7',
      websiteUrl: 'https://jinalwedsbhargav.vercel.app/',
      hosts: {
        name: 'Shri Jasvantbhai Patel & family',
        address: '40, Umiya Homes, Vijapur-Visnagar Road, Vijapur - 382870',
        phone: '9925228249',
      },
      closingMessage: 'Your presence is our greatest blessing',
      guestLabel: 'To,',
    },
    gu: {
      invocation: '॥ શ્રી ગણેશાય નમઃ ॥  ॥ શ્રી ઉમિયા માતાયૈ નમઃ ॥',
      shloka: 'વક્રતુંડ મહાકાય સૂર્યકોટિ સમપ્રભ । નિર્વિઘ્નં કુરુ મે દેવ સર્વકાર્યેષુ સર્વદા ॥',
      familyBlessings: 'અમારા પૂજ્ય દાદા-દાદી\nશ્રી સાંકાભાઈ પટેલ તથા શ્રીમતી મેનાબેન પટેલના શુભ આશીર્વાદથી',
      invitationMessage: 'પરમકૃપાળુ પરમાત્માની અસીમ કૃપાથી અમારા સ્નેહીજનોના શુભ લગ્ન પ્રસંગે આપ સહપરિવાર પધારી નવદંપતીને આશીર્વાદ આપવા હાર્દિક નિમંત્રણ છે. આપની ઉપસ્થિતિથી અમારો પ્રસંગ દીપી ઉઠશે.',
      groomFirst: true,
      groom: {
        name: 'ચિ. ભાર્ગવ',
        parents: 'અ.સૌ. ગીતાબેન જસવંતભાઈ પટેલ ના સુપુત્ર',
        nativePlace: 'સુંદરપુર નિવાસી',
      },
      bride: {
        name: 'ચિ. જીનલ',
        parents: 'અ.સૌ. અંજનાબેન જગદીશભાઈ પટેલ ની સુપુત્રી',
        nativePlace: 'સુંદરપુર નિવાસી',
      },
      functionTitle: 'ભોજન સમારંભ',
      functionDate: 'મંગળવાર, ૦૯-૦૨-૨૦૨૭ (૯ ફેબ્રુઆરી ૨૦૨૭)',
      functionTime: 'સાંજે ૬:૦૦ કલાકે',
      venueName: 'અવસર પાર્ટી પ્લોટ',
      venueAddress: 'ભાવસોર ચોકડી, વિજાપુર-વિસનગર રોડ, વિજાપુર - ૩૮૨૮૭૦',
      mapLink: 'https://maps.app.goo.gl/iQbsweJDTccwT8jm7',
      websiteUrl: 'https://jinalwedsbhargav.vercel.app/',
      hosts: {
        name: 'શ્રી જસવંતભાઈ પટેલ તથા પરિવાર',
        address: '૪૦, ઉમિયા હોમ્સ, વિજાપુર-વિસનગર રોડ, વિજાપુર - ૩૮૨૮૭૦',
        phone: '9925228249',
      },
      closingMessage: 'આપની ઉપસ્થિતિ એ જ અમારા માટે સૌથી મોટા આશીર્વાદ.',
      guestLabel: 'પ્રતિ,',
    },
  },
};

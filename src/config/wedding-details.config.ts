export type Side = 'bride' | 'groom';
export type CardLanguage = 'en' | 'gu';

interface Family {
  name: string;
  parents: string;
  nativePlace: string;
  mother: string;
  father: string;
}

const receptions = {
  groom: {
    mapLink: 'https://maps.app.goo.gl/iQbsweJDTccwT8jm7',
    phone: '9925228249',
    en: {
      weekday: 'Tuesday', day: '09', time: 'Evening 6:00 pm',
      venueName: 'Avasar Party Plot',
      venueAddress: 'Bhavsor Chokdi, Vijapur-Visnagar Road, Vijapur',
    },
    gu: {
      weekday: 'મંગળવાર', day: '૦૯', time: 'સાંજે ૬:૦૦ કલાકે',
      venueName: 'અવસર પાર્ટી પ્લોટ',
      venueAddress: 'ભાવસોર ચોકડી, વિજાપુર-વિસનગર રોડ, વિજાપુર',
    },
  },
  bride: {
    mapLink: 'https://maps.app.goo.gl/4UPqNK21hgCnMSjW9',
    phone: '9726043127',
    en: {
      weekday: 'Saturday', day: '06', time: 'Morning 11:00 am',
      venueName: 'Sarvajanik Sanskrutik Samajvadi',
      venueAddress: '',
    },
    gu: {
      weekday: 'શનિવાર', day: '૦૬', time: 'સવારે ૧૧:૦૦ કલાકે',
      venueName: 'સાર્વજનિક સાંસ્કૃતિક સમાજવાડી',
      venueAddress: '',
    },
  },
};

export function invitationDetails(side: Side, lang: CardLanguage) {
  const copy = weddingConfig.details[lang];
  const first = copy[side];
  const second = copy[side === 'bride' ? 'groom' : 'bride'];
  const { mapLink, phone } = receptions[side];
  const event = receptions[side][lang];
  const month = lang === 'gu' ? 'ફેબ્રુઆરી' : 'February';
  const year = lang === 'gu' ? '૨૦૨૭' : '2027';
  return {
    ...copy, ...event, first, second, mapLink, phone, month, year,
    title: [first.name, second.name].join(lang === 'gu' ? ' અને ' : ' & '),
    date: `${event.weekday}, ${event.day} ${month} ${year}`,
  };
}

export interface WeddingDetailsLanguage {
  invocation: string;
  shloka: string;
  familyBlessings: string;
  invitationIntro: string;
  invitationMessage: string;
  groom: Family;
  bride: Family;
  functionTitle: string;
  websiteUrl: string;
  closingMessage: string;
  guestLabel: string;
}

export interface WeddingConfig {
  getFileName: (side: Side, guestName: string) => string;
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
  getFileName: (side, guestName) => {
    const clean = guestName.trim().replace(/[\\/:*?"<>|]/g, '');
    const host = weddingConfig.details.en[side].father.replace(/^Shri /, '');
    return `Invitation By ${host} - ${clean}.pdf`;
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
      invitationIntro: 'With the blessings of Shri Umiya Mataji, we joyfully announce the wedding of',
      invitationMessage: 'We warmly invite you to join us and bless the newlyweds.',
      groom: {
        name: 'Bhargav',
        parents: 'Son of Smt. Gitaben and Shri Jasvantbhai Sankabhai Patel',
        mother: 'Smt. Gitaben Jasvantbhai Patel',
        father: 'Shri Jasvantbhai Sankabhai Patel',
        nativePlace: 'Resident of Sundarpur',
      },
      bride: {
        name: 'Jinal',
        parents: 'Daughter of Smt. Anjanaben and Shri Jagdishbhai Prabhudas Patel',
        mother: 'Smt. Anjanaben Jagdishbhai Patel',
        father: 'Shri Jagdishbhai Prabhudas Patel',
        nativePlace: 'Resident of Sundarpur',
      },
      functionTitle: 'Reception',
      websiteUrl: 'https://jinalwedsbhargav.vercel.app/',
      closingMessage: 'Your presence is our greatest blessing',
      guestLabel: 'To,',
    },
    gu: {
      invocation: '॥ શ્રી ગણેશાય નમઃ ॥  ॥ શ્રી ઉમિયા માતાયૈ નમઃ ॥',
      shloka: 'વક્રતુંડ મહાકાય સૂર્યકોટિ સમપ્રભ । નિર્વિઘ્નં કુરુ મે દેવ સર્વકાર્યેષુ સર્વદા ॥',
      familyBlessings: 'અમારા પૂજ્ય દાદા-દાદી\nશ્રી સાંકાભાઈ પટેલ તથા શ્રીમતી મેનાબેન પટેલના શુભ આશીર્વાદથી',
      invitationIntro: 'સહર્ષ ખુશાલી સાથે જણાવવાનું કે શ્રી ઉમિયા માતાજીની અસીમ કૃપાથી',
      invitationMessage: 'ના લગ્ન નિમિત્તે પધારી નવદંપતીને આશીર્વાદ આપવા હાર્દિક નિમંત્રણ છે.',
      groom: {
        name: 'ચિ. ભાર્ગવ',
        parents: 'અ.સૌ. ગીતાબેન તથા શ્રી જસવંતભાઈ સાંકાભાઈ પટેલના સુપુત્ર',
        mother: 'અ.સૌ. ગીતાબેન જસવંતભાઈ પટેલ',
        father: 'શ્રી જસવંતભાઈ સાંકાભાઈ પટેલ',
        nativePlace: 'સુંદરપુર નિવાસી',
      },
      bride: {
        name: 'ચિ. જીનલ',
        parents: 'અ.સૌ. અંજનાબેન તથા શ્રી જગદીશભાઈ પ્રભુદાસ પટેલની સુપુત્રી',
        mother: 'અ.સૌ. અંજનાબેન જગદીશભાઈ પટેલ',
        father: 'શ્રી જગદીશભાઈ પ્રભુદાસ પટેલ',
        nativePlace: 'સુંદરપુર નિવાસી',
      },
      functionTitle: 'ભોજન સમારંભ',
      websiteUrl: 'https://jinalwedsbhargav.vercel.app/',
      closingMessage: 'આપની ઉપસ્થિતિ એ જ અમારા માટે સૌથી મોટા આશીર્વાદ.',
      guestLabel: 'પ્રતિ,',
    },
  },
};

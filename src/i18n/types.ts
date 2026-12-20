export type CourseCopy = {
  name: string;
  summary: string;
  body: string[];
  photoAlt: string;
  levels: { name: string; format: string; duration: string }[];
};

export type Messages = {
  htmlLang: string;
  skip: string;
  brandTag: string;
  nav: {
    courses: string;
    method: string;
    team: string;
    prices: string;
    faq: string;
    contact: string;
    menu: string;
    close: string;
  };
  langSwitch: string;
  cta: {
    telegram: string;
    whatsapp: string;
    bookPending: string;
    bookPendingNote: string;
  };
  footer: {
    rights: string;
    legal: string;
    privacy: string;
    cookies: string;
    follow: string;
    city: string;
    primary: string;
  };
  close: {
    kicker: string;
    title: string;
    lead: string;
  };
  home: {
    title: string;
    description: string;
    kicker: string;
    h1: string;
    lead: string;
    photoAlt: string;
    teacherPhotoAlt: string;
    bandAlt: string;
    photoCaption: string;
    bandCaption: string;
    teacherCaption: string;
    offer: string;
    coursesTitle: string;
    coursesLead: string;
    methodTitle: string;
    methodFacts: string[];
    teamTitle: string;
    pricesTitle: string;
    pricesLead: string;
    fromPrice: string;
    more: string;
  };
  courses: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    photoAlt: string;
    open: string;
    photoCaption: string;
    items: Record<'espanol' | 'english' | 'spanish-for-travel' | 'dele', CourseCopy>;
    level: string;
    format: string;
    duration: string;
    minutesShort: string;
    byProgramme: string;
    levelChips: Record<'espanol' | 'english' | 'spanish-for-travel' | 'dele', string>;
    formatChips: Record<'individual' | 'pair' | 'group', string>;
  };
  method: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    paragraphs: string[];
    steps: { title: string; body: string }[];
    photoAlt: string;
    photoCaption: string;
  };
  team: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    cristina: {
      name: string;
      role: string;
      place: string;
      bio: string;
      photoAlt: string;
    };
    agustin: {
      name: string;
      photoAlt: string;
    };
  };
  prices: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    spanish: string;
    english: string;
    individual: string;
    pair: string;
    group: string;
    trial: string;
    trialLead: string;
    perHour: string;
    packsTitle: string;
    pack4: string;
    pack8: string;
    pack24: string;
    conversionNote?: string;
    note: string;
  };
  faq: {
    title: string;
    description: string;
    h1: string;
    photoAlt: string;
    photoCaption: string;
    items: { q: string; a: string }[];
  };
  resources: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    photoAlt: string;
    photoCaption: string;
    open: string;
    blurbs: Record<
      | 'Wordwall'
      | 'Quizlet'
      | 'SpanishDict'
      | 'Linguee'
      | 'Instituto Cervantes'
      | 'BBC Learning English'
      | 'British Council',
      string
    >;
  };
  contact: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    photoAlt: string;
    photoCaption: string;
    writeLead: string;
    formTitle: string;
    formNote: string;
    name: string;
    reply: string;
    message: string;
    sendDisabled: string;
    channels: string;
    email: string;
  };
  legal: {
    noticeTitle: string;
    privacyTitle: string;
    cookiesTitle: string;
    noticeDescription: string;
    privacyDescription: string;
    cookiesDescription: string;
    updated: string;
  };
  notFound: {
    title: string;
    h1: string;
    lead: string;
    home: string;
  };
};

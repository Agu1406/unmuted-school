export type CourseCopy = {
  name: string;
  summary: string;
  body: string[];
  photoAlt: string;
  photoCaption: string;
  levels: { name: string; format: string; duration: string }[];
};

export type Messages = {
  htmlLang: string;
  skip: string;
  brandTag: string;
  nav: {
    home: string;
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
  langNames: Record<'uk' | 'es' | 'en', string>;
  cta: {
    telegram: string;
    whatsapp: string;
    telegramShort: string;
    whatsappShort: string;
    bookPending: string;
    bookPendingShort: string;
    bookPendingAria: string;
    bookPendingNote: string;
  };
  form: {
    title: string;
    lead: string;
    name: string;
    email: string;
    course: string;
    coursePlaceholder: string;
    message: string;
    privacy: string;
    privacyLink: string;
    adult: string;
    submit: string;
    sending: string;
    sent: string;
    unconfigured: string;
    consent: string;
    nameError: string;
    emailError: string;
    courseError: string;
    messageError: string;
    rate: string;
    sendError: string;
    honeypot: string;
  };
  footer: {
    rights: string;
    legal: string;
    privacy: string;
    cookies: string;
    follow: string;
    city: string;
    primary: string;
    pages: string;
    channels: string;
    legalNav: string;
    site: string;
  };
  crumbs: {
    label: string;
    home: string;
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
    methodSection: string;
    teamLead: string;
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
    noPair: string;
    noGroup: string;
    sectionTitle: string;
    detailTitle: string;
  };
  method: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    steps: { title: string; body: string }[];
    photoAlt: string;
    photoCaption: string;
    sectionTitle: string;
  };
  team: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    photoAlt: string;
    photoCaption: string;
    cristina: {
      name: string;
      role: string;
      place: string;
      bio: string;
      photoAlt: string;
      instagram: string;
    };
    agustin: {
      name: string;
      role: string;
      place: string;
      bio: string;
      photoAlt: string;
      site: string;
    };
    sectionTitle: string;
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
    sectionTitle: string;
    notesTitle: string;
    photoAlt: string;
    photoCaption: string;
  };
  faq: {
    title: string;
    description: string;
    h1: string;
    photoAlt: string;
    photoCaption: string;
    items: { q: string; a: string }[];
    sectionTitle: string;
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
    sectionTitle: string;
  };
  contact: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    photoAlt: string;
    photoCaption: string;
    writeLead: string;
    channels: string;
    email: string;
    calcomTitle: string;
  };
  trialBand: {
    title: string;
    lead: string;
    advantages: string[];
  };
  legal: {
    noticeTitle: string;
    privacyTitle: string;
    cookiesTitle: string;
    noticeDescription: string;
    privacyDescription: string;
    cookiesDescription: string;
    updated: string;
    photoAlt: string;
    photoCaption: string;
  };
  notFound: {
    title: string;
    h1: string;
    lead: string;
    home: string;
    photoAlt: string;
    photoCaption: string;
  };
};

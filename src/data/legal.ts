import { contacts, legalControllers, type Locale } from './site';
import { legalSecretsComplete, loadLegalSecrets } from './legal-secrets';

const PUBLIC_HOST = 'https://unmuted-school.vercel.app';
const PUBLIC_HOME = `${PUBLIC_HOST}/uk/`;

function gap(locale: Locale, filled: string, empty: Record<Locale, string>): string {
  return filled || empty[locale];
}

function identityLines(locale: Locale) {
  const secrets = loadLegalSecrets();
  const complete = legalSecretsComplete(secrets);
  const nif = gap(locale, secrets.nifAgustin, {
    uk: 'очікує завантаження в середовищі публікації',
    es: 'pendiente de carga en el entorno de publicación',
    en: 'pending load in the publishing environment',
  });
  const nie = gap(locale, secrets.nieCristina, {
    uk: 'очікує завантаження в середовищі публікації',
    es: 'pendiente de carga en el entorno de publicación',
    en: 'pending load in the publishing environment',
  });
  const address = complete
    ? `${secrets.domicilio}, ${secrets.cp} ${secrets.municipio}`
    : gap(locale, '', {
        uk: 'адреса для повідомлень очікує завантаження в середовищі публікації',
        es: 'domicilio de notificaciones pendiente de carga en el entorno de publicación',
        en: 'notice address pending load in the publishing environment',
      });
  return { nif, nie, address, complete };
}

export function legalNotice(locale: Locale): string[] {
  const { agustin, cristina } = legalControllers;
  const { nif, nie, address } = identityLines(locale);
  const mail = `${contacts.emails.agustin} y ${contacts.emails.cristina}`;

  if (locale === 'uk') {
    return [
      `Власники сайту: ${agustin}, NIF ${nif}, і ${cristina}, NIE ${nie}.`,
      `Адреса для повідомлень: ${address}, Іспанія.`,
      `Електронна пошта: ${contacts.emails.agustin} і ${contacts.emails.cristina}.`,
      'Сайт: UNMUTED Language School. Діяльність: викладання мов онлайн і очно в Малазі та Мадриді.',
      'Користування сайтом інформує про пропозицію. Оплата на сайті не відбувається. Актуальні ціни: /uk/precios/.',
      'Тексти і фотографії належать проєкту. Шрифти Literata і Manrope використовуються за ліцензією OFL.',
      `Поточний хост: ${PUBLIC_HOST}. Головна адреса: ${PUBLIC_HOME}. Власний домен ще не куплено.`,
    ];
  }
  if (locale === 'es') {
    return [
      `Titulares: ${agustin}, NIF ${nif}, y ${cristina}, NIE ${nie}.`,
      `Domicilio a efectos de notificaciones: ${address}, España.`,
      `Correo: ${mail}.`,
      'Sitio: UNMUTED Language School. Actividad: enseñanza de idiomas, online y presencial en Málaga y Madrid.',
      'El uso del sitio informa de la oferta. El cobro no ocurre en la web. Precios vigentes: /es/precios/.',
      'Textos y fotos del proyecto. Fuentes Literata y Manrope bajo licencia OFL.',
      `Host actual: ${PUBLIC_HOST}. URL principal: ${PUBLIC_HOME}. El dominio propio aún no está comprado.`,
    ];
  }
  return [
    `Site owners: ${agustin}, NIF ${nif}, and ${cristina}, NIE ${nie}.`,
    `Address for notices: ${address}, Spain.`,
    `Email: ${contacts.emails.agustin} and ${contacts.emails.cristina}.`,
    'Site: UNMUTED Language School. Activity: language teaching, online and in person in Málaga and Madrid.',
    'Using the site informs you about the offer. Payment does not take place on the website. Current prices: /en/precios/.',
    'Texts and photographs belong to the project. Literata and Manrope fonts are used under the OFL licence.',
    `Current host: ${PUBLIC_HOST}. Main URL: ${PUBLIC_HOME}. A custom domain is not purchased yet.`,
  ];
}

export function privacyPolicy(locale: Locale): string[] {
  const { agustin, cristina, city, country } = legalControllers;
  const { nif, nie, address } = identityLines(locale);
  const place = `${city}, ${country[locale]}`;

  if (locale === 'uk') {
    return [
      `Відповідальні: ${agustin} (NIF ${nif}) і ${cristina} (NIE ${nie}), ${place}. Адреса для повідомлень: ${address}. Контакт: ${contacts.emails.agustin} або ${contacts.emails.cristina}.`,
      'Сайт статичний. Форми немає. Облікових записів немає. Розсилки немає.',
      'Якщо ви пишете в Telegram, WhatsApp, Instagram, TikTok або на email, ми отримуємо дані, які ви самі надсилаєте: ім’я або нік, текст повідомлення і ті контактні дані, які додасте.',
      'Мета: відповісти, узгодити пробне заняття і організувати заняття. Правова підстава: ваш запит і заходи до можливого договору про заняття, а також законний інтерес відповісти на звернення.',
      'Строк: час листування і організації занять, а також строки, які вимагає закон, якщо вони застосовні. Ми не продаємо дані і не ведемо рекламну аналітику.',
      'Одержувачі: хостинг Vercel для віддачі сторінок і сервіси Telegram, WhatsApp, Instagram, TikTok і пошти, якими користуєтеся ви. Ці сервіси можуть обробляти дані за межами ЄЕЗ за своїми правилами і гарантіями.',
      'Права: доступ, виправлення, видалення, обмеження, перенесення, заперечення і відкликання згоди, якщо вона була підставою. Пишіть на вказані адреси. Також можна подати скаргу до AEPD (www.aepd.es).',
      'На сайті немає облікових записів і форми. Активно дані неповнолітніх тут не збираються.',
    ];
  }
  if (locale === 'es') {
    return [
      `Responsables: ${agustin} (NIF ${nif}) y ${cristina} (NIE ${nie}), ${place}. Domicilio de notificaciones: ${address}. Contacto: ${contacts.emails.agustin} o ${contacts.emails.cristina}.`,
      'El sitio es estático. No hay formulario. No hay cuentas. No hay newsletter.',
      'Si escribes por Telegram, WhatsApp, Instagram, TikTok o email, recibimos los datos que tú envías: nombre o alias, el texto del mensaje y los datos de contacto que añadas.',
      'Fines: responder, concretar la clase de prueba y organizar las clases. Base jurídica: tu solicitud y las medidas previas a un posible contrato de clases, y el interés legítimo de atender el mensaje.',
      'Plazo: el tiempo de la conversación y de la organización de las clases, más los plazos legales si aplican. No vendemos datos ni usamos analítica publicitaria.',
      'Destinatarios: el hosting Vercel que sirve las páginas, y Telegram, WhatsApp, Instagram, TikTok y el correo que uses. Esos servicios pueden tratar datos fuera del EEE según sus normas y garantías.',
      'Derechos: acceso, rectificación, supresión, limitación, portabilidad, oposición y retirada del consentimiento si esa fuera la base. Escribe a esas direcciones. También puedes reclamar ante la AEPD (www.aepd.es).',
      'En el sitio no hay cuentas ni formulario. Aquí no se recogen de forma activa datos de menores.',
    ];
  }
  return [
    `Controllers: ${agustin} (NIF ${nif}) and ${cristina} (NIE ${nie}), ${place}. Notice address: ${address}. Contact: ${contacts.emails.agustin} or ${contacts.emails.cristina}.`,
    'The site is static. There is no form. There are no accounts. There is no newsletter.',
    'If you write on Telegram, WhatsApp, Instagram, TikTok, or email, we receive the data you send: name or handle, the message text, and any contact details you add.',
    'Purposes: reply, arrange the trial class, and organise lessons. Legal basis: your request and steps prior to a possible class contract, plus the legitimate interest of answering the message.',
    'Retention: the time of the conversation and class organisation, plus any legal periods that apply. We do not sell data and we do not use advertising analytics.',
    'Recipients: Vercel hosting that serves the pages, and Telegram, WhatsApp, Instagram, TikTok, and the email service you use. Those services may process data outside the EEA under their own rules and safeguards.',
    'Rights: access, rectification, erasure, restriction, portability, objection, and withdrawal of consent if that was the basis. Write to those addresses. You may also complain to the AEPD (www.aepd.es).',
    'The site has no accounts and no form. It does not actively collect data from minors.',
  ];
}

export function cookiesPolicy(locale: Locale): string[] {
  if (locale === 'uk') {
    return [
      'Цей сайт не ставить рекламних і аналітичних cookie. Банера немає, бо немає необов’язкових cookie під час звичайного перегляду.',
      'Можуть використовуватися лише технічні механізми, потрібні щоб відкрити сторінку. Зміна мови запитує HTML того самого сайту і не ставить cookie.',
      'Посилання на Telegram, WhatsApp, Instagram, TikTok і навчальні ресурси ведуть на сторонні сайти з їхніми правилами.',
      'Віджет Cal.com ще не вбудований: публічне посилання не підтверджене. Коли з’явиться бронювання, політику cookie оновимо.',
    ];
  }
  if (locale === 'es') {
    return [
      'Este sitio no instala cookies de publicidad ni de analítica. No hay banner porque no hay cookies no esenciales en la visita normal.',
      'Solo pueden intervenir mecanismos técnicos necesarios para mostrar la página. El cambio de idioma pide el HTML del mismo sitio y no instala cookies.',
      'Los enlaces a Telegram, WhatsApp, Instagram, TikTok y recursos de estudio llevan a sitios de terceros, con sus propias normas.',
      'El widget de Cal.com aún no está incrustado: el enlace público no está confirmado. Cuando exista la reserva, actualizaremos esta política.',
    ];
  }
  return [
    'This site does not set advertising or analytics cookies. There is no banner because a normal visit does not use non-essential cookies.',
    'Only technical mechanisms needed to show the page may apply. Switching language fetches HTML from the same site and does not set cookies.',
    'Links to Telegram, WhatsApp, Instagram, TikTok, and study resources go to third-party sites with their own rules.',
    'The Cal.com widget is not embedded yet: the public link is not confirmed. When booking exists, we will update this policy.',
  ];
}

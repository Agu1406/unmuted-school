import { contacts, legalControllers, type Locale } from './site';

export function legalNotice(locale: Locale): string[] {
  const { agustin, cristina, city, country } = legalControllers;
  const place = `${city}, ${country[locale]}`;
  if (locale === 'uk') {
    return [
      `Цей сайт UNMUTED Language School ведуть ${agustin} та ${cristina}. Місце для цілей сайту: ${place}.`,
      `Контакт: ${contacts.emails.agustin} і ${contacts.emails.cristina}. Повна поштова адреса та податкові номери в публічному репозиторії не публікуються.`,
      'Діяльність: викладання мов онлайн і очно (Малага та Мадрид).',
      'Домен сайту ще не обрано остаточно. Канонічні адреси тимчасово використовують службовий маркер, доки не з’явиться справжній домен.',
      'Тексти курсів і цін можуть оновлюватися. Актуальні ціни вказані на сторінці цін.',
    ];
  }
  if (locale === 'es') {
    return [
      `Este sitio de UNMUTED Language School lo llevan ${agustin} y ${cristina}. Lugar a efectos del sitio: ${place}.`,
      `Contacto: ${contacts.emails.agustin} y ${contacts.emails.cristina}. El domicilio completo y los números fiscales no se publican en este repositorio público.`,
      'Actividad: enseñanza de idiomas, online y presencial en Málaga y Madrid.',
      'El dominio del sitio aún no está cerrado. Las URL canónicas usan un marcador temporal hasta que exista el dominio real.',
      'Los textos de cursos y precios pueden actualizarse. Los precios vigentes están en la página de precios.',
    ];
  }
  return [
    `This UNMUTED Language School site is run by ${agustin} and ${cristina}. Place for the purposes of the site: ${place}.`,
    `Contact: ${contacts.emails.agustin} and ${contacts.emails.cristina}. Full street address and tax numbers are not published in this public repository.`,
    'Activity: language teaching, online and in person in Málaga and Madrid.',
    'The site domain is not final yet. Canonical URLs use a temporary placeholder until a real domain exists.',
    'Course and price texts may be updated. Current prices are on the prices page.',
  ];
}

export function privacyPolicy(locale: Locale): string[] {
  const { agustin, cristina, city, country } = legalControllers;
  const place = `${city}, ${country[locale]}`;
  if (locale === 'uk') {
    return [
      `Відповідальні за дані: ${agustin} та ${cristina}, ${place}.`,
      `Щоб зв’язатися щодо даних: ${contacts.emails.agustin} або ${contacts.emails.cristina}.`,
      'Зараз сайт статичний. Форма на україномовних сторінках видима, але не надсилає дані: сервіс Resend ще не підключений, ключів API в репозиторії немає.',
      'Якщо ви пишете в Telegram, WhatsApp, Instagram або на email, ми отримуємо ті дані, які ви самі надсилаєте, щоб відповісти і організувати заняття.',
      'Ми не продаємо дані і не використовуємо рекламну аналітику на цьому етапі.',
      'Ви можете просити доступ, виправлення або видалення даних, написавши на вказані адреси. Якщо форма стане робочою, політику оновимо до запуску відправки.',
    ];
  }
  if (locale === 'es') {
    return [
      `Responsables del tratamiento: ${agustin} y ${cristina}, ${place}.`,
      `Para ejercer derechos: ${contacts.emails.agustin} o ${contacts.emails.cristina}.`,
      'Ahora el sitio es estático. El formulario de las páginas en ucraniano está visible, pero no envía datos: Resend aún no está conectado y no hay claves API en el repositorio.',
      'Si escribes por Telegram, WhatsApp, Instagram o email, recibimos los datos que tú envías para responder y organizar las clases.',
      'No vendemos datos ni usamos analítica publicitaria en esta fase.',
      'Puedes pedir acceso, rectificación o supresión escribiendo a esas direcciones. Si el formulario pasa a estar activo, actualizaremos esta política antes de activar el envío.',
    ];
  }
  return [
    `Data controllers: ${agustin} and ${cristina}, ${place}.`,
    `To exercise your rights: ${contacts.emails.agustin} or ${contacts.emails.cristina}.`,
    'The site is static for now. The form on Ukrainian pages is visible but does not send data: Resend is not connected yet, and there are no API keys in the repository.',
    'If you write on Telegram, WhatsApp, Instagram, or email, we receive the data you send so we can reply and organise classes.',
    'We do not sell data and we do not use advertising analytics at this stage.',
    'You can ask for access, correction, or deletion by writing to those addresses. If the form becomes live, we will update this policy before sending is turned on.',
  ];
}

export function cookiesPolicy(locale: Locale): string[] {
  if (locale === 'uk') {
    return [
      'Цей сайт не ставить рекламних і аналітичних cookie. Банера немає, бо немає необов’язкових cookie під час звичайного перегляду.',
      'Можуть використовуватися лише технічні механізми, потрібні щоб відкрити сторінку.',
      'Посилання на Telegram, WhatsApp, Instagram, TikTok і навчальні ресурси ведуть на сторонні сайти з їхніми правилами.',
      'Віджет Cal.com ще не вбудований: публічне посилання не підтверджене. Коли з’явиться бронювання, політику cookie оновимо.',
    ];
  }
  if (locale === 'es') {
    return [
      'Este sitio no instala cookies de publicidad ni de analítica. No hay banner porque no hay cookies no esenciales en la visita normal.',
      'Solo pueden intervenir mecanismos técnicos necesarios para mostrar la página.',
      'Los enlaces a Telegram, WhatsApp, Instagram, TikTok y recursos de estudio llevan a sitios de terceros, con sus propias normas.',
      'El widget de Cal.com aún no está incrustado: el enlace público no está confirmado. Cuando exista la reserva, actualizaremos esta política.',
    ];
  }
  return [
    'This site does not set advertising or analytics cookies. There is no banner because a normal visit does not use non-essential cookies.',
    'Only technical mechanisms needed to show the page may apply.',
    'Links to Telegram, WhatsApp, Instagram, TikTok, and study resources go to third-party sites with their own rules.',
    'The Cal.com widget is not embedded yet: the public link is not confirmed. When booking exists, we will update this policy.',
  ];
}

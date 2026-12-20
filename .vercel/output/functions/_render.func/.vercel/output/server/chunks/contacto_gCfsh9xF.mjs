import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { Resend } from "resend";
// src/data/site.ts
var locales = [
	"uk",
	"es",
	"en"
];
function isLocale(value) {
	return locales.includes(value);
}
var courses = [
	{
		slug: "espanol",
		language: "es",
		levels: "A0–B2+",
		formats: [
			"individual",
			"pair",
			"group"
		],
		minutes: 60
	},
	{
		slug: "english",
		language: "en",
		levels: "A0–B2+",
		formats: [
			"individual",
			"pair",
			"group"
		],
		minutes: 60
	},
	{
		slug: "spanish-for-travel",
		language: "es",
		levels: "by-level",
		formats: ["individual", "group"],
		minutes: null
	},
	{
		slug: "dele",
		language: "es",
		levels: "target",
		formats: ["individual"],
		minutes: null
	}
];
function localePath(locale, path = "") {
	const clean = path.replace(/^\/+/, "");
	return clean ? `/${locale}/${clean}` : `/${locale}/`;
}
// src/i18n/index.ts
var catalog = {
	uk: {
		htmlLang: "uk",
		skip: "Перейти до змісту",
		brandTag: "Language School",
		nav: {
			home: "Головна",
			courses: "Курси",
			method: "Метод",
			team: "Команда",
			prices: "Ціни",
			faq: "Питання",
			contact: "Контакт",
			menu: "Меню",
			close: "Закрити"
		},
		langSwitch: "Мова сайту",
		langNames: {
			uk: "Українська",
			es: "Español",
			en: "English"
		},
		cta: {
			telegram: "Написати в Telegram",
			whatsapp: "Написати в WhatsApp",
			telegramShort: "Telegram",
			whatsappShort: "WhatsApp",
			bookPending: "Запис через Cal.com",
			bookPendingShort: "Записатися",
			bookPendingAria: "Записатися на заняття",
			bookPendingNote: "Посилання на Cal.com ще не підтверджене. Поки що пишіть у Telegram."
		},
		form: {
			title: "Пробне заняття",
			lead: "Напишіть курс, і ми відповімо. Поки надсилання вимкнене, пишіть у Telegram.",
			name: "Ім’я",
			email: "Пошта",
			course: "Курс",
			coursePlaceholder: "Оберіть курс",
			message: "Повідомлення",
			privacy: "Підтверджую ознайомлення з політикою",
			privacyLink: "конфіденційності",
			adult: "Підтверджую, що мені виповнилося 18 років.",
			submit: "Надіслати",
			sending: "Надсилаємо…",
			sent: "Повідомлення надіслано. Відповімо на пошту.",
			unconfigured: "Форма ще не налаштована. Напишіть у Telegram.",
			consent: "Потрібно прийняти політику конфіденційності і підтвердити, що вам є 18 років.",
			nameError: "Вкажіть ім’я.",
			emailError: "Пошта недійсна.",
			courseError: "Оберіть курс.",
			messageError: "Напишіть повідомлення.",
			rate: "Забагато спроб. Спробуйте пізніше або напишіть у Telegram.",
			sendError: "Не вдалося надіслати. Напишіть у Telegram.",
			honeypot: "Сайт"
		},
		footer: {
			rights: "UNMUTED Language School",
			legal: "Правова інформація",
			privacy: "Конфіденційність",
			cookies: "Файли cookie",
			follow: "Ми в мережі",
			city: "Мадрид · Малага · онлайн",
			primary: "Основний канал",
			pages: "Сторінки",
			channels: "Канали",
			legalNav: "Правова інформація",
			site: "Сайт Agustín"
		},
		crumbs: {
			label: "Навігаційний ланцюжок",
			home: "Головна"
		},
		close: {
			kicker: "Наступний крок",
			title: "Безкоштовне пробне заняття з іспанської та англійської",
			lead: "Пробне заняття триває 30 хвилин і нічого не коштує. Напишіть у Telegram. Запис через Cal.com підтверджуємо тим самим каналом, поки немає публічного посилання."
		},
		home: {
			title: "UNMUTED — іспанська та англійська для україномовних",
			description: "Школа мов UNMUTED: іспанська та англійська від нуля до B2+ і DELE. Київ, Малага, Мадрид і онлайн.",
			kicker: "Іспанська та англійська",
			h1: "Іспанська та англійська для україномовних",
			lead: "Мову треба використовувати. Говоріння з перших занять. Іспанська з Христею. Agustín є в команді і має англійську C2.",
			photoAlt: "Прапор Іспанії над Барселоною на заході сонця",
			teacherPhotoAlt: "Христя на площі в Іспанії біля пальми",
			bandAlt: "Палац мистецтв у Валенсії серед пальм",
			photoCaption: "Барселона на заході сонця: прапор і Саграда Фамілія.",
			bandCaption: "Валенсія: місто, світло і пальми. Той самий тон, що й на заняттях.",
			teacherCaption: "Христя, засновниця і викладачка іспанської.",
			offer: "Іспанська та англійська, від нуля до B2+ і DELE. Групи до 4 людей. Пробне заняття 30 хвилин: {price}.",
			coursesTitle: "Курси іспанської та англійської",
			coursesLead: "Іспанська та англійська. Індивідуально, в парі або в групі до 4 людей.",
			methodTitle: "Метод заняття",
			methodSection: "Метод і ціни за годину",
			methodFacts: [
				"Спілкування з перших занять",
				"Граматика, відео і реальні ситуації",
				"Матеріали від школи, до DELE"
			],
			teamTitle: "Команда школи",
			teamLead: "Христя викладає іспанську й допомагає українською. Agustín є в команді і має англійську C2.",
			pricesTitle: "Ціни за годину",
			pricesLead: "Пробне заняття 30 хвилин: {price}. Пакети зі знижкою при оплаті наперед.",
			fromPrice: "Від {price} за годину в групі.",
			more: "Детальніше"
		},
		courses: {
			title: "Курси UNMUTED",
			description: "Іспанська A0–B2+, English, Spanish for Travel і підготовка до DELE.",
			h1: "Курси іспанської та англійської",
			lead: "Оберіть напрям. Тривалість звичайного заняття — 60 хвилин. Групи — до 4 людей.",
			sectionTitle: "Напрями іспанської та англійської",
			detailTitle: "Програма курсу",
			photoAlt: "Саграда Фамілія в Барселоні серед пальм і квітів",
			open: "Про курс",
			photoCaption: "Саграда Фамілія, пальма і квіти: місце, де мову вже можна вживати.",
			minutesShort: "хв",
			byProgramme: "За програмою",
			levelChips: {
				espanol: "A0–B2+",
				english: "За рівнем",
				"spanish-for-travel": "За рівнем",
				dele: "Цільовий рівень"
			},
			formatChips: {
				individual: "Індивідуально",
				pair: "Пара",
				group: "Група до 4"
			},
			noPair: "Без пари",
			noGroup: "Без групи",
			items: {
				espanol: {
					name: "Іспанська",
					summary: "Іспанська від A0 до B2+. Граматика, лексика і розмова з першого заняття. Індивідуально, пара або група.",
					body: ["Іспанська для початківців A0–A1, середнього рівня A2–B1 і вищого B2+. Заняття індивідуальні, в парі або в групі. Для B2+ — індивідуально або в парі.", "Тривалість заняття — 60 хвилин. Працюємо з нуля, навіть якщо ви ніколи не вчили мову."],
					photoAlt: "Христя на терасі в Іспанії біля пальм",
					photoCaption: "Тераса з пальмами, середовище занять.",
					levels: [
						{
							name: "A0–A1 Початковий",
							format: "Індивідуально / пара / група",
							duration: "60 хв"
						},
						{
							name: "A2–B1 Середній",
							format: "Індивідуально / пара / група",
							duration: "60 хв"
						},
						{
							name: "B2+ Високий",
							format: "Індивідуально / пара",
							duration: "60 хв"
						}
					]
				},
				english: {
					name: "English",
					summary: "Англійська за вашим рівнем. Заняття 60 хвилин: індивідуально, в парі або в групі до 4.",
					body: ["Курс English підлаштовуємо під рівень. Формат: індивідуально, в парі або в групі до 4 людей.", "Тривалість заняття — 60 хвилин. Пробне заняття триває 30 хвилин."],
					photoAlt: "Пальми і газон у парку в Іспанії",
					photoCaption: "Парк із пальмами, місце для практики мови.",
					levels: [{
						name: "За рівнем",
						format: "Індивідуально / пара / група",
						duration: "60 хв"
					}]
				},
				"spanish-for-travel": {
					name: "Spanish for Travel",
					summary: "Іспанська для подорожей: кафе, дорога і житло, за рівнем. Індивідуально або група.",
					body: ["Курс для тих, хто хоче говорити в поїздці: кафе, дорога, житло, прості розмови.", "Рівень визначаємо на пробному занятті. Формат: індивідуально або група. Тривалість залежить від програми."],
					photoAlt: "Кальмари, лимон і напій на столі тераси в Іспанії",
					photoCaption: "Стіл на терасі: ситуації подорожі, не аудиторія.",
					levels: [{
						name: "За рівнем",
						format: "Індивідуально / група",
						duration: "За програмою"
					}]
				},
				dele: {
					name: "Підготовка до DELE",
					summary: "Індивідуальна підготовка до DELE за цільовим рівнем. Тривалість залежить від програми.",
					body: ["Готуємо до DELE під цільовий рівень. Формат індивідуальний, тривалість залежить від програми.", "На пробному занятті дивимось, з чого краще почати підготовку."],
					photoAlt: "Прапори Іспанії та Валенсії біля пальми",
					photoCaption: "Прапори біля пальми, контекст іспиту DELE.",
					levels: [{
						name: "За цільовим рівнем",
						format: "Індивідуально",
						duration: "За програмою"
					}]
				}
			},
			level: "Рівень",
			format: "Формат",
			duration: "Тривалість"
		},
		method: {
			title: "Метод UNMUTED",
			description: "Говоріння з перших занять, граматика, відео і реальні ситуації. Від нуля до DELE.",
			h1: "Метод занять з іспанської та англійської",
			lead: "Говоріння з першого дня, з граматикою, відео і матеріалами школи.",
			sectionTitle: "Як проходить заняття",
			photoCaption: "Прапори і пальма: Іспанія як контекст занять.",
			steps: [
				{
					title: "Говорити з першого заняття",
					body: "Ми віримо, що мову потрібно не просто вивчати, а використовувати. Тому в UNMUTED багато спілкування вже з перших занять."
				},
				{
					title: "Граматика, відео і реальне життя",
					body: "Ми поєднуємо граматику, лексику, інтерактивні вправи, відео та реальні життєві ситуації. Не хочемо, щоб ти просто виконував вправи в підручнику: хочемо, щоб ти міг підтримати розмову, висловити свою думку та почуватися впевнено."
				},
				{
					title: "Матеріали від школи, до DELE",
					body: "Працюємо від нуля до просунутих рівнів і готуємо до DELE. Усі необхідні матеріали надаємо ми."
				}
			],
			photoAlt: "Прапори Іспанії та Валенсії біля пальми"
		},
		team: {
			title: "Команда UNMUTED",
			description: "Христя — викладачка іспанської та місток для україномовних. У команді також є Agustín.",
			h1: "Команда викладачів UNMUTED",
			lead: "Христя викладає іспанську й допомагає українською. Agustín є в команді і має англійську C2.",
			sectionTitle: "Хто в команді",
			photoAlt: "Тераса і вулиця в місті Іспанії",
			photoCaption: "Вулиця і тераса в Іспанії. Це не фото команди.",
			cristina: {
				name: "Христя",
				role: "Засновниця, викладачка іспанської",
				place: "Київ + онлайн · очно в Малага",
				bio: "Я Христя, засновниця UNMUTED та викладачка іспанської. П’ять років жила в Іспанії, самостійно пройшла шлях від нуля до C1 і тепер допомагаю іншим закохатися в мову. Створила UNMUTED, бо хотіла зробити навчання цікавим, живим.",
				photoAlt: "Христя крупним планом на терасі в Іспанії",
				instagram: "Instagram"
			},
			agustin: {
				name: "Agustín",
				role: "У команді UNMUTED",
				place: "Англійська C2",
				bio: "Agustín є в команді і має англійську C2. На його сайті зібрана робота з розробки і занять із програмування.",
				photoAlt: "Портрет Agustín",
				site: "agustinmarquez.dev"
			}
		},
		prices: {
			title: "Ціни UNMUTED",
			description: "Ціни за годину: іспанська та англійська, група до 4 людей. Пробне заняття 30 хвилин: {price}.",
			h1: "Ціни за годину іспанської та англійської",
			lead: "Усі ціни в UAH. Група — до 4 людей, ціна за одну людину.",
			sectionTitle: "Тарифи за годину",
			notesTitle: "Примітки до тарифів",
			spanish: "Іспанська",
			english: "Англійська",
			individual: "Індивідуальне заняття",
			pair: "Парне заняття, за людину",
			group: "Група до 4 людей, за людину",
			trial: "Пробне заняття (30 хв)",
			trialLead: "Так визначаємо рівень і формат. 30 хвилин, без оплати.",
			perHour: "за годину",
			packsTitle: "Знижки при оплаті наперед",
			pack4: "4 заняття (2 тижні)",
			pack8: "8 занять (1 місяць)",
			pack24: "24 заняття (3 місяці)",
			note: "Для Spanish for Travel і DELE тривалість залежить від програми. Точний формат підкажемо після пробного заняття.",
			photoAlt: "Стіл біля вікна зі снігом надворі",
			photoCaption: "Стіл біля вікна. Атмосфера навчання, не аудиторія UNMUTED."
		},
		faq: {
			title: "Питання про заняття UNMUTED",
			description: "Відповіді: старт з нуля, рівень, матеріали, носій, групи, DELE і як записатися.",
			h1: "Питання про заняття з мов",
			sectionTitle: "Часті питання",
			photoAlt: "Пальми і газон у парку в Іспанії",
			photoCaption: "Парк: мову також можна практикувати поза заняттям.",
			items: [
				{
					q: "Чи можна почати з нуля?",
					a: "Звичайно! Навчаємо навіть тих, хто ніколи раніше не вивчав мову."
				},
				{
					q: "Як визначити свій рівень?",
					a: "Проведемо безкоштовне пробне заняття на 30 хвилин, щоб зрозуміти, з чого краще почати."
				},
				{
					q: "Чи потрібні підручники?",
					a: "Ні, усі необхідні матеріали надаємо ми."
				},
				{
					q: "Як проходять заняття?",
					a: "Багато розмовної практики, інтерактивів, відео та граматики. Головне — вчитися використовувати мову в житті."
				},
				{
					q: "Чи можна займатися з носієм?",
					a: "Так, є можливість займатися з носієм іспанської."
				},
				{
					q: "Чи є парні та групові заняття?",
					a: "Так! Групи до 4 людей, також є парний та індивідуальний формат."
				},
				{
					q: "Чи готуєте до DELE?",
					a: "Так, готуємо до міжнародного іспиту DELE."
				},
				{
					q: "Чи є заняття для неповнолітніх?",
					a: "Так. Пише і заповнює форму на сайті дорослий."
				},
				{
					q: "Як записатися?",
					a: "Напишіть у Telegram {handle}. Запис через Cal.com з’явиться, щойно буде готове публічне посилання. Instagram Direct лишається каналом школи в Instagram."
				}
			]
		},
		resources: {
			title: "Ресурси для вивчення мов",
			description: "Wordwall, Quizlet, SpanishDict, Linguee, Cervantes, BBC Learning English, British Council.",
			h1: "Ресурси для вивчення мов",
			lead: "Матеріали, які ми рекомендуємо для самостійної практики.",
			sectionTitle: "Посилання для практики",
			photoAlt: "Палац мистецтв у Валенсії серед пальм",
			photoCaption: "Валенсія — щоб практикувати і самостійно.",
			open: "Відкрити",
			blurbs: {
				Wordwall: "Ігри і коротка практика.",
				Quizlet: "Картки з лексикою.",
				SpanishDict: "Словник і дієвідміни.",
				Linguee: "Приклади вживання в контексті.",
				"Instituto Cervantes": "Орієнтир іспиту і мови.",
				"BBC Learning English": "Аудіювання і практика англійської.",
				"British Council": "Завдання з англійської за рівнем."
			}
		},
		contact: {
			title: "Контакт UNMUTED",
			description: "Telegram {handle}, Instagram і TikTok.",
			h1: "Контакт школи UNMUTED",
			lead: "Для україномовних сторінок основний канал — Telegram. Можна також написати в Instagram Direct.",
			calcomTitle: "Запис на пробне заняття",
			photoAlt: "Христя на вулиці в Іспанії, у капелюсі",
			photoCaption: "Христя на вулиці в Іспанії.",
			writeLead: "Напишіть у Telegram, щоб записатися на пробне заняття або уточнити формат.",
			email: "Пошта",
			channels: "Канали"
		},
		trialBand: {
			title: "Напишіть нам без зобов’язань",
			lead: "Назвіть курс. Пробне заняття триває 30 хвилин і є безкоштовним.",
			advantages: [
				"Говоріння з перших занять",
				"Групи до 4 людей",
				"Матеріали від школи",
				"Пояснення українською",
				"Онлайн і очно в Мадриді та Малазі",
				"Безкоштовне пробне заняття на 30 хвилин",
				"Якщо є неповнолітні, пише дорослий"
			]
		},
		legal: {
			noticeTitle: "Правова інформація",
			privacyTitle: "Політика конфіденційності",
			cookiesTitle: "Політика щодо файлів cookie",
			noticeDescription: "Хто відповідає за сайт UNMUTED Language School.",
			privacyDescription: "Як UNMUTED обробляє персональні дані.",
			cookiesDescription: "Які файли cookie використовує сайт UNMUTED.",
			updated: "Оновлено 20 грудня 2026 року.",
			photoAlt: "Стіл біля вікна зі снігом надворі",
			photoCaption: "Стіл біля вікна, для правових сторінок."
		},
		notFound: {
			title: "Сторінку не знайдено",
			h1: "Немає такої сторінки",
			lead: "Поверніться на головну або оберіть мову.",
			home: "На головну",
			photoAlt: "Балкон із відкритою книжкою",
			photoCaption: "Балкон із книжкою. Це не заняття і не команда."
		}
	},
	es: {
		htmlLang: "es",
		skip: "Saltar al contenido",
		brandTag: "Language School",
		nav: {
			home: "Inicio",
			courses: "Cursos",
			method: "Método",
			team: "Equipo",
			prices: "Precios",
			faq: "Preguntas",
			contact: "Contacto",
			menu: "Menú",
			close: "Cerrar"
		},
		langSwitch: "Idioma del sitio",
		langNames: {
			uk: "Українська",
			es: "Español",
			en: "English"
		},
		cta: {
			telegram: "Escribir por Telegram",
			whatsapp: "Escribir por WhatsApp",
			telegramShort: "Telegram",
			whatsappShort: "WhatsApp",
			bookPending: "Reserva con Cal.com",
			bookPendingShort: "Reservar",
			bookPendingAria: "Reservar clase",
			bookPendingNote: "El enlace público de Cal.com aún no está confirmado. Mientras tanto, escribe por WhatsApp."
		},
		form: {
			title: "Clase de prueba",
			lead: "Cuéntanos el curso y te respondemos. Mientras el envío no esté activo, escribe por WhatsApp.",
			name: "Nombre",
			email: "Correo",
			course: "Curso",
			coursePlaceholder: "Elige un curso",
			message: "Mensaje",
			privacy: "He leído la",
			privacyLink: "política de privacidad",
			adult: "Declaro que tengo 18 años o más.",
			submit: "Enviar",
			sending: "Enviando…",
			sent: "Mensaje enviado. Te responderemos por correo.",
			unconfigured: "El formulario no está configurado. Escribe por WhatsApp.",
			consent: "Debes aceptar la privacidad y declarar que tienes 18 años o más.",
			nameError: "Indica tu nombre.",
			emailError: "El correo no es válido.",
			courseError: "Elige un curso.",
			messageError: "Escribe un mensaje.",
			rate: "Demasiados envíos. Prueba más tarde o escribe por WhatsApp.",
			sendError: "No se pudo enviar. Escribe por WhatsApp.",
			honeypot: "Sitio web"
		},
		footer: {
			rights: "UNMUTED Language School",
			legal: "Aviso legal",
			privacy: "Privacidad",
			cookies: "Cookies",
			follow: "Redes",
			city: "Madrid · Málaga · online",
			primary: "Canal principal",
			pages: "Páginas",
			channels: "Canales",
			legalNav: "Legales",
			site: "Web de Agustín"
		},
		crumbs: {
			label: "Migas de pan",
			home: "Inicio"
		},
		close: {
			kicker: "Siguiente paso",
			title: "Clase de prueba gratis de español e inglés",
			lead: "La prueba dura 30 minutos y no tiene coste. Escribe por WhatsApp. La reserva con Cal.com se confirma por el mismo canal mientras el enlace público no esté listo."
		},
		home: {
			title: "UNMUTED — español e inglés para hablantes de ucraniano",
			description: "Escuela UNMUTED: español e inglés de cero a B2+ y DELE. Clases en Málaga, Madrid y online.",
			kicker: "Español e inglés",
			h1: "Español e inglés para hablantes de ucraniano",
			lead: "Un idioma se aprende usándolo. Conversación desde las primeras clases. Español con Cristina. Agustín forma parte del equipo y tiene inglés C2.",
			photoAlt: "Bandera de España sobre Barcelona al atardecer",
			teacherPhotoAlt: "Cristina en una plaza de España junto a una palmera",
			bandAlt: "El Palau de les Arts de Valencia entre palmeras",
			photoCaption: "Barcelona al atardecer, con la bandera y la Sagrada Família.",
			bandCaption: "Valencia: ciudad, luz y palmeras. El mismo tono de las clases.",
			teacherCaption: "Cristina, fundadora y profesora de español.",
			offer: "Español e inglés, de cero a B2+ y DELE. Grupos de hasta 4. Clase de prueba de 30 minutos: {price}.",
			coursesTitle: "Cursos de español e inglés",
			coursesLead: "Español e inglés. Individual, en pareja o en grupo de hasta 4 personas.",
			methodTitle: "Método de clase",
			methodSection: "Método y precios por hora",
			methodFacts: [
				"Conversación desde las primeras clases",
				"Gramática, vídeo y situaciones reales",
				"Materiales incluidos, hasta DELE"
			],
			teamTitle: "Equipo de la escuela",
			teamLead: "Cristina enseña español y acompaña en ucraniano. Agustín forma parte del equipo y tiene inglés C2.",
			pricesTitle: "Precios por hora",
			pricesLead: "La clase de prueba de 30 minutos es {price}. Hay descuento en packs de pago adelantado.",
			fromPrice: "Desde {price} la hora, en grupo.",
			more: "Ver más"
		},
		courses: {
			title: "Cursos UNMUTED",
			description: "Español A0–B2+, inglés, Spanish for Travel y preparación DELE.",
			h1: "Cursos de español e inglés",
			lead: "Elige un itinerario. La clase habitual dura 60 minutos. Los grupos son de hasta 4 personas.",
			sectionTitle: "Itinerarios de español e inglés",
			detailTitle: "Programa del curso",
			photoAlt: "La Sagrada Familia de Barcelona entre palmeras y flores",
			open: "Ver el curso",
			photoCaption: "La Sagrada Família, palmera y flores: el sitio donde se usa el idioma.",
			minutesShort: "min",
			byProgramme: "Según programa",
			levelChips: {
				espanol: "A0–B2+",
				english: "Según nivel",
				"spanish-for-travel": "Según nivel",
				dele: "Nivel objetivo"
			},
			formatChips: {
				individual: "Individual",
				pair: "Pareja",
				group: "Grupo hasta 4"
			},
			noPair: "Sin pareja",
			noGroup: "Sin grupo",
			items: {
				espanol: {
					name: "Español",
					summary: "Español de A0 a B2+. Gramática, léxico y conversación desde la primera clase. Individual, pareja o grupo.",
					body: ["Español principiante A0–A1, intermedio A2–B1 y superior B2+. Formato individual, en pareja o en grupo. En B2+, individual o en pareja.", "La clase dura 60 minutos. Se puede empezar desde cero, aunque nunca hayas estudiado el idioma."],
					photoAlt: "Cristina en una terraza de España, junto a palmeras",
					photoCaption: "Terraza con palmeras, en el entorno de las clases.",
					levels: [
						{
							name: "A0–A1 Principiante",
							format: "Individual / pareja / grupo",
							duration: "60 min"
						},
						{
							name: "A2–B1 Intermedio",
							format: "Individual / pareja / grupo",
							duration: "60 min"
						},
						{
							name: "B2+ Superior",
							format: "Individual / pareja",
							duration: "60 min"
						}
					]
				},
				english: {
					name: "Inglés",
					summary: "Inglés según tu nivel. Clase de 60 minutos, individual, en pareja o en grupo de hasta 4.",
					body: ["El curso de inglés se adapta al nivel. Formato individual, en pareja o en grupo de hasta 4 personas.", "La clase dura 60 minutos. La prueba dura 30 minutos."],
					photoAlt: "Palmeras y césped en un parque de España",
					photoCaption: "Parque con palmeras, para situar la práctica del idioma.",
					levels: [{
						name: "Según nivel",
						format: "Individual / pareja / grupo",
						duration: "60 min"
					}]
				},
				"spanish-for-travel": {
					name: "Spanish for Travel",
					summary: "Español para viajar: café, trayecto y alojamiento, según el nivel. Individual o grupo.",
					body: ["Para quien quiere hablar en un viaje: café, trayecto, alojamiento y conversaciones sencillas.", "El nivel se ve en la clase de prueba. Formato individual o grupo. La duración depende del programa."],
					photoAlt: "Chipirones, limón y un refresco en una mesa de terraza en España",
					photoCaption: "Mesa de terraza: situaciones de viaje, no un aula.",
					levels: [{
						name: "Según nivel",
						format: "Individual / grupo",
						duration: "Según programa"
					}]
				},
				dele: {
					name: "Preparación DELE",
					summary: "Preparación individual del examen DELE, según el nivel objetivo. La duración depende del programa.",
					body: ["Preparamos el DELE según el nivel objetivo. Formato individual; la duración depende del programa.", "En la clase de prueba vemos por dónde conviene empezar."],
					photoAlt: "Banderas de España y de la Comunidad Valenciana junto a una palmera",
					photoCaption: "Banderas junto a una palmera, contexto del examen DELE.",
					levels: [{
						name: "Según nivel objetivo",
						format: "Individual",
						duration: "Según programa"
					}]
				}
			},
			level: "Nivel",
			format: "Formato",
			duration: "Duración"
		},
		method: {
			title: "Método UNMUTED",
			description: "Conversación desde las primeras clases, gramática, vídeo y situaciones reales. De cero a DELE.",
			h1: "Método de clase de español e inglés",
			lead: "Conversación desde el primer día, con gramática, vídeo y materiales de la escuela.",
			sectionTitle: "Cómo se trabaja en clase",
			photoCaption: "Banderas y palmera: España como contexto de las clases.",
			steps: [
				{
					title: "Hablar desde la primera clase",
					body: "Creemos que un idioma no se estudia solo: hay que usarlo. Por eso en UNMUTED hay mucha conversación desde las primeras clases."
				},
				{
					title: "Gramática, vídeo y vida real",
					body: "Combinamos gramática, léxico, ejercicios interactivos, vídeo y situaciones de la vida real. No queremos que solo hagas ejercicios del libro: queremos que puedas mantener una conversación, expresar tu opinión y sentirte con seguridad."
				},
				{
					title: "Materiales incluidos, hasta DELE",
					body: "Trabajamos desde cero hasta niveles avanzados y preparamos el DELE. Todos los materiales necesarios los damos nosotros."
				}
			],
			photoAlt: "Banderas de España y de la Comunidad Valenciana junto a una palmera"
		},
		team: {
			title: "Equipo UNMUTED",
			description: "Cristina enseña español y es el puente para hablantes de ucraniano. En el equipo también está Agustín.",
			h1: "Equipo de profesores de UNMUTED",
			lead: "Cristina enseña español y acompaña en ucraniano. Agustín forma parte del equipo y tiene inglés C2.",
			sectionTitle: "Quién forma el equipo",
			photoAlt: "Terraza y calle en una ciudad de España",
			photoCaption: "Calle y terraza en España. No es una foto del equipo.",
			cristina: {
				name: "Cristina",
				role: "Fundadora y profesora de español",
				place: "Puente en ucraniano · Kyiv y online · presencial en Málaga",
				bio: "Soy Khrystyna, fundadora de UNMUTED y profesora de español. Viví cinco años en España, recorrí sola el camino de cero a C1 y ahora ayudo a otras personas a enamorarse del idioma. Creé UNMUTED porque quería que aprender fuera interesante y vivo.",
				photoAlt: "Cristina en una terraza de España, de cerca",
				instagram: "Instagram"
			},
			agustin: {
				name: "Agustín",
				role: "Forma parte del equipo de UNMUTED",
				place: "Inglés C2",
				bio: "Agustín forma parte del equipo y tiene inglés C2. Su web recoge su trabajo de desarrollo y de clases de programación.",
				photoAlt: "Retrato de Agustín",
				site: "agustinmarquez.dev"
			}
		},
		prices: {
			title: "Precios UNMUTED",
			description: "Precios por hora de español e inglés. Grupo de hasta 4 personas. Clase de prueba de 30 minutos: {price}.",
			h1: "Precios por hora de español e inglés",
			lead: "Todos los precios están en euros. El grupo es de hasta 4 personas; el precio es por persona.",
			sectionTitle: "Tarifas por hora",
			notesTitle: "Notas sobre las tarifas",
			spanish: "Español",
			english: "Inglés",
			individual: "Clase individual",
			pair: "Clase en pareja, por persona",
			group: "Grupo de hasta 4, por persona",
			trial: "Clase de prueba (30 min)",
			trialLead: "Así se ve el nivel y se concreta el formato. 30 minutos, sin coste.",
			perHour: "por hora",
			packsTitle: "Descuentos por pago adelantado",
			pack4: "4 clases (2 semanas)",
			pack8: "8 clases (1 mes)",
			pack24: "24 clases (3 meses)",
			conversionNote: "Los importes en euros salen de los precios públicos en grivnas, convertidos con el tipo oficial del Banco Nacional de Ucrania del 20 de diciembre de 2026 (1 € = 48,4295 ₴) y redondeados al euro superior.",
			note: "En Spanish for Travel y DELE la duración depende del programa. El formato exacto se concreta tras la clase de prueba.",
			photoAlt: "Escritorio junto a una ventana con nieve fuera",
			photoCaption: "Escritorio junto a la ventana. Ambiente de estudio, no un aula de UNMUTED."
		},
		faq: {
			title: "Preguntas sobre las clases UNMUTED",
			description: "Respuestas: empezar de cero, nivel, materiales, nativo, grupos, DELE y cómo apuntarse.",
			h1: "Preguntas sobre las clases de idiomas",
			sectionTitle: "Preguntas frecuentes",
			photoAlt: "Palmeras y césped en un parque de España",
			photoCaption: "Un rato de parque: el idioma también se practica fuera del aula.",
			items: [
				{
					q: "¿Se puede empezar desde cero?",
					a: "Sí. Enseñamos también a quien nunca ha estudiado el idioma."
				},
				{
					q: "¿Cómo se sabe el nivel?",
					a: "Hacemos una clase de prueba gratis de 30 minutos para ver por dónde conviene empezar."
				},
				{
					q: "¿Hacen falta libros de texto?",
					a: "No. Todos los materiales necesarios los damos nosotros."
				},
				{
					q: "¿Cómo son las clases?",
					a: "Mucha práctica oral, actividades interactivas, vídeo y gramática. Lo principal es aprender a usar el idioma en la vida."
				},
				{
					q: "¿Se puede estudiar con un hablante nativo?",
					a: "Sí. Hay opción de clases con un hablante nativo de español."
				},
				{
					q: "¿Hay clases en pareja y en grupo?",
					a: "Sí. Grupos de hasta 4 personas, y también formato en pareja e individual."
				},
				{
					q: "¿Preparáis el DELE?",
					a: "Sí. Preparamos el examen internacional DELE."
				},
				{
					q: "¿Hay clases para menores?",
					a: "Sí. El contacto y el formulario de la web los hace un adulto."
				},
				{
					q: "¿Cómo me apunto?",
					a: "Escribe por WhatsApp al {phone}. La reserva con Cal.com aparecerá cuando esté confirmado el enlace público."
				}
			]
		},
		resources: {
			title: "Recursos para aprender idiomas",
			description: "Wordwall, Quizlet, SpanishDict, Linguee, Cervantes, BBC Learning English, British Council.",
			h1: "Recursos para aprender idiomas",
			lead: "Materiales que recomendamos para practicar por tu cuenta.",
			sectionTitle: "Enlaces para practicar",
			photoAlt: "El Palau de les Arts de Valencia entre palmeras",
			photoCaption: "Valencia, para practicar también por tu cuenta.",
			open: "Abrir",
			blurbs: {
				Wordwall: "Juegos y práctica corta.",
				Quizlet: "Tarjetas de léxico.",
				SpanishDict: "Diccionario y conjugación.",
				Linguee: "Ejemplos de uso en contexto.",
				"Instituto Cervantes": "Referencia del examen y del idioma.",
				"BBC Learning English": "Escucha y práctica de inglés.",
				"British Council": "Actividades de inglés por nivel."
			}
		},
		contact: {
			title: "Contacto UNMUTED",
			description: "WhatsApp {phone}, Instagram y TikTok.",
			h1: "Contacto de la escuela UNMUTED",
			lead: "En las páginas en español el canal principal es WhatsApp. También puedes escribir por Instagram Direct.",
			calcomTitle: "Reserva de la clase de prueba",
			photoAlt: "Cristina en una calle de España, con sombrero",
			photoCaption: "Cristina, en una calle de España.",
			writeLead: "Escribe por WhatsApp para la clase de prueba o para preguntar el formato.",
			email: "Correo",
			channels: "Canales"
		},
		trialBand: {
			title: "Contacta con nosotros sin compromiso",
			lead: "Cuéntanos el curso. La clase de prueba dura 30 minutos y es gratis.",
			advantages: [
				"Conversación desde las primeras clases",
				"Grupos de hasta 4 personas",
				"Materiales incluidos",
				"Puente en ucraniano",
				"Online y presencial en Madrid y Málaga",
				"Clase de prueba de 30 minutos gratis",
				"Si hay menores, el contacto lo hace un adulto"
			]
		},
		legal: {
			noticeTitle: "Aviso legal",
			privacyTitle: "Política de privacidad",
			cookiesTitle: "Política de cookies",
			noticeDescription: "Quién responde del sitio UNMUTED Language School.",
			privacyDescription: "Cómo trata UNMUTED los datos personales.",
			cookiesDescription: "Qué cookies usa el sitio UNMUTED.",
			updated: "Actualizado el 20 de diciembre de 2026.",
			photoAlt: "Escritorio junto a una ventana con nieve fuera",
			photoCaption: "Escritorio junto a la ventana, para las páginas legales."
		},
		notFound: {
			title: "Página no encontrada",
			h1: "Esta página no existe",
			lead: "Vuelve al inicio o cambia de idioma.",
			home: "Ir al inicio",
			photoAlt: "Balcón con un libro abierto",
			photoCaption: "Balcón con un libro. No es una clase ni el equipo."
		}
	},
	en: {
		htmlLang: "en",
		skip: "Skip to content",
		brandTag: "Language School",
		nav: {
			home: "Home",
			courses: "Courses",
			method: "Method",
			team: "Team",
			prices: "Prices",
			faq: "FAQ",
			contact: "Contact",
			menu: "Menu",
			close: "Close"
		},
		langSwitch: "Site language",
		langNames: {
			uk: "Українська",
			es: "Español",
			en: "English"
		},
		cta: {
			telegram: "Message on Telegram",
			whatsapp: "Message on WhatsApp",
			telegramShort: "Telegram",
			whatsappShort: "WhatsApp",
			bookPending: "Book with Cal.com",
			bookPendingShort: "Book",
			bookPendingAria: "Book a class",
			bookPendingNote: "The public Cal.com link is not confirmed yet. For now, message us on WhatsApp."
		},
		form: {
			title: "Trial class",
			lead: "Tell us the course and we will reply. While sending is off, message us on WhatsApp.",
			name: "Name",
			email: "Email",
			course: "Course",
			coursePlaceholder: "Choose a course",
			message: "Message",
			privacy: "I have read the",
			privacyLink: "privacy policy",
			adult: "I confirm that I am 18 or older.",
			submit: "Send",
			sending: "Sending…",
			sent: "Message sent. We will reply by email.",
			unconfigured: "The form is not configured. Message us on WhatsApp.",
			consent: "Accept the privacy policy and confirm that you are 18 or older.",
			nameError: "Enter your name.",
			emailError: "The email is not valid.",
			courseError: "Choose a course.",
			messageError: "Write a message.",
			rate: "Too many sends. Try later or message us on WhatsApp.",
			sendError: "The message could not be sent. Message us on WhatsApp.",
			honeypot: "Website"
		},
		footer: {
			rights: "UNMUTED Language School",
			legal: "Legal notice",
			privacy: "Privacy",
			cookies: "Cookies",
			follow: "Social",
			city: "Madrid · Málaga · online",
			primary: "Main channel",
			pages: "Pages",
			channels: "Channels",
			legalNav: "Legal",
			site: "Agustín’s site"
		},
		crumbs: {
			label: "Breadcrumb",
			home: "Home"
		},
		close: {
			kicker: "Next step",
			title: "Free trial class in Spanish and English",
			lead: "The trial lasts 30 minutes and has no fee. Message us on WhatsApp. Cal.com booking is confirmed on the same channel until the public link is ready."
		},
		home: {
			title: "UNMUTED — Spanish and English for Ukrainian speakers",
			description: "UNMUTED language school: Spanish and English from zero to B2+ and DELE. Classes in Málaga, Madrid, and online.",
			kicker: "Spanish and English",
			h1: "Spanish and English for Ukrainian speakers",
			lead: "A language is learned by using it. Speaking from the first lessons. Spanish with Cristina. Agustín is on the team and has English at C2.",
			photoAlt: "Spanish flag above Barcelona at sunset",
			teacherPhotoAlt: "Cristina in a Spanish square beside a palm tree",
			bandAlt: "Palau de les Arts in Valencia among palm trees",
			photoCaption: "Barcelona at sunset, with the flag and the Sagrada Família.",
			bandCaption: "Valencia: city, light, and palms. The same tone as the classes.",
			teacherCaption: "Cristina, founder and Spanish teacher.",
			offer: "Spanish and English, from zero to B2+ and DELE. Groups of up to 4. 30-minute trial class: {price}.",
			coursesTitle: "Spanish and English courses",
			coursesLead: "Spanish and English. One-to-one, in pairs, or in groups of up to 4 people.",
			methodTitle: "Class method",
			methodSection: "Method and hourly prices",
			methodFacts: [
				"Speaking from the first lessons",
				"Grammar, video, and real situations",
				"Materials included, through to DELE"
			],
			teamTitle: "School team",
			teamLead: "Cristina teaches Spanish and supports learners in Ukrainian. Agustín is on the team and has English at C2.",
			pricesTitle: "Hourly prices",
			pricesLead: "The 30-minute trial class is {price}. Prepaid packs have a discount.",
			fromPrice: "From {price} an hour in a group.",
			more: "Read more"
		},
		courses: {
			title: "UNMUTED courses",
			description: "Spanish A0–B2+, English, Spanish for Travel, and DELE preparation.",
			h1: "Spanish and English courses",
			lead: "Choose a track. A regular class lasts 60 minutes. Groups are up to 4 people.",
			sectionTitle: "Spanish and English tracks",
			detailTitle: "Course programme",
			photoAlt: "Sagrada Familia in Barcelona among palm trees and flowers",
			open: "Course details",
			photoCaption: "The Sagrada Família, a palm, and flowers: a place where the language is already in use.",
			minutesShort: "min",
			byProgramme: "Depends on the programme",
			levelChips: {
				espanol: "A0–B2+",
				english: "By level",
				"spanish-for-travel": "By level",
				dele: "Target level"
			},
			formatChips: {
				individual: "One-to-one",
				pair: "Pair",
				group: "Group of up to 4"
			},
			noPair: "No pair",
			noGroup: "No group",
			items: {
				espanol: {
					name: "Spanish",
					summary: "Spanish from A0 to B2+. Grammar, vocabulary, and conversation from the first class. One-to-one, pair, or group.",
					body: ["Spanish for beginners A0–A1, intermediate A2–B1, and higher B2+. One-to-one, pairs, or groups. At B2+, one-to-one or pairs.", "A class lasts 60 minutes. You can start from zero, even if you have never studied the language."],
					photoAlt: "Cristina on a terrace in Spain, beside palm trees",
					photoCaption: "A terrace with palm trees, in the setting of the classes.",
					levels: [
						{
							name: "A0–A1 Beginner",
							format: "One-to-one / pair / group",
							duration: "60 min"
						},
						{
							name: "A2–B1 Intermediate",
							format: "One-to-one / pair / group",
							duration: "60 min"
						},
						{
							name: "B2+ Advanced",
							format: "One-to-one / pair",
							duration: "60 min"
						}
					]
				},
				english: {
					name: "English",
					summary: "English at your level. A 60-minute class, one-to-one, in a pair, or in a group of up to 4.",
					body: ["The English course follows your level. One-to-one, pairs, or groups of up to 4 people.", "A class lasts 60 minutes. The trial lasts 30 minutes."],
					photoAlt: "Palm trees and grass in a park in Spain",
					photoCaption: "A park with palm trees, a place to practise the language.",
					levels: [{
						name: "By level",
						format: "One-to-one / pair / group",
						duration: "60 min"
					}]
				},
				"spanish-for-travel": {
					name: "Spanish for Travel",
					summary: "Spanish for travel: cafés, transport, and lodging, matched to your level. One-to-one or group.",
					body: ["For people who want to speak on a trip: cafés, transport, lodging, and simple conversations.", "We check the level in the trial class. One-to-one or group. Length depends on the programme."],
					photoAlt: "Fried squid, lemon, and a soft drink on a terrace table in Spain",
					photoCaption: "A terrace table: travel situations, not a classroom.",
					levels: [{
						name: "By level",
						format: "One-to-one / group",
						duration: "Depends on the programme"
					}]
				},
				dele: {
					name: "DELE preparation",
					summary: "One-to-one DELE preparation for the target level. Length depends on the programme.",
					body: ["We prepare DELE for the target level. One-to-one; length depends on the programme.", "The trial class shows where it is best to start."],
					photoAlt: "Spanish and Valencian flags beside a palm tree",
					photoCaption: "Flags beside a palm tree, context for the DELE exam.",
					levels: [{
						name: "By target level",
						format: "One-to-one",
						duration: "Depends on the programme"
					}]
				}
			},
			level: "Level",
			format: "Format",
			duration: "Length"
		},
		method: {
			title: "UNMUTED method",
			description: "Speaking from the first lessons, grammar, video, and real situations. From zero to DELE.",
			h1: "Spanish and English class method",
			lead: "Speaking from day one, with grammar, video, and materials from the school.",
			sectionTitle: "How a class works",
			photoCaption: "Flags and a palm: Spain as the setting for the classes.",
			steps: [
				{
					title: "Speak from the first class",
					body: "We believe a language is meant to be used. That is why UNMUTED has plenty of conversation from the first lessons."
				},
				{
					title: "Grammar, video, and real life",
					body: "We combine grammar, vocabulary, interactive exercises, video, and real-life situations. We do not want you to only do textbook drills: we want you to hold a conversation, give your opinion, and feel confident."
				},
				{
					title: "Materials included, through to DELE",
					body: "We work from zero to advanced levels and prepare students for DELE. We provide all the materials you need."
				}
			],
			photoAlt: "Spanish and Valencian flags beside a palm tree"
		},
		team: {
			title: "UNMUTED team",
			description: "Cristina teaches Spanish and is the bridge for Ukrainian speakers. Agustín is also on the team.",
			h1: "UNMUTED teaching team",
			lead: "Cristina teaches Spanish and supports learners in Ukrainian. Agustín is on the team and has English at C2.",
			sectionTitle: "Who is on the team",
			photoAlt: "Terrace and street in a city in Spain",
			photoCaption: "Street and terrace in Spain. This is not a photo of the team.",
			cristina: {
				name: "Cristina",
				role: "Founder and Spanish teacher",
				place: "Ukrainian bridge · Kyiv and online · in person in Málaga",
				bio: "I am Khrystyna, founder of UNMUTED and a Spanish teacher. I lived in Spain for five years, went from zero to C1 on my own, and now help other people fall in love with the language. I created UNMUTED because I wanted learning to feel interesting and alive.",
				photoAlt: "Cristina close up on a terrace in Spain",
				instagram: "Instagram"
			},
			agustin: {
				name: "Agustín",
				role: "On the UNMUTED team",
				place: "English C2",
				bio: "Agustín is on the team and has English at C2. His site covers his web work and programming classes.",
				photoAlt: "Portrait of Agustín",
				site: "agustinmarquez.dev"
			}
		},
		prices: {
			title: "UNMUTED prices",
			description: "Hourly prices for Spanish and English. Groups of up to 4. 30-minute trial class: {price}.",
			h1: "Hourly prices for Spanish and English",
			lead: "All prices are in Ukrainian hryvnia (UAH). Groups are up to 4 people; the price is per person.",
			sectionTitle: "Hourly rates",
			notesTitle: "Notes on the rates",
			spanish: "Spanish",
			english: "English",
			individual: "One-to-one class",
			pair: "Pair class, per person",
			group: "Group of up to 4, per person",
			trial: "Trial class (30 min)",
			trialLead: "This is how we see the level and confirm the format. 30 minutes, with no fee.",
			perHour: "per hour",
			packsTitle: "Discounts for paying in advance",
			pack4: "4 classes (2 weeks)",
			pack8: "8 classes (1 month)",
			pack24: "24 classes (3 months)",
			note: "For Spanish for Travel and DELE, length depends on the programme. We confirm the exact format after the trial class.",
			photoAlt: "Desk by a window with snow outside",
			photoCaption: "A desk by the window. A study setting, not a UNMUTED classroom."
		},
		faq: {
			title: "Questions about UNMUTED classes",
			description: "Answers on starting from zero, level, materials, native speaker, groups, DELE, and booking.",
			h1: "Questions about language classes",
			sectionTitle: "Common questions",
			photoAlt: "Palm trees and grass in a park in Spain",
			photoCaption: "A park: the language is also practised outside class.",
			items: [
				{
					q: "Can I start from zero?",
					a: "Yes. We also teach people who have never studied the language before."
				},
				{
					q: "How do you check my level?",
					a: "We hold a free 30-minute trial class to see where it is best to start."
				},
				{
					q: "Do I need textbooks?",
					a: "No. We provide all the materials you need."
				},
				{
					q: "What are the classes like?",
					a: "Lots of speaking practice, interactive tasks, video, and grammar. The main aim is to use the language in real life."
				},
				{
					q: "Can I study with a native speaker?",
					a: "Yes. You can take classes with a native Spanish speaker."
				},
				{
					q: "Are there pair and group classes?",
					a: "Yes. Groups of up to 4 people, plus pair and one-to-one formats."
				},
				{
					q: "Do you prepare students for DELE?",
					a: "Yes. We prepare students for the international DELE exam."
				},
				{
					q: "Are there classes for minors?",
					a: "Yes. An adult makes the contact and fills in the form on the site."
				},
				{
					q: "How do I sign up?",
					a: "Message us on WhatsApp at {phone}. Cal.com booking will appear once the public link is confirmed."
				}
			]
		},
		resources: {
			title: "Language-learning resources",
			description: "Wordwall, Quizlet, SpanishDict, Linguee, Cervantes, BBC Learning English, British Council.",
			h1: "Resources for learning languages",
			lead: "Materials we recommend for practice on your own.",
			sectionTitle: "Links for practice",
			photoAlt: "Palau de les Arts in Valencia among palm trees",
			photoCaption: "Valencia, for practice on your own as well.",
			open: "Open",
			blurbs: {
				Wordwall: "Games and short practice.",
				Quizlet: "Vocabulary cards.",
				SpanishDict: "Dictionary and conjugation.",
				Linguee: "Examples of use in context.",
				"Instituto Cervantes": "A reference for the exam and the language.",
				"BBC Learning English": "Listening and English practice.",
				"British Council": "English activities by level."
			}
		},
		contact: {
			title: "Contact UNMUTED",
			description: "WhatsApp {phone}, Instagram, and TikTok.",
			h1: "Contact UNMUTED Language School",
			lead: "On English pages the main channel is WhatsApp. You can also write on Instagram Direct.",
			calcomTitle: "Booking the trial class",
			photoAlt: "Cristina on a street in Spain, wearing a hat",
			photoCaption: "Cristina, on a street in Spain.",
			writeLead: "Message us on WhatsApp to book the trial class or ask about the format.",
			email: "Email",
			channels: "Channels"
		},
		trialBand: {
			title: "Contact us with no obligation",
			lead: "Tell us the course. The trial class lasts 30 minutes and is free.",
			advantages: [
				"Speaking from the first lessons",
				"Groups of up to 4 people",
				"Materials included",
				"Support in Ukrainian",
				"Online and in person in Madrid and Málaga",
				"Free 30-minute trial class",
				"If a learner is a minor, an adult makes contact"
			]
		},
		legal: {
			noticeTitle: "Legal notice",
			privacyTitle: "Privacy policy",
			cookiesTitle: "Cookie policy",
			noticeDescription: "Who is responsible for the UNMUTED Language School site.",
			privacyDescription: "How UNMUTED handles personal data.",
			cookiesDescription: "Which cookies the UNMUTED site uses.",
			updated: "Updated on 20 December 2026.",
			photoAlt: "Desk by a window with snow outside",
			photoCaption: "A desk by the window, for the legal pages."
		},
		notFound: {
			title: "Page not found",
			h1: "This page does not exist",
			lead: "Go back home or switch language.",
			home: "Go home",
			photoAlt: "Balcony with an open book",
			photoCaption: "A balcony with a book. This is not a class or the team."
		}
	}
};
function t(locale) {
	if (isLocale(locale)) return catalog[locale];
	return catalog["uk"];
}
// src/lib/contact-rate.ts
var WINDOW_MS = 36e5;
var MAX_HITS = 5;
var hits = /* @__PURE__ */ new Map();
function consumeContactSlot(ip) {
	const now = Date.now();
	const recent = (hits.get(ip) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
	if (recent.length >= MAX_HITS) {
		hits.set(ip, recent);
		return false;
	}
	recent.push(now);
	hits.set(ip, recent);
	return true;
}
// src/lib/html.ts
/** Escape de texto para el cuerpo HTML del correo. */
function escapeHtml(text) {
	return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
// src/lib/mail.ts
/**
* Envío del formulario. Solo servidor.
* Configurado si hay clave de Resend y buzón de destino.
*/
function env(name) {
	const fromMeta = Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://unmuted.invalid",
		"SSR": true
	}, {})[name];
	if (typeof fromMeta === "string" && fromMeta.trim()) return fromMeta.trim();
	const fromProcess = process.env[name];
	return typeof fromProcess === "string" ? fromProcess.trim() : "";
}
function mailConfig() {
	const to = env("CONTACT_TO");
	const from = env("CONTACT_FROM");
	const key = env("RESEND_API_KEY");
	return {
		to,
		from,
		key,
		configured: Boolean(key && to)
	};
}
async function sendContactMail(input) {
	const { to, from, key, configured } = mailConfig();
	if (!configured) {
		const error = /* @__PURE__ */ new Error("Correo no configurado");
		error.code = "MAIL_UNCONFIGURED";
		throw error;
	}
	const { error } = await new Resend(key).emails.send({
		from: from || `UNMUTED <${to}>`,
		to: [to],
		subject: input.subject,
		html: input.html,
		text: input.text,
		replyTo: input.replyTo
	});
	if (error) throw new Error(error.message || "Resend rechazó el envío");
}
// src/pages/api/contacto.ts
var contacto_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var MAX_NAME = 80;
var MAX_MESSAGE = 2e3;
function wantsHtml(request) {
	const accept = request.headers.get("accept") ?? "";
	return accept.includes("text/html") && !accept.includes("application/json");
}
function json(body, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json; charset=utf-8" }
	});
}
function redirect(locale, query) {
	return new Response(null, {
		status: 303,
		headers: { Location: `${localePath(locale, "contacto/")}?${query}` }
	});
}
function reply(request, locale, body, status, query) {
	if (wantsHtml(request)) return redirect(locale, query);
	return json(body, status);
}
function clientIp(request, fallback) {
	return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || fallback || "unknown";
}
var POST = async ({ request, clientAddress }) => {
	let form;
	try {
		form = await request.formData();
	} catch {
		return json({
			ok: false,
			message: "Datos inválidos."
		}, 400);
	}
	const localeValue = String(form.get("locale") || "uk");
	const locale = isLocale(localeValue) ? localeValue : "uk";
	const copy = t(locale).form;
	if (String(form.get("website") || "").trim()) return reply(request, locale, { ok: true }, 200, "enviado=1");
	if (!consumeContactSlot(clientIp(request, clientAddress))) return reply(request, locale, {
		ok: false,
		message: copy.rate
	}, 429, "error=rate");
	const name = String(form.get("name") || "").trim();
	const email = String(form.get("email") || "").trim();
	const course = String(form.get("course") || "").trim();
	const message = String(form.get("message") || "").trim();
	const privacy = String(form.get("privacy") || "");
	const adult = String(form.get("adult") || "");
	if (privacy !== "1" || adult !== "1") return reply(request, locale, {
		ok: false,
		message: copy.consent
	}, 400, "error=consent");
	if (!name || name.length > MAX_NAME) return reply(request, locale, {
		ok: false,
		message: copy.nameError
	}, 400, "error=name");
	if (!EMAIL.test(email)) return reply(request, locale, {
		ok: false,
		message: copy.emailError
	}, 400, "error=email");
	if (!courses.some((item) => item.slug === course)) return reply(request, locale, {
		ok: false,
		message: copy.courseError
	}, 400, "error=course");
	if (!message || message.length > MAX_MESSAGE) return reply(request, locale, {
		ok: false,
		message: copy.messageError
	}, 400, "error=message");
	if (!mailConfig().configured) return reply(request, locale, {
		ok: false,
		message: copy.unconfigured
	}, 503, "error=config");
	const courseSlug = courses.find((item) => item.slug === course)?.slug;
	const courseName = courseSlug ? t(locale).courses.items[courseSlug].name : course;
	const safe = {
		name: escapeHtml(name),
		email: escapeHtml(email),
		course: escapeHtml(courseName),
		message: escapeHtml(message).replace(/\n/g, "<br>")
	};
	try {
		await sendContactMail({
			subject: `UNMUTED · ${courseName}`,
			replyTo: email,
			text: `Nombre: ${name}\nCorreo: ${email}\nCurso: ${courseName}\n\n${message}`,
			html: `<p>Nombre: ${safe.name}</p><p>Correo: ${safe.email}</p><p>Curso: ${safe.course}</p><p>${safe.message}</p>`
		});
	} catch {
		return reply(request, locale, {
			ok: false,
			message: copy.sendError
		}, 502, "error=send");
	}
	return reply(request, locale, {
		ok: true,
		message: copy.sent
	}, 200, "enviado=1");
};
// \0virtual:astro:page:src/pages/api/contacto@_@ts
var page = () => contacto_exports;
export { page };

/* =========================================================================
   VOSS — Spezialöffnungen · Inhalts-Wörterbuch (DE / EN / RU)
   -------------------------------------------------------------------------
   Diese Datei ist die EINZIGE Quelle der Texte. Beim späteren Umstieg auf
   Vue wird daraus 1:1 ein reaktiver Store (z. B. ein i18n-Composable):
   die Schlüssel hier werden zu {{ t.heroTitle }} bzw. t.services[0].title.

   Single source of content. On a later move to Vue this object becomes a
   reactive i18n store unchanged — keys map directly to template bindings.
   ========================================================================= */
window.I18N = {

  /* ----------------------------------- DE ----------------------------------- */
  de: {
    htmlLang: 'de',
    metaTitle: 'VOSS — Spezialöffnungen · Tresore, Premium-Fahrzeuge, Schließsysteme',
    skipToContent: 'Zum Inhalt springen',
    brandSub: 'Spezialöffnungen',

    navServices: 'Leistungen', navProcess: 'Verfahren', navTrust: 'Vertrauen', navContact: 'Kontakt',
    ctaAppointment: 'Termin anfragen', ctaProcess: 'Verfahren',

    heroEyebrow: 'Nur nach Vereinbarung — europaweit',
    heroTitle: 'Wir öffnen, was sich nicht öffnen lässt.',
    heroSub: 'Diskrete, legale und schadenfreie Öffnung von Hochsicherheitstresoren, Premium-Fahrzeugen und komplexen Schließsystemen. Eine kleine Manufaktur von Spezialisten — kein Notdienst, sondern Präzisionsarbeit auf Termin.',

    trust: [
      { title: 'Lizenziert & legal', desc: 'Wir arbeiten ausschließlich nach geprüftem Eigentums- und Identitätsnachweis.' },
      { title: 'Schadenfrei', desc: 'Schloss, Lack und Objekt bleiben unversehrt — zerstörungsfreie Verfahren zuerst.' },
      { title: 'Diskret', desc: 'Vertraulichkeit ist die Grundlage jedes Auftrags. Keine Namen, keine Spuren.' },
      { title: 'Europaweit', desc: 'Wir reisen zu Ihnen — nach Vereinbarung, ohne Hektik.' },
    ],

    servicesKicker: 'Leistungen', servicesTitle: 'Fünf Disziplinen, eine Hand.', mediaPhoto: 'Foto',
    services: [
      { title: 'Premium-Fahrzeuge', desc: 'Öffnung verriegelter Oberklasse- und Sammlerfahrzeuge — ohne Schäden an Lack, Dichtung oder Elektronik.' },
      { title: 'Hochsicherheitstresore', desc: 'Tresore und Wertschränke aller Sicherheitsklassen — vom Wertschutzschrank bis zur Tresorraumtür.' },
      { title: 'Komplexe Schließsysteme', desc: 'Hochsicherheitszylinder, Panzertüren und zertifizierte Schließanlagen.' },
      { title: 'Schlüsselverlust', desc: 'Zugang nach Verlust, Defekt oder vergessenem Code — geplant statt überstürzt.' },
      { title: 'Schlüssel & Codes', desc: 'Anfertigung, Programmierung und Neucodierung nach erfolgter Öffnung.' },
    ],

    processKicker: 'Verfahren', processTitle: 'Vier Schritte. Kein Schritt ohne Recht.',
    process: [
      { title: 'Anfrage', desc: 'Schildern Sie Objekt und Situation. Wir antworten persönlich und vertraulich.' },
      { title: 'Nachweis & Legitimation', desc: 'Prüfung der Eigentums- und Identitätsverhältnisse. Ohne sie keine Öffnung.' },
      { title: 'Termin & Festpreis', desc: 'Verbindliches Angebot, fester Preis, vereinbarter Termin — keine Eile.' },
      { title: 'Ausführung', desc: 'Schadenfreie Öffnung vor Ort, dokumentiert und anschließend gesichert.' },
    ],

    whyKicker: 'Vertrauen', whyTitle: 'Eine Manufaktur. Kein Notdienst.',
    whyBody: 'Wir sind bewusst ein kleines Team. Jeden Auftrag führt ein Spezialist persönlich aus — mit jahrelanger Praxis und ständiger Weiterbildung. Wir werben nicht mit Tempo, sondern mit Präzision, Legalität und Ruhe. Referenzen auf Anfrage.',
    credentials: ['Versichert & zertifiziert', 'Geheimhaltung vertraglich', 'Seit 1998', 'Banken · Versicherer · Sammler'],

    contactKicker: 'Kontakt', contactTitle: 'Bereit, wenn Sie es sind.',
    contactBody: 'Jeder Auftrag beginnt mit einem vertraulichen Gespräch. Schreiben Sie uns — wir melden uns persönlich.',
    contactNote: 'Anfragen werden vertraulich behandelt. Arbeiten erfolgen ausschließlich nach Eigentumsnachweis.',
    formName: 'Name', formEmail: 'E-Mail', formPhone: 'Telefon (optional)', formMessage: 'Objekt & Situation',
    formConsent: 'Ich bestätige, zur Anfrage berechtigt zu sein, und stimme der vertraulichen Bearbeitung zu.',
    formSubmit: 'Vertraulich anfragen',
    formSuccess: 'Danke. Wir melden uns persönlich und vertraulich.',
    formError: 'Bitte füllen Sie die markierten Felder aus.',

    footerNote: 'Spezialöffnungen · Tresore · Premium-Fahrzeuge · Schließsysteme — europaweit, nach Vereinbarung.',
    footerRights: 'Alle Rechte vorbehalten',
  },

  /* ----------------------------------- EN ----------------------------------- */
  en: {
    htmlLang: 'en',
    metaTitle: 'VOSS — Special Openings · Safes, Premium Vehicles, Locking Systems',
    skipToContent: 'Skip to content',
    brandSub: 'Special Openings',

    navServices: 'Services', navProcess: 'Process', navTrust: 'Trust', navContact: 'Contact',
    ctaAppointment: 'Request appointment', ctaProcess: 'The process',

    heroEyebrow: 'By appointment only — across Europe',
    heroTitle: 'We open what will not open.',
    heroSub: 'Discreet, lawful and damage-free opening of high-security safes, premium vehicles and complex locking systems. A small manufactory of specialists — not an emergency service, but precision work by appointment.',

    trust: [
      { title: 'Licensed & lawful', desc: 'We work strictly after verified proof of ownership and identity.' },
      { title: 'Damage-free', desc: 'Lock, paint and object stay intact — non-destructive methods first.' },
      { title: 'Discreet', desc: 'Confidentiality is the basis of every engagement. No names, no traces.' },
      { title: 'Across Europe', desc: 'We travel to you — by appointment, without haste.' },
    ],

    servicesKicker: 'Services', servicesTitle: 'Five disciplines, one hand.', mediaPhoto: 'Photo',
    services: [
      { title: 'Premium vehicles', desc: 'Opening of locked luxury and collector cars — with no damage to paint, seals or electronics.' },
      { title: 'High-security safes', desc: 'Safes and strongboxes of every security class — from valuables cabinet to vault door.' },
      { title: 'Complex locking systems', desc: 'High-security cylinders, armored doors and certified master-key systems.' },
      { title: 'Lost keys', desc: 'Access after loss, defect or forgotten code — planned, not rushed.' },
      { title: 'Keys & codes', desc: 'Cutting, programming and re-coding after a completed opening.' },
    ],

    processKicker: 'Process', processTitle: 'Four steps. No step without right.',
    process: [
      { title: 'Enquiry', desc: 'Describe the object and situation. We reply personally and in confidence.' },
      { title: 'Proof & legitimation', desc: 'We verify ownership and identity. Without it, no opening.' },
      { title: 'Appointment & fixed price', desc: 'A binding quote, a fixed price, an agreed date — no haste.' },
      { title: 'Execution', desc: 'Damage-free opening on site, documented and secured afterwards.' },
    ],

    whyKicker: 'Trust', whyTitle: 'A manufactory. Not an emergency line.',
    whyBody: 'We are deliberately a small team. Every engagement is carried out personally by a specialist — with years of practice and constant training. We don’t advertise speed, but precision, legality and calm. References on request.',
    credentials: ['Insured & certified', 'Confidentiality by contract', 'Since 1998', 'Banks · Insurers · Collectors'],

    contactKicker: 'Contact', contactTitle: 'Ready when you are.',
    contactBody: 'Every engagement begins with a confidential conversation. Write to us — we reply personally.',
    contactNote: 'Enquiries are treated in confidence. Work is carried out strictly after proof of ownership.',
    formName: 'Name', formEmail: 'Email', formPhone: 'Phone (optional)', formMessage: 'Object & situation',
    formConsent: 'I confirm I am entitled to make this enquiry and agree to confidential processing.',
    formSubmit: 'Send confidential enquiry',
    formSuccess: 'Thank you. We will reply personally and in confidence.',
    formError: 'Please complete the highlighted fields.',

    footerNote: 'Special openings · Safes · Premium vehicles · Locking systems — across Europe, by appointment.',
    footerRights: 'All rights reserved',
  },

  /* ----------------------------------- RU ----------------------------------- */
  ru: {
    htmlLang: 'ru',
    metaTitle: 'VOSS — Спецвскрытие · Сейфы, премиум-авто, замковые системы',
    skipToContent: 'Перейти к содержимому',
    brandSub: 'Спецвскрытие',

    navServices: 'Услуги', navProcess: 'Процесс', navTrust: 'Доверие', navContact: 'Контакт',
    ctaAppointment: 'Запросить приём', ctaProcess: 'Процесс',

    heroEyebrow: 'Только по записи — по всей Европе',
    heroTitle: 'Открываем то, что не открывается.',
    heroSub: 'Дискретное, законное и бережное вскрытие высокосекретных сейфов, премиальных автомобилей и сложных замковых систем. Небольшая мануфактура специалистов — не аварийная служба, а точная работа по записи.',

    trust: [
      { title: 'Лицензия и закон', desc: 'Работаем исключительно после проверки права собственности и личности.' },
      { title: 'Без повреждений', desc: 'Замок, лак и объект остаются целыми — сначала неразрушающие методы.' },
      { title: 'Дискретность', desc: 'Конфиденциальность — основа каждого заказа. Без имён, без следов.' },
      { title: 'По всей Европе', desc: 'Приезжаем к вам — по записи, без спешки.' },
    ],

    servicesKicker: 'Услуги', servicesTitle: 'Пять дисциплин — одни руки.', mediaPhoto: 'Фото',
    services: [
      { title: 'Премиальные авто', desc: 'Вскрытие запертых автомобилей премиум-класса и коллекционных — без вреда лаку, уплотнителям и электронике.' },
      { title: 'Высокосекретные сейфы', desc: 'Сейфы и шкафы всех классов защиты — от шкафа для ценностей до двери хранилища.' },
      { title: 'Сложные замки', desc: 'Высокосекретные цилиндры, бронедвери и сертифицированные мастер-системы.' },
      { title: 'Потеря ключа', desc: 'Доступ после утраты, поломки или забытого кода — спланированно, без спешки.' },
      { title: 'Ключи и коды', desc: 'Изготовление, программирование и перекодировка после вскрытия.' },
    ],

    processKicker: 'Процесс', processTitle: 'Четыре шага. Ни шага без права.',
    process: [
      { title: 'Запрос', desc: 'Опишите объект и ситуацию. Отвечаем лично и конфиденциально.' },
      { title: 'Право и легитимация', desc: 'Проверяем собственность и личность. Без этого — без вскрытия.' },
      { title: 'Приём и фикс-цена', desc: 'Обязывающее предложение, фиксированная цена, согласованная дата — без спешки.' },
      { title: 'Исполнение', desc: 'Бережное вскрытие на месте, с документами и последующей защитой.' },
    ],

    whyKicker: 'Доверие', whyTitle: 'Мануфактура. Не аварийная линия.',
    whyBody: 'Мы намеренно небольшая команда. Каждый заказ лично ведёт специалист — с многолетней практикой и постоянным обучением. Мы рекламируем не скорость, а точность, законность и спокойствие. Рекомендации — по запросу.',
    credentials: ['Застраховано и сертифицировано', 'Неразглашение по договору', 'С 1998 года', 'Банки · Страховщики · Коллекционеры'],

    contactKicker: 'Контакт', contactTitle: 'Готовы, когда готовы вы.',
    contactBody: 'Каждый заказ начинается с конфиденциального разговора. Напишите нам — ответим лично.',
    contactNote: 'Запросы рассматриваются конфиденциально. Работы — только после подтверждения права собственности.',
    formName: 'Имя', formEmail: 'E-mail', formPhone: 'Телефон (необязательно)', formMessage: 'Объект и ситуация',
    formConsent: 'Подтверждаю, что имею право на запрос, и согласен на конфиденциальную обработку.',
    formSubmit: 'Отправить конфиденциально',
    formSuccess: 'Спасибо. Мы свяжемся с вами лично и конфиденциально.',
    formError: 'Пожалуйста, заполните отмеченные поля.',

    footerNote: 'Спецвскрытие · Сейфы · Премиальные авто · Замковые системы — по всей Европе, по записи.',
    footerRights: 'Все права защищены',
  },
};

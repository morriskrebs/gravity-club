export type Lang = "en" | "de";
export type PageId = "home" | "hiit" | "powerjump" | "location";

export const SITE_URL = "https://www.gravityclub-rebound.com";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;

export const PATHS: Record<Lang, Record<PageId, string>> = {
  en: {
    home: "/",
    hiit: "/classes/rebounder-hiit",
    powerjump: "/classes/power-jump",
    location: "/location",
  },
  de: {
    home: "/de",
    hiit: "/de/kurse/rebounder-hiit",
    powerjump: "/de/kurse/power-jump",
    location: "/de/standort",
  },
};

export const ALL_ROUTES: { lang: Lang; page: PageId; path: string }[] = (["en", "de"] as Lang[]).flatMap((lang) =>
  (["home", "hiit", "powerjump", "location"] as PageId[]).map((page) => ({ lang, page, path: PATHS[lang][page] }))
);

export function resolveRoute(pathname: string): { lang: Lang; page: PageId } {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const hit = ALL_ROUTES.find((r) => r.path === clean);
  return hit ? { lang: hit.lang, page: hit.page } : { lang: "en", page: "home" };
}

export function pathFor(lang: Lang, page: PageId, hash = ""): string {
  return `${PATHS[lang][page]}${hash}`;
}

export const IMPRINT_TEXT = `Morris Krebs
Bächlerstrasse 9
8046 Zürich
Schweiz

E-Mail: hello@gravityclub-rebound.com`;

type FaqItem = { category: string; question: string; answer: string };
type ClassPage = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  expectTitle: string;
  expect: string[];
  goodTitle: string;
  good: string[];
  bookTitle: string;
  bookCopy: string;
  bookCta: string;
  imageAlt: string;
  trainer: string;
  seeAlso: string;
};

export type Content = {
  htmlLang: string;
  home: { title: string; description: string };
  locationMeta: { title: string; description: string };
  nav: [string, string][];
  ui: {
    secureSpot: string;
    bookNow: string;
    toggleMenu: string;
    seePricing: string;
    languageLabel: string;
    close: string;
    mobileBadge: string;
    liveStatusLabel: string;
    live: string;
    countdownLastKanzlei: string;
    countdownNewStudio: string;
    countdownUnits: Record<"days" | "hours" | "minutes" | "seconds", string>;
    details: string;
    book: string;
    choose: string;
    backHome: string;
    allClasses: string;
    footerClasses: string;
    footerLocation: string;
    mapTitle: string;
    mapLoad: string;
    mapPrivacy: string;
    mapOpen: string;
    instagram: string;
    moveNotice: string[];
  };
  hero: {
    h1: string[];
    sub: string[];
    copy: string;
    signature: string;
    signatureLine: string;
    heroAlt: string;
    signatureAlt: string;
    womanAlt: string;
    manAlt: string;
  };
  concept: { eyebrow: string; title: string[]; lines: string[]; accent: string; closing: string };
  classes: {
    eyebrow: string;
    title: string[];
    copy: string;
    items: { id: "hiit" | "powerjump"; title: string; time: string; slots: string; copy: string }[];
  };
  booking: {
    eyebrow: string;
    title: string[];
    spots: string;
    cancelWindow: string;
    copy: string;
    partner: string;
    partnerCopy: string;
  };
  pricing: {
    eyebrow: string;
    title: string[];
    copy: string;
    items: { name: string; price: string; note: string; badge: string | null; highlight: boolean; link: string; availableFrom?: string; soonLabel?: string }[];
  };
  location: { eyebrow: string; title: string[]; cards: string[]; moreInfo: string };
  partners: { eyebrow: string; title: string; copy: string; logoAlt: string; sipAlt: string; bottleAlt: string };
  faq: { eyebrow: string; titleLead: string; titleBrand: string; titleTail: string; titleSub: string; items: FaqItem[] };
  contact: {
    eyebrow: string;
    title: string;
    copy: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    honeypot: string;
    errWait: string;
    errFields: string;
    errEmail: string;
    ok: string;
    errPrefix: string;
    errGeneric: string;
  };
  consent: { title: string; text: string; accept: string; decline: string };
  footer: { imprint: string; privacy: string; terms: string };
  legal: { privacy: string; terms: string; closeLabel: string };
  classPages: Record<"hiit" | "powerjump", ClassPage>;
  locationPage: {
    eyebrow: string;
    h1: string;
    intro: string;
    findTitle: string;
    find: string[];
    insideTitle: string;
    inside: string[];
    ctaTitle: string;
    ctaCopy: string;
    ctaButton: string;
    imageAlt: string;
    exteriorAlt: string;
    entranceTitle: string;
    entranceSteps: { image: string; caption: string; alt: string }[];
  };
  schema: { gymDescription: string; priceRange: string };
};

const EVERSPORTS_SINGLE = "https://www.eversports.ch/sp/gravity-club/product/00dece7f-68ed-49cf-9d1b-2848f71d4b73";
const EVERSPORTS_PACK5 = "https://www.eversports.ch/sp/gravity-club/product/54cd6b88-a531-4e67-bf30-a2b6a93c4f89";
const EVERSPORTS_MEMBERSHIP = "https://www.eversports.ch/sp/gravity-club/product/cb71b810-39fa-4e6e-a468-a55c9fcc612e";
// Eversports starts memberships on the purchase date, so online sale opens in January.
// Enable "Online-Verkauf" for the membership in Eversports on this date.
const MEMBERSHIP_SALE_START = "2027-01-01T00:00:00+01:00";

const PRIVACY_EN = `We collect and process personal data only to operate Gravity Club, manage bookings and respond to inquiries.

This includes information you provide via forms, booking platforms and direct communication.

We use selected third-party tools (e.g. analytics and booking systems) to improve the experience and ensure smooth operations.

On our location pages we offer an embedded Google Maps map. It is only loaded after you click "Show map". Once loaded, your IP address and usage data are transmitted to Google (Google LLC, USA) and may be processed there. Without this click, no data is sent to Google Maps.

Your data is handled responsibly and never sold to third parties.

You can request information, correction or deletion of your data at any time by contacting us at hello@gravityclub-rebound.com.`;

const TERMS_EN = `Gravity Club is a boutique fitness experience with limited capacity per session.

## Booking and cancellation
Bookings are binding. Cancellation is free up to 12 hours before the class starts; the class credit is returned to your account for a future booking and stays valid for the remaining validity period of your pass. Cash refunds are not available. Late cancellations are charged in full. No-shows (not attending a booked class without cancelling) are charged in full.

## Passes and membership
The Single Credit is valid for 1 week and the 5 Class Pack for 5 weeks, each from the first booking. Unused classes expire at the end of the validity period.

The membership includes 4 classes per membership month. The month starts on the day you sign up. Unused classes expire at the end of the month and do not roll over.

The fee is charged monthly in advance. The membership renews automatically for one month at a time until cancelled. You can cancel at any time via your Eversports account, effective at the end of the current membership month. Fees already paid are not refunded.

If illness or injury keeps you from training for at least 3 weeks, your membership is paused for that period upon presentation of a medical certificate, for a maximum of 3 months. Please send the certificate to hello@gravityclub-rebound.com.

Passes and memberships are personal and non-transferable.

If Gravity Club cancels a class, the class is credited back to your account.

## Waitlist
Customers who join the waitlist confirm that they agree to be booked into the class if a spot becomes available, and that this booking is valid and binding.

## Health and safety
Participation is at your own risk. By attending a class, you confirm that you are physically fit, in good health, and able to take part in high-intensity exercise. You agree to follow all instructions given by the coach at all times.

For safety reasons, all rebounders (fitness trampolines) used during classes are designed for a maximum user weight of 140 kg. By participating, you confirm that you do not exceed this limit. Gravity Club reserves the right to refuse or terminate participation at any time if there are reasonable concerns regarding safety, health, or compliance with instructions.
Participation despite exceeding the stated weight limit, providing false information, or disregarding instructions is strictly at your own risk and releases Gravity Club from any and all liability.

## Liability
Gravity Club is not liable for injuries, accidents, health issues or loss of personal belongings, except in cases of gross negligence or intent.

By booking a class or joining the waitlist, you acknowledge and accept these terms in full.`;

const PRIVACY_DE = `Wir erheben und verarbeiten personenbezogene Daten nur, um Gravity Club zu betreiben, Buchungen zu verwalten und Anfragen zu beantworten.

Dazu gehören Angaben, die Sie über Formulare, Buchungsplattformen und direkte Kommunikation machen.

Wir setzen ausgewählte Tools von Drittanbietern ein (z. B. Analyse- und Buchungssysteme), um das Erlebnis zu verbessern und einen reibungslosen Ablauf sicherzustellen.

Auf unseren Standortseiten bieten wir eine eingebettete Karte von Google Maps an. Sie wird erst geladen, nachdem Sie auf «Karte anzeigen» geklickt haben. Nach dem Laden werden Ihre IP-Adresse und Nutzungsdaten an Google (Google LLC, USA) übermittelt und dort möglicherweise verarbeitet. Ohne diesen Klick werden keine Daten an Google Maps gesendet.

Ihre Daten werden verantwortungsvoll behandelt und nie an Dritte verkauft.

Sie können jederzeit Auskunft, Berichtigung oder Löschung Ihrer Daten verlangen, indem Sie uns unter hello@gravityclub-rebound.com kontaktieren.`;

const TERMS_DE = `Gravity Club ist ein Boutique-Fitnesserlebnis mit begrenzter Teilnehmerzahl pro Klasse.

## Buchung und Stornierung
Buchungen sind verbindlich. Die Stornierung ist bis 12 Stunden vor Klassenbeginn kostenlos; das Klassen-Guthaben wird Ihrem Konto für eine spätere Buchung gutgeschrieben und bleibt für die restliche Gültigkeitsdauer Ihrer Karte gültig. Eine Barauszahlung ist nicht möglich. Späte Stornierungen werden vollständig verrechnet. Bei Nichterscheinen (No-Show, d. h. Nichtteilnahme an einer gebuchten Klasse ohne Stornierung) wird die Klasse vollständig verrechnet.

## Karten und Membership
Der Single Credit ist 1 Woche, das 5 Class Pack 5 Wochen gültig, jeweils ab der ersten Buchung. Nicht genutzte Klassen verfallen nach Ablauf der Gültigkeit.

Die Membership umfasst 4 Klassen pro Membership-Monat. Der Monat beginnt am Tag des Abschlusses. Nicht genutzte Klassen verfallen am Ende des Monats und werden nicht übertragen.

Der Betrag wird monatlich im Voraus belastet. Die Membership verlängert sich automatisch um jeweils einen Monat, bis sie gekündigt wird. Die Kündigung ist jederzeit auf das Ende des laufenden Membership-Monats über Ihr Eversports-Konto möglich. Bereits bezahlte Beträge werden nicht zurückerstattet.

Können Sie wegen Krankheit oder Verletzung mindestens 3 Wochen nicht trainieren, wird die Membership gegen Vorlage eines Arztzeugnisses für diese Dauer pausiert, höchstens für 3 Monate. Das Arztzeugnis senden Sie an hello@gravityclub-rebound.com.

Karten und Membership sind persönlich und nicht übertragbar.

Sagt Gravity Club eine Klasse ab, wird die Klasse Ihrem Guthaben wieder gutgeschrieben.

## Warteliste
Kundinnen und Kunden, die sich auf die Warteliste setzen, bestätigen, dass sie damit einverstanden sind, in die Klasse eingebucht zu werden, sobald ein Platz frei wird, und dass diese Buchung gültig und verbindlich ist.

## Gesundheit und Sicherheit
Die Teilnahme erfolgt auf eigene Gefahr. Mit der Teilnahme an einer Klasse bestätigen Sie, dass Sie körperlich fit und gesund sind und an hochintensivem Training teilnehmen können. Sie verpflichten sich, den Anweisungen der Trainerin bzw. des Trainers jederzeit zu folgen.

Aus Sicherheitsgründen sind alle in den Klassen verwendeten Rebounder (Fitness-Trampoline) für ein maximales Benutzergewicht von 140 kg ausgelegt. Mit der Teilnahme bestätigen Sie, dass Sie diese Grenze nicht überschreiten. Gravity Club behält sich das Recht vor, die Teilnahme jederzeit zu verweigern oder zu beenden, wenn begründete Bedenken hinsichtlich Sicherheit, Gesundheit oder der Befolgung von Anweisungen bestehen.
Die Teilnahme trotz Überschreitung des angegebenen Gewichtslimits, falscher Angaben oder Missachtung von Anweisungen erfolgt ausschliesslich auf eigene Gefahr und entbindet Gravity Club von jeglicher Haftung.

## Haftung
Gravity Club haftet nicht für Verletzungen, Unfälle, gesundheitliche Probleme oder den Verlust persönlicher Gegenstände, ausser bei grober Fahrlässigkeit oder Vorsatz.

Mit der Buchung einer Klasse oder dem Beitritt zur Warteliste erkennen Sie diese Bedingungen vollständig an.`;

export const CONTENT: Record<Lang, Content> = {
  en: {
    htmlLang: "en",
    home: {
      title: "Gravity Club Zurich – Rebounder Fitness Classes",
      description:
        "Boutique rebounder fitness classes in Zurich. High-energy 50-minute sessions, limited spots and a premium experience. Book Gravity Club now.",
    },
    locationMeta: {
      title: "Gravity Club Location Zurich – Seryberry Studio, Wyssgasse 2",
      description:
        "Find Gravity Club at Seryberry Fitness, Wyssgasse 2 in Zurich's Kreis 4: just a 2-minute walk from the Bezirksgebäude tram stop.",
    },
    nav: [
      ["concept", "Concept"],
      ["classes", "Classes"],
      ["booking", "Booking"],
      ["pricing", "Pricing"],
      ["locations", "Location"],
      ["partners", "Hydration"],
      ["faq", "FAQ"],
      ["contact", "Contact"],
    ],
    ui: {
      secureSpot: "Secure your spot",
      bookNow: "Book now",
      toggleMenu: "Toggle menu",
      seePricing: "See pricing",
      languageLabel: "Language",
      close: "Close",
      mobileBadge: "Zurich · New Studio · Limited Spots",
      liveStatusLabel: "Gravity Club status",
      live: "WE ARE LIVE",
      countdownLastKanzlei: "Last class at Kanzlei Club · 16 December · 18:00",
      countdownNewStudio: "First class at the new studio · 6 January · 12:15",
      countdownUnits: { days: "days", hours: "hours", minutes: "minutes", seconds: "seconds" },
      details: "Details →",
      book: "Book →",
      choose: "Choose →",
      backHome: "Back to home",
      allClasses: "All classes",
      footerClasses: "Classes",
      footerLocation: "Location",
      mapTitle: "Map: Seryberry Fitness, Wyssgasse 2, Zurich",
      mapLoad: "Show map",
      mapPrivacy: "The map is loaded from Google Maps. By showing it, data is transmitted to Google.",
      mapOpen: "Open in Google Maps",
      instagram: "Instagram",
      moveNotice: ["New from 6 January 2027: Seryberry Fitness, Wyssgasse\u00a02."],
    },
    hero: {
      h1: ["Rebound.", "Sweat.", "Connect."],
      sub: ["Zurich's", "rebounder fitness", "to the beat"],
      copy: "50-minute rebounder classes in Zurich.\nLoud music, small groups, all levels.",
      signature: "Signature Experience",
      signatureLine: "Energy. Boutique. Precision.",
      heroAlt: "Group rebounder fitness class at Gravity Club Zurich",
      signatureAlt: "Rebounder fitness class at Gravity Club Zurich",
      womanAlt: "Woman training on a rebounder at Gravity Club Zurich",
      manAlt: "Man doing resistance band exercises on a rebounder at Gravity Club Zurich",
    },
    concept: {
      eyebrow: "The Concept",
      title: ["Sweat, but", "make it fun."],
      lines: [
        "Gravity Club turns your workout into the highlight of your week.",
        "Loud music. Small group. No holding back.",
        "50 minutes on a rebounder, built on beats, not on counting reps.",
        "It’s not only about working out.",
      ],
      accent: "It’s about showing up.",
      closing: "New studio, same energy and more reasons to come back every week.",
    },
    classes: {
      eyebrow: "Classes",
      title: ["Two formats.", "One weekly ritual."],
      copy: "Structured for repeat attendance, community energy and a premium experience from your first visit on.",
      items: [
        {
          id: "hiit",
          title: "REBOUNDER HIIT",
          time: "50 min",
          slots: "WED 12:15 · THU 18:35",
          copy: "Twice a week with Livia: your midday reset on Wednesday or your evening push on Thursday. High-intensity intervals built on simple, playful moves, full of energy, sweat and fun, on whatever level you are.",
        },
        {
          id: "powerjump",
          title: "POWER JUMP",
          time: "50 min",
          slots: "WED 18:30",
          copy: "Wednesday evenings with Anifa: a full-body workout on the mini trampoline with easy step combinations and great music. Low-impact, cardio-focused and perfect for stress relief.",
        },
      ],
    },
    booking: {
      eyebrow: "Booking",
      title: ["Book your class fast.", "Train with us in Zurich."],
      spots: "Limited Spots",
      cancelWindow: "12h Cancellation Window",
      copy: "Every booking runs through Eversports. Choose your class, pay online and your spot is yours. Once a class is full, you can join the waitlist and be booked in if a spot opens up.",
      partner: "Booking Partner",
      partnerCopy:
        "Everything from booking to class access runs seamlessly through Eversports - so your focus stays on the session.",
    },
    pricing: {
      eyebrow: "Pricing",
      title: ["New studio.", "Pick your pass."],
      copy: "Drop in with a single credit, save with the 5 Class Pack or make it your routine with the monthly membership.",
      items: [
        {
          name: "SINGLE CREDIT",
          price: "CHF 34",
          note: "One class to feel it. Valid for 1 week. Most people come back for more.",
          badge: null,
          highlight: false,
          link: EVERSPORTS_SINGLE,
        },
        {
          name: "5 CLASS PACK",
          price: "CHF 150",
          note: "Stay flexible. 5 classes to use whenever it suits you, valid for 5 weeks.",
          badge: "SAVE 11%",
          highlight: false,
          link: EVERSPORTS_PACK5,
        },
        {
          name: "MEMBERSHIP",
          price: "CHF 109 / month",
          note: "Make it your weekly ritual. One class a week, every month, so you keep showing up. Renews monthly, cancel anytime.",
          badge: "BEST VALUE",
          highlight: true,
          link: EVERSPORTS_MEMBERSHIP,
          availableFrom: MEMBERSHIP_SALE_START,
          soonLabel: "Available from 1 January 2027",
        },
      ],
    },
    location: {
      eyebrow: "Location",
      title: ["Wyssgasse 2, Zurich."],
      cards: [
        "Gravity Club takes place at Seryberry Fitness, a boutique studio at Wyssgasse 2 in Zurich's Kreis 4, just a 2-minute walk from the Bezirksgebäude tram stop. The entrance is in the courtyard.",
        "Every session is built on loud music, a small group and a coach who keeps the energy high from start to finish.",
      ],
      moreInfo: "How to find us →",
    },
    partners: {
      eyebrow: "Hydration Partner",
      title: "Hydrated by PEAQ",
      copy: `Built around clean ingredients and functional performance, PEAQ focuses on effective hydration without unnecessary additives.

Designed to support energy, recovery and consistency - it fits seamlessly into the Gravity Club training experience.

Infused Swiss mountain water, rich in natural minerals, vitamins and magnesium.
No sugar. No sweeteners. No colorants. No calories.

Part of every session. Part of the experience.`,
      logoAlt: "PEAQ Nutrition logo",
      sipAlt: "Drinking PEAQ hydration during a Gravity Club session",
      bottleAlt: "PEAQ hydration bottle at Gravity Club Zurich",
    },
    faq: {
      eyebrow: "FAQ",
      titleLead: "First time at ",
      titleBrand: "Gravity Club",
      titleTail: "?",
      titleSub: "Everything you need to know before your first class.",
      items: [
        { category: "Booking", question: "How do I book a class?", answer: "You book your class online. Your spot is only secured after payment." },
        { category: "Booking", question: "Do I need to pay in advance?", answer: "Yes. All classes are paid in advance." },
        { category: "Booking", question: "What if a class is full?", answer: "Join the waitlist on Eversports. If a spot opens up, you are booked into the class and notified right away. By joining, you agree that this booking is valid." },
        { category: "Booking", question: "Can I bring a friend?", answer: "Absolutely. Each person needs their own booking, so book your spots together while there's still room." },
        { category: "Class", question: "Is it suitable for beginners?", answer: "Yes. We provide adjustments for different fitness levels." },
        { category: "Class", question: "Do you have changing rooms or showers on-site?", answer: "There are changing rooms on-site, but no showers." },
        { category: "Before you come", question: "Where exactly is it?", answer: "At Seryberry Fitness, Wyssgasse 2, 8004 Zurich, just a 2-minute walk from the Bezirksgebäude tram stop. The entrance is in the courtyard." },
        { category: "Before you come", question: "What should I bring?", answer: "Workout clothes, water, a towel and the right energy." },
        { category: "Before you come", question: "When should I arrive?", answer: "Please arrive 10–15 minutes before the class starts." },
        { category: "Cancellation", question: "Can I cancel my booking?", answer: "Yes. You can cancel free of charge up to 12 hours before the class starts. You'll get your credit back for a future class. It stays valid for the remaining validity period of your pass - cash refunds are not available." },
        { category: "Cancellation", question: "What happens if I don't show up?", answer: "If you miss a class without cancelling, your credit is used." },
      ],
    },
    contact: {
      eyebrow: "Get in Touch",
      title: "Get in touch with us.",
      copy: "Have questions about classes, partnerships, or locations? Send us a message and we'll get back to you.",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "Email address",
      messageLabel: "Message",
      messagePlaceholder: "How can we help?",
      submit: "Ask us anything",
      sending: "Sending...",
      honeypot: "Leave this field empty",
      errWait: "Please wait a moment before submitting.",
      errFields: "Please complete all fields.",
      errEmail: "Please enter a valid email address.",
      ok: "Thanks - your message has been sent.",
      errPrefix: "Sending failed. ",
      errGeneric: "Sending failed. Please try again in a moment.",
    },
    consent: {
      title: "Improve your experience",
      text: "We use analytics to understand how you interact with Gravity Club and to continuously improve the experience, classes and booking flow. This helps us build a better product for you.",
      accept: "Improve experience",
      decline: "Decline",
    },
    footer: { imprint: "Impressum", privacy: "Privacy", terms: "Terms" },
    legal: { privacy: PRIVACY_EN, terms: TERMS_EN, closeLabel: "Close legal modal" },
    classPages: {
      hiit: {
        slug: "rebounder-hiit",
        metaTitle: "Rebounder HIIT Zurich with Livia | Gravity Club",
        metaDescription:
          "Rebounder HIIT in Zurich: 50 minutes of high-intensity intervals on a fitness trampoline with Livia at Gravity Club. All levels, limited spots, from CHF 34.",
        eyebrow: "Class",
        h1: "Rebounder HIIT in Zurich",
        intro:
          "Twice a week with Livia: your midday reset on Wednesday or your evening push on Thursday. High-intensity intervals built on simple, playful moves, full of energy, sweat and fun, on whatever level you are.",
        expectTitle: "What to expect",
        expect: [
          "50 minutes of high-intensity interval training on a rebounder (fitness trampoline).",
          "Simple, playful moves that keep you engaged, with options for different fitness levels.",
          "Loud music and a small group moving together.",
          "Coached by Livia from start to finish.",
        ],
        goodTitle: "Good to know",
        good: [
          "Every Wednesday at 12:15 and every Thursday at 18:35 at Seryberry Fitness, Wyssgasse 2, Zurich.",
          "Beginners are welcome: we provide adjustments for different fitness levels.",
          "Bring workout clothes, water and the right energy. Please arrive 10–15 minutes before the class starts.",
          "All rebounders are designed for a maximum user weight of 140 kg.",
        ],
        bookTitle: "Book Rebounder HIIT",
        bookCopy:
          "Single credit CHF 34, 5 Class Pack CHF 150, membership with 4 classes per month CHF 109. Cancel for free up to 12 hours before the class starts.",
        bookCta: "See schedule and book",
        imageAlt: "Man doing resistance band exercises on a rebounder during Rebounder HIIT at Gravity Club Zurich",
        trainer: "Livia",
        seeAlso: "Also try POWER JUMP with Anifa",
      },
      powerjump: {
        slug: "power-jump",
        metaTitle: "Power Jump Zurich – Mini Trampoline Workout | Gravity Club",
        metaDescription:
          "Power Jump in Zurich: a 50-minute low-impact full-body workout on the mini trampoline with Anifa, easy step combinations and great music. Limited spots, from CHF 34.",
        eyebrow: "Class",
        h1: "Power Jump in Zurich",
        intro:
          "Wednesday evenings with Anifa: a full-body workout on the mini trampoline with easy step combinations and great music. Low-impact, cardio-focused and perfect for stress relief.",
        expectTitle: "What to expect",
        expect: [
          "50 minutes of full-body training on a rebounder (mini trampoline).",
          "Easy step combinations set to great music: jump, sweat and have fun.",
          "Low-impact and cardio-focused, a perfect way to let go of stress.",
          "Coached by Anifa in a small group.",
        ],
        goodTitle: "Good to know",
        good: [
          "Every Wednesday at 18:30 at Seryberry Fitness, Wyssgasse 2, Zurich.",
          "Beginners are welcome: we provide adjustments for different fitness levels.",
          "Bring workout clothes, water and the right energy. Please arrive 10–15 minutes before the class starts.",
          "All rebounders are designed for a maximum user weight of 140 kg.",
        ],
        bookTitle: "Book Power Jump",
        bookCopy:
          "Single credit CHF 34, 5 Class Pack CHF 150, membership with 4 classes per month CHF 109. Cancel for free up to 12 hours before the class starts.",
        bookCta: "See schedule and book",
        imageAlt: "Woman training on a rebounder during Power Jump at Gravity Club Zurich",
        trainer: "Anifa",
        seeAlso: "Also try Rebounder HIIT with Livia",
      },
    },
    locationPage: {
      eyebrow: "Location",
      h1: "Gravity Club at Seryberry Fitness, Zurich",
      intro:
        "Gravity Club takes place at Seryberry Fitness, a boutique studio at Wyssgasse 2 in Zurich's Kreis 4, just a 2-minute walk from the Bezirksgebäude tram stop. The entrance is in the courtyard.",
      findTitle: "How to find us",
      find: [
        "Seryberry Fitness, Wyssgasse 2, 8004 Zurich.",
        "The nearest tram stop is Bezirksgebäude, just a 2-minute walk away.",
        "Please arrive 10–15 minutes before your class starts.",
      ],
      insideTitle: "What to expect inside",
      inside: [
        "Every session is built on loud music, a small group and a coach who keeps the energy high from start to finish.",
        "There are changing rooms on-site, but no showers.",
        "Bring workout clothes, water and the right energy.",
      ],
      ctaTitle: "Ready to join?",
      ctaCopy: "Choose your class, pay online and your spot is yours. Spots per class are limited.",
      ctaButton: "See schedule and book",
      imageAlt: "Gravity Club rebounder class in Zurich",
      exteriorAlt: "Seryberry Fitness studio at Wyssgasse 2 in Zurich",
      entranceTitle: "Finding the entrance",
      entranceSteps: [
        { image: "/eingang-1-durchgang.jpg", caption: "Walk through the passage at Wyssgasse 2 into the courtyard.", alt: "Passage from the street into the courtyard at Wyssgasse 2" },
        { image: "/eingang-2-tuer.jpg", caption: "The entrance door is behind the wooden fence.", alt: "White entrance door in the courtyard, behind the wooden fence" },
        { image: "/eingang-3-klingel.jpg", caption: "If the door is closed, ring the bell at Sery's Fitnessstudio.", alt: "Doorbell panel with the bell labelled Sery's Fitnessstudio" },
      ],
    },
    schema: {
      gymDescription:
        "Boutique rebounder fitness classes in Zurich. High-energy 50-minute sessions, limited spots and a premium experience.",
      priceRange: "CHF 34 - CHF 150",
    },
  },
  de: {
    htmlLang: "de",
    home: {
      title: "Gravity Club Zürich – Rebounder Fitness & Trampolin-Workout",
      description:
        "Boutique-Rebounder-Fitness in Zürich: energiegeladene 50-Minuten-Klassen mit begrenzten Plätzen und Trampolin-Workout in Zürich Kreis 4. Jetzt Platz bei Gravity Club sichern.",
    },
    locationMeta: {
      title: "Gravity Club Standort Zürich – Seryberry Studio, Wyssgasse 2",
      description:
        "So findest du Gravity Club bei Seryberry Fitness, Wyssgasse 2 im Zürcher Kreis 4: nur 2 Gehminuten von der Tramhaltestelle Bezirksgebäude.",
    },
    nav: [
      ["concept", "Konzept"],
      ["classes", "Kurse"],
      ["booking", "Buchung"],
      ["pricing", "Preise"],
      ["locations", "Standort"],
      ["partners", "Hydration"],
      ["faq", "FAQ"],
      ["contact", "Kontakt"],
    ],
    ui: {
      secureSpot: "Platz sichern",
      bookNow: "Jetzt buchen",
      toggleMenu: "Menü umschalten",
      seePricing: "Preise ansehen",
      languageLabel: "Sprache",
      close: "Schliessen",
      mobileBadge: "Zürich · Neues Studio · Begrenzte Plätze",
      liveStatusLabel: "Status Gravity Club",
      live: "WIR SIND LIVE",
      countdownLastKanzlei: "Letzte Klasse im Kanzlei Club · 16. Dezember · 18:00",
      countdownNewStudio: "Erste Klasse im neuen Studio · 6. Januar · 12:15",
      countdownUnits: { days: "Tage", hours: "Stunden", minutes: "Minuten", seconds: "Sekunden" },
      details: "Details →",
      book: "Buchen →",
      choose: "Auswählen →",
      backHome: "Zurück zur Startseite",
      allClasses: "Alle Kurse",
      footerClasses: "Kurse",
      footerLocation: "Standort",
      mapTitle: "Karte: Seryberry Fitness, Wyssgasse 2, Zürich",
      mapLoad: "Karte anzeigen",
      mapPrivacy: "Die Karte wird von Google Maps geladen. Beim Anzeigen werden Daten an Google übermittelt.",
      mapOpen: "In Google Maps öffnen",
      instagram: "Instagram",
      moveNotice: ["Neu ab 6. Januar 2027: Seryberry Fitness, Wyssgasse\u00a02."],
    },
    hero: {
      h1: ["Springen.", "Schwitzen.", "Verbinden."],
      sub: ["Zürichs", "Trampolin-Fitness", "im Takt der Musik"],
      copy: "50-Minuten-Rebounder-Klassen in Zürich.\nLaute Musik, kleine Gruppen, alle Level.",
      signature: "Signature Experience",
      signatureLine: "Energie. Boutique. Präzision.",
      heroAlt: "Rebounder-Fitnessklasse in der Gruppe bei Gravity Club Zürich",
      signatureAlt: "Rebounder-Fitnessklasse bei Gravity Club Zürich",
      womanAlt: "Frau beim Training auf dem Rebounder bei Gravity Club Zürich",
      manAlt: "Mann macht Übungen mit Widerstandsbändern auf dem Rebounder bei Gravity Club Zürich",
    },
    concept: {
      eyebrow: "Das Konzept",
      title: ["Schwitzen, aber", "mit Spass."],
      lines: [
        "Gravity Club macht dein Workout zum Highlight deiner Woche.",
        "Laute Musik. Kleine Gruppe. Ohne Zurückhaltung.",
        "50 Minuten auf dem Rebounder, getragen vom Beat statt vom Wiederholungszählen.",
        "Es geht nicht nur ums Training.",
      ],
      accent: "Es geht darum, dabei zu sein.",
      closing: "Neues Studio, gleiche Energie und noch mehr Gründe, jede Woche wiederzukommen.",
    },
    classes: {
      eyebrow: "Kurse",
      title: ["Zwei Formate.", "Ein wöchentliches Ritual."],
      copy: "Gemacht, um wiederzukommen: mit Community-Energie und einem Premium-Erlebnis ab dem ersten Besuch.",
      items: [
        {
          id: "hiit",
          title: "REBOUNDER HIIT",
          time: "50 Min.",
          slots: "MI 12:15 · DO 18:35",
          copy: "Zweimal pro Woche mit Livia: dein Reset am Mittwochmittag oder dein Push am Donnerstagabend. Hochintensive Intervalle mit einfachen, spielerischen Bewegungen, voller Energie, Schweiss und Spass, auf jedem Level.",
        },
        {
          id: "powerjump",
          title: "POWER JUMP",
          time: "50 Min.",
          slots: "MI 18:30",
          copy: "Mittwochabends mit Anifa: ein Ganzkörper-Workout auf dem Mini-Trampolin mit einfachen Schrittkombinationen und starker Musik. Gelenkschonend, Cardio-fokussiert und perfekt zum Stressabbau.",
        },
      ],
    },
    booking: {
      eyebrow: "Buchung",
      title: ["Buche deine Klasse schnell.", "Trainiere mit uns in Zürich."],
      spots: "Begrenzte Plätze",
      cancelWindow: "12 Std. Stornofrist",
      copy: "Jede Buchung läuft über Eversports. Wähle deine Klasse, bezahle online und dein Platz gehört dir. Ist eine Klasse voll, kannst du dich auf die Warteliste setzen und wirst eingebucht, sobald ein Platz frei wird.",
      partner: "Buchungspartner",
      partnerCopy:
        "Von der Buchung bis zum Zugang zur Klasse läuft alles reibungslos über Eversports - damit du dich ganz auf die Session konzentrieren kannst.",
    },
    pricing: {
      eyebrow: "Preise",
      title: ["Neues Studio.", "Wähle deine Karte."],
      copy: "Starte mit einem Single Credit, spare mit dem 5 Class Pack oder mach es zur Routine mit der Monats-Membership.",
      items: [
        {
          name: "SINGLE CREDIT",
          price: "CHF 34",
          note: "Eine Klasse zum Ausprobieren. 1 Woche gültig. Die meisten kommen für mehr zurück.",
          badge: null,
          highlight: false,
          link: EVERSPORTS_SINGLE,
        },
        {
          name: "5 CLASS PACK",
          price: "CHF 150",
          note: "Bleib flexibel. 5 Klassen, die du einlöst, wann es dir passt, 5 Wochen gültig.",
          badge: "SPARE 11%",
          highlight: false,
          link: EVERSPORTS_PACK5,
        },
        {
          name: "MEMBERSHIP",
          price: "CHF 109 / Monat",
          note: "Mach es zu deinem wöchentlichen Ritual. Eine Klasse pro Woche, jeden Monat, damit du dranbleibst. Verlängert sich monatlich, jederzeit kündbar.",
          badge: "BEST VALUE",
          highlight: true,
          link: EVERSPORTS_MEMBERSHIP,
          availableFrom: MEMBERSHIP_SALE_START,
          soonLabel: "Erhältlich ab 1. Januar 2027",
        },
      ],
    },
    location: {
      eyebrow: "Standort",
      title: ["Wyssgasse 2, Zürich."],
      cards: [
        "Gravity Club findet bei Seryberry Fitness statt, einem Boutique-Studio an der Wyssgasse 2 im Zürcher Kreis 4, nur 2 Gehminuten von der Tramhaltestelle Bezirksgebäude. Der Eingang befindet sich im Innenhof.",
        "Jede Session lebt von lauter Musik, einer kleinen Gruppe und einem Coach, der die Energie von Anfang bis Ende hochhält.",
      ],
      moreInfo: "So findest du uns →",
    },
    partners: {
      eyebrow: "Hydration-Partner",
      title: "Hydriert mit PEAQ",
      copy: `PEAQ setzt auf saubere Zutaten und funktionale Leistung und sorgt für effektive Hydration ohne unnötige Zusatzstoffe.

Entwickelt, um Energie, Erholung und Konstanz zu unterstützen - und damit ein fester Teil des Gravity-Club-Erlebnisses.

Angereichertes Schweizer Bergwasser, reich an natürlichen Mineralstoffen, Vitaminen und Magnesium.
Kein Zucker. Keine Süssstoffe. Keine Farbstoffe. Keine Kalorien.

Teil jeder Session. Teil des Erlebnisses.`,
      logoAlt: "PEAQ Nutrition Logo",
      sipAlt: "PEAQ-Hydration während einer Gravity-Club-Session",
      bottleAlt: "PEAQ-Trinkflasche bei Gravity Club Zürich",
    },
    faq: {
      eyebrow: "FAQ",
      titleLead: "Zum ersten Mal bei ",
      titleBrand: "Gravity Club",
      titleTail: "?",
      titleSub: "Alles, was du vor deiner ersten Klasse wissen musst.",
      items: [
        { category: "Buchung", question: "Wie buche ich eine Klasse?", answer: "Du buchst deine Klasse online. Dein Platz ist erst nach der Zahlung gesichert." },
        { category: "Buchung", question: "Muss ich im Voraus bezahlen?", answer: "Ja. Alle Klassen werden im Voraus bezahlt." },
        { category: "Buchung", question: "Was, wenn eine Klasse voll ist?", answer: "Setz dich auf die Warteliste bei Eversports. Wird ein Platz frei, wirst du in die Klasse eingebucht und sofort benachrichtigt. Mit dem Beitritt erklärst du dich einverstanden, dass diese Buchung gültig ist." },
        { category: "Buchung", question: "Kann ich eine Freundin oder einen Freund mitbringen?", answer: "Unbedingt. Jede Person braucht eine eigene Buchung, bucht eure Plätze also gemeinsam, solange noch Platz ist." },
        { category: "Klasse", question: "Ist es für Anfänger:innen geeignet?", answer: "Ja. Wir bieten Anpassungen für verschiedene Fitnesslevel." },
        { category: "Klasse", question: "Gibt es Umkleiden oder Duschen vor Ort?", answer: "Vor Ort gibt es Umkleiden, aber keine Duschen." },
        { category: "Vor dem Besuch", question: "Wo genau ist es?", answer: "Bei Seryberry Fitness, Wyssgasse 2, 8004 Zürich, nur 2 Gehminuten von der Tramhaltestelle Bezirksgebäude. Der Eingang befindet sich im Innenhof." },
        { category: "Vor dem Besuch", question: "Was soll ich mitbringen?", answer: "Sportkleidung, Wasser, ein Handtuch und die richtige Energie." },
        { category: "Vor dem Besuch", question: "Wann soll ich ankommen?", answer: "Bitte komm 10–15 Minuten vor Klassenbeginn." },
        { category: "Stornierung", question: "Kann ich meine Buchung stornieren?", answer: "Ja. Bis 12 Stunden vor Klassenbeginn ist die Stornierung kostenlos. Du erhältst dein Guthaben für eine spätere Klasse zurück. Es bleibt für die restliche Gültigkeitsdauer deiner Karte gültig - eine Barauszahlung ist nicht möglich." },
        { category: "Stornierung", question: "Was passiert, wenn ich nicht erscheine?", answer: "Wenn du eine Klasse ohne Stornierung verpasst, wird dein Guthaben verbraucht." },
      ],
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Schreib uns.",
      copy: "Fragen zu Klassen, Partnerschaften oder Standorten? Schick uns eine Nachricht, wir melden uns bei dir.",
      nameLabel: "Name",
      namePlaceholder: "Dein Name",
      emailLabel: "E-Mail",
      emailPlaceholder: "E-Mail-Adresse",
      messageLabel: "Nachricht",
      messagePlaceholder: "Wie können wir helfen?",
      submit: "Frag uns alles",
      sending: "Wird gesendet...",
      honeypot: "Dieses Feld leer lassen",
      errWait: "Bitte warte einen Moment, bevor du das Formular abschickst.",
      errFields: "Bitte fülle alle Felder aus.",
      errEmail: "Bitte gib eine gültige E-Mail-Adresse ein.",
      ok: "Danke - deine Nachricht wurde gesendet.",
      errPrefix: "Senden fehlgeschlagen. ",
      errGeneric: "Senden fehlgeschlagen. Bitte versuche es gleich noch einmal.",
    },
    consent: {
      title: "Dein Erlebnis verbessern",
      text: "Wir nutzen Analysen, um zu verstehen, wie du Gravity Club nutzt, und um Erlebnis, Klassen und Buchungsablauf laufend zu verbessern. So können wir ein besseres Produkt für dich bauen.",
      accept: "Erlebnis verbessern",
      decline: "Ablehnen",
    },
    footer: { imprint: "Impressum", privacy: "Datenschutz", terms: "AGB" },
    legal: { privacy: PRIVACY_DE, terms: TERMS_DE, closeLabel: "Rechtliche Hinweise schliessen" },
    classPages: {
      hiit: {
        slug: "rebounder-hiit",
        metaTitle: "Rebounder HIIT Zürich mit Livia | Gravity Club",
        metaDescription:
          "Rebounder HIIT in Zürich: 50 Minuten hochintensive Intervalle auf dem Fitness-Trampolin mit Livia bei Gravity Club. Alle Level, begrenzte Plätze, ab CHF 34.",
        eyebrow: "Kurs",
        h1: "Rebounder HIIT in Zürich",
        intro:
          "Zweimal pro Woche mit Livia: dein Reset am Mittwochmittag oder dein Push am Donnerstagabend. Hochintensive Intervalle mit einfachen, spielerischen Bewegungen, voller Energie, Schweiss und Spass, auf jedem Level.",
        expectTitle: "Das erwartet dich",
        expect: [
          "50 Minuten hochintensives Intervalltraining auf dem Rebounder (Fitness-Trampolin).",
          "Einfache, spielerische Bewegungen, die dich bei der Stange halten, mit Optionen für verschiedene Fitnesslevel.",
          "Laute Musik und eine kleine Gruppe, die sich gemeinsam bewegt.",
          "Von Anfang bis Ende angeleitet von Livia.",
        ],
        goodTitle: "Gut zu wissen",
        good: [
          "Jeden Mittwoch um 12:15 und jeden Donnerstag um 18:35 bei Seryberry Fitness, Wyssgasse 2, Zürich.",
          "Anfänger:innen sind willkommen: Wir bieten Anpassungen für verschiedene Fitnesslevel.",
          "Bring Sportkleidung, Wasser und die richtige Energie mit. Bitte komm 10–15 Minuten vor Klassenbeginn.",
          "Alle Rebounder sind für ein maximales Benutzergewicht von 140 kg ausgelegt.",
        ],
        bookTitle: "Rebounder HIIT buchen",
        bookCopy:
          "Single Credit CHF 34, 5 Class Pack CHF 150, Membership mit 4 Klassen pro Monat CHF 109. Bis 12 Stunden vor Klassenbeginn kostenlos stornierbar.",
        bookCta: "Stundenplan ansehen und buchen",
        imageAlt: "Mann macht Übungen mit Widerstandsbändern auf dem Rebounder beim Rebounder HIIT von Gravity Club Zürich",
        trainer: "Livia",
        seeAlso: "Probier auch POWER JUMP mit Anifa",
      },
      powerjump: {
        slug: "power-jump",
        metaTitle: "Power Jump Zürich – Mini-Trampolin-Workout | Gravity Club",
        metaDescription:
          "Power Jump in Zürich: 50 Minuten gelenkschonendes Ganzkörper-Workout auf dem Mini-Trampolin mit Anifa, einfachen Schrittkombinationen und starker Musik. Begrenzte Plätze, ab CHF 34.",
        eyebrow: "Kurs",
        h1: "Power Jump in Zürich",
        intro:
          "Mittwochabends mit Anifa: ein Ganzkörper-Workout auf dem Mini-Trampolin mit einfachen Schrittkombinationen und starker Musik. Gelenkschonend, Cardio-fokussiert und perfekt zum Stressabbau.",
        expectTitle: "Das erwartet dich",
        expect: [
          "50 Minuten Ganzkörpertraining auf dem Rebounder (Mini-Trampolin).",
          "Einfache Schrittkombinationen zu starker Musik: springen, schwitzen und Spass haben.",
          "Gelenkschonend und Cardio-fokussiert, ein perfekter Weg, Stress loszuwerden.",
          "Angeleitet von Anifa in einer kleinen Gruppe.",
        ],
        goodTitle: "Gut zu wissen",
        good: [
          "Jeden Mittwoch um 18:30 bei Seryberry Fitness, Wyssgasse 2, Zürich.",
          "Anfänger:innen sind willkommen: Wir bieten Anpassungen für verschiedene Fitnesslevel.",
          "Bring Sportkleidung, Wasser und die richtige Energie mit. Bitte komm 10–15 Minuten vor Klassenbeginn.",
          "Alle Rebounder sind für ein maximales Benutzergewicht von 140 kg ausgelegt.",
        ],
        bookTitle: "Power Jump buchen",
        bookCopy:
          "Single Credit CHF 34, 5 Class Pack CHF 150, Membership mit 4 Klassen pro Monat CHF 109. Bis 12 Stunden vor Klassenbeginn kostenlos stornierbar.",
        bookCta: "Stundenplan ansehen und buchen",
        imageAlt: "Frau beim Training auf dem Rebounder beim Power Jump von Gravity Club Zürich",
        trainer: "Anifa",
        seeAlso: "Probier auch Rebounder HIIT mit Livia",
      },
    },
    locationPage: {
      eyebrow: "Standort",
      h1: "Gravity Club bei Seryberry Fitness, Zürich",
      intro:
        "Gravity Club findet bei Seryberry Fitness statt, einem Boutique-Studio an der Wyssgasse 2 im Zürcher Kreis 4, nur 2 Gehminuten von der Tramhaltestelle Bezirksgebäude. Der Eingang befindet sich im Innenhof.",
      findTitle: "So findest du uns",
      find: [
        "Seryberry Fitness, Wyssgasse 2, 8004 Zürich.",
        "Die nächste Tramhaltestelle ist Bezirksgebäude, nur 2 Gehminuten entfernt.",
        "Bitte komm 10–15 Minuten vor Klassenbeginn.",
      ],
      insideTitle: "Das erwartet dich drinnen",
      inside: [
        "Jede Session lebt von lauter Musik, einer kleinen Gruppe und einem Coach, der die Energie von Anfang bis Ende hochhält.",
        "Vor Ort gibt es Umkleiden, aber keine Duschen.",
        "Bring Sportkleidung, Wasser und die richtige Energie mit.",
      ],
      ctaTitle: "Bereit mitzumachen?",
      ctaCopy: "Wähle deine Klasse, bezahle online und dein Platz gehört dir. Die Plätze pro Klasse sind begrenzt.",
      ctaButton: "Stundenplan ansehen und buchen",
      imageAlt: "Gravity-Club-Rebounderklasse in Zürich",
      exteriorAlt: "Das Seryberry-Fitness-Studio an der Wyssgasse 2 in Zürich",
      entranceTitle: "So findest du den Eingang",
      entranceSteps: [
        { image: "/eingang-1-durchgang.jpg", caption: "Geh durch den Durchgang bei Wyssgasse 2 in den Innenhof.", alt: "Durchgang von der Strasse in den Innenhof an der Wyssgasse 2" },
        { image: "/eingang-2-tuer.jpg", caption: "Die Eingangstüre befindet sich hinter dem Holzzaun.", alt: "Weisse Eingangstüre im Innenhof hinter dem Holzzaun" },
        { image: "/eingang-3-klingel.jpg", caption: "Ist die Türe geschlossen, klingle bei Sery's Fitnessstudio.", alt: "Klingelschild mit der Klingel von Sery's Fitnessstudio" },
      ],
    },
    schema: {
      gymDescription:
        "Boutique-Rebounder-Fitness in Zürich. Energiegeladene 50-Minuten-Klassen mit begrenzten Plätzen und Premium-Erlebnis.",
      priceRange: "CHF 34 - CHF 150",
    },
  },
};

export type Lang = "sv" | "en";

export const nav = {
  sv: [
    { label: "Hem", href: "/" },
    { label: "Om", href: "/om" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Kurser", href: "/kurser" },
    { label: "Föreläsningar", href: "/forelasningar" },
    { label: "Kontakt", href: "/kontakt" },
  ],
  en: [
    { label: "Home", href: "/en/" },
    { label: "About", href: "/en/about" },
    { label: "Portfolio", href: "/en/portfolio" },
    { label: "Courses", href: "/en/courses" },
    { label: "Lectures", href: "/en/lectures" },
    { label: "Contact", href: "/en/contact" },
  ],
};

export const t = {
  sv: {
    tagline: "Trädgårdsdesign med rötter i landskapet",
    heroIntro:
      "Jag formar trädgårdar som hör hemma där de växer — varsamt, tåligt och med en känsla för platsen.",
    heroCta: "Portfolio",
    heroCtaSecondary: "Kontakt",
    aboutTitle: "Om mig",
    aboutLead:
      "Liljeland är min trädgårdspraktik. Jag arbetar med design, anläggning och skötsel av trädgårdar och utemiljöer i Sverige.",
    portfolioTitle: "Utvalda projekt",
    portfolioLead: "Ett urval av trädgårdar jag format genom åren.",
    coursesTitle: "Kurser & workshops",
    coursesLead:
      "Lär dig att läsa platsen, välja växter och bygga en trädgård som mognar vackert.",
    lecturesTitle: "Föreläsningar",
    lecturesLead:
      "Inspirerande föreläsningar om trädgård, växter och landskap för föreningar, företag och bibliotek.",
    contactTitle: "Kontakt",
    contactLead:
      "Hör av dig så pratar vi om din trädgård. Första samtalet är utan kostnad.",
    rights: "Alla rättigheter förbehållna.",
    namePlaceholder: "Ditt namn",
    emailPlaceholder: "Din e-post",
    messagePlaceholder: "Berätta om ditt projekt",
    send: "Skicka",
    services: "Tjänster",
    process: "Min process",
    learnMore: "Läs mer",
    viewProject: "Se projekt",
    readMore: "Mer",
  },
  en: {
    tagline: "Garden design rooted in the landscape",
    heroIntro:
      "I shape gardens that belong where they grow — gently, resiliently, with a feel for the place.",
    heroCta: "Portfolio",
    heroCtaSecondary: "Contact",
    aboutTitle: "About me",
    aboutLead:
      "Liljeland is my garden practice. I work with design, build and care of gardens and outdoor spaces across Sweden.",
    portfolioTitle: "Selected projects",
    portfolioLead: "A selection of gardens I have shaped over the years.",
    coursesTitle: "Courses & workshops",
    coursesLead:
      "Learn to read the site, choose plants and build a garden that matures beautifully.",
    lecturesTitle: "Lectures",
    lecturesLead:
      "Inspiring talks about gardens, plants and landscape for societies, companies and libraries.",
    contactTitle: "Contact",
    contactLead:
      "Reach out and let's talk about your garden. The first conversation is on me.",
    rights: "All rights reserved.",
    namePlaceholder: "Your name",
    emailPlaceholder: "Your email",
    messagePlaceholder: "Tell me about your project",
    send: "Send",
    services: "Services",
    process: "My process",
    learnMore: "More",
    viewProject: "View project",
    readMore: "More",
  },
} as const;

export const altPath: Record<string, string> = {
  "/": "/en/",
  "/om": "/en/about",
  "/portfolio": "/en/portfolio",
  "/kurser": "/en/courses",
  "/forelasningar": "/en/lectures",
  "/kontakt": "/en/contact",
  "/en/": "/",
  "/en/about": "/om",
  "/en/portfolio": "/portfolio",
  "/en/courses": "/kurser",
  "/en/lectures": "/forelasningar",
  "/en/contact": "/kontakt",
};

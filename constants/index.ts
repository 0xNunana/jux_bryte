export const SITE = {
  name: "JUXBRYTE",
  legalName: "JUXBRYTE Company Limited",
  tagline: "Moving Ghana forward.",
  description:
    "JUXBRYTE is a Ghanaian logistics, trading, supply and distribution company delivering transportation, building materials, beverages, cold-store and general goods nationwide with reliability and operational excellence.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.juxbryte.com",
  locale: "en_GH",
  founded: "2014",
} as const;

export const CONTACT = {
  phone: "+233 30 000 0000",
  phoneHref: "tel:+233300000000",
  whatsapp: "+233 24 000 0000",
  whatsappHref: "https://wa.me/233240000000",
  email: "hello@juxbryte.com",
  emailHref: "mailto:hello@juxbryte.com",
  address: {
    line1: "Industrial Area, Spintex Road",
    line2: "Accra, Greater Accra",
    country: "Ghana",
  },
  // Central Accra placeholder — replace with the real facility coordinates.
  coordinates: { lat: 5.6206, lng: -0.1699 },
  hours: [
    { days: "Monday – Friday", time: "07:00 – 18:00" },
    { days: "Saturday", time: "08:00 – 15:00" },
    { days: "Sunday & Public Holidays", time: "Cold-store & dispatch on call" },
  ],
} as const;

export const SOCIAL = {
  linkedin: "https://www.linkedin.com/company/juxbryte",
  facebook: "https://www.facebook.com/juxbryte",
  instagram: "https://www.instagram.com/juxbryte",
  x: "https://x.com/juxbryte",
} as const;

/**
 *
 * Single source of truth for brand context.
 *
 **/

export type Contact = {
  id: "general" | "wholesale";
  label: string;
  email: string;
};

export type SocialLink = {
  id: "instagram" | "x" | "tiktok" | "youtube";
  label: string;
  url: string;
};

const name = "Kanto";
const tagline = "Tokyo cuts, Manila corners.";

const contacts: Contact[] = [
  { id: "general", label: "General", email: "hello@kanto.studio" },
  { id: "wholesale", label: "Wholesale", email: "shops@kanto.studio" },
];

const social: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    url: "https://www.instagram.com",
  },
  { id: "x", label: "X", url: "https://x.com" },
  {
    id: "tiktok",
    label: "TikTok",
    url: "https://www.tiktok.com",
  },
  {
    id: "youtube",
    label: "YouTube",
    url: "https://www.youtube.com",
  },
];

const address = {
  street: "Escolta Street",
  district: "Binondo",
  city: "Manila",
  region: "Metro Manila",
  postalCode: "1006",
  country: "Philippines",
};

export const brand = {
  name,
  /** Stylized spelling used in editorial copy and headings. */
  stylizedName: "KANTŌ",
  /** Kanji for the Kantō region of Japan. */
  kanji: "関東",
  tagline,
  description:
    "Concept streetwear brand and editorial site inspired by Japan's Kanto region.",

  siteUrl: "https://kanto-apparel.netlify.app/",
  lang: "en",
  locale: "en_PH",

  contacts,
  social,
  address,

  /** Display string for the contact page, e.g. "Manila, Philippines". */
  basedIn: `${address.city}, ${address.country}`,

  seo: {
    defaultTitle: `${name} | Streetwear from Manila`,
    titleTemplate: `%s | ${name}`,
    /** Lives in /static. Recommended size: 1200x630. */
    //! ogImage: "/og-image.png",
  },

  theme: {
    backgroundColor: "#F1EEE4",
    themeColor: "#111111",
  },
};

export type Brand = typeof brand;

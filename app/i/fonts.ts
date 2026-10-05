import {
  Amiri,
  Cinzel,
  Cormorant_Garamond,
  Great_Vibes,
  Josefin_Sans,
  Outfit,
  Playfair_Display,
} from "next/font/google";
import type { InvitationDesignId } from "@/lib/invitation-view";

const cormorant = Cormorant_Garamond({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600", "700"], variable: "--inv-serif", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--inv-sans", display: "swap" });
const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--inv-serif", display: "swap" });
const josefin = Josefin_Sans({ subsets: ["latin"], weight: ["300", "400"], variable: "--inv-sans", display: "swap" });
const vibes = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--inv-script", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin", "cyrillic"], weight: ["500", "600", "700"], variable: "--inv-serif", display: "swap" });
const amiri = Amiri({ subsets: ["latin", "arabic"], weight: ["400", "700"], variable: "--inv-serif", display: "swap" });

export function invitationFontClass(design: InvitationDesignId) {
  switch (design) {
    case "luxury-gold":
      return `${cormorant.variable} ${outfit.variable}`;
    case "royal-wedding":
      return `${cinzel.variable} ${josefin.variable}`;
    case "minimal-white":
      return outfit.variable;
    case "floral-romance":
      return `${cormorant.variable} ${vibes.variable} ${outfit.variable}`;
    case "traditional-uzbek":
      return `${playfair.variable} ${outfit.variable}`;
    case "islamic-elegance":
      return `${amiri.variable} ${josefin.variable}`;
    default:
      return "";
  }
}

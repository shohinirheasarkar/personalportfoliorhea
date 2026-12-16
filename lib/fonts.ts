import { Josefin_Sans, Jost, Playfair_Display } from "next/font/google";

/** Body text: geometric and easy to read at small sizes. */
export const jost = Jost({ variable: "--font-sans", subsets: ["latin"] });

/** Big titles and sideways labels. */
export const josefin = Josefin_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
});

/** Small serif subheads. */
export const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const fontVariables = [
  jost.variable,
  josefin.variable,
  playfair.variable,
].join(" ");

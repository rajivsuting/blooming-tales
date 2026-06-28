import {
  Bebas_Neue,
  Oswald,
  Playfair_Display,
  Jost,
  Caveat,
  Inter,
} from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://bloomingtales.cafe";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Blooming Tales — Café & Restaurant in BTM Layout, Bengaluru",
    template: "%s · Blooming Tales",
  },
  description:
    "Blooming Tales is a cosy café in BTM Layout, Bengaluru — the best place to chill out with breakfast, desserts, coffee and more. Pocket-friendly plates, warm corners and slow mornings.",
  keywords: [
    "Blooming Tales",
    "cafe BTM Layout",
    "Bengaluru cafe",
    "breakfast Bengaluru",
    "coffee shop BTM",
    "desserts Bangalore",
  ],
  openGraph: {
    title: "Blooming Tales — Café & Restaurant",
    description:
      "Chill out with breakfast, desserts, coffee and more in BTM Layout, Bengaluru.",
    url: SITE_URL,
    siteName: "Blooming Tales",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blooming Tales — Café & Restaurant",
    description:
      "Chill out with breakfast, desserts, coffee and more in BTM Layout, Bengaluru.",
  },
};

export const viewport = {
  themeColor: "#fbf9f6",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bebas.variable} ${oswald.variable} ${playfair.variable} ${jost.variable} ${caveat.variable} ${inter.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}

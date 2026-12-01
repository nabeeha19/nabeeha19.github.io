import { Azeret_Mono, Besley, Hanken_Grotesk, Noto_Serif_Bengali, Noto_Serif_Devanagari } from "next/font/google";
import "./page.css";

// Display: Besley, a Clarendon revival: the bracketed serif of Victorian
// observatory plates and almanac title pages. Text: Hanken Grotesk, a plain
// grotesk that keeps the serif the only voice. Figures and metadata: Azeret Mono.
const besley = Besley({ subsets: ["latin"], weight: "variable", variable: "--ff-besley", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: "variable", variable: "--ff-hanken", display: "swap" });
const azeret = Azeret_Mono({ subsets: ["latin"], weight: "variable", variable: "--ff-azeret", display: "swap" });
// The two script samples in Languages: loaded only for those words.
const devanagari = Noto_Serif_Devanagari({ subsets: ["devanagari"], weight: "400", variable: "--ff-devanagari", display: "swap", preload: false });
const bengali = Noto_Serif_Bengali({ subsets: ["bengali"], weight: "400", variable: "--ff-bengali", display: "swap", preload: false });

export const metadata = {
  title: "Nabeeha Mahanta",
  description: "Astrophysics student at ANU, reading the Sun for space weather.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f3e8" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0f1c" },
  ],
};

// Before first paint: the saved theme, else the system's; and, when motion is
// allowed, the class that holds the first screen back for its entrance. The
// timer releases it if the animation script never arrives.
const HEAD = `(function(){var d=document.documentElement,t;d.classList.add("js");try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.dataset.theme=t;if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("js-motion");setTimeout(function(){d.classList.add("motion-ready")},3000)}})();`;

export default function RootLayout({ children }) {
  const fonts = [besley, hanken, azeret, devanagari, bengali].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts} suppressHydrationWarning>
      <head>
        {/* plain inline script: it must run before first paint, which
            next/script's beforeInteractive does not do in the app router */}
        <script dangerouslySetInnerHTML={{ __html: HEAD }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

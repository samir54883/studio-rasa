import { Montserrat, Cormorant } from "next/font/google";
import "./globals.css";

import BackToTop from "@/components/BackToTop/BackToTop";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" id="top">
      <body className={`${montserrat.className} ${cormorant.variable}`}>
        {children}

        <BackToTop />
      </body>
    </html>
  );
}
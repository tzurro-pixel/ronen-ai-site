import { Heebo } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import content from "@/data/content";
import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
});

export const metadata = {
  title: content.seo.title,
  description: content.seo.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <div className="min-h-full">
          <SiteHeader content={content.navigation} />
          {children}
        </div>
      </body>
    </html>
  );
}

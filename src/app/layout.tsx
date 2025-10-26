import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "./Header";
import Footer from "./Footer";
import ContactForm from "./contact/ContactForm";
import ConsentProvider from "@/components/cookies/ConsentProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "UK Study Advisors",
  description: "Expert UK university admissions guidance",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-white text-slate-900`}
      >
        <ConsentProvider>
          <Header />
          {children}
          <ContactForm />
          <Footer />
        </ConsentProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import {
  DM_Serif_Display,
  DM_Serif_Text,
  Inter,
  Manrope,
  Plus_Jakarta_Sans,
  Ubuntu,
} from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-dm-serif",
  display: "swap",
});

const dmSerifText = DM_Serif_Text({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-dm-serif-text",
  display: "swap",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-ubuntu",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdul Hakim - Product Designer & UI/UX Designer",
  description:
    "I create thoughtful user experiences, intuitive interfaces, and scalable design systems web and mobile products for SaaS and Startup.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${dmSerifDisplay.variable} ${dmSerifText.variable} ${ubuntu.variable} ${manrope.variable} is-loading scroll-smooth antialiased`}
    >
      <head>
        <link rel="preload" as="image" href="/images/avatar-4x.png" />
      </head>
      <body className="min-h-screen bg-[#090014] font-sans text-white selection:bg-purple-600/60 selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}

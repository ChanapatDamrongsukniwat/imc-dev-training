import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";

const notoThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "600"],
  variable: "--font-noto-thai",
});

export const metadata: Metadata = {
  title: process.env.APP_NAME || "IMC Training",
  description: "ลงทะเบียนหลักสูตรอบรม",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={notoThai.variable}>
      <body>
        <Header />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import ToastList from "@/components/ToastList";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AgriLink – Smart Farm Labor Exchange",
  description: "Connect farmers facing harvest labor shortages with available worker groups and contractors. Feature proximity matching and AI labor forecasting.",
  keywords: ["agriculture", "labor exchange", "farm workers", "harvesting season", "AI labor prediction", "rural employment"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${inter.variable} font-sans antialiased h-full flex flex-col`}
      >
        <AppProvider>
          {children}
          <ToastList />
        </AppProvider>
      </body>
    </html>
  );
}

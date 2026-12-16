import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arab Bank - Credit Application System",
  description: "Automated credit application processing",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="bg-gray-50 border-t border-gray-200 py-4 px-4">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-2">
            <div className="flex flex-wrap gap-2">
              <span>Regulated by Central Bank of Jordan</span>
              <span>•</span>
              <span>Member of Jordan Deposit Insurance Corporation</span>
            </div>
            <div className="flex gap-2">
              <span>Terms & Conditions</span>
              <span>•</span>
              <span>Privacy Policy</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

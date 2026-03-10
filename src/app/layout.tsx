import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Business Advisor",
  description: "Ultra-simple AI business consulting advisor",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased text-slate-900 bg-slate-50/50`}>
        <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden p-4">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-400/10 blur-[120px] rounded-full -z-10 animate-pulse delay-1000"></div>

          <main className="w-full relative z-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

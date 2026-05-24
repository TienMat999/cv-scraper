import type { Metadata } from "next";
import { Inter, Hanken_Grotesk, Geist } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/organisms/Sidebar";
import { Header } from "@/components/organisms/Header";
import { StoreProvider } from "@/store/StoreProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI CV Intelligence Crawler",
  description: "Manage and upload CVs with AI-driven insights",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${hanken.variable} ${geist.variable} h-full antialiased dark`}
    >
      <body className="h-full bg-background text-foreground selection:bg-primary/30">
        <StoreProvider>
          <div className="flex min-h-screen bg-background text-foreground font-inter">
            <Sidebar />
            <div className="flex-1 ml-sidebar">
              <Header />
              {children}
            </div>
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}

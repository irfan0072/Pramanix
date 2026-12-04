import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/noto-sans-bengali/400.css";
import "@fontsource/noto-sans-bengali/600.css";
import "@fontsource/noto-sans-bengali/700.css";
import { Providers } from "@/components/providers";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";
import "./globals.css";

export const metadata: Metadata = {
  title: bnMessages.meta.title,
  description: bnMessages.meta.description,
  openGraph: {
    title: bnMessages.meta.ogTitle,
    description: bnMessages.meta.ogDescription,
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
    siteName: "Pramanix",
  },
  twitter: {
    card: "summary_large_image",
    title: enMessages.meta.ogTitle,
    description: enMessages.meta.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning className="h-full">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

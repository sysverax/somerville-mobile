import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/src/components/ui/toaster";

const GA_MEASUREMENT_ID = "G-KBZFXW5YP8";

export const metadata: Metadata = {
  metadataBase: new URL("https://somervillemobile.com.au"),
  title: "Somerville Mobile",
  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
        <Toaster />
        <Script
          id="google-tag"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
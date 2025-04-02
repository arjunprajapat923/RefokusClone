import type { Metadata } from "next";
// import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/app/Navbar";
import Footer from "@/components/app/Footer";
import { inter } from "@/components/fonts";
import SessionWrapper from "@/components/app/SessionProvider";
import { Toaster } from "sonner";
import Script from "next/script";

// const inter = Inter({ subsets: ["latin"] });

// Root Layout Metadata
export const metadata: Metadata = {
  title: {
    template: "%s | TheoPraxHR Coach & Research",
    default: "TheoPraxHR Coach & Research",
  },
  description: "Welcome to Theopraxhr. Discover our services and insights.",
  keywords:
    "human resource management, business sustainability, hr ecosystem, executive coaching, hr research",
  metadataBase: new URL("https://www.theopraxhr.com"),
  openGraph: {
    title: "TheoPraxHR Coach & Research",
    description:
      "Explore our unique approach to HR management, coaching, and research for business success.",
    url: "https://www.theopraxhr.com",
    siteName: "TheoPraxHR",
    images: [
      {
        url: "/icon.png",
        width: 800,
        height: 600,
        alt: "TheoPraxHR Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SessionWrapper>
      <html lang="en">
        <head>
          <Script
            async
            src="https://www.googletagmanager.com/gtag/js?id=G-GGMTCDK9G4"
          ></Script>
          <Script id="google-analytics">
            {`
    window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-GGMTCDK9G4');
  `}
          </Script>
          <link rel="icon" href="/icon.png" type="image/png" />
        </head>
        <body className={inter.className}>
          <Navbar />
          {children}
          <Footer />
          <Toaster richColors position="top-center"></Toaster>
        </body>
      </html>
    </SessionWrapper>
  );
}

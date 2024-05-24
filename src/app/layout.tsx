import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { MuteProvider } from "./MuteContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "WalletX | Gasless Smart Wallet",
  description:
    "WalletX is a non-custodial browser-based extension that allows you to do gasless transactions across all major EVMs. Download now from getWalletX.com or watch our demo video on Twitter.",
};

const jsonLdData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  url: "https://getwalletx.com/",
  name: "WalletX | Gasless Smart Wallet",
  image: "https://getwalletx.com/walletx-wordcloud.png",

  email: "hello@walletx.com",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Support",
    email: "hello@walletx.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        {<link rel="canonical" href="https://www.getwalletx.com" />}

        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="A non-custodial and state-of-the-art smart wallet that enables your smart assets to interact in a smarter way on the chain"
        />
        <meta property="og:url" content="https://www.getwalletx.com/" />
        <meta property="og:site_name" content="WalletX" />
        <meta
          property="og:image"
          content="https://getwalletx.com/walletx-wordcloud.png"
        />
        <meta
          name="twitter:card"
          content="https://getwalletx.com/walletx-wordcloud.png"
        />
        <meta name="twitter:title" content="WalletX | Gasless Smart Wallet" />
        <meta
          name="twitter:description"
          content="A non-custodial and state-of-the-art smart wallet that enables your smart assets to interact in a smarter way on the chain"
        />
        <meta
          name="twitter:image"
          content="https://getwalletx.com/walletx-wordcloud.png"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>

      <body className={inter.className}>
        
        <MuteProvider>{children}
        <GoogleAnalytics gaId="G-6VTDYDJYQS" />
        <GoogleTagManager gtmId="GTM-PCBFDWTD" />
      </MuteProvider>
      </body>
    </html>
  );
}

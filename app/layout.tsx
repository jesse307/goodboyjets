import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Good Boy Jets — Pet private jet travel, costs, and entry rules",
  description:
    "An independent guide for pet owners researching private jet travel with dogs and cats. Estimate ballpark charter costs, review verified entry rules, and send a charter inquiry.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Good Boy Jets — Pet private jet travel, costs, and entry rules",
    description:
      "In-cabin private jet travel with your dog or cat. Review verified entry rules and estimated charter ranges, then send an inquiry.",
    type: "website",
    url: "https://goodboyjets.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${sourceSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

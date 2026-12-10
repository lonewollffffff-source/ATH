import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://allthingshospitality.in"),
  title: {
    default: "ATH — All Things Hospitality",
    template: "%s | ATH — All Things Hospitality",
  },
  description: "Not just where to go. What is shaping hospitality. Discover places, perspectives and industry across India.",
  applicationName: "ATH — All Things Hospitality",
  openGraph: {
    type: "website",
    siteName: "ATH — All Things Hospitality",
    title: "ATH — All Things Hospitality",
    description: "Places, perspectives and industry. An India-first view of hospitality.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ATH — All Things Hospitality",
    description: "Places, perspectives and industry across India.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

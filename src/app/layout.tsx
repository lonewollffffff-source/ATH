import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ATH — All Things Hospitality", description: "Not just where to go. What is shaping hospitality. Places, perspectives and industry." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

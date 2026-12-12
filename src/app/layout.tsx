import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: { default: "FakultyNG | Launch smarter, faster", template: "%s | FakultyNG" }, description: "Ready-made business apps and launch-ready technology for modern African businesses.", icons: { icon: "/fakultylogo.png", apple: "/fakultylogo.png" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

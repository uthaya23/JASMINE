import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Way I See You — For Jasmine ❤️",
  description: "A cinematic musical dedication across 10 songs. 10 little feelings. One beautiful person.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "For Jasmine ❤️",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#020617",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-midnight-950 text-slate-100 antialiased overflow-hidden min-h-screen overscroll-none touch-manipulation select-none">
        {children}
      </body>
    </html>
  );
}

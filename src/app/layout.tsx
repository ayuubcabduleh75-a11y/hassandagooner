import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "hassandagooner — Explore World Of Piracy",
  description:
    "YarrList: Your treasure map to free streaming, downloads, and privacy tools. Movies, TV, Anime, Sports, Torrents, Games, Music, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#090c12] text-slate-100 selection:bg-amber-400/25 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
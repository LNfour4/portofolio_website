import { Barlow_Condensed, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "Muhammad Abid Atharmaja â€” Portfolio",
  description:
    "Portfolio Muhammad Abid Atharmaja, siswa RPL SMK Muhammadiyah 1 Yogyakarta. Menampilkan proyek web dan informasi kontak.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${barlowCondensed.variable} ${ibmPlexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

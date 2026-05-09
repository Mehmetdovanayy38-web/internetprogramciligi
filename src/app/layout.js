import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import AppFrame from "@/frontend/components/AppFrame";
import { AppPreferencesProvider } from "@/frontend/providers/AppPreferencesProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin", "latin-ext"],
});

export const metadata = {
  title: "CargoLink Control Surface",
  description: "CargoLink full-stack user management panel",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body className={`${spaceGrotesk.variable} ${plexMono.variable} antialiased`}>
        <AppPreferencesProvider>
          <AppFrame>{children}</AppFrame>
        </AppPreferencesProvider>
      </body>
    </html>
  );
}


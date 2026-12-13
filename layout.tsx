import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata = { title: "RESTO OS" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header className="bg-nuit px-6 py-4 text-lg font-bold text-white">RESTO OS</header>
        <main className="px-4">{children}</main>
      </body>
    </html>
  );
}

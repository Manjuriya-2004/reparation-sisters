import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Reparation Sisters | Immaculate Heart of Mary",
  description:
    "A life of prayer, sacrifice and reparation through the Immaculate Heart of Mary.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
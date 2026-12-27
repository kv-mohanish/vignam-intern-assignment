import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Forge | CNC Manufacturing Concept",
  description: "Interactive CNC landing page concept with a 3D motor preview.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}

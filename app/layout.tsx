import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SecondSpin: Not trash yet",
  description:
    "Scan any item and find out whether to reuse, repair, donate, recycle or dispose of it, with DIY ideas that fit the tools you have.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

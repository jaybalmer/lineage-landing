import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lineage Community Technologies",
  description:
    "Lineage Community Technologies is a Canadian studio building community-first platforms. We make Linestry and develop new concepts for communities to connect and support their members.",
  openGraph: {
    title: "Lineage Community Technologies",
    description:
      "A Canadian studio building community-first platforms. We make Linestry and develop new concepts for communities to connect and support their members.",
    url: "https://lineage.community",
    siteName: "Lineage Community Technologies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lineage Community Technologies",
    description:
      "A Canadian studio building community-first platforms. We make Linestry and develop new concepts for communities to connect and support their members.",
  },
  icons: {
    icon: "/favicon.svg",
  },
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

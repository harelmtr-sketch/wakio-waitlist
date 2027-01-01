import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./radix-colors.css";
import "./globals.css";

const figtree = localFont({
  src: "../fonts/Figtree.ttf",
  variable: "--font-figtree",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wakio — morning routine",
  description:
    "One alarm, then a countdown for each step of your morning. Miss a check-in and it rings again.",
  metadataBase: new URL("https://getwakio.com"),
  openGraph: {
    type: "website",
    url: "https://getwakio.com",
    title: "Wakio",
    description:
      "One alarm, then a countdown for each step of your morning. Miss a check-in and it rings again.",
    images: ["/og.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wakio",
    description:
      "One alarm, then a countdown for each step of your morning. Miss a check-in and it rings again.",
    images: ["/og.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${figtree.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

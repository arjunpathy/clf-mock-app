import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CLF-C02 mock exam",
  description: "AWS Certified Cloud Practitioner practice exam, 20 questions at a time."
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="mx-auto max-w-xl px-4 pb-16 pt-6 sm:px-6">{children}</div>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Pierre Vee Photography",
    template: "%s | Pierre Vee Photography",
  },
  description:
    "Award-winning luxury photographer near Hartbeespoort, Northwest South Africa. Specialising in weddings, families, maternity, and photography classes.",
  keywords: [
    "Pierre Vee",
    "photographer",
    "Pretoria",
    "Hartbeespoort",
    "wedding photographer",
    "photography classes",
    "South Africa",
  ],
  openGraph: {
    siteName: "Pierre Vee Photography",
    type: "website",
    locale: "en_ZA",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

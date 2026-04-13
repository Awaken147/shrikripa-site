import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sai Kripa Diagnostic Services & Clinical Laboratory | Temi Bazar, South Sikkim",
  description:
    "Trusted clinical laboratory in Temi Bazar, South Sikkim. Accurate diagnostics, affordable pricing, blood tests, health checkup packages, and free home collection. Call 9832119500.",
  keywords: [
    "diagnostic center",
    "clinical laboratory",
    "blood test",
    "health checkup",
    "South Sikkim",
    "Temi Bazar",
    "pathology lab",
    "CBC",
    "thyroid test",
    "diabetic profile",
  ],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Sai Kripa Diagnostic Services & Clinical Laboratory",
    description:
      "Your Health, Our Priority. Accurate Diagnostics | Trusted Care | Affordable Services",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} antialiased bg-white text-gray-900`}
        style={{ fontFamily: "var(--font-poppins)" }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

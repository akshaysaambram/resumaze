import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { Navbar } from "@/components/navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Resumaze - Professional Resume Builder",
    template: "%s | Resumaze",
  },
  description:
    "Create professional, ATS-friendly resumes in minutes with our easy-to-use builder. Choose from multiple templates and download in PDF or DOCX format.",
  keywords: [
    "resume builder",
    "CV maker",
    "professional resume",
    "job application",
    "career tools",
    "ATS-friendly resume",
  ],
  authors: [{ name: "Resumaze Team" }],
  creator: "Resumaze",
  publisher: "Resumaze",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://resumaze.com",
    title: "Resumaze - Professional Resume Builder",
    description: "Create professional, ATS-friendly resumes in minutes",
    siteName: "Resumaze",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resumaze - Professional Resume Builder",
    description: "Create professional, ATS-friendly resumes in minutes",
    creator: "@resumaze",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<LayoutProps<"/">>) {
  return (
    <html lang="en">
      <body className={cn(inter.className, "min-h-screen bg-background")}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

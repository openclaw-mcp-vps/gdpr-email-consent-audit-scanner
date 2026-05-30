import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Email Consent Audit Scanner",
  description: "Scan email lists for GDPR consent gaps. Audit your email marketing lists to identify subscribers without proper GDPR consent."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e52307f4-9f2e-4fa8-a59d-b739737feeb0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}

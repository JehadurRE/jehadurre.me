import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const siteUrl = "https://jehadurre.me";
const googleSiteVerification = process.env.GSC_VERIFICATION_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "JehadurRE - Software Engineer/Developer",
  description: "JehadurRE - Software Engineer/Developer",
  keywords: [
    "Md. Jehad",
    "JehadurRE",
    "software engineer",
    "Flutter",
    "Dart",
    "Bangla NLP",
    "Unicode",
    "openclaw",
    "hermes",
  ],
  twitter: {
    card: "summary",
    site: "@jehadur_rahman",
    creator: "@jehadur_rahman",
    title: "JehadurRE - Software Engineer/Developer",
    description: "JehadurRE - Software Engineer/Developer",
  },
  // Only emit a verification tag when a real ID is configured; never ship a placeholder.
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
};

const personId = `${siteUrl}/#person`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: `${siteUrl}/`,
      dateModified: "2026-12-20",
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "Md. Jehadur Rahman Emran",
      url: `${siteUrl}/`,
      sameAs: [
        "https://x.com/jehadur_rahman",
        "https://github.com/JehadurRE",
        "https://bsky.app/profile/jehadurre.bsky.social",
        "https://dev.to/jehadurre",
        "https://orcid.org/0009-0005-1231-8205",
      ],
      knowsAbout: ["Flutter", "Dart", "Bangla NLP", "Unicode"],
    },
    {
      "@type": "SoftwareSourceCode",
      name: "Bijoy2Unicode",
      codeRepository: "https://github.com/JehadurRE/Bijoy2Unicode",
      programmingLanguage: "TypeScript",
      author: { "@id": personId },
    },
    {
      "@type": "SoftwareSourceCode",
      name: "bangla-normalize",
      codeRepository: "https://github.com/JehadurRE/bangla-normalize",
      programmingLanguage: "Dart",
      author: { "@id": personId },
    },
    {
      "@type": "SoftwareSourceCode",
      name: "bengali_pdf",
      codeRepository: "https://github.com/JehadurRE/bengali_pdf",
      programmingLanguage: "Dart",
      author: { "@id": personId },
    },
    {
      "@type": "SoftwareSourceCode",
      name: "go_router_back_handler",
      codeRepository: "https://github.com/JehadurRE/go_router_back_handler",
      programmingLanguage: "Dart",
      author: { "@id": personId },
    },
    {
      "@type": "SoftwareSourceCode",
      name: "eslint-plugin-windows-safe",
      codeRepository: "https://github.com/JehadurRE/eslint-plugin-windows-safe",
      programmingLanguage: "TypeScript",
      author: { "@id": personId },
    },
    {
      "@type": "SoftwareSourceCode",
      name: "rolltape",
      codeRepository: "https://github.com/JehadurRE/rolltape",
      programmingLanguage: "TypeScript",
      author: { "@id": personId },
    },
    {
      "@type": "SoftwareSourceCode",
      name: "relaywire",
      codeRepository: "https://github.com/JehadurRE/relaywire",
      programmingLanguage: "TypeScript",
      author: { "@id": personId },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}

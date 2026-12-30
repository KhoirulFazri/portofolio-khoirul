import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://portofolio-khoirulfazri.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Khoirul Fazri Nurrokhman | IT Business Analyst, Data Analyst & Full-Stack Developer",
    template: "%s | Khoirul Fazri Nurrokhman",
  },
  description:
    "Khoirul Fazri Nurrokhman - Informatics Engineering graduate (GPA 3.80/4.00) working across IT Business Analysis, Data Analytics, Machine Learning, and Full-Stack Web Development.",
  keywords: [
    "Khoirul Fazri Nurrokhman",
    "Portfolio",
    "IT Business Analyst",
    "Data Analyst",
    "Junior Full-Stack Developer",
    "Machine Learning",
    "Next.js",
    "Python",
    "SQL",
    "Tableau",
    "PT Rekayasa Industri",
    "Telkom University",
  ],
  authors: [{ name: "Khoirul Fazri Nurrokhman", url: siteUrl }],
  creator: "Khoirul Fazri Nurrokhman",
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName: "Khoirul Fazri Nurrokhman",
    title: "Khoirul Fazri Nurrokhman | IT Business Analyst, Data Analyst & Full-Stack Developer",
    description:
      "Ten documented projects across enterprise EPC workflows, full-stack web apps, BI dashboards, and machine learning research.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khoirul Fazri Nurrokhman | Portfolio",
    description:
      "IT Business Analyst, Data Analyst, Machine Learning & Junior Full-Stack Developer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eceef1" },
    { media: "(prefers-color-scheme: dark)", color: "#060608" },
  ],
};

// Runs synchronously before first paint to prevent white flash on dark mode reload
const themeInitScript = `
(function() {
  try {
    var savedTheme = localStorage.getItem('kf-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = savedTheme ? savedTheme === 'dark' : (prefersDark || true);
    document.documentElement.classList.toggle('dark', isDark);
    var savedLang = localStorage.getItem('kf-lang');
    if (savedLang === 'en' || savedLang === 'id') {
      document.documentElement.lang = savedLang;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { LanguageAttribute } from "@/components/layout/LanguageAttribute";
import { Providers } from "@/components/layout/Providers";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import "./globals.css";

const generalSans = localFont({
  src: [
    {
      path: "./fonts/general-sans-400.woff2",
      weight: "400",
    },
    {
      path: "./fonts/general-sans-500.woff2",
      weight: "500",
    },
    {
      path: "./fonts/general-sans-600.woff2",
      weight: "600",
    },
  ],
  variable: "--dc-font-general",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "DC Software — Nós construímos o próximo nível",
    template: "%s | DC Software",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#050608",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/assets/img/logo.png`,
  email: siteConfig.email,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: `+${siteConfig.whatsappNumber}`,
    contactType: "sales",
    areaServed: "BR",
    availableLanguage: ["Portuguese", "English"],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: siteConfig.name,
  description: siteConfig.description,
  publisher: { "@id": `${siteConfig.url}/#organization` },
  inLanguage: ["pt-BR", "en"],
};

const loaderSessionScript = `
  try {
    if (sessionStorage.getItem("dc-cinematic-loader-seen") === "true") {
      document.documentElement.dataset.loaderSeen = "true";
      document.documentElement.dataset.introVariant = "brief";
    }
  } catch {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={generalSans.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderSessionScript }} />
      </head>
      <body>
        <LanguageAttribute />
        <a className="skip-link" href="#conteudo">
          Ir para o conteúdo
        </a>
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}

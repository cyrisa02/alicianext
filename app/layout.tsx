import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsentManager from "@/components/CookieConsentManager";
import ClarityAnalytics from "@/components/ClarityAnalytics";
import { company } from "@/data/company";
import { buildGlobalSchema } from "@/lib/schema";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alicia-gpt.com"),
  title: {
    default: "Consultant IA & Sites Web à Soissons | AlicIA-GPT",
    template: "%s | AlicIA-GPT",
  },
  description:
    "Création de sites web, automatisation de vos devis et formation IA à Soissons (02). Site vitrine dès 450 € TTC, diagnostic gratuit 20 min.",
  keywords: [
    "consultant IA",
    "consultant IA Soissons",
    "intelligence artificielle",
    "automatisation des processus",
    "création de chatbot",
    "TPE",
    "PME",
    "Indépendant",
    "entrepreneur",
    "libéraux",
    "commerçant",
    "artisan",
    "formation IA générative",
    "Soissons",
    "IA",
    "chatbot",
    "voicebot",
    "devis automatisé",
    "agents IA",
    "accompagnement IA",
    "refonte de site web",
    "création de site web",
    "création de site web Soissons",
    "site vitrine Soissons",
    "Laon",
    "Villers-Cotterêts",
    "Château-Thierry",
    "Chauny",
    "Meaux",
    "Compiègne",
    "Fismes",
    "Reims",
    "Aisne",
    "Oise",
    "Marne",
    "Seine-et-Marne",
    "audit IA entreprise",
  ],
  authors: [{ name: "Cyril Gourdon" }],
  openGraph: {
    title: "Consultant IA & Sites Web à Soissons | AlicIA-GPT",
    description:
      "Création de sites web, automatisation de vos devis et formation IA à Soissons (02). Site vitrine dès 450 € TTC, diagnostic gratuit 20 min.",
    url: "https://www.alicia-gpt.com",
    type: "website",
    locale: "fr_FR",
    siteName: "AlicIA-GPT",
    images: [
      {
        url: "/images/consultant-ia-soissons.png",
        alt: "AlicIA-GPT — Consultant IA à Soissons",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Consultant IA & Sites Web à Soissons | AlicIA-GPT",
    description:
      "Création de sites web, automatisation de vos devis et formation IA à Soissons (02). Site vitrine dès 450 € TTC, diagnostic gratuit 20 min.",
    images: ["/images/consultant-ia-soissons.png"],
  },
};

const globalJsonLd = buildGlobalSchema();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.className}>
      <body className="min-h-screen bg-[#0A0A0A] text-gray-300 antialiased">
        {/* JSON-LD global : entité + site (Knowledge Graph / NER) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieConsentManager />
        <ClarityAnalytics />
      </body>
    </html>
  );
}

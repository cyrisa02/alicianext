import type { Metadata } from "next";
import Link from "next/link";
import ContactCTAButton from "../../components/ContactCTAButton";

export const metadata: Metadata = {
  title: {
    default:
      "Outils PropTech & IA pour l'Immobilier : Immo Sniper & Immo Signal | AlicIA-GPT",
    template: "%s | AlicIA-GPT",
  },
  description:
    "Détectez les opportunités immobilières sous-évaluées avant vos concurrents. Veille automatisée, analyse des prix du marché (DVF) et génération d'argumentaires de négociation par IA.",
  keywords: [
    "veille immobilière automatisée",
    "outil chasseur immobilier IA",
    "analyse DVF et opportunités immobilières",
    "logiciel investisseur immobilier",
    "Immo Sniper",
    "Immo Signal",
    "Soissons",
    "Aisne",
    "Oise",
    "Marne",
    "Seine-et-Marne",
  ],
  authors: [{ name: "Cyril Gourdon" }],
  openGraph: {
    title: "Outils PropTech & IA pour l'Immobilier | AlicIA-GPT",
    description:
      "Détectez les meilleures affaires immobilières avant vos concurrents grâce à l'analyse de données et l'IA.",
    type: "website",
    locale: "fr_FR",
    siteName: "AlicIA-GPT",
  },
};

const SolutionsPropTechPage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Suite PropTech AlicIA-GPT (Immo Sniper & Immo Signal)",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud",
    description:
      "Logiciels de veille immobilière en temps réel, analyse géospatiale des données DVF et génération automatisée d'argumentaires de négociation pour professionnels de l'immobilier.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
      description: "Démonstration et accès aux modes d'emploi gratuits",
    },
    provider: {
      "@type": "Organization",
      name: "AlicIA-GPT",
      founder: "Cyril Gourdon",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Soissons",
        postalCode: "02200",
        addressCountry: "FR",
      },
    },
  };

  return (
    <div className="bg-[#0A0A0A] text-gray-300 antialiased min-h-screen pt-24 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        {/* En-tête de page */}
        <div className="text-center mb-12">
          <span className="inline-block bg-[#6366F1] text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
            Avantage Concurrentiel Décisif
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            Détectez les meilleures affaires immobilières avant vos concurrents
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Fini la veille manuelle sur les portails immobiliers. Nos outils
            analysent le marché 24h/24, comparent les prix aux données réelles
            des notaires (DVF) et vous alertent instantanément sur les
            opportunités sous-évaluées.
          </p>
        </div>

        {/* Section Promesse / Bénéfices */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl text-center">
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Alertes Instantanées
            </h3>
            <p className="text-sm text-gray-400">
              Soyez le premier contacté grâce à une synchronisation sécurisée
              avec votre boîte mail et des notifications en temps réel.
            </p>
          </div>
          <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl text-center">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Comparaison aux Prix Réels
            </h3>
            <p className="text-sm text-gray-400">
              Chaque bien est automatiquement comparé à la base de données des
              valeurs foncières (DVF) pour identifier les écarts de prix
              significatifs.
            </p>
          </div>
          <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl text-center">
            <div className="text-3xl mb-4">🤝</div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Négociation Assistée
            </h3>
            <p className="text-sm text-gray-400">
              Recevez un argumentaire de négociation personnalisé et généré par
              IA pour chaque opportunité qualifiée.
            </p>
          </div>
        </div>

        {/* SECTION Outils PropTech */}
        <section className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Nos solutions clés en main
            </h2>
            <p className="text-gray-400 text-sm">
              Nous ne faisons pas que du conseil théorique : nous livrons des
              produits finis, déployés et opérationnels.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Carte Immo Sniper */}
            <div className="bg-gray-900/60 border border-[#6366F1]/40 rounded-2xl p-8 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">🎯</span>
                  <h3 className="text-xl font-bold text-white">Immo Sniper</h3>
                </div>
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                  Assistant de veille immobilière en temps réel. Détectez les
                  opportunités sous-évaluées grâce à l'analyse géospatiale
                  avancée et au croisement intelligent des données du marché.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-black/50 rounded-lg p-3 text-center border border-gray-800">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                      Veille
                    </p>
                    <p className="text-white font-bold text-sm">24h / 24</p>
                  </div>
                  <div className="bg-black/50 rounded-lg p-3 text-center border border-gray-800">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                      Cible
                    </p>
                    <p className="text-white font-bold text-sm">
                      Écart &lt; -10%
                    </p>
                  </div>
                  <div className="bg-black/50 rounded-lg p-3 text-center border border-gray-800">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                      Analyse
                    </p>
                    <p className="text-white font-bold text-sm">Données DVF</p>
                  </div>
                  <div className="bg-black/50 rounded-lg p-3 text-center border border-gray-800">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                      Canal
                    </p>
                    <p className="text-white font-bold text-sm">
                      Telegram & Email
                    </p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mb-6 italic">
                  * Technologie : Analyse géospatiale avancée, visualisation
                  cartographique et automatisation 24h/24. (Détails techniques
                  complets dans le mode d'emploi).
                </p>
              </div>
              <a
                href="/docs/immosniper-mode-emploi.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#6366F1] hover:bg-opacity-90 text-white px-4 py-3 rounded-xl text-sm font-semibold transition-all shadow-md"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Télécharger le mode d'emploi (PDF)
              </a>
            </div>

            {/* Carte Immo Signal */}
            <div className="bg-gray-900/60 border border-[#6366F1]/40 rounded-2xl p-8 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">📡</span>
                  <h3 className="text-xl font-bold text-white">Immo Signal</h3>
                </div>
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                  Veille automatisée des portails (SeLoger, Leboncoin).
                  Qualification intelligente des alertes et génération
                  instantanée d'argumentaires de négociation basés sur
                  l'historique du bien.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-black/50 rounded-lg p-3 text-center border border-gray-800">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                      Collecte
                    </p>
                    <p className="text-white font-bold text-sm">
                      Synchronisation Mail
                    </p>
                  </div>
                  <div className="bg-black/50 rounded-lg p-3 text-center border border-gray-800">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                      Scoring
                    </p>
                    <p className="text-white font-bold text-sm">
                      Haute / Moy. / Faible
                    </p>
                  </div>
                  <div className="bg-black/50 rounded-lg p-3 text-center border border-gray-800">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                      Référentiel
                    </p>
                    <p className="text-white font-bold text-sm">
                      Base DVF Notaires
                    </p>
                  </div>
                  <div className="bg-black/50 rounded-lg p-3 text-center border border-gray-800">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                      Pitch
                    </p>
                    <p className="text-white font-bold text-sm">
                      Négociation auto
                    </p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mb-6 italic">
                  * Technologie : Synchronisation sécurisée, traitement du
                  langage naturel (NLP) pour l'analyse des annonces et scoring
                  prédictif.
                </p>
              </div>
              <a
                href="/docs/immosignal-mode-emploi.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#6366F1] hover:bg-opacity-90 text-white px-4 py-3 rounded-xl text-sm font-semibold transition-all shadow-md"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Télécharger le mode d'emploi (PDF)
              </a>
            </div>
          </div>
        </section>

        {/* Encart de renvoi vers Setup Créateurs — ✅ Link Next.js pour navigation fluide */}
        <section className="mb-16 p-6 bg-gray-900/30 border border-gray-800 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">
              🏢 Besoin de structurer votre activité en parallèle ?
            </h3>
            <p className="text-sm text-gray-400">
              Messagerie professionnelle, site vitrine local et sécurisation de
              vos données pour votre agence ou cabinet.
            </p>
          </div>
          <Link
            href="/soutien-createurs"
            className="inline-flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all border border-gray-700"
          >
            Voir l'offre Setup Créateurs
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </section>

        {/* Appel à l'action final */}
        <div className="text-center bg-gradient-to-r from-[#6366F1]/10 via-gray-900 to-[#00FFB3]/10 p-10 rounded-2xl border border-gray-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Prêt à prendre une longueur d'avance sur le marché ?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Téléchargez les modes d'emploi pour comprendre la puissance de ces
            outils, ou réservez une démo personnalisée de 20 minutes.
          </p>
          <div className="inline-block">
            <ContactCTAButton label="Demander une démo des outils PropTech" />
          </div>
        </div>
      </main>
    </div>
  );
};

export default SolutionsPropTechPage;

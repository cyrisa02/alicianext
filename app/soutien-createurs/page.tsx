import type { Metadata } from "next";
import Link from "next/link";
import ContactCTAButton from "../../components/ContactCTAButton";

export const metadata: Metadata = {
  title: {
    default:
      "Accompagnement Créateurs d'Entreprise & Setup Numérique | AlicIA-GPT",
    template: "%s | AlicIA-GPT",
  },
  description:
    "Démarrez votre activité sans perdre de temps sur l'informatique. Setup messagerie, sécurité, sauvegardes et automatisations simples, avec une vitrine pro en option clé en main (450 € TTC). Soissons, Aisne, Oise, Marne et 77.",
  keywords: [
    "accompagnement créateur d'entreprise",
    "setup numérique professionnel",
    "sécurité informatique TPE",
    "automatisation tâches administratives",
    "site web vitrine pro 450 euros",
    "site web recommandé par IA",
    "Soissons",
    "Aisne",
    "Oise",
    "Marne",
    "Seine-et-Marne",
  ],
  authors: [{ name: "Cyril Gourdon" }],
  openGraph: {
    title:
      "Accompagnement Créateurs d'Entreprise & Setup Numérique | AlicIA-GPT",
    description:
      "Démarrez proprement sans perdre des semaines sur l'informatique ni payer des outils inutiles. Accompagnement de proximité en Hauts-de-France.",
    type: "website",
    locale: "fr_FR",
    siteName: "AlicIA-GPT",
  },
};

const SoutienCreateursPage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType:
      "Accompagnement numérique et setup informatique pour créateurs d'entreprise",
    provider: {
      "@type": "LocalBusiness",
      name: "AlicIA-GPT",
      founder: "Cyril Gourdon",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Soissons",
        postalCode: "02200",
        addressRegion: "Hauts-de-France",
        addressCountry: "FR",
      },
      areaServed: ["Aisne", "Marne", "Oise", "Seine-et-Marne"],
    },
    // Le site vitrine n'est plus promis comme "inclus" : il est traité sur sa page dédiée (offre phare 450 € TTC).
    description:
      "Installation de messagerie professionnelle, sécurisation des données, sauvegardes automatiques et automatisation des tâches administratives pour les nouveaux entrepreneurs. Vitrine web pro disponible en offre clé en main séparée.",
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
          <span className="inline-block text-[#00FFB3] font-semibold text-sm uppercase tracking-wider mb-3">
            Lancement & Fondations Numériques
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            Démarrez votre activité sans perdre de temps sur l'informatique
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Sécurisez vos bases, organisez vos outils et automatisez vos tâches
            administratives dès le premier jour. Sans jargon, sans outils
            inutiles.
          </p>
        </div>

        {/* Section Problématique / Promesse */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 items-center">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              La complexité technique ne doit pas ralentir votre lancement
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Configuration du cloud, sécurisation des données, mise en place du
              site web et synchronisation des agendas : les premiers pas d'un
              entrepreneur ressemblent souvent à un parcours du combattant.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Fort de{" "}
              <strong className="text-white">
                25 ans d'expérience industrielle et de management
              </strong>
              , je vous accompagne pour mettre en place des fondations
              numériques solides,{" "}
              <strong className="text-[#00FFB3]">
                opérationnelles immédiatement
              </strong>
              .
            </p>
          </div>
          <div className="bg-gray-900/40 p-6 rounded-xl border border-gray-800 space-y-4">
            <h3 className="text-lg font-semibold text-white mb-2">
              Ce que nous mettons en place dès le premier jour :
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-[#00FFB3] font-bold">✓</span> Setup
                numérique pro (messagerie, cloud, gestionnaires de mots de
                passe).
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00FFB3] font-bold">✓</span> Sécurité
                maximale (antivirus, pare-feu, sauvegardes cloud automatiques).
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00FFB3] font-bold">✓</span>{" "}
                Automatisations simples pour éliminer la double saisie (agenda,
                facturation).
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00FFB3] font-bold">✓</span> Une vitrine
                pro pour être trouvé localement —{" "}
                <Link
                  href="/offres/site-web-450"
                  className="text-[#00FFB3] hover:underline font-medium"
                >
                  via notre offre clé en main à 450 € TTC
                </Link>{" "}
                (livrée en 7 jours).
              </li>
            </ul>
          </div>
        </div>

        {/* Grille Tarifaire Transparente */}
        <section className="mb-16 p-8 bg-gradient-to-b from-gray-900/80 to-gray-900/40 border border-gray-800 rounded-2xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Des formules simples et transparentes
            </h2>
            <p className="text-gray-400 text-sm">
              Les prestations d'accompagnement sont facturées en HT
              (l'équivalent TTC est indiqué en petit, TVA 20 %). L'offre phare
              Site Web est affichée en TTC.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Carte 1 — À la Séance */}
            <div className="p-6 bg-gray-900 border border-gray-800 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-[#00FFB3] uppercase tracking-wider">
                  Libre
                </span>
                <h3 className="text-xl font-bold text-white mt-1 mb-2">
                  À la Séance
                </h3>
                <p className="text-2xl font-extrabold text-white mb-1">
                  40 €{" "}
                  <span className="text-xs font-normal text-gray-400">
                    HT / heure
                  </span>
                </p>
                <p className="text-xs text-gray-500 mb-4">(48 € TTC)</p>
                <p className="text-sm text-gray-300 mb-4">
                  C'est ici qu'on pose vos fondations : messagerie pro,
                  sécurités, sauvegardes, formation et automatisations.{" "}
                  <strong className="text-white">
                    Besoin d'ajouter 1 à 2h autour de votre site ?
                  </strong>{" "}
                  On le fait à la séance, sans engagement.
                </p>
              </div>
              <div className="border-t border-gray-800 pt-4 text-xs text-gray-400">
                ✓ Paiement au temps passé
              </div>
            </div>

            {/* Carte 2 — Démarrage Pro */}
            <div className="p-6 bg-gray-900 border border-gray-800 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-[#6366F1] uppercase tracking-wider">
                  Suivi Mensuel
                </span>
                <h3 className="text-xl font-bold text-white mt-1 mb-2">
                  Formule « Démarrage Pro »
                </h3>
                <p className="text-2xl font-extrabold text-white mb-1">
                  140 €{" "}
                  <span className="text-xs font-normal text-gray-400">
                    HT / mois
                  </span>
                </p>
                <p className="text-xs text-gray-500 mb-4">(168 € TTC)</p>
                <p className="text-sm text-gray-300 mb-4">
                  4 heures d'accompagnement par mois (soit 35 €/h), priorité
                  d'intervention et 1h offerte au 3e mois. Idéal pour sécuriser
                  et faire évoluer vos outils dans la durée.
                </p>
              </div>
              <div className="border-t border-gray-800 pt-4 text-xs text-gray-400">
                ✓ Tranquillité et support prioritaire
              </div>
            </div>

            {/* Carte 3 — Offre Phare Site Web Vitrine Pro */}
            <div className="p-6 bg-gray-900 border border-[#00FFB3]/50 rounded-xl flex flex-col justify-between relative shadow-lg shadow-[#00FFB3]/10">
              <div className="absolute -top-3 right-6 bg-[#00FFB3] text-[#0A0A0A] text-xs font-bold px-3 py-1 rounded-full">
                Offre Phare
              </div>
              <div>
                <span className="text-xs font-semibold text-[#00FFB3] uppercase tracking-wider">
                  Visibilité & Crédibilité
                </span>
                <h3 className="text-xl font-bold text-white mt-1 mb-2">
                  Site Web Vitrine Pro
                </h3>
                <p className="text-2xl font-extrabold text-white mb-1">
                  375 €{" "}
                  <span className="text-xs font-normal text-gray-400">HT</span>
                </p>
                <p className="text-xs text-gray-500 mb-4">(450 € TTC)</p>
                <p className="text-sm text-gray-300 mb-4">
                  Lancez votre activité avec une vitrine rapide et moderne,
                  conçue pour être trouvée localement (Google & IA). Hébergement
                  et domaine offerts la 1ʳᵉ année. Besoin en plus de votre
                  messagerie pro et de vos sécurités ? Ajoutez 1 à 2h à la
                  séance.
                </p>
              </div>
              <div className="border-t border-gray-800 pt-4 text-xs text-gray-400 mb-4">
                ✓ Livré en 7 jours • Conforme RGPD
              </div>
              <Link
                href="/offres/site-web-450"
                className="inline-flex items-center justify-center gap-2 bg-[#00FFB3] hover:bg-[#00FFB3]/90 text-[#0A0A0A] px-4 py-3 rounded-xl text-sm font-semibold transition-all shadow-md w-full"
              >
                Voir le détail du forfait 450 € TTC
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
            </div>
          </div>
          <div className="text-center text-xs text-gray-400 italic">
            🛡️ Première heure satisfait ou remboursé — Accompagnement de
            proximité dans l'Aisne, la Marne, l'Oise et la Seine-et-Marne.
          </div>
        </section>

        {/* Encart de renvoi vers PropTech (audience différente : agents/chasseurs immo) */}
        <section className="mb-16 p-6 bg-gradient-to-r from-[#6366F1]/10 to-gray-900 border border-[#6366F1]/30 rounded-xl text-center">
          <h3 className="text-lg font-bold text-white mb-2">
            🏠 Vous lancez une activité dans l'immobilier ou l'investissement ?
          </h3>
          <p className="text-gray-400 text-sm mb-4 max-w-2xl mx-auto">
            Découvrez nos outils dédiés de veille immobilière et d'analyse de
            marché pour détecter les opportunités avant vos concurrents.
          </p>
          <Link
            href="/solutions-proptech"
            className="text-[#00FFB3] font-semibold text-sm hover:underline inline-flex items-center gap-1"
          >
            Voir les solutions Immo Sniper & Immo Signal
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

        {/* Témoignages Clients */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl">
            <div className="flex mb-3">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-4 h-4 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.736c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <blockquote className="text-gray-200 italic text-base mb-4">
              « En 2h, j'ai eu ma messagerie, mes sauvegardes et mes
              automatisations en place. Pour mon site, Cyril m'a livré une
              vitrine pro en une semaine. Je me sens enfin sereine pour me
              lancer. »
            </blockquote>
            <p className="text-gray-400 text-sm font-medium">
              — Michèle, coach de vie, Soissons (02)
            </p>
          </div>
          <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl">
            <div className="flex mb-3">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-4 h-4 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.736c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <blockquote className="text-gray-200 italic text-base mb-4">
              « Je reçois un débrief tous les matins sur mon Gmail. Je gagne un
              temps fou, tout est centralisé. Je commence la journée du bon pied
              ! »
            </blockquote>
            <p className="text-gray-400 text-sm font-medium">
              — Thierry, entrepreneur, Villers-Cotterêts
            </p>
          </div>
        </div>

        {/* Appel à l'action final */}
        <div className="text-center bg-gradient-to-r from-[#6366F1]/10 via-gray-900 to-[#00FFB3]/10 p-10 rounded-2xl border border-gray-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Prêt à lancer votre projet sur des bases techniques irréprochables ?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Réservez votre diagnostic initial offert de 20 minutes pour vos
            fondations numériques, ou découvrez directement notre offre phare
            Site Web Vitrine Pro.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="inline-block">
              <ContactCTAButton label="Demander un audit de lancement gratuit" />
            </div>
            <Link
              href="/offres/site-web-450"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border-2 border-[#00FFB3] text-[#00FFB3] hover:bg-[#00FFB3]/10 transition-colors"
            >
              Découvrir l'offre Site Web 450 €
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
          </div>
        </div>
      </main>
    </div>
  );
};

export default SoutienCreateursPage;

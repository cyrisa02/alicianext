import type { Metadata } from "next";
import Link from "next/link";
import ContactCTAButton from "../../../components/ContactCTAButton";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: {
    default:
      "Audit Express IA à 150 € TTC : savez-vous quelle application vaut le coup chez vous ? | AlicIA-GPT",
    template: "%s | AlicIA-GPT",
  },
  description:
    "En 48h, un diagnostic clair pour savoir si une application IA est rentable, faisable et sûre dans VOTRE activité. 150 € TTC, déduits du projet si vous le lancez avec moi. Artisans, TPE et PME de l'Aisne, Marne, Oise et Seine-et-Marne.",
  keywords: [
    "audit IA 150 euros",
    "diagnostic intelligence artificielle TPE",
    "étude faisabilité IA artisan",
    "consultant IA Soissons",
    "audit express PME",
    "application IA sur mesure",
    "automatisation devis IA",
    "gain de temps IA artisan",
    "AlicIA-GPT",
  ],
  authors: [{ name: "Cyril Gourdon" }],
  openGraph: {
    title: "Audit Express IA à 150 € TTC | AlicIA-GPT",
    description:
      "Un diagnostic clair en 48h : votre application IA est-elle rentable, faisable et sûre ? 150 € TTC, déduits si vous lancez le projet.",
    type: "website",
    locale: "fr_FR",
    siteName: "AlicIA-GPT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Audit Express IA à 150 € TTC | AlicIA-GPT",
    description:
      "Diagnostic clair en 48h. 150 € TTC déduits du projet si vous le lancez.",
  },
};

const serviceData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Audit Express IA",
  description:
    "Diagnostic express en 48h pour valider la rentabilité, la faisabilité et la sûreté d'une application IA dans votre activité. 150 € TTC, déduits du devis final si le projet est lancé sous 30 jours.",
  serviceType: "Audit et conseil en intelligence artificielle",
  provider: {
    "@type": "LocalBusiness",
    name: "AlicIA-GPT",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Soissons",
      postalCode: "02200",
      addressCountry: "FR",
    },
  },
  areaServed: ["Aisne", "Marne", "Oise", "Seine-et-Marne"],
  offers: {
    "@type": "Offer",
    price: "150",
    priceCurrency: "EUR",
    priceSpecification: {
      "@type": "PriceSpecification",
      price: "150",
      priceCurrency: "EUR",
      valueAddedTaxIncluded: true,
    },
    description:
      "150 € TTC (soit 125 € HT). Audit complet livré sous 48h. Montant intégralement déduit du devis final si le projet est signé dans les 30 jours.",
    availability: "https://schema.org/InStock",
  },
};

export default function AuditExpressPage() {
  return (
    <div className="bg-[#0A0A0A] text-gray-300 antialiased min-h-screen pt-24 pb-16">
      <JsonLd data={serviceData} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Fil d'Ariane */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <li>
              <Link href="/" className="hover:text-[#00FFB3] transition-colors">
                Accueil
              </Link>
            </li>
            <li>›</li>
            <li>
              <Link
                href="/offres"
                className="hover:text-[#00FFB3] transition-colors"
              >
                Offres
              </Link>
            </li>
            <li>›</li>
            <li className="text-gray-300">Audit Express IA</li>
          </ol>
        </nav>

        {/* En-tête de page */}
        <div className="text-center mb-12">
          <span className="inline-block text-[#6366F1] font-semibold text-sm uppercase tracking-wider mb-3">
            🔍 Porte d'entrée • Risque quasi nul
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            Votre application IA vaut-elle le coup ? Réponse claire en 48h pour
            150 € TTC
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Avant de dépenser des milliers d'euros ou de perdre des mois sur un
            outil inadapté, un diagnostic ciblé vous dit si l'application est{" "}
            <strong className="text-white">rentable, faisable et sûre</strong>{" "}
            dans VOTRE activité. Et si vous lancez le projet avec moi, les 150 €
            sont déduits du devis.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Mis à jour le 27 novembre 2026 • Par Cyril Gourdon
          </p>
        </div>

        {/* Accroche narrative */}
        <div className="mb-12 p-8 bg-gray-900/60 border border-gray-800 rounded-2xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#6366F1] to-[#00FFB3]"></div>
          <p className="text-gray-200 text-lg leading-relaxed mb-4">
            Vous avez entendu parler d'IA partout. Un collègue a automatisé ses
            devis, un concurrent trie ses dossiers avec un outil magique. Vous
            vous demandez si ça marcherait chez vous, et combien ça coûterait
            vraiment.
          </p>
          <p className="text-gray-200 text-lg leading-relaxed mb-4">
            Le problème, c'est que personne ne vous donne une réponse honnête
            avant de vous vendre un projet à plusieurs milliers d'euros.
            Résultat : vous hésitez, vous repoussez, ou vous achetez un outil
            générique qui ne sert à rien.
          </p>
          <p className="text-gray-200 text-lg leading-relaxed font-semibold">
            L'audit express à 150 € TTC existe pour trancher ça en 48h, sur
            VOTRE cas réel, sans engagement.
          </p>
        </div>

        {/* Section Le résultat */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">
            Ce que vous repartez avec
          </h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            Un document court, actionnable, que vous pouvez relire seul ou
            présenter à votre comptable, associé ou équipe. Pas de jargon, pas
            de slides interminables.
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "Un verdict clair : go, no-go, ou go mais autrement",
              "Une estimation budgétaire réaliste pour mettre en place l'application",
              "Le gain de temps chiffré (heures/semaine économisées, frictions supprimées)",
              "Les points de vigilance : données, RGPD, dépendance fournisseur, pérennité",
              "Une recommandation priorisée : par quoi commencer, dans quel ordre",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-[#00FFB3] font-bold text-lg">✓</span>
                <span className="text-gray-200">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section Deux exemples concrets */}
        <section className="mb-12 p-8 bg-gradient-to-b from-gray-900/80 to-gray-900/40 border border-gray-800 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-3">
            Deux cas concrets qu'on étudie souvent ensemble
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            Ce ne sont pas deux offres séparées. L'audit porte sur VOTRE
            priorité. Ces deux exemples montrent juste le type de questions
            qu'on traite.
          </p>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#6366F1]/20 flex items-center justify-center text-[#6366F1] font-bold flex-shrink-0">
                01
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Gain de temps administratif & devis
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Vous perdez 5 à 10h par semaine à ressaisir des demandes
                  clients, relancer, préparer des devis à la main. L'audit
                  vérifie si une application peut structurer vos entrées,
                  pré-remplir vos devis et vous faire gagner ces heures chaque
                  semaine — et combien ça coûte réellement à mettre en place
                  chez vous.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#6366F1]/20 flex items-center justify-center text-[#6366F1] font-bold flex-shrink-0">
                02
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Application métier sur-mesure
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Vous avez une tâche précise qui vous pèse : tri de dossiers,
                  suivi client, veille ciblée, synthèse quotidienne, contrôle de
                  conformité. L'audit étudie si une application IA dédiée est
                  faisable avec vos données actuelles, quel serait le ROI, et
                  quelles sont les alternatives (outil existant vs. sur-mesure).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section Déroulé */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">
            Comment ça se passe, concrètement
          </h2>
          <div className="space-y-4">
            {[
              {
                titre: "Échange ciblé de 20-30 minutes",
                desc: "On identifie ensemble LA priorité numéro un à étudier. Pas de blabla, on va droit au processus qui vous pèse.",
              },
              {
                titre: "Analyse de votre situation réelle",
                desc: "J'examine votre flux actuel, vos données disponibles, vos outils existants, vos contraintes (RGPD, temps, budget).",
              },
              {
                titre: "Livraison sous 48h",
                desc: "Vous recevez un document structuré : verdict, chiffrage du gain de temps, estimation budgétaire, recommandation.",
              },
              {
                titre: "Appel de restitution de 30 minutes",
                desc: "On passe le document ensemble, je réponds à toutes vos questions, vous repartez avec un plan d'action clair.",
              },
            ].map((etape, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 bg-gray-900/50 border border-gray-800 rounded-xl"
              >
                <div className="w-10 h-10 rounded-lg bg-[#00FFB3]/20 flex items-center justify-center text-[#00FFB3] font-bold flex-shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">
                    {etape.titre}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {etape.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section Transparence tarifaire + déduction — HARMONISÉE */}
        <section className="mb-12 p-8 bg-gray-900/60 border border-gray-800 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-2">
            Transparence tarifaire totale
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            Ce qui est inclus, la règle de déduction, et ce qui ne l'est pas.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 bg-gray-900/50 border border-gray-800 rounded-xl">
              <span className="text-[#00FFB3] font-bold text-lg flex-shrink-0">
                ✓
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-white">150 € TTC tout compris.</strong>{" "}
                Échange, analyse, document livré sous 48h, appel de restitution.
                Pas de frais cachés, pas de supplément.
              </p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-[#6366F1]/10 border border-[#6366F1]/30 rounded-xl">
              <span className="text-[#6366F1] font-bold text-lg flex-shrink-0">
                €
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-white">
                  Déduction intégrale si vous lancez l'application étudiée et
                  validée.
                </strong>{" "}
                Si vous décidez de faire développer ou déployer{" "}
                <strong className="text-white">
                  l'application IA précisément étudiée pendant l'audit
                </strong>
                , les 150 € TTC sont{" "}
                <strong className="text-white">
                  intégralement déduits du devis final
                </strong>
                , à condition que le projet soit signé dans les{" "}
                <strong className="text-white">30 jours</strong> suivant la
                livraison de l'audit.
              </p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gray-900/50 border border-gray-800 rounded-xl">
              <span className="text-[#6366F1] font-bold text-lg flex-shrink-0">
                •
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-white">
                  Si vous ne lancez pas le projet :
                </strong>{" "}
                vous gardez le diagnostic complet. Vous repartez avec un plan
                d'action clair, libre de le faire faire ailleurs ou de le garder
                pour plus tard. L'audit vous appartient.
              </p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gray-900/50 border border-gray-800 rounded-xl">
              <span className="text-[#6366F1] font-bold text-lg flex-shrink-0">
                •
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-white">
                  Ce qui n'est PAS inclus :
                </strong>{" "}
                le développement ou le déploiement de l'application. L'audit
                répond à la question « est-ce que ça vaut le coup et comment
                faire ». La mise en œuvre fait l'objet d'un devis séparé (sur
                lequel les 150 € sont déduits).
              </p>
            </div>
          </div>
        </section>

        {/* Section Pourquoi 150 € et pas gratuit */}
        <section className="mb-12 p-8 bg-gradient-to-b from-[#00FFB3]/5 to-gray-900/40 border border-[#00FFB3]/30 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            Pourquoi 150 € et pas un audit gratuit ?
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-[#00FFB3] font-bold text-lg flex-shrink-0">
                →
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                Un audit gratuit, c'est souvent un devis déguisé. Vous repartez
                avec une proposition commerciale, pas avec un vrai diagnostic
                indépendant.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#00FFB3] font-bold text-lg flex-shrink-0">
                →
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                Les 150 € TTC filtrent les demandes de curiosité et garantissent
                qu'on travaille sur un vrai problème opérationnel, avec un
                décideur impliqué.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#00FFB3] font-bold text-lg flex-shrink-0">
                →
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                La déduction sur le projet transforme ces 150 € en{" "}
                <strong className="text-white">acompte psychologique</strong> :
                vous ne payez jamais deux fois la même chose.
              </p>
            </div>
          </div>
        </section>

        {/* Section Les limites */}
        <section className="mb-12 p-8 bg-gray-900/60 border border-gray-800 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            Un périmètre clair pour une efficacité maximale
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-[#6366F1] font-bold text-lg flex-shrink-0">
                🎯
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                L'audit porte sur{" "}
                <strong className="text-white">
                  une seule application prioritaire
                </strong>
                . Si vous avez cinq idées en tête, on en choisit une ensemble
                lors de l'échange initial. Les autres pourront faire l'objet
                d'audits complémentaires.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#6366F1] font-bold text-lg flex-shrink-0">
                🎯
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                L'audit <strong className="text-white">ne comprend pas</strong>{" "}
                de développement, de mise en place technique ou de formation.
                C'est un diagnostic stratégique et opérationnel, pas une
                prestation de réalisation.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#6366F1] font-bold text-lg flex-shrink-0">
                🎯
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                Le verdict peut être{" "}
                <strong className="text-white">« no-go »</strong>. C'est même
                une des valeurs principales de l'audit : vous économiser un
                projet inutile. Dans ce cas, les 150 € TTC ne sont pas
                déductibles, mais vous repartez avec la certitude de ne pas
                avoir jeté des milliers d'euros par la fenêtre.
              </p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-12 p-8 bg-gray-900/60 border border-gray-800 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-4">Conclusion</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            L'IA n'est pas une baguette magique. Mais appliquée au bon endroit,
            dans la bonne activité, avec les bonnes données, elle peut vous
            faire gagner des heures chaque semaine et transformer votre
            quotidien.
          </p>
          <p className="text-gray-200 text-lg font-semibold italic">
            Pour 150 € TTC, vous n'achetez pas un rapport. Vous achetez une
            décision éclairée, et la tranquillité de savoir si vous devez foncer
            — ou passer votre tour.
          </p>
        </section>

        {/* Appel à l'action final */}
        <div className="text-center bg-gradient-to-r from-[#6366F1]/10 via-gray-900 to-[#00FFB3]/10 p-10 rounded-2xl border border-gray-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Prêt à savoir si l'IA vaut le coup chez vous ?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            En 20 minutes, on identifie ensemble la priorité à auditer et je
            vous confirme que l'audit express est la bonne prochaine étape.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex-shrink-0">
              <ContactCTAButton label="Réserver mon échange gratuit de 20 min" />
            </div>
            <div className="flex-shrink-0">
              <Link
                href="/offres"
                className="inline-flex items-center justify-center px-6 py-3 bg-transparent border-2 border-[#00FFB3] text-[#00FFB3] font-semibold rounded-lg hover:bg-[#00FFB3]/10 transition-colors text-center h-full"
              >
                Voir les autres offres
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

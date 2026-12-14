import type { Metadata } from "next";
import ContactCTAButton from "../../components/ContactCTAButton";

export const metadata: Metadata = {
  title: {
    default:
      "Formation IA à Soissons pour artisans et TPE | Financement FAFCEA & OPCO",
    template: "%s | AlicIA-GPT",
  },
  description:
    "Formation IA à Soissons pour artisans, TPE et dirigeants non salariés. Financement possible via FAFCEA, OPCO ou France Num selon votre statut. Diagnostic gratuit 20 min dans l'Aisne, la Marne, l'Oise et la Seine-et-Marne.",
  keywords: [
    "formation IA artisan",
    "formation FAFCEA",
    "formation OPCO",
    "financement formation IA",
    "formation IA TPE",
    "formation IA micro-entrepreneur",
    "formation IA Soissons",
    "formation IA Aisne",
    "formation IA Oise",
    "formation IA Marne",
    "formation IA Seine-et-Marne",
    "Qualiopi formation IA",
    "France Num IA",
    "formation IA dirigeant TNS",
    "formation IA SAS SASU",
  ],
  authors: [{ name: "Cyril Gourdon" }],
  openGraph: {
    title: "Formation IA à Soissons pour artisans et TPE | FAFCEA & OPCO",
    description:
      "Financement possible de votre formation IA selon votre statut (FAFCEA, OPCO). Diagnostic gratuit à Soissons, Aisne, Oise, Marne et nord 77.",
    type: "website",
    locale: "fr_FR",
    siteName: "AlicIA-GPT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Formation IA à Soissons pour artisans et TPE | FAFCEA & OPCO",
    description:
      "Financement possible de votre formation IA selon votre statut. Diagnostic gratuit 20 min.",
  },
};

const FinancementPage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: "Formation IA pour artisans et TPE — Financement FAFCEA / OPCO",
        description:
          "Formation pratique à l'IA générative pour artisans, TPE et dirigeants non salariés. Financement possible selon le statut (FAFCEA, OPCO).",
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
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "La formation sera-t-elle gratuite ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pas nécessairement. La prise en charge peut être totale ou partielle selon le financeur, ses plafonds et votre situation. Le reste à charge éventuel vous est indiqué avant engagement.",
            },
          },
          {
            "@type": "Question",
            name: "Je suis micro-entrepreneur artisan, puis-je bénéficier du FAFCEA ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "C'est possible si votre activité est artisanale et si vous êtes à jour de votre contribution. Depuis le 1er septembre 2026, une contribution de 85 € ou moins limite toutefois la prise en charge à 600 € par an.",
            },
          },
          {
            "@type": "Question",
            name: "Je suis président de SAS ou SASU, le FAFCEA peut-il me financer ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Non, car vous êtes assimilé salarié. D'autres pistes peuvent exister selon votre situation et celle de vos salariés (OPCO, plan de développement des compétences).",
            },
          },
          {
            "@type": "Question",
            name: "France Num va-t-il payer ma formation ou mon site ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Non. France Num oriente vers des aides et des experts, mais ne verse pas automatiquement une subvention pour une formation ou un site web.",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-[#0A0A0A] text-gray-300 antialiased min-h-screen pt-24 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        {/* Hero */}
        <div className="text-center mb-12">
          <span className="inline-block text-[#00FFB3] font-semibold text-sm uppercase tracking-wider mb-3">
            Financement & Transparence
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            Formation IA à Soissons pour artisans et TPE
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Formez-vous à l'IA utile pour votre métier, avec un financement
            possible selon votre statut.
          </p>
        </div>

        {/* Accroche / Problématique */}
        <div className="mb-16 p-8 bg-gradient-to-b from-gray-900/80 to-gray-900/40 border border-gray-800 rounded-2xl">
          <p className="text-gray-300 leading-relaxed mb-4 text-base">
            Vous passez vos soirées sur les devis, les e-mails et
            l'administratif ? Une formation IA adaptée à votre activité peut
            vous aider à <strong className="text-white">gagner du temps</strong>
            , répondre plus vite à vos clients et mieux organiser votre travail.
          </p>
          <p className="text-gray-300 leading-relaxed mb-6 text-base">
            Selon votre situation, tout ou partie du coût peut être pris en
            charge par le <strong className="text-[#00FFB3]">FAFCEA</strong> ou
            par l'<strong className="text-[#00FFB3]">OPCO</strong> de votre
            entreprise, sous réserve d'éligibilité et d'accord préalable du
            financeur.
          </p>
          <div className="text-center">
            <ContactCTAButton label="Vérifier mon éligibilité — Diagnostic gratuit 20 min" />
          </div>
        </div>

        {/* Quel financement selon votre profil */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
            Quel financement selon votre profil ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#00FFB3]/20 flex items-center justify-center text-[#00FFB3] font-bold mb-4">
                01
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Artisan dirigeant non salarié
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Le <strong className="text-white">FAFCEA</strong> peut financer
                votre formation si votre activité est artisanale et si vous êtes
                à jour de votre contribution à la formation professionnelle. Les
                plafonds dépendent de votre secteur, de votre contribution et du
                type de formation.
              </p>
            </div>
            <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#6366F1]/20 flex items-center justify-center text-[#6366F1] font-bold mb-4">
                02
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Vous voulez former vos salariés
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Votre entreprise peut solliciter son{" "}
                <strong className="text-white">OPCO</strong> dans le cadre du
                plan de développement des compétences. Le niveau de prise en
                charge dépend de votre branche professionnelle et de votre
                effectif.
              </p>
            </div>
            <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#00FFB3]/20 flex items-center justify-center text-[#00FFB3] font-bold mb-4">
                03
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Projet numérique ou IA plus large
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                <strong className="text-white">France Num</strong> ne finance
                pas directement votre formation, mais permet de repérer des
                aides, diagnostics et experts adaptés aux TPE et PME. Nous
                pouvons vous aider à identifier la piste pertinente, sans vous
                promettre une aide qui n'existe pas.
              </p>
            </div>
          </div>
        </section>

        {/* Pourquoi Qualiopi compte */}
        <section className="mb-16 p-8 bg-gray-900/40 border border-[#6366F1]/30 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-4">
            Pourquoi Qualiopi compte
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            <strong className="text-white">Qualiopi</strong> est la
            certification qualité exigée pour accéder à plusieurs financements
            publics ou mutualisés. Lorsqu'un financement FAFCEA ou OPCO est
            mobilisé, la formation est réalisée dans le cadre d'
            <strong className="text-[#00FFB3]">ESSOR</strong>, organisme
            certifié Qualiopi, ou d'un organisme partenaire certifié, selon le
            montage retenu.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Cela signifie un programme clair, des objectifs définis, un suivi de
            la participation et une évaluation des acquis.
          </p>
        </section>

        {/* Ce qui peut / ne peut pas être financé */}
        <section className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-gray-900/50 border border-[#00FFB3]/30 rounded-xl">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="text-[#00FFB3]">✓</span> Ce qui peut être financé
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-[#00FFB3] font-bold">•</span> Utiliser
                l'IA pour préparer des devis et des réponses clients
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00FFB3] font-bold">•</span> Gagner du
                temps sur les e-mails, comptes rendus et tâches administratives
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00FFB3] font-bold">•</span> Créer des
                contenus pour présenter son activité
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00FFB3] font-bold">•</span> Organiser
                ses idées, ses rendez-vous et ses documents
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00FFB3] font-bold">•</span> Utiliser les
                outils IA en gardant le contrôle sur les informations de
                l'entreprise
              </li>
            </ul>
          </div>
          <div className="p-6 bg-gray-900/50 border border-red-500/30 rounded-xl">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="text-red-400">✕</span> Ce qui n'est pas
              finançable
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-red-400 font-bold">•</span> La création de
                votre site web
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 font-bold">•</span>
                L'automatisation réalisée à votre place
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 font-bold">•</span> Un abonnement
                ou des licences logicielles
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 font-bold">•</span> Une prestation
                de conseil pure
              </li>
            </ul>
            <p className="text-xs text-gray-400 italic mt-4 leading-relaxed">
              Ces prestations peuvent être proposées séparément, mais elles ne
              doivent pas être présentées comme finançables par ces dispositifs.
            </p>
          </div>
        </section>

        {/* Déroulé de la demande */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
            Comment se déroule la demande ?
          </h2>
          <div className="space-y-4">
            {[
              "Nous échangeons 20 minutes sur votre activité et votre besoin.",
              "Nous identifions votre statut et le financeur éventuel.",
              "Nous vérifions les conditions et le reste à charge possible.",
              "Le dossier est déposé avant le début de la formation.",
              "La formation démarre après validation du montage et, lorsque c'est nécessaire, accord du financeur.",
            ].map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 bg-gray-900/50 border border-gray-800 rounded-xl"
              >
                <div className="w-8 h-8 rounded-lg bg-[#6366F1]/20 flex items-center justify-center text-[#6366F1] font-bold text-sm flex-shrink-0">
                  {i + 1}
                </div>
                <p className="text-gray-300 leading-relaxed pt-1">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
            Questions fréquentes
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "La formation sera-t-elle gratuite ?",
                a: "Pas nécessairement. La prise en charge peut être totale ou partielle selon le financeur, ses plafonds et votre situation. Le reste à charge éventuel vous est indiqué avant engagement.",
              },
              {
                q: "Je suis micro-entrepreneur artisan, puis-je bénéficier du FAFCEA ?",
                a: "C'est possible si votre activité est artisanale et si vous êtes à jour de votre contribution. Depuis le 1er septembre 2026, une contribution de 85 € ou moins limite toutefois la prise en charge à 600 € par an.",
              },
              {
                q: "Je suis président de SAS ou SASU, le FAFCEA peut-il me financer ?",
                a: "Non, car vous êtes assimilé salarié. D'autres pistes peuvent exister selon votre situation et celle de vos salariés.",
              },
              {
                q: "France Num va-t-il payer ma formation ou mon site ?",
                a: "Non. France Num oriente vers des aides et des experts, mais ne verse pas automatiquement une subvention pour une formation ou un site web.",
              },
            ].map((item, i) => (
              <details
                key={i}
                className="group p-5 bg-gray-900/50 border border-gray-800 rounded-xl open:border-[#6366F1]/50 transition-colors"
              >
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h3 className="text-base font-semibold text-white pr-4">
                    {item.q}
                  </h3>
                  <span className="text-[#00FFB3] text-xl group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="text-sm text-gray-400 leading-relaxed mt-3">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA final */}
        <div className="text-center bg-gradient-to-r from-[#6366F1]/10 via-gray-900 to-[#00FFB3]/10 p-10 rounded-2xl border border-gray-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Vous ne savez pas à quel financement vous avez droit ?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Commencez par un diagnostic gratuit de 20 minutes. Nous regarderons
            votre statut, votre besoin et la piste la plus réaliste, sans
            engagement.
          </p>
          <div className="inline-block">
            <ContactCTAButton label="Réserver mon diagnostic gratuit" />
          </div>
        </div>
      </main>
    </div>
  );
};

export default FinancementPage;

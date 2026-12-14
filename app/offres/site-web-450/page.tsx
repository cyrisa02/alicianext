import type { Metadata } from "next";
import Link from "next/link";
import ContactCTAButton from "../../../components/ContactCTAButton";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  // Le template "%s | AlicIA-GPT" du layout est appliqué à ce titre :
  // ne pas remettre "| AlicIA-GPT" ici, sinon il apparaît deux fois.
  title: {
    default: "Site Web Vitrine 450 € TTC à Soissons",
    template: "%s | AlicIA-GPT",
  },
  description:
    "Site vitrine pour artisans et TPE à Soissons, livré en 7 jours pour 450 € TTC. Hébergement 1ʳᵉ année inclus, conforme RGPD.",
  alternates: {
    canonical: "/offres/site-web-450",
  },
  authors: [{ name: "Cyril Gourdon" }],
  openGraph: {
    title: "Site Web Vitrine 450 € TTC à Soissons | AlicIA-GPT",
    description:
      "Votre site web pro, rapide et optimisé pour les recommandations locales, livré en 7 jours pour 450 €. Hébergement 1ʳᵉ année inclus.",
    url: "https://www.alicia-gpt.com/offres/site-web-450",
    type: "website",
    locale: "fr_FR",
    siteName: "AlicIA-GPT",
    images: [
      {
        url: "/images/site-web-450.jpg",
        alt: "Site web vitrine moderne sur mobile et ordinateur pour artisan local",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Site Web Vitrine 450 € TTC à Soissons | AlicIA-GPT",
    description:
      "Un site web pro, rapide et optimisé pour les recommandations locales, pour 450 €. Livré en 7 jours.",
    images: ["/images/site-web-450.jpg"],
  },
};

const faqItems = [
  {
    question: "Que comprend exactement l'offre site web vitrine à 450 € TTC ?",
    answer:
      "Le forfait de 450 € TTC (soit 375 € HT) comprend la création du site vitrine sur-mesure, l'optimisation de base pour le référencement local et les moteurs IA, la conformité RGPD, ainsi que l'hébergement et le nom de domaine offerts la 1ʳᵉ année.",
  },
  {
    question: "Quel est le délai de livraison du site ?",
    answer:
      "Le site est livré en 7 jours à compter de la réception de vos éléments (textes, photos) ou après un brief téléphonique de 15 minutes au cours duquel nous rédigeons les contenus pour vous.",
  },
  {
    question: "À qui appartient le nom de domaine ?",
    answer:
      "Le nom de domaine (par exemple votre-entreprise.fr) est enregistré à votre nom. Vous en restez le propriétaire légal.",
  },
  {
    question: "Que se passe-t-il après la première année ?",
    answer:
      "Dès la 2ᵉ année, un Pack Sérénité optionnel à 25 € TTC/mois couvre l'hébergement, le nom de domaine, le certificat SSL, les sauvegardes, les mises à jour et 1 heure de modifications.",
  },
  {
    question: "Dans quelles zones géographiques intervenez-vous ?",
    answer:
      "Nous accompagnons les artisans, commerçants et TPE notamment à Soissons, Laon, Reims, Compiègne et Meaux, ainsi que dans l'Aisne, l'Oise, la Marne et la Seine-et-Marne.",
  },
];

// Passage à un schéma "Service" plus cohérent qu'un "SoftwareApplication" pour une prestation
const serviceData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Création de Site Web Vitrine",
  description:
    "Site web vitrine clé en main pour artisans et commerçants. Design moderne, optimisé pour le référencement local et les recommandations par assistants IA, conforme RGPD. Délai de 7 jours après réception des éléments.",
  serviceType: "Création de site web",
  url: "https://www.alicia-gpt.com/offres/site-web-450",
  provider: {
    "@type": "ProfessionalService",
    "@id": "https://www.alicia-gpt.com/#organization",
    name: "AlicIA-GPT",
    url: "https://www.alicia-gpt.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "20 avenue Jean Rostand",
      addressLocality: "Beauvais",
      postalCode: "60000",
      addressCountry: "FR",
    },
  },
  areaServed: [
    { "@type": "City", name: "Soissons" },
    { "@type": "City", name: "Laon" },
    { "@type": "City", name: "Reims" },
    { "@type": "City", name: "Compiègne" },
    { "@type": "City", name: "Meaux" },
    { "@type": "AdministrativeArea", name: "Aisne" },
    { "@type": "AdministrativeArea", name: "Oise" },
    { "@type": "AdministrativeArea", name: "Marne" },
    { "@type": "AdministrativeArea", name: "Seine-et-Marne" },
  ],
  offers: {
    "@type": "Offer",
    price: "450",
    priceCurrency: "EUR",
    // ✅ Ajout crucial pour lever l'ambiguïté HT/TTC
    priceSpecification: {
      "@type": "PriceSpecification",
      price: "450",
      priceCurrency: "EUR",
      valueAddedTaxIncluded: true, // Indique explicitement que les 450 € sont TTC
    },
    description:
      "450 € TTC (soit 375 € HT). Inclut la création du site et la 1ʳᵉ année d'hébergement. Nom de domaine offert la 1ʳᵉ année. Pack de maintenance optionnel à 25 € TTC/mois dès l'année 2.",
    availability: "https://schema.org/InStock",
  },
};

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function SiteWeb450Page() {
  return (
    <div className="bg-[#0A0A0A] text-gray-300 antialiased min-h-screen pt-24 pb-16">
      <JsonLd data={serviceData} />
      <JsonLd data={faqData} />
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
            {/* "Offres" n'est pas une page : pas de lien, sinon 404 */}
            <li className="text-gray-500">Offres</li>
            <li>›</li>
            <li className="text-gray-300">Site Web 450 €</li>
          </ol>
        </nav>

        {/* En-tête de page */}
        <div className="text-center mb-12">
          <span className="inline-block text-[#6366F1] font-semibold text-sm uppercase tracking-wider mb-3">
            🚀 Offre d'appel • Prix unique
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            Votre site web pro, livré en 7 jours* pour 450 € TTC
          </h1>
          <p className="text-sm text-gray-400 mb-4 italic">
            *Le délai de 7 jours démarre dès réception de vos éléments (photos,
            textes) ou après un brief de 15 min au téléphone où je rédige tout
            pour vous.
          </p>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Fini les sites qui datent de 2012, qui rament sur mobile et qui ne
            vous apportent aucun client. On vous construit une vitrine moderne,
            optimisée pour être trouvée et recommandée localement, et conforme
            RGPD. Prix unique. Sans usine à gaz.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Mis à jour le 25 novembre 2026 • Par Cyril Gourdon
          </p>
        </div>

        {/* Image hero */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl border border-gray-800 relative">
          <img
            src="/images/site-web-450.jpg"
            alt="Site web vitrine moderne sur mobile et ordinateur pour artisan local"
            className="w-full h-auto object-cover max-h-[450px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"></div>
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block bg-[#6366F1] text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
              Création + Hébergement 1ʳᵉ année inclus
            </span>
          </div>
        </div>

        {/* Accroche narrative */}
        <div className="mb-12 p-8 bg-gray-900/60 border border-gray-800 rounded-2xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#6366F1] to-[#00FFB3]"></div>
          <p className="text-gray-200 text-lg leading-relaxed mb-4">
            Soyons honnêtes. Quand un client cherche un plombier, un électricien
            ou un restaurant dans votre ville, la première chose qu'il fait,
            c'est taper sur Google ou demander à son assistant vocal.
          </p>
          <p className="text-gray-200 text-lg leading-relaxed mb-4">
            Si votre site ne s'affiche pas, s'il est illisible sur son
            téléphone, ou s'il met 10 secondes à charger, il appelle le
            concurrent. Point.
          </p>
          <p className="text-gray-200 text-lg leading-relaxed font-semibold">
            J'ai créé cette offre à 450 € pour que vous ayez enfin une vitrine
            digitale qui travaille pour vous, sans y laisser votre chemise.
          </p>
        </div>

        {/* Section Le résultat */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Le résultat ?</h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            En 7 jours, vous avez un site web qui a l'air d'avoir coûté 3000 €,
            mais parfaitement adapté à la réalité et au budget d'un artisan ou
            d'un commerçant local.
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "Un design moderne et épuré, qui inspire immédiatement confiance",
              "Un affichage parfait sur mobile (là où 80% de vos clients vous cherchent)",
              "Une structure optimisée pour être recommandé quand un client demande à une IA : 'quel artisan appeler à Soissons ?'",
              "Des boutons d'appel et de contact placés stratégiquement pour convertir les visiteurs en appels",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-[#00FFB3] font-bold text-lg">✓</span>
                <span className="text-gray-200">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section Ce que comprend l'offre */}
        <section className="mb-12 p-8 bg-gradient-to-b from-gray-900/80 to-gray-900/40 border border-gray-800 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            Ce que comprend le forfait 450 € TTC
          </h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#6366F1]/20 flex items-center justify-center text-[#6366F1] font-bold flex-shrink-0">
                01
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Design & Développement sur-mesure
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Pas de template lourd qui ralentit tout. On code votre site
                  pour qu'il soit ultra-rapide et qu'il reflète votre image de
                  marque.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#6366F1]/20 flex items-center justify-center text-[#6366F1] font-bold flex-shrink-0">
                02
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Visibilité Locale & Recommandation IA
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Nous intégrons les balises techniques nécessaires pour que
                  Google comprenne où vous êtes et ce que vous faites. Votre
                  site est structuré pour être compris et cité par les
                  assistants IA, sans que vous ayez à gérer le jargon technique
                  (Schema.org, balises, etc.).
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#6366F1]/20 flex items-center justify-center text-[#6366F1] font-bold flex-shrink-0">
                03
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Conformité RGPD & Souveraineté
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Pas de cookies invasifs qui font fuir les clients et vous
                  exposent. Vos données et celles de vos prospects restent sous
                  votre contrôle.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#6366F1]/20 flex items-center justify-center text-[#6366F1] font-bold flex-shrink-0">
                04
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Zéro compétence technique requise
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Vous ne touchez à rien. Un brief de 15 minutes au téléphone
                  suffit : je rédige vos textes et intègre vos photos. Pour les
                  futures modifications, un simple message suffit, je m'en
                  occupe.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section Le point de départ idéal */}
        <section className="mb-12 p-8 bg-gradient-to-b from-[#00FFB3]/5 to-gray-900/40 border border-[#00FFB3]/30 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            Pourquoi c'est le point de départ idéal ?
          </h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            Le site web à 450 € TTC n'est pas une fin en soi. C'est votre{" "}
            <strong className="text-white">fondation digitale</strong>. Une fois
            cette base solide en place, on peut brancher des moteurs de
            croissance :
          </p>
          <div className="space-y-4">
            {[
              {
                titre: "Pack Sérénité (25 € TTC/mois)",
                desc: "On héberge, on sécurise, on sauvegarde, on met à jour, et on modifie vos contenus. Vous ne pensez plus à rien.",
                href: "/sites-web-seo-local",
              },
              {
                titre: "Forfait Visibilité Locale (96 € TTC/mois)",
                desc: "On gère vos avis Google, on publie vos actualités, et on optimise votre présence pour que vous restiez le premier choix dans votre ville.",
                href: "/sites-web-seo-local",
              },
              {
                titre: "DevisFlow IA",
                desc: "On intègre votre outil de devis automatique directement sur votre nouveau site pour capter les prospects 24h/24.",
                href: "/outils/devisflow-ia",
              },
              {
                titre: "FactureScan IA",
                desc: "On connecte votre back-office pour automatiser votre comptabilité dès que le chantier est signé.",
                href: "/outils/facture-ia",
              },
            ].map((moteur, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-[#00FFB3] font-bold text-lg flex-shrink-0">
                  ➡️
                </span>
                <div>
                  <Link
                    href={moteur.href}
                    className="text-white font-semibold hover:text-[#00FFB3] transition-colors"
                  >
                    {moteur.titre}
                  </Link>{" "}
                  : <span className="text-gray-300 text-sm">{moteur.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section Transparence tarifaire */}
        <section className="mb-12 p-8 bg-gray-900/60 border border-gray-800 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-2">
            Transparence tarifaire totale
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            Ce qui est inclus, et ce qui ne l'est pas. Aucune mauvaise surprise.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 bg-gray-900/50 border border-gray-800 rounded-xl">
              <span className="text-[#00FFB3] font-bold text-lg flex-shrink-0">
                ✓
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-white">
                  450 € TTC = Création du site + Hébergement et nom de domaine
                  offerts la 1ʳᵉ année.
                </strong>{" "}
                Votre site est en ligne, sécurisé (SSL), sans frais
                supplémentaires la première année.
              </p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gray-900/50 border border-gray-800 rounded-xl">
              <span className="text-[#6366F1] font-bold text-lg flex-shrink-0">
                •
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-white">Le nom de domaine</strong> (ex.
                votre-entreprise.fr) est enregistré{" "}
                <strong className="text-white">à votre nom</strong>. Vous en
                êtes le propriétaire légal, quoi qu'il arrive.
              </p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gray-900/50 border border-gray-800 rounded-xl">
              <span className="text-[#6366F1] font-bold text-lg flex-shrink-0">
                •
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-white">
                  À partir de l'année 2, le Pack Sérénité (25 € TTC/mois)
                </strong>{" "}
                couvre hébergement, domaine, SSL, sauvegardes, mises à jour et 1
                heure de modifications. C'est optionnel, mais c'est ce qui garde
                votre site vivant et sécurisé sans que vous leviez le petit
                doigt.
              </p>
            </div>
          </div>
        </section>

        {/* Section Les limites (cadrage) */}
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
                Ce n'est{" "}
                <strong className="text-white">pas un site e-commerce</strong>{" "}
                complexe avec 5000 produits. Ici, on fait de la vitrine pure,
                rapide et conçue pour convertir les visiteurs en appels
                téléphoniques.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#6366F1] font-bold text-lg flex-shrink-0">
                🎯
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                Le prix de <strong className="text-white">450 € TTC</strong> est
                possible grâce à une méthode de travail éprouvée et des outils
                optimisés. La rapidité d'exécution vient de notre expertise, pas
                d'un travail au rabais.
              </p>
            </div>
          </div>
        </section>

        {/* Section FAQ */}
        <section className="mb-12 p-8 bg-gray-900/60 border border-gray-800 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            Questions fréquentes
          </h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div
                key={i}
                className="p-4 bg-gray-900/50 border border-gray-800 rounded-xl"
              >
                <h3 className="text-base font-semibold text-white mb-2">
                  {item.question}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-12 p-8 bg-gray-900/60 border border-gray-800 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-4">Conclusion</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Avoir un site web en 2026, ce n'est plus un luxe, c'est votre carte
            de visite numérique. Si elle est froissée, les clients ne rentrent
            pas.
          </p>
          <p className="text-gray-200 text-lg font-semibold italic">
            Pour 450 € TTC, vous n'achetez pas juste un site. Vous achetez la
            tranquillité d'esprit et la première brique de votre automatisation.
          </p>
        </section>

        {/* Appel à l'action final */}
        <div className="text-center bg-gradient-to-r from-[#6366F1]/10 via-gray-900 to-[#00FFB3]/10 p-10 rounded-2xl border border-gray-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Prêt à lancer votre nouvelle vitrine digitale ?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            En 20 minutes, on fait le point sur votre visibilité actuelle et je
            vous montre concrètement à quoi pourrait ressembler votre futur
            site.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex-shrink-0">
              <ContactCTAButton label="Réserver mon échange gratuit de 20 min" />
            </div>
            <div className="flex-shrink-0">
              <Link
                href="/offres/audit-express-ia"
                className="inline-flex items-center justify-center px-6 py-3 bg-transparent border-2 border-[#00FFB3] text-[#00FFB3] font-semibold rounded-lg hover:bg-[#00FFB3]/10 transition-colors text-center h-full"
              >
                Voir l'audit express IA
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

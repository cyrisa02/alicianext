// Page locale AlicIA-GPT — Château-Thierry
// Emplacement prévu : app/consultant-ia-chateau-thierry/page.tsx
// Si le fichier est placé à un autre niveau de l'arborescence, ajuster le chemin
// d'import de ContactCTAButton ci-dessous.
import type { Metadata } from "next";
import ContactCTAButton from "../../components/ContactCTAButton";

const pageUrl = "https://www.alicia-gpt.com/consultant-ia-chateau-thierry";

export const metadata: Metadata = {
  title: {
    absolute: "Consultant IA & Sites Web à Château-Thierry | AlicIA-GPT",
  },
  description:
    "Artisans et TPE de Château-Thierry : automatisez devis, relances et factures, créez votre site web pro en 7 jours pour 450 € TTC et gagnez du temps avec un consultant IA de l’Aisne.",
  keywords: [
    "consultant IA Château-Thierry",
    "automatisation IA Château-Thierry",
    "agence IA Château-Thierry",
    "création site web Château-Thierry",
    "site vitrine artisan Château-Thierry",
    "SEO local Château-Thierry",
    "formation IA Château-Thierry",
    "consultant IA Aisne",
  ],
  authors: [{ name: "Cyril Gourdon" }],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Consultant IA & Sites Web à Château-Thierry | AlicIA-GPT",
    description:
      "Devis plus rapides, relances suivies, factures classées et visibilité locale : un accompagnement IA concret pour les artisans et TPE du sud de l’Aisne.",
    url: pageUrl,
    type: "website",
    locale: "fr_FR",
    siteName: "AlicIA-GPT",
    images: [
      {
        url: "https://www.alicia-gpt.com/images/devis2.jpg",
        alt: "Consultant IA accompagnant un artisan de Château-Thierry sur ses devis et son administratif",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Consultant IA & Sites Web à Château-Thierry | AlicIA-GPT",
    description:
      "Automatisation des devis, relances et factures, site web pro en 7 jours pour 450 € TTC et diagnostic IA gratuit pour les TPE de Château-Thierry.",
    images: ["https://www.alicia-gpt.com/images/devis2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const services = [
  {
    title: "Automatiser vos devis et relances",
    text: "Vous rentrez d’une visite à Château-Thierry ou dans le sud de l’Aisne avec des notes, des mesures et des photos. Nous transformons ces informations en brouillon de devis structuré, à partir de votre grille de prix. Vous validez les quantités, les prix et les conditions, puis les relances sont préparées à échéance.",
    result:
      "Objectif : envoyer plus vite, sans laisser l’IA inventer vos prix.",
    href: "/administration",
    label: "Voir l’automatisation administrative",
  },
  {
    title: "Classer factures et pièces comptables",
    text: "Factures fournisseurs en PDF, tickets photographiés, justificatifs reçus par e-mail : l’IA peut extraire les informations utiles, proposer un classement et préparer la transmission à votre comptable. Les montants et doublons restent contrôlés.",
    result: "Objectif : ne plus reconstituer le mois entier au dernier moment.",
    href: "/comptabilite",
    label: "Voir l’aide IA pour la comptabilité",
  },
  {
    title: "Créer votre site web pro à Château-Thierry pour 450 € TTC",
    text: "Artisan, commerce, restaurant, hébergement, vigneron ou prestataire de la vallée de la Marne : fini le site qui date, rame sur mobile et n’apporte aucun client. Nous créons une vitrine moderne, claire et optimisée pour être trouvée et recommandée localement, sur Google comme dans les réponses des IA.",
    result:
      "Offre d’appel à prix unique : site livré en 7 jours* pour 450 € TTC, domaine, hébergement de la première année et SSL inclus.",
    href: "/offres/site-web-450",
    label: "Découvrir le site vitrine à 450 € TTC",
  },
  {
    title: "Former vos équipes à des usages concrets",
    text: "Pas de théorie déconnectée du métier : réponses aux e-mails, comptes rendus, recherche dans vos documents, préparation de contenus et règles de confidentialité. La formation part de vos outils et de vos cas réels.",
    result:
      "Objectif : que l’équipe gagne du temps sans prendre de risque avec les données clients.",
    href: "/formations",
    label: "Voir les formations IA",
  },
];

const profiles = [
  {
    title: "Artisans du bâtiment et des services",
    text: "Plombiers, électriciens, couvreurs, maçons, menuisiers, paysagistes ou dépanneurs du sud de l’Aisne : le premier gisement est souvent le devis du soir et la relance oubliée. Nous commençons par capturer l’information sur le chantier et produire un brouillon le jour même.",
  },
  {
    title: "Vignerons et producteurs de la vallée de la Marne",
    text: "Demandes de dégustation, commandes, expéditions, fiches produits et réponses aux visiteurs : l’IA peut préparer les messages et retrouver les informations utiles, sans remplacer votre connaissance du vin ni votre relation client.",
  },
  {
    title: "Restaurants, hébergements et commerces",
    text: "Entre clientèle locale, visiteurs de passage et week-ends depuis l’Île-de-France, votre site et votre fiche Google doivent répondre vite : horaires, carte, disponibilités, itinéraire et contact. L’IA aide aussi à traiter les demandes récurrentes et les avis.",
  },
  {
    title: "Cabinets, services et petites équipes",
    text: "Comptes rendus, recherche dans les dossiers, réponses types et classement documentaire peuvent absorber une grande partie de la semaine. L’IA prépare et retrouve ; le professionnel garde la décision et la relation client.",
  },
];

const steps = [
  {
    title: "1. Diagnostic gratuit de 20 minutes",
    text: "Nous identifions la tâche qui vous coûte le plus de temps ou qui bloque vos ventes : devis, relances, factures, rendez-vous, visibilité locale ou réponses clients.",
  },
  {
    title: "2. Audit et priorités",
    text: "Nous regardons vos outils actuels, vos modèles, votre grille de prix et vos données. Vous repartez avec un ordre de priorité, pas avec une liste d’outils à acheter.",
  },
  {
    title: "3. Mise en place d’un premier flux",
    text: "Nous automatisons un cas réel, avec validation humaine sur les prix, les envois et les engagements. Le système est testé sur votre activité avant d’être étendu.",
  },
  {
    title: "4. Mesure et ajustement",
    text: "Nous comparons le temps avant et après, le délai d’envoi des devis et les relances effectuées. Si le gain n’est pas clair, on corrige avant d’ajouter autre chose.",
  },
];

const localAreas = [
  "Château-Thierry",
  "Essômes-sur-Marne",
  "Brasles",
  "Étampes-sur-Marne",
  "Nogent-l’Artaud",
  "Charly-sur-Marne",
  "Jaulgonne",
  "Condé-en-Brie",
  "Fère-en-Tardenois",
  "Neuilly-Saint-Front",
];

const faqs = [
  {
    question: "Êtes-vous basé à Château-Thierry ?",
    answer:
      "Non, et nous préférons le dire clairement : AlicIA-GPT intervient depuis Soissons, dans l’Aisne. Nous nous déplaçons à Château-Thierry et dans le sud de l’Aisne pour les diagnostics, audits, formations et mises en place qui le justifient, et nous travaillons aussi en visio.",
  },
  {
    question: "Quels services proposez-vous aux artisans de Château-Thierry ?",
    answer:
      "Principalement l’automatisation des devis et relances, le classement des factures, la création de sites vitrines, le référencement local et la formation IA. Le point de départ dépend de votre perte de temps la plus importante.",
  },
  {
    question: "Combien coûte un site vitrine à Château-Thierry ?",
    answer:
      "Notre offre d’appel est un site web pro à prix unique de 450 € TTC, livré en 7 jours dès réception de vos éléments ou après un brief téléphonique de 15 minutes. Le domaine, l’hébergement de la première année et le SSL sont inclus. Le forfait Visibilité Locale, à 96 € TTC par mois, permet ensuite de travailler durablement votre présence locale.",
  },
  {
    question: "L’IA peut-elle préparer mes devis sans inventer les prix ?",
    answer:
      "Oui, si elle est reliée à votre grille tarifaire, à vos modèles et à vos règles. Elle prépare le brouillon à partir de vos notes ; vous validez les quantités, les prix, la TVA, les délais et les conditions avant l’envoi.",
  },
  {
    question: "Mes données clients restent-elles dans mon entreprise ?",
    answer:
      "Selon le besoin, nous pouvons privilégier un déploiement local pour limiter les transferts de documents sensibles. Cela ne suffit pas à garantir à lui seul la conformité : il faut aussi encadrer les accès, les sauvegardes, la conservation et les outils utilisés.",
  },
  {
    question: "Faut-il changer de logiciel de devis ou de facturation ?",
    answer:
      "Pas nécessairement. Nous commençons par regarder ce que votre logiciel sait déjà faire et comment éviter les ressaisies. Un changement d’outil n’est proposé que s’il bloque réellement le processus.",
  },
  {
    question: "Une formation IA peut-elle être financée ?",
    answer:
      "Cela dépend de votre statut. Le FAFCEA concerne notamment les chefs d’entreprise artisanale non salariés, tandis qu’un OPCO peut financer la formation des salariés. La prise en charge dépend de l’éligibilité, des plafonds et de l’accord préalable du financeur.",
  },
  {
    question: "Intervenez-vous uniquement à Château-Thierry ?",
    answer:
      "Nous intervenons à Château-Thierry et dans le sud de l’Aisne, notamment Essômes-sur-Marne, Brasles, Étampes-sur-Marne, Nogent-l’Artaud, Charly-sur-Marne, Jaulgonne, Condé-en-Brie, Fère-en-Tardenois et Neuilly-Saint-Front. Nous travaillons aussi depuis Soissons dans l’Aisne, l’Oise, la Marne et le nord de la Seine-et-Marne, ainsi qu’en visio partout en France.",
  },
];

const ConsultantIaChateauThierryPage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Consultant IA & Sites Web à Château-Thierry | AlicIA-GPT",
        description:
          "Accompagnement IA, automatisation administrative, création de site web et formation pour les artisans et TPE de Château-Thierry et du sud de l’Aisne.",
        url: pageUrl,
        inLanguage: "fr-FR",
        isPartOf: {
          "@type": "WebSite",
          name: "AlicIA-GPT",
          url: "https://www.alicia-gpt.com/",
        },
      },
      {
        "@type": "Service",
        name: "Consultant IA et sites web à Château-Thierry",
        serviceType: [
          "Automatisation administrative",
          "Automatisation des devis",
          "Création de site web",
          "Référencement local",
          "Formation intelligence artificielle",
        ],
        provider: {
          "@type": "Organization",
          name: "AlicIA-GPT",
          founder: {
            "@type": "Person",
            name: "Cyril Gourdon",
          },
        },
        areaServed: [
          {
            "@type": "City",
            name: "Château-Thierry",
          },
          {
            "@type": "AdministrativeArea",
            name: "Sud de l’Aisne",
          },
          {
            "@type": "AdministrativeArea",
            name: "Aisne",
          },
        ],
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Artisans, commerçants, professions libérales et TPE",
        },
        url: pageUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Accueil",
            item: "https://www.alicia-gpt.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Agence IA dans l’Aisne",
            item: "https://www.alicia-gpt.com/agence-ia-aisne",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Consultant IA à Château-Thierry",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-16 pt-24 text-gray-300 antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Fil d’Ariane" className="mb-8 text-sm text-gray-500">
          <a href="/" className="transition-colors hover:text-[#00FFB3]">
            Accueil
          </a>
          <span className="mx-2">/</span>
          <a
            href="/agence-ia-aisne"
            className="transition-colors hover:text-[#00FFB3]"
          >
            Agence IA dans l’Aisne
          </a>
          <span className="mx-2">/</span>
          <span className="text-gray-300">Château-Thierry</span>
        </nav>

        <header className="mb-14 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-[#00FFB3]">
            Artisans, commerçants et TPE du sud de l’Aisne
          </span>
          <h1 className="mx-auto mb-6 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Consultant IA &amp; sites web à Château-Thierry
          </h1>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-400">
            Devis envoyés plus vite, relances suivies, factures classées et site
            qui amène des demandes : nous aidons les entreprises de
            Château-Thierry à récupérer du temps sans perdre le contrôle de
            leurs prix ni de leurs données.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ContactCTAButton label="Réserver mon diagnostic IA gratuit (20 min)" />
            <a
              href="/offres/site-web-450"
              className="inline-flex items-center justify-center rounded-full border border-gray-700 px-6 py-3 font-semibold text-white transition-colors hover:border-[#00FFB3] hover:text-[#00FFB3]"
            >
              Site web pro en 7 jours* — 450 € TTC
            </a>
          </div>
          <p className="mt-5 text-sm text-gray-500">
            Interventions à Château-Thierry et dans le sud de l’Aisne depuis
            Soissons · Visio partout en France
          </p>
        </header>

        <section className="mb-16 grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-[#00FFB3]/30 bg-[#00FFB3]/5 p-6">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#00FFB3]">
              Temps récupéré
            </p>
            <h2 className="mb-3 text-2xl font-bold text-white">
              Moins d’administratif le soir
            </h2>
            <p className="leading-relaxed">
              Nous commençons par la tâche qui vous coûte le plus : devis,
              relances, factures, e-mails ou rendez-vous.
            </p>
          </article>
          <article className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#00FFB3]">
              Marge protégée
            </p>
            <h2 className="mb-3 text-2xl font-bold text-white">
              Vos prix, pas ceux de l’IA
            </h2>
            <p className="leading-relaxed">
              Les brouillons reprennent votre grille tarifaire et vos modèles.
              Vous validez avant chaque envoi engageant.
            </p>
          </article>
          <article className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#00FFB3]">
              Visibilité locale
            </p>
            <h2 className="mb-3 text-2xl font-bold text-white">
              Être trouvé à Château-Thierry
            </h2>
            <p className="leading-relaxed">
              Site clair, fiche Google cohérente, pages services et contenus
              utiles pour Google comme pour les réponses des IA.
            </p>
          </article>
        </section>

        <section className="mb-16 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-5 leading-relaxed">
            <h2 className="text-3xl font-bold text-white">
              Un accompagnement IA pensé pour la réalité de Château-Thierry
            </h2>
            <p>
              Château-Thierry est la ville-centre du sud de l’Aisne, dans la
              vallée de la Marne, entre Soissons, Reims et l’Île-de-France.
              Commerces, artisans, cabinets, restaurants, hébergements et
              vignerons y travaillent à la fois pour une clientèle locale et
              pour des visiteurs de passage, notamment le week-end.
            </p>
            <p>
              Pour une petite entreprise, le problème n’est pas de manquer
              d’outils. C’est de répondre aux demandes, envoyer les devis, gérer
              les réservations, relancer, facturer et rester visible tout en
              continuant à produire. Nous partons donc de vos flux réels : votre
              boîte mail, vos modèles, votre logiciel de facturation et votre
              façon de travailler sur le terrain.
            </p>
            <p>
              Nous ne prétendons pas avoir un bureau à Château-Thierry.
              AlicIA-GPT intervient depuis Soissons, se déplace dans le sud de
              l’Aisne lorsque c’est utile et travaille en visio pour le suivi.
              Cette proximité dans l’Aisne permet de comprendre le tissu local
              sans vous vendre une solution générique pensée pour une grande
              entreprise parisienne.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-gray-800 shadow-2xl">
            <img
              src="/images/devis2.jpg"
              alt="Préparation d’un devis pour un artisan de Château-Thierry avec l’aide de l’IA"
              className="h-full min-h-[320px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
            <p className="absolute bottom-5 left-6 right-6 font-medium italic text-white">
              « L’objectif n’est pas d’ajouter un outil. C’est de supprimer des
              heures de tâches répétitives, une par une. »
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-6 text-3xl font-bold text-white">
            Ce que nous pouvons mettre en place à Château-Thierry
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.title}
                className="flex flex-col rounded-2xl border border-gray-800 bg-gray-900/40 p-7"
              >
                <h3 className="mb-3 text-2xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="mb-4 leading-relaxed">{service.text}</p>
                <p className="mb-6 font-medium text-[#00FFB3]">
                  {service.result}
                </p>
                <a
                  href={service.href}
                  className="mt-auto font-semibold text-white transition-colors hover:text-[#00FFB3]"
                >
                  {service.label} →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          id="site-web-450-chateau-thierry"
          className="mb-16 scroll-mt-28 overflow-hidden rounded-3xl border border-[#6366F1]/50 bg-gradient-to-br from-[#6366F1]/20 via-gray-900 to-[#00FFB3]/10 p-7 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-wider text-[#00FFB3]">
                Offre d’appel · Prix unique
              </p>
              <h2 className="mb-5 text-3xl font-extrabold text-white sm:text-4xl">
                Votre site web pro à Château-Thierry, livré en 7 jours* pour 450
                € TTC
              </h2>
              <p className="mb-5 leading-relaxed">
                Fini les sites qui datent de 2012, qui rament sur mobile et qui
                ne vous apportent aucun client. Nous construisons une vitrine
                moderne, pensée pour expliquer vos services, rassurer vos
                visiteurs et transformer une recherche locale en appel ou en
                demande de devis.
              </p>
              <p className="mb-7 leading-relaxed">
                Votre site est optimisé pour être trouvé et recommandé
                localement, sur Google comme dans les réponses des IA, et conçu
                pour respecter le RGPD. Prix unique, sans usine à gaz.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="/offres/site-web-450"
                  className="inline-flex items-center justify-center rounded-full bg-[#6366F1] px-6 py-3 font-bold text-white transition-opacity hover:opacity-90"
                >
                  Voir l’offre Site Web 450 €
                </a>
                <ContactCTAButton label="En parler 20 minutes gratuitement" />
              </div>
            </div>

            <div className="rounded-2xl border border-gray-700 bg-black/30 p-6">
              <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-gray-400">
                Site vitrine local clé en main
              </p>
              <p className="mb-5 text-5xl font-extrabold text-white">
                450 € <span className="text-xl text-gray-300">TTC</span>
              </p>
              <ul className="space-y-3 leading-relaxed">
                <li>
                  <span className="mr-2 font-bold text-[#00FFB3]">✓</span>
                  Livraison en 7 jours*
                </li>
                <li>
                  <span className="mr-2 font-bold text-[#00FFB3]">✓</span>
                  Domaine, hébergement de la première année et SSL inclus
                </li>
                <li>
                  <span className="mr-2 font-bold text-[#00FFB3]">✓</span>
                  Vitrine moderne, rapide et adaptée au mobile
                </li>
                <li>
                  <span className="mr-2 font-bold text-[#00FFB3]">✓</span>
                  Optimisée pour la visibilité locale à Château-Thierry et dans
                  le sud de l’Aisne
                </li>
                <li>
                  <span className="mr-2 font-bold text-[#00FFB3]">✓</span>
                  Parcours simple vers l’appel ou la demande de devis
                </li>
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-gray-400">
                *Le délai de 7 jours démarre dès réception de vos éléments
                (photos, textes) ou après un brief de 15 minutes au téléphone,
                pendant lequel nous préparons les textes avec vous.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-6 text-3xl font-bold text-white">
            Pour quelles entreprises du sud de l’Aisne ?
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {profiles.map((profile) => (
              <article
                key={profile.title}
                className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6"
              >
                <h3 className="mb-3 text-xl font-bold text-white">
                  {profile.title}
                </h3>
                <p className="leading-relaxed">{profile.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-16 rounded-2xl border border-gray-800 bg-gray-900/40 p-7 sm:p-9">
          <h2 className="mb-4 text-3xl font-bold text-white">
            Exemple : le devis qui ne dort plus jusqu’au lendemain
          </h2>
          <div className="space-y-5 leading-relaxed">
            <p>
              Un artisan termine une visite chez un client à Essômes-sur-Marne.
              Au lieu de remettre la rédaction au soir, il dicte le besoin, les
              mesures et les contraintes, puis ajoute les photos utiles.
            </p>
            <p>
              Le système prépare un brouillon structuré à partir de sa grille de
              prix. Les informations manquantes sont signalées au lieu d’être
              inventées. L’artisan relit les quantités, les prix, la TVA et les
              délais, puis envoie le devis le jour même.
            </p>
            <p>
              Si le client ne répond pas, la relance est préparée à échéance. Le
              gain n’est donc pas seulement du temps de rédaction : c’est aussi
              une meilleure réactivité commerciale et moins de devis oubliés.
            </p>
            <p>
              Pour aller plus loin, lisez notre{" "}
              <a
                href="/blog/quel-outil-ia-devis-artisan"
                className="font-semibold text-[#00FFB3] hover:underline"
              >
                réponse sur le choix d’un outil IA pour les devis d’artisan
              </a>{" "}
              et notre{" "}
              <a
                href="/blog/comment-gagner-du-temps-administratif-tpe"
                className="font-semibold text-[#00FFB3] hover:underline"
              >
                guide pour gagner du temps sur l’administratif en TPE
              </a>
              .
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-6 text-3xl font-bold text-white">
            Comment se déroule l’accompagnement ?
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {steps.map((step) => (
              <article
                key={step.title}
                className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6"
              >
                <h3 className="mb-3 text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="leading-relaxed">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-16 grid gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-[#00FFB3]/30 bg-[#00FFB3]/5 p-7">
            <h2 className="mb-4 text-2xl font-bold text-white">
              Des prix lisibles dès le départ
            </h2>
            <ul className="space-y-3 leading-relaxed">
              <li>
                <strong className="text-white">Diagnostic IA :</strong> gratuit,
                20 minutes, pour identifier le premier gisement de temps.
              </li>
              <li>
                <strong className="text-white">Site web pro :</strong> 450 €
                TTC, prix unique, livré en 7 jours* avec domaine, hébergement de
                la première année et SSL inclus.
              </li>
              <li>
                <strong className="text-white">Visibilité Locale :</strong> 96 €
                TTC par mois pour travailler durablement votre présence à
                Château-Thierry et dans le sud de l’Aisne.
              </li>
              <li>
                <strong className="text-white">Automatisation :</strong>{" "}
                chiffrée après audit, selon vos outils, vos données et le flux à
                traiter.
              </li>
            </ul>
            <p className="mt-5 leading-relaxed">
              Pour les formations, les possibilités de financement dépendent de
              votre statut et de l’accord préalable du financeur. Voir notre
              page{" "}
              <a
                href="/formation-ia-financement-artisans-tpe"
                className="font-semibold text-[#00FFB3] hover:underline"
              >
                financement des formations IA pour artisans et TPE
              </a>
              .
            </p>
          </article>

          <article className="rounded-2xl border border-gray-800 bg-gray-900/40 p-7">
            <h2 className="mb-4 text-2xl font-bold text-white">
              Zone d’intervention autour de Château-Thierry
            </h2>
            <p className="mb-5 leading-relaxed">
              Nous intervenons à Château-Thierry et dans les communes du sud de
              l’Aisne, sur site lorsque c’est utile et en visio pour le suivi.
            </p>
            <ul className="flex flex-wrap gap-2">
              {localAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-gray-700 px-3 py-1 text-sm text-gray-200"
                >
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-5 leading-relaxed">
              Pour une vision départementale, consultez aussi notre page{" "}
              <a
                href="/agence-ia-aisne"
                className="font-semibold text-[#00FFB3] hover:underline"
              >
                agence IA dans l’Aisne
              </a>
              .
            </p>
          </article>
        </section>

        <section className="mb-16 rounded-2xl border border-[#6366F1]/40 bg-gradient-to-r from-[#6366F1]/10 via-gray-900 to-[#00FFB3]/10 p-8 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white">
            Par quoi commencer à Château-Thierry ?
          </h2>
          <p className="mx-auto mb-7 max-w-2xl leading-relaxed">
            Si vos devis partent trop tard, si les relances dépendent de votre
            mémoire ou si votre site ne vous amène pas de demandes, commençons
            par mesurer le problème. En 20 minutes, nous identifions le premier
            flux à simplifier.
          </p>
          <ContactCTAButton label="Réserver mon diagnostic IA gratuit (20 min)" />
        </section>

        <section id="faq" className="mb-16 scroll-mt-28">
          <h2 className="mb-6 text-3xl font-bold text-white">
            Questions fréquentes à Château-Thierry
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6"
              >
                <summary className="cursor-pointer list-none text-lg font-bold text-white marker:hidden">
                  {faq.question}
                </summary>
                <p className="mt-4 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-gray-800 bg-gradient-to-r from-[#6366F1]/10 via-gray-900 to-[#00FFB3]/10 p-10 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white">
            Gagnez du temps à Château-Thierry, sans perdre le contrôle
          </h2>
          <p className="mx-auto mb-8 max-w-2xl leading-relaxed">
            AlicIA-GPT accompagne les artisans, commerçants, professions
            libérales et TPE de Château-Thierry et du sud de l’Aisne depuis
            Soissons. Nous partons de vos prix, de vos outils et de votre
            réalité de terrain.
          </p>
          <ContactCTAButton label="Réserver mon diagnostic IA gratuit (20 min)" />
        </section>
      </main>
    </div>
  );
};

export default ConsultantIaChateauThierryPage;

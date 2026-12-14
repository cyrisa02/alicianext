// Guide pilier AlicIA-GPT
// Emplacement prévu : app/blog/comment-gagner-du-temps-administratif-tpe/page.tsx
// Si le fichier est placé à un autre niveau de l'arborescence, ajuster le chemin
// d'import de ContactCTAButton ci-dessous.
import type { Metadata } from "next";
import ContactCTAButton from "../../../components/ContactCTAButton";

const pageUrl =
  "https://www.alicia-gpt.com/blog/comment-gagner-du-temps-administratif-tpe";

export const metadata: Metadata = {
  title: {
    absolute:
      "Comment gagner du temps sur l’administratif en TPE grâce à l’IA | AlicIA-GPT",
  },
  description:
    "Devis, relances, factures et e-mails : une méthode concrète en 30 jours pour gagner du temps sur l’administratif de votre TPE, avec ou sans IA.",
  keywords: [
    "gagner du temps administratif TPE",
    "automatisation administrative TPE",
    "IA pour artisans",
    "automatiser les devis",
    "relances impayés automatiques",
    "gestion administrative PME",
    "consultant IA Soissons",
  ],
  authors: [{ name: "Cyril Gourdon" }],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Comment gagner du temps sur l’administratif en TPE grâce à l’IA",
    description:
      "Une méthode de terrain pour identifier les tâches qui vous font perdre du temps, automatiser un premier flux et garder le contrôle.",
    url: pageUrl,
    type: "article",
    locale: "fr_FR",
    siteName: "AlicIA-GPT",
    publishedTime: "2026-12-14",
    modifiedTime: "2026-12-14",
    authors: ["Cyril Gourdon"],
    images: [
      {
        url: "https://www.alicia-gpt.com/images/devis2.jpg",
        alt: "Préparation automatisée d’un devis pour un artisan ou une TPE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Comment gagner du temps sur l’administratif en TPE grâce à l’IA",
    description:
      "Devis, relances, factures, e-mails : la méthode en 30 jours pour récupérer du temps sans perdre le contrôle.",
    images: ["https://www.alicia-gpt.com/images/devis2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const timeDrains = [
  {
    title: "1. Les devis et propositions commerciales",
    symptom:
      "Vous rentrez du chantier ou du rendez-vous client, puis vous rouvrez vos notes le soir pour rédiger le devis. Le lendemain, un autre dossier passe avant. Résultat : le client attend, compare ailleurs et votre taux de transformation baisse.",
    withoutAi:
      "Commencez par une grille de prix claire, des descriptions de prestations réutilisables et un modèle de devis unique. Beaucoup de TPE perdent du temps parce qu’elles réécrivent chaque document comme si c’était le premier.",
    withAi:
      "L’IA peut transformer une note vocale, une photo de chantier ou quelques lignes saisies sur le terrain en premier brouillon structuré : besoin du client, prestations, quantités à vérifier et points d’attention. Vos prix doivent venir de votre grille, jamais de l’imagination du modèle.",
    trap: "Envoyer le brouillon sans relire les prix, les quantités, les délais et les conditions. L’IA prépare, vous engagez votre entreprise.",
    link: {
      href: "/administration",
      label: "Voir l’automatisation des devis et de l’administration",
    },
  },
  {
    title: "2. Les relances de devis et d’impayés",
    symptom:
      "Un devis sans réponse depuis dix jours, une facture échue depuis trois semaines, un client qui devait envoyer un document : ce sont des relances simples, mais elles sont repoussées parce qu’elles arrivent toujours au mauvais moment.",
    withoutAi:
      "Définissez un calendrier de relance et trois modèles de messages : rappel courtois, relance ferme, puis dernier rappel avant une action plus formelle. Notez la date de la prochaine relance dès l’envoi du devis ou de la facture.",
    withAi:
      "Un système peut repérer les échéances, préparer le message adapté au contexte et vous le soumettre avant envoi. Pour les impayés, l’automatisation doit rester progressive et laisser une place à la relation commerciale : un bon client en difficulté temporaire ne se traite pas comme un mauvais payeur.",
    trap: "Automatiser des messages agressifs ou relancer un client qui a déjà payé. Le suivi des paiements doit être fiable avant de brancher les relances.",
  },
  {
    title: "3. Les factures fournisseurs et les pièces comptables",
    symptom:
      "Factures en PDF, tickets photographiés, notes de frais dans la boîte mail, bons de livraison sur le bureau : à la fin du mois, il faut tout retrouver, renommer et transmettre au comptable.",
    withoutAi:
      "Créez une seule porte d’entrée pour les pièces, une règle de nommage simple et un classement par mois. Le meilleur système est celui que vous utilisez même les jours chargés.",
    withAi:
      "L’IA peut lire un document, proposer la date, le fournisseur, le montant, la TVA et la catégorie, puis ranger la pièce au bon endroit. Un contrôle humain reste nécessaire, surtout pour les montants et les doublons.",
    trap: "Confondre extraction automatique et comptabilité validée. L’outil prépare les données ; il ne remplace ni votre vigilance ni le rôle de votre expert-comptable.",
    link: {
      href: "/comptabilite",
      label: "Découvrir l’aide IA pour la comptabilité",
    },
  },
  {
    title: "4. Les e-mails et les demandes récurrentes",
    symptom:
      "Horaires, délais, pièces à fournir, zone d’intervention, demande de devis incomplète : les mêmes questions reviennent chaque semaine et interrompent votre travail.",
    withoutAi:
      "Préparez des réponses types courtes et un formulaire de demande qui pose les bonnes questions dès le départ : type de besoin, lieu, délai, photos ou documents utiles.",
    withAi:
      "L’IA peut classer les messages, résumer les demandes longues et préparer un brouillon de réponse à partir de vos informations validées. Elle est particulièrement utile pour transformer un message confus en liste d’actions claire.",
    trap: "Laisser l’IA répondre seule à un litige, à une urgence ou à une demande sensible. Classez les messages par niveau de risque : automatique pour l’information simple, validation humaine pour tout le reste.",
  },
  {
    title: "5. Les rendez-vous, confirmations et rappels",
    symptom:
      "Allers-retours pour trouver un créneau, rendez-vous oublié, client absent, déplacement inutile : la prise de rendez-vous paraît anodine, mais elle fragmente la journée.",
    withoutAi:
      "Définissez vos créneaux réels, la durée de chaque type de rendez-vous et les informations indispensables avant de confirmer. Un agenda partagé vaut mieux que trois calendriers qui ne se parlent pas.",
    withAi:
      "Un assistant peut proposer les créneaux disponibles, envoyer la confirmation, rappeler le rendez-vous et préparer une fiche avant la visite. Pour un artisan, il peut aussi demander les photos et les mesures qui éviteront un second déplacement.",
    trap: "Ouvrir tout votre agenda sans temps de trajet, sans pause et sans marge pour les urgences. Automatiser un planning irréaliste ne fait qu’accélérer les problèmes.",
  },
  {
    title: "6. La recherche d’informations dans vos documents",
    symptom:
      "Retrouver une clause dans un contrat, une procédure dans un classeur, le dernier échange avec un client ou la notice d’un équipement peut prendre vingt minutes. Répété chaque semaine, ce temps devient invisible mais bien réel.",
    withoutAi:
      "Centralisez les documents utiles, supprimez les doublons et adoptez des noms compréhensibles. Un dossier bien rangé reste la base de tout assistant documentaire.",
    withAi:
      "Un assistant connecté à vos fichiers peut retrouver un passage, résumer un document long et citer la source à vérifier. Lorsque les documents sont sensibles, une installation locale peut éviter de les envoyer vers un service externe, à condition de sécuriser aussi l’ordinateur, les accès et les sauvegardes.",
    trap: "Croire une réponse sans ouvrir la source. Pour un prix, une clause ou une consigne de sécurité, l’IA doit vous conduire au document, pas remplacer sa lecture.",
    link: {
      href: "/blog/anythingllm-et-lmstudio",
      label:
        "Lire l’exemple d’IA privée ayant fait gagner 4 heures par semaine",
    },
  },
  {
    title: "7. Les tableaux de suivi et la vision de la semaine",
    symptom:
      "Combien de devis sont en attente ? Quelles factures sont échues ? Quels chantiers ou dossiers demandent une décision ? Si la réponse demande d’ouvrir cinq fichiers, le pilotage arrive trop tard.",
    withoutAi:
      "Un tableau simple, mis à jour au même moment chaque semaine, suffit souvent : devis envoyés, relances à faire, factures échues, rendez-vous importants et dossiers bloqués.",
    withAi:
      "L’IA peut consolider les informations, signaler les anomalies et préparer une synthèse du lundi matin. L’objectif n’est pas de produire un beau tableau de bord, mais de faire ressortir les trois décisions à prendre.",
    trap: "Mesurer tout ce qui est mesurable. Un indicateur qui ne déclenche aucune action est une charge administrative supplémentaire.",
  },
];

const profiles = [
  {
    title: "L’artisan qui fait ses devis le soir",
    text: "Son premier chantier n’est pas de tout automatiser. Il doit capturer les informations sur place, utiliser sa grille de prix et produire un brouillon le jour même. Le gain vient autant de la réactivité commerciale que du temps de rédaction évité.",
  },
  {
    title: "Le commerçant interrompu en permanence",
    text: "Ses priorités sont les réponses aux questions fréquentes, les demandes de rendez-vous, les avis clients et les contenus simples. L’IA prépare, mais le ton et les engagements restent validés par le commerçant.",
  },
  {
    title: "La petite entreprise de services",
    text: "Elle perd souvent du temps à retrouver l’historique d’un dossier, préparer des comptes rendus et relancer les pièces manquantes. Un assistant documentaire et des modèles de suivi donnent généralement un résultat plus rapide qu’un grand projet technologique.",
  },
];

const plan = [
  {
    period: "Semaine 1",
    title: "Mesurer avant d’acheter",
    text: "Notez les tâches administratives pendant cinq jours. Choisissez les trois qui reviennent le plus souvent et qui suivent des règles claires.",
  },
  {
    period: "Semaine 2",
    title: "Simplifier et créer les modèles",
    text: "Supprimez les étapes inutiles, fixez les informations indispensables et préparez les modèles de devis, d’e-mails et de relances.",
  },
  {
    period: "Semaine 3",
    title: "Automatiser un seul flux",
    text: "Branchez l’outil sur un cas réel, avec des données de test puis un petit volume. Gardez une validation humaine sur les prix, les envois et les engagements.",
  },
  {
    period: "Semaine 4",
    title: "Contrôler et mesurer",
    text: "Comparez le temps avant et après, notez les erreurs et formez les personnes concernées. Étendez seulement si le premier flux est stable.",
  },
];

const checklist = [
  "Je réécris souvent les mêmes devis ou propositions.",
  "Des devis restent sans relance faute de temps.",
  "Je relance les impayés de manière irrégulière.",
  "Je cherche des factures ou des justificatifs au dernier moment.",
  "Je ressaisis des informations déjà présentes dans un e-mail ou un PDF.",
  "Je réponds plusieurs fois par semaine aux mêmes questions.",
  "La prise de rendez-vous demande trop d’allers-retours.",
  "Je perds du temps à retrouver un document ou un ancien échange.",
  "Je prépare mes comptes rendus à partir de notes éparses.",
  "Je ne sais pas immédiatement quels dossiers sont bloqués.",
  "Mes tableaux de suivi sont mis à jour trop tard.",
  "Je termine régulièrement l’administratif le soir ou le week-end.",
];

const faqs = [
  {
    question:
      "Quelles tâches administratives automatiser en premier dans une TPE ?",
    answer:
      "Commencez par une tâche fréquente, chronophage et encadrée par des règles claires : préparation des devis, relances, classement des pièces comptables ou réponses aux questions récurrentes. Évitez de commencer par une décision sensible ou un processus que personne ne sait décrire simplement.",
  },
  {
    question: "Combien de temps une TPE peut-elle réellement gagner ?",
    answer:
      "Cela dépend du volume de devis, de factures, d’e-mails et de rendez-vous. La bonne méthode consiste à mesurer une semaine type avant l’automatisation, puis à comparer après quatre semaines. Une promesse identique pour toutes les entreprises n’a pas beaucoup de valeur.",
  },
  {
    question:
      "Faut-il utiliser ChatGPT pour gagner du temps sur l’administratif ?",
    answer:
      "Pas nécessairement. Un modèle de document, un formulaire bien conçu ou un tableur partagé peuvent suffire. L’IA devient utile lorsqu’il faut comprendre un texte, résumer un document, classer une demande ou préparer un brouillon à partir d’informations dispersées.",
  },
  {
    question: "L’IA peut-elle préparer un devis d’artisan ?",
    answer:
      "Oui, elle peut préparer un brouillon à partir de vos notes, de photos et de votre grille tarifaire. En revanche, les prix, quantités, délais et conditions doivent être vérifiés par l’artisan avant l’envoi, car le devis engage l’entreprise.",
  },
  {
    question: "Comment protéger les données clients utilisées par l’IA ?",
    answer:
      "Limitez les données transmises, vérifiez les conditions du fournisseur, encadrez les accès et conservez une validation humaine. Pour les documents sensibles, une solution locale peut réduire les transferts, mais elle doit aussi être sécurisée, sauvegardée et maintenue.",
  },
  {
    question: "Combien coûte une première automatisation administrative ?",
    answer:
      "Le coût dépend du nombre d’outils à connecter, de la qualité des données de départ et du niveau de contrôle nécessaire. Commencer par un seul flux permet de mesurer le retour avant d’investir dans un système plus large.",
  },
  {
    question:
      "Une formation IA peut-elle être financée par le FAFCEA ou un OPCO ?",
    answer:
      "C’est possible selon votre statut : le FAFCEA concerne notamment les chefs d’entreprise artisanale non salariés, tandis qu’un OPCO peut financer la formation des salariés. La prise en charge dépend de l’éligibilité, des plafonds et de l’accord préalable du financeur.",
  },
];

const GuideGagnerTempsAdministratifTpePage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline:
          "Comment gagner du temps sur l’administratif en TPE grâce à l’IA",
        description:
          "Méthode concrète pour identifier les tâches administratives chronophages, automatiser un premier flux et garder une validation humaine.",
        author: {
          "@type": "Person",
          name: "Cyril Gourdon",
          jobTitle: "Consultant IA et sites web",
        },
        publisher: {
          "@type": "Organization",
          name: "AlicIA-GPT",
          founder: {
            "@type": "Person",
            name: "Cyril Gourdon",
          },
        },
        datePublished: "2026-12-14",
        dateModified: "2026-12-14",
        mainEntityOfPage: pageUrl,
        image: "https://www.alicia-gpt.com/images/devis2.jpg",
        inLanguage: "fr-FR",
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
            name: "Blog",
            item: "https://www.alicia-gpt.com/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Gagner du temps sur l’administratif en TPE",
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

      <main className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Fil d’Ariane" className="mb-8 text-sm text-gray-500">
          <a href="/" className="transition-colors hover:text-[#00FFB3]">
            Accueil
          </a>
          <span className="mx-2">/</span>
          <a href="/blog" className="transition-colors hover:text-[#00FFB3]">
            Blog
          </a>
          <span className="mx-2">/</span>
          <span className="text-gray-300">Guide administratif TPE</span>
        </nav>

        <header className="mb-12 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-[#00FFB3]">
            Guide pratique pour artisans, commerçants et TPE
          </span>
          <h1 className="mb-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Comment gagner du temps sur l’administratif en TPE grâce à l’IA
          </h1>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-400">
            Devis le soir, relances oubliées, factures à retrouver, e-mails qui
            interrompent la journée : voici une méthode de terrain pour
            récupérer du temps sans transformer votre entreprise en usine à gaz
            numérique.
          </p>
          <p className="mt-5 text-sm text-gray-500">
            Par Cyril Gourdon, consultant IA à Soissons · Publié le 14 décembre
            2026 · Lecture : environ 12 minutes
          </p>
        </header>

        <div className="relative mb-12 overflow-hidden rounded-2xl border border-gray-800 shadow-2xl">
          <img
            src="/images/devis2.jpg"
            alt="Préparation d’un devis pour un artisan ou une TPE avec l’aide de l’IA"
            className="h-auto max-h-[450px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
          <p className="absolute bottom-4 left-6 right-6 text-sm font-medium italic text-white sm:text-base">
            « L’objectif n’est pas d’ajouter un outil. C’est de supprimer des
            heures de tâches répétitives, une par une. »
          </p>
        </div>

        <section className="mb-12 rounded-2xl border border-[#00FFB3]/30 bg-[#00FFB3]/5 p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-white">
            La réponse courte
          </h2>
          <p className="leading-relaxed text-gray-300">
            Pour gagner du temps sur l’administratif, commencez par mesurer vos
            tâches pendant une semaine. Choisissez ensuite les trois plus
            répétitives, simplifiez-les avec des modèles, automatisez un premier
            flux et gardez une validation humaine sur les prix, les envois et
            les engagements. L’IA est utile pour préparer, classer, résumer et
            relancer ; elle ne doit pas décider à votre place.
          </p>
        </section>

        <section className="mb-16 rounded-2xl border border-gray-800 bg-gray-900/40 p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-white">Sommaire</h2>
          <ol className="grid gap-3 text-sm sm:grid-cols-2">
            <li>
              <a className="hover:text-[#00FFB3]" href="#mesurer">
                1. Où part réellement votre temps ?
              </a>
            </li>
            <li>
              <a className="hover:text-[#00FFB3]" href="#gisements">
                2. Les sept gisements de temps
              </a>
            </li>
            <li>
              <a className="hover:text-[#00FFB3]" href="#profils">
                3. Trois exemples selon votre métier
              </a>
            </li>
            <li>
              <a className="hover:text-[#00FFB3]" href="#plan-30-jours">
                4. Le plan d’action en 30 jours
              </a>
            </li>
            <li>
              <a className="hover:text-[#00FFB3]" href="#outils">
                5. Choisir les bons outils
              </a>
            </li>
            <li>
              <a className="hover:text-[#00FFB3]" href="#erreurs">
                6. Les erreurs qui font perdre du temps
              </a>
            </li>
            <li>
              <a className="hover:text-[#00FFB3]" href="#checklist">
                7. Checklist des 12 tâches à examiner
              </a>
            </li>
            <li>
              <a className="hover:text-[#00FFB3]" href="#faq">
                8. Questions fréquentes
              </a>
            </li>
          </ol>
        </section>

        <section className="mb-16 space-y-5 leading-relaxed">
          <p>
            La journée est terminée, mais le travail ne l’est pas. Il reste un
            devis à rédiger, un client à relancer, trois factures à retrouver et
            une boîte mail qui déborde. Pour beaucoup de dirigeants de TPE,
            l’administratif ne prend pas une grande plage nette dans l’agenda :
            il grignote les soirées, les pauses et l’énergie disponible pour
            vendre, produire ou simplement souffler.
          </p>
          <p>
            J’ai connu cette réalité comme artisan gérant, avant de travailler
            dans l’industrie et les systèmes de gestion. Le problème n’est
            presque jamais un manque de volonté. C’est l’accumulation de petites
            tâches qui reviennent sans cesse, chacune trop courte pour être
            traitée comme un projet, mais assez fréquente pour coûter plusieurs
            heures chaque semaine.
          </p>
          <p>
            La bonne nouvelle, c’est qu’il n’est pas nécessaire de tout changer.
            Une TPE gagne souvent davantage avec un premier flux bien automatisé
            qu’avec cinq outils installés en même temps. Encore faut-il choisir
            le bon point de départ.
          </p>
        </section>

        <section id="mesurer" className="mb-16 scroll-mt-28">
          <h2 className="mb-5 text-3xl font-bold text-white">
            1. Où part réellement votre temps ?
          </h2>
          <div className="space-y-5 leading-relaxed">
            <p>
              Pendant cinq jours, notez chaque tâche administrative qui revient
              : préparer un devis, relancer, classer une facture, répondre à une
              question, chercher un document. Indiquez simplement le nombre de
              fois où elle se produit et sa durée moyenne. Ne cherchez pas la
              précision parfaite ; cherchez les répétitions.
            </p>
            <p>
              L’exemple ci-dessous est fictif. Remplacez les chiffres par les
              vôtres : c’est votre relevé qui doit décider des priorités, pas
              une promesse commerciale.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-800">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-5 py-4 font-semibold">Tâche</th>
                  <th className="px-5 py-4 font-semibold">Fréquence</th>
                  <th className="px-5 py-4 font-semibold">Durée moyenne</th>
                  <th className="px-5 py-4 font-semibold">
                    Temps hebdomadaire
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950/60">
                <tr>
                  <td className="px-5 py-4">Préparer les devis</td>
                  <td className="px-5 py-4">6 fois</td>
                  <td className="px-5 py-4">35 minutes</td>
                  <td className="px-5 py-4 font-semibold text-white">3 h 30</td>
                </tr>
                <tr>
                  <td className="px-5 py-4">Relancer devis et factures</td>
                  <td className="px-5 py-4">8 fois</td>
                  <td className="px-5 py-4">10 minutes</td>
                  <td className="px-5 py-4 font-semibold text-white">1 h 20</td>
                </tr>
                <tr>
                  <td className="px-5 py-4">Classer les pièces comptables</td>
                  <td className="px-5 py-4">20 pièces</td>
                  <td className="px-5 py-4">4 minutes</td>
                  <td className="px-5 py-4 font-semibold text-white">1 h 20</td>
                </tr>
                <tr>
                  <td className="px-5 py-4">
                    Répondre aux demandes récurrentes
                  </td>
                  <td className="px-5 py-4">15 fois</td>
                  <td className="px-5 py-4">6 minutes</td>
                  <td className="px-5 py-4 font-semibold text-white">1 h 30</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-6">
              <h3 className="mb-3 text-lg font-semibold text-white">
                Les bons candidats à l’automatisation
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed">
                <li>✓ La tâche revient chaque semaine.</li>
                <li>✓ Les informations de départ sont connues.</li>
                <li>✓ Les règles peuvent être écrites simplement.</li>
                <li>✓ Une erreur peut être repérée avant l’envoi.</li>
                <li>✓ Le résultat est facile à contrôler.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-6">
              <h3 className="mb-3 text-lg font-semibold text-white">
                À garder sous contrôle humain
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed">
                <li>✓ Les prix et les engagements contractuels.</li>
                <li>✓ Les litiges et les situations sensibles.</li>
                <li>✓ Les décisions commerciales importantes.</li>
                <li>✓ Les données personnelles ou confidentielles.</li>
                <li>✓ Tout envoi qui engage l’image de l’entreprise.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="gisements" className="mb-16 scroll-mt-28">
          <h2 className="mb-5 text-3xl font-bold text-white">
            2. Les sept gisements de temps dans une TPE
          </h2>
          <p className="mb-8 leading-relaxed">
            Pour chaque tâche, commencez par la solution la plus simple. L’IA
            n’est pas obligatoire partout : elle devient intéressante lorsqu’il
            faut comprendre un message, lire un document, résumer ou préparer un
            brouillon.
          </p>

          <div className="space-y-6">
            {timeDrains.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 sm:p-8"
              >
                <h3 className="mb-4 text-2xl font-bold text-white">
                  {item.title}
                </h3>
                <div className="space-y-4 leading-relaxed">
                  <p>
                    <strong className="text-white">Le symptôme :</strong>{" "}
                    {item.symptom}
                  </p>
                  <p>
                    <strong className="text-white">Sans IA :</strong>{" "}
                    {item.withoutAi}
                  </p>
                  <p>
                    <strong className="text-[#00FFB3]">Avec l’IA :</strong>{" "}
                    {item.withAi}
                  </p>
                  <p className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-100">
                    <strong>Le piège :</strong> {item.trap}
                  </p>
                  {item.link ? (
                    <p>
                      <a
                        href={item.link.href}
                        className="font-medium text-[#00FFB3] underline underline-offset-4 transition-colors hover:text-[#00FFB3]/80"
                      >
                        {item.link.label} →
                      </a>
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-16 rounded-2xl border border-[#6366F1]/40 bg-gradient-to-r from-[#6366F1]/10 via-gray-900 to-[#00FFB3]/10 p-8 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">
            Vous ne savez pas par quelle tâche commencer ?
          </h2>
          <p className="mx-auto mb-7 max-w-2xl leading-relaxed text-gray-400">
            Pendant un diagnostic gratuit de 20 minutes, nous regardons vos
            tâches répétitives et nous identifions le premier flux qui peut vous
            faire gagner du temps, sans vous vendre un outil inutile.
          </p>
          <div className="inline-block">
            <ContactCTAButton label="Réserver mon diagnostic IA gratuit (20 min)" />
          </div>
        </section>

        <section id="profils" className="mb-16 scroll-mt-28">
          <h2 className="mb-5 text-3xl font-bold text-white">
            3. Trois exemples selon votre métier
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {profiles.map((profile) => (
              <article
                key={profile.title}
                className="rounded-xl border border-gray-800 bg-gray-900/50 p-6"
              >
                <h3 className="mb-3 text-lg font-semibold text-white">
                  {profile.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  {profile.text}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-7 leading-relaxed">
            Le point commun n’est pas l’outil choisi. C’est la discipline :
            capturer l’information une seule fois, la ranger au bon endroit et
            éviter de la ressaisir dans trois logiciels différents.
          </p>
        </section>

        <section id="plan-30-jours" className="mb-16 scroll-mt-28">
          <h2 className="mb-5 text-3xl font-bold text-white">
            4. Le plan d’action en 30 jours
          </h2>
          <p className="mb-8 leading-relaxed">
            Un mois suffit pour tester un premier flux dans de bonnes
            conditions. L’objectif n’est pas de transformer toute l’entreprise,
            mais d’obtenir un résultat mesurable et de décider ensuite, en
            connaissance de cause, ce qui mérite d’être étendu.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {plan.map((step) => (
              <article
                key={step.period}
                className="rounded-xl border border-gray-800 bg-gray-900/50 p-6"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#00FFB3]">
                  {step.period}
                </span>
                <h3 className="mb-3 mt-2 text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="outils" className="mb-16 scroll-mt-28">
          <h2 className="mb-5 text-3xl font-bold text-white">
            5. Choisir les bons outils sans se disperser
          </h2>
          <div className="space-y-5 leading-relaxed">
            <p>
              Commencez par ce que vous utilisez déjà : messagerie, agenda,
              tableur, logiciel de devis et facturation, espace de stockage.
              Dans beaucoup de TPE, le premier gain vient d’une meilleure
              connexion entre ces outils, pas d’un nouvel abonnement.
            </p>
            <p>
              Posez ensuite quatre questions. Où vont les données ? Qui peut y
              accéder ? Que se passe-t-il si l’outil se trompe ? Et combien de
              temps faudra-t-il pour le maintenir chaque mois ? Un outil gratuit
              qui demande une heure de surveillance hebdomadaire n’est pas
              forcément économique.
            </p>
            <p>
              Pour les textes ordinaires, un service cloud peut être adapté si
              ses conditions conviennent à votre usage. Pour des contrats, des
              dossiers clients ou des documents internes sensibles, une
              installation locale peut limiter les transferts. Elle ne rend pas
              automatiquement l’entreprise conforme : il faut aussi gérer les
              accès, les mots de passe, les sauvegardes, les mises à jour et la
              durée de conservation.
            </p>
            <p>
              Enfin, prévoyez la formation des personnes qui utiliseront le
              système. Selon votre statut, une formation peut éventuellement
              être prise en charge par le FAFCEA ou un OPCO, sous réserve
              d’éligibilité et d’accord préalable.{" "}
              <a
                href="/formation-ia-financement-artisans-tpe"
                className="font-medium text-[#00FFB3] underline underline-offset-4 hover:text-[#00FFB3]/80"
              >
                Voir les modalités de financement formation
              </a>
              .
            </p>
          </div>
        </section>

        <section id="erreurs" className="mb-16 scroll-mt-28">
          <h2 className="mb-5 text-3xl font-bold text-white">
            6. Les erreurs qui font perdre du temps
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-6">
              <h3 className="mb-2 font-semibold text-white">
                Automatiser le désordre
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                Si chaque dossier est rangé différemment et si les prix vivent
                dans la tête du dirigeant, l’automatisation reproduira le
                désordre plus vite.
              </p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-6">
              <h3 className="mb-2 font-semibold text-white">
                Laisser l’IA inventer les chiffres
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                Les tarifs, quantités, remises et délais doivent venir de vos
                données validées. L’IA rédige et organise ; elle ne fixe pas
                votre politique commerciale.
              </p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-6">
              <h3 className="mb-2 font-semibold text-white">
                Tout lancer en même temps
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                Devis, comptabilité, réseaux sociaux, chatbot et tableau de bord
                en une semaine : personne ne sait ensuite ce qui fonctionne ni
                ce qui crée les erreurs.
              </p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-6">
              <h3 className="mb-2 font-semibold text-white">
                Oublier les données personnelles
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                Un nom, un e-mail, une facture ou un dossier client ne doivent
                pas être envoyés dans n’importe quel outil. Limitez les données
                et vérifiez les conditions d’utilisation.
              </p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-6">
              <h3 className="mb-2 font-semibold text-white">
                Ne pas mesurer le résultat
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                Sans relevé de départ, impossible de savoir si l’outil fait
                gagner deux heures ou s’il ajoute une nouvelle corvée de
                contrôle.
              </p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-6">
              <h3 className="mb-2 font-semibold text-white">
                Supprimer tout contrôle humain
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                Le bon niveau d’automatisation dépend du risque. Préparer un
                brouillon peut être automatique ; envoyer un engagement ou
                relancer un impayé mérite souvent une validation.
              </p>
            </div>
          </div>
        </section>

        <section
          id="checklist"
          className="mb-16 scroll-mt-28 rounded-2xl border border-gray-800 bg-gray-900/40 p-6 sm:p-8"
        >
          <h2 className="mb-4 text-3xl font-bold text-white">
            7. Checklist : les 12 tâches à examiner
          </h2>
          <p className="mb-7 leading-relaxed text-gray-400">
            Cochez mentalement les situations que vous reconnaissez. Si vous en
            cochez quatre ou plus, commencez par mesurer la plus fréquente
            pendant une semaine avant d’acheter un nouvel outil.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {checklist.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-gray-800 bg-gray-950/60 p-4 text-sm leading-relaxed"
              >
                <span aria-hidden="true" className="text-[#00FFB3]">
                  ☐
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className="mb-16 scroll-mt-28">
          <h2 className="mb-7 text-3xl font-bold text-white">
            8. Questions fréquentes
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-gray-800 bg-gray-900/40 p-6"
              >
                <summary className="cursor-pointer list-none font-semibold text-white">
                  {faq.question}
                </summary>
                <p className="mt-4 leading-relaxed text-gray-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mb-16 rounded-2xl border border-gray-800 bg-gray-900/50 p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-white">
            À propos de l’auteur
          </h2>
          <p className="leading-relaxed text-gray-400">
            Cyril Gourdon a passé 25 ans dans l’industrie, le pilotage de
            production, le SAV et le déploiement de systèmes de gestion, ainsi
            que 10 ans comme artisan gérant. Avec AlicIA-GPT, activité portée
            par la coopérative ESSOR, il accompagne depuis Soissons les
            artisans, commerçants et TPE/PME de l’Aisne, de la Marne, de l’Oise
            et du nord de la Seine-et-Marne, ainsi qu’en visioconférence partout
            en France.
          </p>
        </section>

        <section className="rounded-2xl border border-gray-800 bg-gradient-to-r from-[#6366F1]/10 via-gray-900 to-[#00FFB3]/10 p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
            Quelle tâche administrative vous coûte le plus de temps ?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl leading-relaxed text-gray-400">
            Réservez un diagnostic gratuit de 20 minutes. Nous partirons de
            votre semaine réelle, nous choisirons un premier flux à simplifier
            et vous repartirez avec une priorité claire, même si nous ne
            travaillons pas ensemble ensuite.
          </p>
          <div className="inline-block">
            <ContactCTAButton label="Réserver mon diagnostic IA gratuit (20 min)" />
          </div>
        </section>
      </main>
    </div>
  );
};

export default GuideGagnerTempsAdministratifTpePage;

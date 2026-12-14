// Article Q&R GEO AlicIA-GPT
// Emplacement prévu : app/blog/quel-outil-ia-devis-artisan/page.tsx
// Si le fichier est placé à un autre niveau de l'arborescence, ajuster le chemin
// d'import de ContactCTAButton ci-dessous.
import type { Metadata } from "next";
import ContactCTAButton from "../../../components/ContactCTAButton";

const pageUrl = "https://www.alicia-gpt.com/blog/quel-outil-ia-devis-artisan";

export const metadata: Metadata = {
  title: {
    absolute:
      "Quel outil IA pour faire ses devis quand on est artisan ? | AlicIA-GPT",
  },
  description:
    "ChatGPT, logiciel de devis ou automatisation sur mesure : comment choisir un outil IA fiable pour préparer vos devis d’artisan sans prix inventés.",
  keywords: [
    "outil IA devis artisan",
    "faire un devis avec l’IA",
    "ChatGPT devis artisan",
    "automatiser les devis",
    "générateur de devis IA",
    "DevisFlow IA",
    "consultant IA Soissons",
  ],
  authors: [{ name: "Cyril Gourdon" }],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Quel outil IA pour faire ses devis quand on est artisan ?",
    description:
      "La réponse courte : pas ChatGPT seul, mais un outil relié à vos prix, vos modèles et votre logiciel de facturation, avec validation humaine.",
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
        alt: "Artisan préparant un devis avec l’aide d’un outil d’intelligence artificielle",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quel outil IA pour faire ses devis quand on est artisan ?",
    description:
      "ChatGPT seul, logiciel métier ou automatisation reliée à votre catalogue : les critères pour choisir sans risquer un prix faux.",
    images: ["https://www.alicia-gpt.com/images/devis2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const options = [
  {
    name: "Assistant IA généraliste",
    examples: "ChatGPT ou équivalent",
    ideal:
      "Reformuler un texte, préparer une structure, transformer des notes en brouillon.",
    strengths: "Rapide à tester, souple, utile pour rédiger les descriptions.",
    limits:
      "Ne connaît pas vos prix, peut inventer une prestation, une quantité ou une condition. Aucune garantie sur la TVA et les mentions.",
    verdict:
      "Utile comme aide à la rédaction, insuffisant comme outil de devis.",
  },
  {
    name: "Logiciel de devis et facturation avec IA",
    examples: "Votre logiciel métier, s’il propose des fonctions IA",
    ideal: "Artisan qui veut rester dans un seul environnement de gestion.",
    strengths:
      "Catalogue, numérotation, modèles, conversion en facture et suivi des paiements au même endroit.",
    limits:
      "Les fonctions IA varient beaucoup selon les éditeurs. Vérifiez l’export des données et le traitement des informations clients.",
    verdict:
      "Souvent le choix le plus simple si l’IA utilise réellement votre catalogue.",
  },
  {
    name: "Dictée vocale + modèle de devis",
    examples:
      "Notes vocales, transcription, grille de prix et modèle réutilisable",
    ideal: "Petit volume de devis ou prestations très variables.",
    strengths:
      "Capture les informations sur le chantier, limite la ressaisie et coûte peu à mettre en place.",
    limits:
      "Le transfert vers le devis reste partiellement manuel. La qualité dépend de la grille de prix et des modèles.",
    verdict:
      "Bon premier pas avant d’investir dans une automatisation complète.",
  },
  {
    name: "Automatisation sur mesure reliée à vos données",
    examples: "DevisFlow IA ou système équivalent connecté à votre catalogue",
    ideal:
      "Volume régulier de devis, prestations récurrentes, besoin de confidentialité ou processus spécifique.",
    strengths:
      "Part de vos notes, photos et anciens devis, reprend vos prix, prépare le brouillon et peut alimenter les relances.",
    limits:
      "Demande un cadrage, des données propres et une maintenance. Le retour dépend du nombre de devis traités.",
    verdict:
      "Le plus efficace lorsque le devis est un vrai goulot d’étranglement.",
  },
];

const workflow = [
  {
    title: "1. Capturer sur place",
    text: "À la fin de la visite, dictez le besoin, les mesures, les contraintes et les délais. Ajoutez les photos utiles. Vous évitez de reconstruire le chantier de mémoire le soir.",
  },
  {
    title: "2. Structurer le besoin",
    text: "L’IA transforme vos notes en liste de prestations, points à vérifier et informations manquantes. Elle ne doit pas compléter silencieusement ce que vous n’avez pas relevé.",
  },
  {
    title: "3. Appliquer vos prix",
    text: "Les lignes sont rapprochées de votre catalogue ou de vos anciens devis. Un prix absent doit être signalé, pas inventé. C’est le critère qui sépare un jouet d’un outil métier.",
  },
  {
    title: "4. Produire le brouillon",
    text: "Le système prépare le document dans votre modèle : description, quantités, prix, TVA, délais, conditions et durée de validité selon vos règles habituelles.",
  },
  {
    title: "5. Valider avant envoi",
    text: "Vous contrôlez les quantités, les prix, les options, les exclusions et les engagements. Cette relecture prend quelques minutes, mais elle protège votre marge et votre relation client.",
  },
  {
    title: "6. Suivre et relancer",
    text: "Une fois le devis envoyé, l’outil peut préparer les relances à échéance. Un devis rapide mais jamais relancé reste une occasion commerciale perdue.",
  },
];

const profiles = [
  {
    title: "Vous faites moins de 5 devis par semaine",
    text: "Commencez simple : modèle propre, grille de prix, dictée vocale et assistant IA pour reformuler. Une automatisation lourde risque de coûter plus de temps à régler qu’elle n’en fait gagner.",
  },
  {
    title: "Vous faites 5 à 20 devis par semaine",
    text: "Cherchez un outil relié à votre catalogue et à votre logiciel de facturation. Le gain vient de la suppression des ressaisies, de la rapidité d’envoi et des relances systématiques.",
  },
  {
    title: "Vous faites plus de 20 devis par semaine",
    text: "Le processus mérite d’être automatisé de bout en bout : capture terrain, brouillon, validation, envoi, suivi et conversion en facture. Mesurez aussi le taux de transformation, pas seulement le temps de rédaction.",
  },
];

const criteria = [
  "L’outil utilise votre catalogue de prix au lieu d’estimer les montants.",
  "Il signale les informations manquantes au lieu de les inventer.",
  "Il reprend vos modèles, vos conditions et vos taux de TVA habituels.",
  "Vous pouvez relire et corriger le brouillon avant tout envoi.",
  "Il s’intègre à votre facturation ou exporte proprement les données.",
  "Vous savez où sont traitées les données de vos clients.",
  "Les accès sont protégés et les documents peuvent être sauvegardés.",
  "Le coût total reste proportionné à votre volume de devis.",
];

const validationChecklist = [
  "Le besoin du client est décrit sans prestation ajoutée par erreur.",
  "Les quantités, surfaces, longueurs et temps de main-d’œuvre sont justes.",
  "Chaque prix vient de votre grille ou d’une décision assumée.",
  "Le taux de TVA correspond à la prestation et à la situation du client.",
  "Les options, exclusions et travaux non compris sont explicites.",
  "Les délais, conditions de paiement et durée de validité sont corrects.",
  "Le nom, l’adresse et les coordonnées du client sont exacts.",
  "Vous seriez prêt à défendre chaque ligne du devis devant le client.",
];

const faqs = [
  {
    question: "Quel est le meilleur outil IA pour faire un devis d’artisan ?",
    answer:
      "Le meilleur outil est celui qui prépare le brouillon à partir de vos notes tout en utilisant votre catalogue de prix, vos modèles et vos conditions. Un assistant généraliste peut aider à rédiger, mais il ne doit pas décider des prix, des quantités ou de la TVA.",
  },
  {
    question: "ChatGPT peut-il faire un devis complet ?",
    answer:
      "Il peut produire un texte structuré et reformuler des descriptions de prestations. En revanche, il ne connaît pas automatiquement vos tarifs, vos marges, vos conditions ni l’historique du client. Le résultat doit donc être repris dans votre outil de devis et vérifié ligne par ligne.",
  },
  {
    question:
      "L’IA peut-elle partir de notes vocales et de photos de chantier ?",
    answer:
      "Oui, si l’outil est conçu pour cela. La dictée permet de capturer les mesures, contraintes et demandes du client pendant la visite. Les photos aident à documenter le contexte, mais les quantités et les choix techniques doivent toujours être confirmés par l’artisan.",
  },
  {
    question:
      "Faut-il changer de logiciel de facturation pour automatiser les devis ?",
    answer:
      "Pas forcément. Si votre logiciel actuel possède un catalogue propre et des fonctions d’export ou de connexion, une automatisation peut venir se brancher dessus. Changer d’outil ne se justifie que si le logiciel bloque le processus ou oblige à ressaisir les mêmes informations.",
  },
  {
    question: "Les données de mes clients sont-elles protégées ?",
    answer:
      "Cela dépend de l’outil et de son paramétrage. Vérifiez où les données sont traitées, qui peut y accéder, combien de temps elles sont conservées et si elles servent à entraîner des modèles. Pour des documents sensibles, une solution locale peut réduire les transferts, à condition de sécuriser aussi les accès et les sauvegardes.",
  },
  {
    question: "Le devis peut-il être envoyé automatiquement ?",
    answer:
      "Techniquement oui, mais ce n’est pas recommandé pour un devis engageant. L’automatisation doit préparer le document et éventuellement le message d’accompagnement. L’artisan garde la validation finale sur les prix, les délais et les conditions.",
  },
  {
    question: "Combien de temps peut-on gagner sur un devis ?",
    answer:
      "Le gain dépend surtout du travail de ressaisie et de recherche de prix. Si vos informations sont capturées sur place et votre catalogue est propre, la préparation du brouillon peut passer de plusieurs dizaines de minutes à une simple relecture. Mesurez votre temps actuel avant de croire une promesse générique.",
  },
  {
    question: "Par quoi commencer si je n’ai encore rien automatisé ?",
    answer:
      "Commencez par nettoyer votre grille de prix, créer des descriptions réutilisables et dicter vos notes de visite. Testez ensuite la préparation d’un brouillon sur quelques devis réels, avec validation humaine, avant d’investir dans un système complet.",
  },
];

const QuelOutilIaDevisArtisanPage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Quel outil IA pour faire ses devis quand on est artisan ?",
        description:
          "Comparaison des approches IA pour préparer un devis d’artisan : assistant généraliste, logiciel métier, dictée vocale et automatisation reliée au catalogue de prix.",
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
            name: "Quel outil IA pour faire ses devis quand on est artisan ?",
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
          <span className="text-gray-300">Outil IA pour devis artisan</span>
        </nav>

        <header className="mb-12 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-[#00FFB3]">
            Questions / réponses pour artisans et TPE
          </span>
          <h1 className="mb-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Quel outil IA pour faire ses devis quand on est artisan ?
          </h1>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-400">
            ChatGPT, logiciel de facturation, dictée vocale ou automatisation
            sur mesure : le bon choix dépend moins du modèle d’IA que de vos
            prix, de vos modèles et de votre façon de travailler sur le terrain.
          </p>
          <p className="mt-5 text-sm text-gray-500">
            Par Cyril Gourdon, consultant IA à Soissons · Publié le 14 décembre
            2026 · Lecture : environ 6 minutes
          </p>
        </header>

        <div className="relative mb-12 overflow-hidden rounded-2xl border border-gray-800 shadow-2xl">
          <img
            src="/images/devis2.jpg"
            alt="Préparation d’un devis d’artisan avec l’aide de l’intelligence artificielle"
            className="h-auto max-h-[450px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
          <p className="absolute bottom-4 left-6 right-6 text-sm font-medium italic text-white sm:text-base">
            « L’IA peut préparer le devis. Elle ne doit jamais inventer vos
            prix. »
          </p>
        </div>

        <section className="mb-14 rounded-2xl border border-[#00FFB3]/30 bg-[#00FFB3]/5 p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-white">
            La réponse courte
          </h2>
          <p className="text-lg leading-relaxed text-gray-200">
            Pour faire ses devis, un artisan ne devrait pas utiliser ChatGPT
            seul. Le meilleur choix est un outil relié à son catalogue de prix,
            à ses modèles de devis et à son logiciel de facturation. L’IA
            prépare le brouillon à partir des notes ou d’une dictée, mais
            l’artisan valide toujours les quantités, les prix, la TVA et les
            conditions avant l’envoi.
          </p>
        </section>

        <section className="mb-16 space-y-5 leading-relaxed">
          <h2 className="text-3xl font-bold text-white">
            Pourquoi ChatGPT seul ne suffit-il pas pour un devis ?
          </h2>
          <p>
            Un assistant IA généraliste écrit bien. Il peut transformer quelques
            notes en descriptions propres, proposer une structure et reformuler
            un texte trop technique. C’est utile, mais un devis n’est pas un
            simple document commercial : il engage votre entreprise sur un
            périmètre, un prix, un délai et des conditions.
          </p>
          <p>
            Le risque n’est pas seulement une phrase maladroite. C’est une
            quantité oubliée, un prix plausible mais faux, une TVA appliquée
            sans tenir compte de la situation, ou une prestation ajoutée alors
            que vous ne l’aviez pas prévue. Plus le texte paraît propre, plus on
            risque de le relire trop vite.
          </p>
          <p>
            La bonne question n’est donc pas « quelle IA écrit le plus beau
            devis ? », mais « quel système reprend mes informations, mes prix et
            mes règles, puis me laisse valider avant l’envoi ? ».
          </p>
        </section>

        <section className="mb-16">
          <h2 className="mb-6 text-3xl font-bold text-white">
            Quelles sont les quatre approches possibles ?
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-gray-800">
            <table className="min-w-[820px] w-full border-collapse bg-gray-900/40 text-left text-sm">
              <thead>
                <tr className="border-b border-gray-800 bg-gray-900">
                  <th className="p-4 font-bold text-white">Approche</th>
                  <th className="p-4 font-bold text-white">Pour qui ?</th>
                  <th className="p-4 font-bold text-white">Points forts</th>
                  <th className="p-4 font-bold text-white">Limites</th>
                  <th className="p-4 font-bold text-white">Verdict</th>
                </tr>
              </thead>
              <tbody>
                {options.map((option) => (
                  <tr
                    key={option.name}
                    className="border-b border-gray-800 align-top last:border-b-0"
                  >
                    <td className="p-4">
                      <strong className="block text-white">
                        {option.name}
                      </strong>
                      <span className="text-gray-500">{option.examples}</span>
                    </td>
                    <td className="p-4">{option.ideal}</td>
                    <td className="p-4">{option.strengths}</td>
                    <td className="p-4">{option.limits}</td>
                    <td className="p-4 font-medium text-[#00FFB3]">
                      {option.verdict}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 leading-relaxed">
            Si vous voulez voir un exemple d’approche sur mesure, consultez
            notre{" "}
            <a
              href="/blog/generateur-devis-artisan"
              className="font-semibold text-[#00FFB3] hover:underline"
            >
              générateur de devis pour artisan
            </a>{" "}
            et la page{" "}
            <a
              href="/outils/devisflow-ia"
              className="font-semibold text-[#00FFB3] hover:underline"
            >
              DevisFlow IA
            </a>
            . L’objectif n’est pas de remplacer votre jugement, mais de
            supprimer la ressaisie entre la visite et le brouillon.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="mb-6 text-3xl font-bold text-white">
            Comment un bon outil IA prépare-t-il un devis ?
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {workflow.map((step) => (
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

        <section className="mb-16 space-y-5 leading-relaxed">
          <h2 className="text-3xl font-bold text-white">
            Quels critères vérifier avant de choisir ?
          </h2>
          <p>
            Avant de comparer les démonstrations, testez l’outil sur trois devis
            réels : un simple, un moyen et un cas avec options ou contraintes.
            Vérifiez ensuite les points suivants.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {criteria.map((criterion) => (
              <li
                key={criterion}
                className="rounded-xl border border-gray-800 bg-gray-900/40 p-4"
              >
                <span className="mr-2 font-bold text-[#00FFB3]">✓</span>
                {criterion}
              </li>
            ))}
          </ul>
          <p>
            Si l’outil ne sait pas expliquer d’où vient un prix, ou s’il
            complète les informations manquantes sans vous prévenir, il n’est
            pas prêt pour vos devis.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="mb-6 text-3xl font-bold text-white">
            Quel outil choisir selon votre volume de devis ?
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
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

        <section className="mb-16 rounded-2xl border border-[#6366F1]/40 bg-gradient-to-r from-[#6366F1]/10 via-gray-900 to-[#00FFB3]/10 p-8 text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">
            Vous ne savez pas par où commencer ?
          </h2>
          <p className="mx-auto mb-6 max-w-2xl leading-relaxed">
            En 20 minutes, nous regardons votre volume de devis, votre logiciel
            actuel, votre grille de prix et le premier flux à automatiser sans
            prendre de risque sur vos marges.
          </p>
          <ContactCTAButton label="Réserver mon diagnostic IA gratuit (20 min)" />
        </section>

        <section className="mb-16 space-y-5 leading-relaxed">
          <h2 className="text-3xl font-bold text-white">
            Que faut-il toujours vérifier avant d’envoyer le devis ?
          </h2>
          <p>
            Même avec un bon outil, la validation humaine reste indispensable.
            Elle doit être rapide, mais systématique. Une checklist courte vaut
            mieux qu’une relecture distraite entre deux rendez-vous.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {validationChecklist.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-gray-800 bg-gray-900/40 p-4"
              >
                <span className="mr-2 font-bold text-[#00FFB3]">□</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-16 space-y-5 leading-relaxed">
          <h2 className="text-3xl font-bold text-white">
            Le devis n’est qu’une partie du temps administratif
          </h2>
          <p>
            Automatiser le brouillon ne suffit pas si les relances, les factures
            et les pièces comptables restent dispersées. Le vrai gain vient
            d’une chaîne simple : demande qualifiée, visite documentée, devis
            validé, relance préparée, facture émise et paiement suivi.
          </p>
          <p>
            Pour replacer les devis dans l’ensemble de votre organisation, lisez
            notre{" "}
            <a
              href="/blog/comment-gagner-du-temps-administratif-tpe"
              className="font-semibold text-[#00FFB3] hover:underline"
            >
              guide pour gagner du temps sur l’administratif en TPE
            </a>
            , puis comparez avec nos pages{" "}
            <a
              href="/administration"
              className="font-semibold text-[#00FFB3] hover:underline"
            >
              Administration
            </a>{" "}
            et{" "}
            <a
              href="/comptabilite"
              className="font-semibold text-[#00FFB3] hover:underline"
            >
              Comptabilité
            </a>
            .
          </p>
        </section>

        <section id="faq" className="mb-16 scroll-mt-28">
          <h2 className="mb-6 text-3xl font-bold text-white">
            Questions fréquentes sur l’IA et les devis d’artisan
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-gray-800 bg-gray-900/40 p-6"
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
            Préparez vos devis plus vite, sans laisser l’IA décider de vos prix
          </h2>
          <p className="mx-auto mb-8 max-w-2xl leading-relaxed">
            AlicIA-GPT accompagne les artisans et TPE depuis Soissons, dans
            l’Aisne, l’Oise, la Marne et le nord de la Seine-et-Marne, ainsi
            qu’en visio partout en France. Nous partons de vos prix, de vos
            modèles et de votre façon de travailler.
          </p>
          <ContactCTAButton label="Réserver mon diagnostic IA gratuit (20 min)" />
        </section>
      </main>
    </div>
  );
};

export default QuelOutilIaDevisArtisanPage;

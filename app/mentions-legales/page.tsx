import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Mentions Légales | AlicIA-GPT",
    template: "%s | AlicIA-GPT",
  },
  description:
    "Mentions légales du site AlicIA-GPT, activité de conseil en intelligence artificielle portée par la coopérative ESSOR. Informations sur l'éditeur, l'hébergeur, la propriété intellectuelle et le traitement des données. Interventions depuis Soissons.",
  keywords: [
    "mentions légales",
    "éditeur du site",
    "hébergeur Vercel",
    "propriété intellectuelle",
    "droit d'auteur",
    "RGPD",
    "protection des données",
    "CNIL",
    "droit applicable",
    "tribunal compétent Beauvais",
    "SIRET",
    "TVA intracommunautaire",
    "AlicIA-GPT",
    "ESSOR",
    "consultant IA Soissons",
    "agence IA Aisne",
  ],
  authors: [{ name: "Cyril Gourdon" }],
  openGraph: {
    title: "Mentions Légales | AlicIA-GPT",
    description:
      "Mentions légales du site AlicIA-GPT. Informations sur l'éditeur, l'hébergeur, la propriété intellectuelle et le traitement des données.",
    type: "website",
    locale: "fr_FR",
    siteName: "AlicIA-GPT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mentions Légales | AlicIA-GPT",
    description:
      "Mentions légales du site AlicIA-GPT. Informations sur l'éditeur, l'hébergeur, la propriété intellectuelle et le traitement des données.",
  },
};

const MentionsLegalesPage = () => {
  return (
    <div className="bg-[#0A0A0A] text-gray-300 antialiased min-h-screen">
      <main className="container mx-auto px-4 py-16">
        {/* Titre principal */}
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">
          Mentions Légales
        </h1>
        <div className="space-y-10 text-gray-300">
          {/* Éditeur */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">
              1. Éditeur du site
            </h2>
            <p>
              <strong>Éditeur :</strong> ESSOR SCIC SARL à capital variable —
              capital social 10 000 € — RCS Beauvais 827 987 595
              <br />
              <strong>Activité :</strong> AlicIA-GPT — Agence IA &amp;
              Consulting, activité de Cyril Gourdon
              <br />
              <strong>Forme juridique :</strong> L&apos;activité de Cyril
              Gourdon est exercée dans le cadre d&apos;un Contrat d&apos;Appui
              au Projet d&apos;Entreprise (CAPE), en application de la loi n°
              2003-721 du 1er août 2003, dont ESSOR assure la gestion.
              <br />
              <strong>SIRET ESSOR (siège) :</strong> 827 987 595 00028
              <br />
              <strong>TVA intracommunautaire ESSOR :</strong> FR86827987595
              <br />
              <strong>Siège social :</strong> 20 avenue Jean Rostand, 60000
              Beauvais, France
              <br />
              <strong>Base d&apos;intervention :</strong> Cyril Gourdon est basé
              à Soissons (02200) et intervient sur site ou en visio dans
              l&apos;Aisne (02), l&apos;Oise (60), la Marne (51) et le nord de
              la Seine-et-Marne (77).
              <br />
              <strong>Téléphone :</strong> +33 6 15 60 33 44
              <br />
              <strong>Email :</strong> contact@alicia-gpt.com
              <br />
              <strong>Directeur de la publication :</strong> Cyril Gourdon
              <br />
              <strong>Site ESSOR :</strong>{" "}
              <a
                href="https://cooperative-essor.com"
                className="text-blue-400 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://cooperative-essor.com
              </a>
            </p>
          </section>
          {/* Hébergement */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">
              2. Hébergement
            </h2>
            <p>
              Ce site est hébergé par :<br />
              <strong>Vercel Inc.</strong>
              <br />
              340 S Lemon Ave #4133
              <br />
              Walnut, CA 91789, États-Unis
              <br />
              <br />
              Site web :{" "}
              <a
                href="https://vercel.com"
                className="text-blue-400 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://vercel.com
              </a>
            </p>
            <br />
            <p>
              Cet hébergement concerne le site vitrine. Il est distinct des
              solutions IA mises en place pour les clients, qui privilégient un
              déploiement local (Ollama / Mistral), afin que leurs données
              métier ne quittent pas leur périmètre.
            </p>
          </section>
          {/* Propriété intellectuelle */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">
              3. Propriété intellectuelle
            </h2>
            <p>
              Tous les contenus présents sur ce site (textes, images, logos,
              graphismes, vidéos, outils IA, code source, etc.) sont la
              propriété exclusive d&apos;ESSOR, pour l&apos;activité AlicIA-GPT
              de Cyril Gourdon, ou font l&apos;objet d&apos;une licence
              d&apos;utilisation.
            </p>
            <br />
            <p>
              Toute reproduction, représentation, modification, publication,
              adaptation totale ou partielle des éléments du site, quel que soit
              le moyen ou le procédé utilisé, est interdite sans
              l&apos;autorisation écrite préalable de l&apos;éditeur.
            </p>
          </section>
          {/* Données personnelles & RGPD */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">
              4. Données personnelles (RGPD)
            </h2>
            <p>
              Responsable du traitement : ESSOR, pour l&apos;activité AlicIA-GPT
              de Cyril Gourdon.
            </p>
            <br />
            <p>
              Conformément au Règlement Général sur la Protection des Données
              (RGPD) et à la loi Informatique et Libertés, vous disposez
              d&apos;un droit d&apos;accès, de rectification, d&apos;effacement,
              de portabilité et d&apos;opposition concernant vos données
              personnelles.
            </p>
            <br />
            <p>Ces données sont collectées uniquement pour :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Répondre à vos demandes via le formulaire de contact</li>
              <li>Vous envoyer des informations si vous y avez consenti</li>
              <li>
                Améliorer l&apos;expérience utilisateur via des outils
                anonymisés
              </li>
            </ul>
            <br />
            <p>
              Aucune donnée n&apos;est revendue à des tiers. Les données
              transmises via ce site (formulaire de contact, chatbot) peuvent
              être traitées par nos prestataires techniques, dont
              l&apos;hébergeur Vercel Inc. (États-Unis), dans le respect du
              RGPD.
            </p>
            <br />
            <p>
              Pour exercer vos droits, contactez-nous à :{" "}
              <span className="text-white">contact@alicia-gpt.com</span>
            </p>
          </section>
          {/* Cookies */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">
              5. Cookies
            </h2>
            <p>
              Ce site utilise uniquement des cookies strictement nécessaires à
              son fonctionnement et à la mémorisation de votre choix de
              consentement (bandeau cookies). Aucun cookie publicitaire
              n&apos;est déposé.
            </p>
            <br />
            <p>
              Les cookies non essentiels, notamment ceux liés au chatbot ou à la
              mesure d&apos;audience, ne sont déposés qu&apos;après votre
              consentement. Vous pouvez retirer ce consentement à tout moment
              via le bandeau de consentement ou en configurant votre navigateur.
              Cela n&apos;empêchera pas le bon fonctionnement du site.
            </p>
          </section>
          {/* Responsabilité */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">
              6. Limitation de responsabilité
            </h2>
            <p>
              L&apos;éditeur s&apos;efforce de fournir des informations fiables,
              mais ne peut garantir l&apos;exactitude, la complétude ou
              l&apos;actualité des contenus.
            </p>
            <br />
            <p>
              L&apos;utilisation des outils, conseils ou documents mis à
              disposition sur ce site se fait sous la seule responsabilité de
              l&apos;utilisateur.
            </p>
            <br />
            <p>
              L&apos;éditeur décline toute responsabilité en cas de préjudice
              direct ou indirect lié à l&apos;utilisation du site ou des
              services proposés.
            </p>
          </section>
          {/* Loi applicable */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">
              7. Loi applicable
            </h2>
            <p>
              Les présentes mentions légales sont régies par la loi française.
              En cas de litige, les parties s&apos;engagent à rechercher une
              solution amiable avant toute action judiciaire. À défaut, les
              tribunaux de Beauvais, dans le ressort du siège social de
              l&apos;éditeur, seront seuls compétents.
            </p>
          </section>
        </div>
        {/* Retour utile */}
        <div className="mt-12 text-center">
          <p className="text-gray-400">
            Des questions sur nos mentions légales ?
          </p>
          <p className="text-gray-300 mt-2">
            Notre chatbot est là pour vous éclairer en quelques clics.
          </p>
        </div>
      </main>
    </div>
  );
};

export default MentionsLegalesPage;

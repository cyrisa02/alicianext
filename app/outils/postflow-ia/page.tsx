import type { Metadata } from "next";
import Link from "next/link";
import ContactCTAButton from "../../../components/ContactCTAButton";
import { JsonLd } from "@/components/JsonLd";
import { buildSoftwareApplicationSchema } from "@/lib/schema";
import UpsellSiteWeb from "@/components/UpsellSiteWeb";

export const metadata: Metadata = {
  title: {
    default:
      "PostFlow IA : vos posts réseaux sociaux en 30 secondes | AlicIA-GPT",
    template: "%s | AlicIA-GPT",
  },
  description:
    "PostFlow IA génère un post Facebook ou Instagram prêt à publier à partir d'une simple photo de chantier. Texte accrocheur, hashtags locaux, appel à l'action. Solution souveraine, conforme RGPD et IA Act.",
  keywords: [
    "PostFlow IA",
    "générateur de posts IA",
    "post Facebook artisan",
    "post Instagram artisan",
    "réseaux sociaux artisan IA",
    "automatisation réseaux sociaux",
    "communication artisan",
    "marketing local IA",
    "SaaS réseaux sociaux souverain",
    "RGPD réseaux sociaux",
    "IA Act",
    "AlicIA-GPT",
  ],
  authors: [{ name: "Cyril Gourdon" }],
  openGraph: {
    title:
      "PostFlow IA : vos posts réseaux sociaux en 30 secondes | AlicIA-GPT",
    description:
      "Une photo de chantier, un post Facebook prêt à publier en 30 secondes. Solution souveraine pour artisans et PME locales.",
    type: "article",
    locale: "fr_FR",
    siteName: "AlicIA-GPT",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "PostFlow IA : vos posts réseaux sociaux en 30 secondes | AlicIA-GPT",
    description:
      "Une photo de chantier, un post Facebook prêt à publier en 30 secondes.",
  },
};

const appData = {
  name: "PostFlow IA",
  description:
    "Générateur de posts réseaux sociaux pour artisans : à partir d'une simple photo de chantier, PostFlow IA produit un post Facebook ou Instagram complet (texte accrocheur, hashtags locaux, appel à l'action) en moins de 30 secondes. Solution souveraine, conforme RGPD et IA Act.",
  applicationCategory: "BusinessApplication",
  url: "https://www.alicia-gpt.com/outils/postflow-ia",
  offers: {
    price: "19",
    priceCurrency: "EUR",
    description: "19 € HT/mois, sans engagement. 14 jours d'essai gratuit.",
    availability: "https://schema.org/InStock",
    eligibleRegion: "FR",
  },
};

export default function PostFlowIAPage() {
  return (
    <div className="bg-[#0A0A0A] text-gray-300 antialiased min-h-screen pt-24 pb-16">
      <JsonLd data={buildSoftwareApplicationSchema(appData)} />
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
                href="/outils"
                className="hover:text-[#00FFB3] transition-colors"
              >
                Outils
              </Link>
            </li>
            <li>›</li>
            <li className="text-gray-300">PostFlow IA</li>
          </ol>
        </nav>

        {/* En-tête de page */}
        <div className="text-center mb-12">
          <span className="inline-block text-[#8B5CF6] font-semibold text-sm uppercase tracking-wider mb-3">
            📱 Outil IA Souverain
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            PostFlow IA : vos posts réseaux sociaux en 30 secondes
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Vous prenez une photo de votre chantier, PostFlow IA rédige un post
            Facebook ou Instagram prêt à publier : texte accrocheur, hashtags
            locaux, appel à l'action. Publié en 30 secondes, sans y passer une
            heure.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Publié le 26 novembre 2026 • Par Cyril Gourdon
          </p>
        </div>

        {/* Image hero */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl border border-gray-800 relative">
          <img
            src="/images/post-fb.png"
            alt="PostFlow IA - Génération automatique de posts Facebook et Instagram à partir d'une photo de chantier"
            className="w-full h-auto object-cover max-h-[450px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"></div>
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block bg-[#8B5CF6] text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
              SaaS Souverain • RGPD & IA Act
            </span>
          </div>
        </div>

        {/* Accroche narrative */}
        <div className="mb-12 p-8 bg-gray-900/60 border border-gray-800 rounded-2xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#8B5CF6] to-[#00FFB3]"></div>
          <p className="text-gray-200 text-lg leading-relaxed">
            Vous venez de finir un beau chantier. La cuisine est nickel, la
            salle de bain est impeccable, la toiture est refaite. Vous savez que{" "}
            <strong className="text-white">
              c'est exactement le genre de photo qui ferait venir des clients
            </strong>
            . Vous ouvrez Facebook… et vous restez bloqué devant l'écran blanc.
            Qu'est-ce que je vais écrire ? Quels hashtags mettre ? Comment
            appeler les gens à me contacter ?
          </p>
          <p className="text-gray-200 text-lg leading-relaxed mt-4 font-semibold">
            Résultat : la photo reste dans votre téléphone. Et le post ne part
            jamais.
          </p>
          <p className="text-gray-200 text-lg leading-relaxed mt-4 font-semibold">
            J'ai créé PostFlow IA pour régler ce problème.
          </p>
        </div>

        {/* Section Le résultat */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Le résultat ?</h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            Vous ouvrez PostFlow IA sur votre téléphone. Vous uploadez la photo
            de votre chantier fini (la cuisine, la salle de bain, la toiture, le
            jardin paysager…). Vous précisez en une ligne le métier et la ville.
          </p>
          <p className="text-gray-300 leading-relaxed mb-6">
            En moins de 30 secondes, vous recevez un post complet :
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "un texte accrocheur qui raconte le chantier",
              "des emojis bien placés pour capter l'œil",
              "des hashtags locaux ciblés (#PlombierSoissons, #RénovationAisne…)",
              "un appel à l'action clair (demande de devis, appel, message)",
              "une version Facebook et une version Instagram",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-[#00FFB3] font-bold text-lg">✓</span>
                <span className="text-gray-200">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-gray-300 leading-relaxed">
            Vous copiez, vous collez, vous publiez.{" "}
            <strong className="text-white">
              Votre page Facebook revient à la vie, et vos prospects locaux vous
              voient enfin.
            </strong>
          </p>
        </section>

        {/* Section Ce que fait l'outil */}
        <section className="mb-12 p-8 bg-gradient-to-b from-gray-900/80 to-gray-900/40 border border-gray-800 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            Ce que fait l'outil
          </h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            PostFlow IA fait appel à{" "}
            <strong className="text-white">
              deux intelligences artificielles spécialisées
            </strong>
            , orchestrées par un programme en Python.
          </p>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#8B5CF6]/20 flex items-center justify-center text-[#8B5CF6] font-bold flex-shrink-0">
                01
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  La première IA analyse la photo
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Elle identifie le type de chantier (rénovation cuisine, pose
                  de carrelage, réfection de toiture…), les matériaux utilisés,
                  la qualité de finition. Elle comprend ce que voit un client
                  potentiel.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#8B5CF6]/20 flex items-center justify-center text-[#8B5CF6] font-bold flex-shrink-0">
                02
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  La deuxième IA rédige le post
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Elle écrit un texte marketing adapté aux réseaux sociaux : ton
                  humain, storytelling court, hashtags géolocalisés,
                  call-to-action. Deux versions : Facebook (plus détaillé) et
                  Instagram (plus visuel).
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#8B5CF6]/20 flex items-center justify-center text-[#8B5CF6] font-bold flex-shrink-0">
                03
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Python fait le chef d'orchestre
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Il fait circuler l'information d'une étape à l'autre, injecte
                  votre ville et votre métier dans les hashtags, et vous renvoie
                  le post formaté, prêt à copier-coller.
                </p>
              </div>
            </div>
          </div>
          <p className="text-gray-200 leading-relaxed mt-6 italic">
            Résultat : votre page Facebook publie 2 à 3 fois par semaine sans
            que vous y pensiez. Vos prospects locaux vous voient actif,
            professionnel, et ils vous appellent.
          </p>
        </section>

        {/* Section Comment ça marche pour vous */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">
            Comment ça marche pour vous
          </h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            PostFlow IA est un <strong className="text-white">SaaS</strong>,
            c'est-à-dire un logiciel en ligne. Concrètement :
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Rien à installer sur votre ordinateur ou votre téléphone",
              "Aucun serveur à gérer, aucune mise à jour à faire",
              "Accessible partout : au bureau, sur un chantier, dans la camionnette",
              "Abonnement mensuel : pas de gros investissement de départ, vous payez uniquement quand vous l'utilisez",
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 bg-gray-900/50 border border-gray-800 rounded-xl"
              >
                <span className="text-[#00FFB3] font-bold text-lg flex-shrink-0">
                  ✓
                </span>
                <span className="text-gray-300 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section Bénéfices */}
        <section className="mb-12 p-8 bg-gradient-to-b from-[#8B5CF6]/5 to-gray-900/40 border border-[#8B5CF6]/30 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            Les bénéfices concrets pour votre activité
          </h2>
          <div className="space-y-4">
            {[
              {
                titre: "Votre page Facebook revit",
                desc: "2 à 3 posts par semaine sans y passer une heure. L'algorithme vous remet en avant.",
              },
              {
                titre: "Visibilité locale ciblée",
                desc: "Hashtags géolocalisés (#PlombierSoissons, #RénovationAisne) : vos prospects du coin vous trouvent.",
              },
              {
                titre: "Image professionnelle",
                desc: "Des posts bien rédigés, avec storytelling : vous passez pour un pro, pas un bricoleur du dimanche.",
              },
              {
                titre: "30 minutes gagnées par post",
                desc: "Le temps de réfléchir à quoi écrire, c'est du temps de chantier en plus.",
              },
              {
                titre: "Multi-métiers",
                desc: "Plomberie, électricité, maçonnerie, peinture, paysagiste, menuiserie… Un seul outil pour tout.",
              },
            ].map((benefice, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-[#00FFB3] font-bold text-lg flex-shrink-0">
                  ✅
                </span>
                <div>
                  <strong className="text-white">{benefice.titre} : </strong>
                  {"  "}
                  <span className="text-gray-300 text-sm">{benefice.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Maillage vers l'offre Site Web */}
        <UpsellSiteWeb
          toolName="PostFlow IA"
          intro="Des posts bien rédigés, c'est parfait… à condition qu'on puisse vous trouver. Si votre site ne remonte pas sur Google quand un prospect tape 'plombier Soissons', vos posts Facebook tournent à moitié vide. Un site pro + des posts réguliers = la combinaison gagnante."
        />

        {/* Conclusion */}
        <section className="mb-12 p-8 bg-gray-900/60 border border-gray-800 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-4">Conclusion</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Un artisan n'a pas à choisir entre finir son chantier et faire sa
            com'. L'IA prend en charge la rédaction, vous gardez le savoir-faire
            et la relation : c'est vous qui signez le devis, pas un algorithme.
          </p>
          <p className="text-gray-200 text-lg font-semibold italic">
            Et vous, ça fait combien de temps que votre dernier post Facebook
            date ?
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Dites-le-moi en commentaire, ça m'intéresse.
          </p>
        </section>

        {/* Appel à l'action final */}
        <div className="text-center bg-gradient-to-r from-[#8B5CF6]/10 via-gray-900 to-[#00FFB3]/10 p-10 rounded-2xl border border-gray-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Vous voulez voir PostFlow IA en action ou l'adapter à votre métier ?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Réservez un échange de 30 minutes pour identifier VOS tâches à
            automatiser, ou demandez une démo en direct.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex-shrink-0">
              <ContactCTAButton label="Réserver un échange de 30 min" />
            </div>
            <div className="flex-shrink-0">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-transparent border-2 border-[#00FFB3] text-[#00FFB3] font-semibold rounded-lg hover:bg-[#00FFB3]/10 transition-colors text-center h-full"
              >
                Demander une démo de PostFlow IA
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

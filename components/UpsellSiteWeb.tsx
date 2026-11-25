import Link from "next/link";

interface UpsellSiteWebProps {
  /** Nom de l'outil pour le fil conducteur (ex: "DevisFlow IA") */
  toolName: string;
  /** Accroche contextuelle propre à l'outil (le "hook" qui relie l'outil au site) */
  intro: string;
  ctaLabel?: string;
}

export default function UpsellSiteWeb({
  toolName,
  intro,
  ctaLabel = "Découvrir le Site Web à 450 €",
}: UpsellSiteWebProps) {
  return (
    <section className="mb-12 p-8 bg-gradient-to-br from-[#6366F1]/10 via-gray-900/60 to-[#00FFB3]/10 border border-[#6366F1]/30 rounded-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#6366F1] to-[#00FFB3]"></div>

      <span className="inline-block text-[#6366F1] font-semibold text-xs uppercase tracking-wider mb-3">
        🧱 La brique qui manque
      </span>

      <h2 className="text-2xl font-bold text-white mb-3">
        Vous n'avez pas encore de site web ?
      </h2>

      <p className="text-gray-300 leading-relaxed mb-4">{intro}</p>

      <p className="text-gray-400 text-sm leading-relaxed mb-6">
        <strong className="text-white">{toolName}</strong> convertit les
        visiteurs en clients. Encore faut‑il qu'ils vous trouvent. Mon offre{" "}
        <strong className="text-[#00FFB3]">Site Web à 450 €</strong> — livrée en
        7 jours, optimisée SEO local et conforme RGPD — est le canal
        d'acquisition qui alimente l'outil.
      </p>

      <div className="flex flex-wrap gap-4 items-center">
        <Link
          href="/offres/site-web-450"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#6366F1] text-white font-semibold rounded-lg hover:bg-[#6366F1]/90 transition-colors"
        >
          {ctaLabel}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </Link>
        <span className="text-gray-500 text-sm">
          450 € TTC • sans abonnement • 7 jours
        </span>
      </div>
    </section>
  );
}

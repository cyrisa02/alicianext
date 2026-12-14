import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.alicia-gpt.com";

  const routes = [
    // 🏠 Pages principales
    { route: "/", priority: 1.0, changeFrequency: "weekly" as const },
    {
      route: "/audit-conseil",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/formations",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/ia-locale-souveraine-pme",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },

    // 🎁 Nouvelles offres (Produit d'appel & Cheval de Troie)
    {
      route: "/offres/site-web-450",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/blog/comment-gagner-du-temps-administratif-tpe",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/blog/quel-outil-ia-devis-artisan",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/formation-ia-financement-artisans-tpe",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },

    {
      route: "/offres/audit-express-ia",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },

    // 🛠️ Services
    { route: "/rh", priority: 0.7, changeFrequency: "monthly" as const },
    {
      route: "/administration",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/marketing-digital",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/comptabilite",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/support-commercial",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    { route: "/juridique", priority: 0.7, changeFrequency: "monthly" as const },
    {
      route: "/sites-web-seo-local",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },

    // 🎯 Pages de soutien et Conversion
    {
      route: "/soutien-createurs",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/solutions-proptech",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/soutien-etudiants-professeurs",
      priority: 0.6,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/soutien-seniors",
      priority: 0.6,
      changeFrequency: "monthly" as const,
    },

    // 🗺️ Pages piliers géographiques (SEO Local)
    {
      route: "/agence-ia-aisne",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/consultant-ia-laon",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/consultant-ia-chateau-thierry",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/consultant-ia-compiegne",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/consultant-ia-noyon",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/consultant-ia-meaux",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/consultant-ia-reims",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/agence-ia-reims-marne",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/consultant-ia-oise",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/consultant-ia-seine-et-marne",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },

    // 🔧 Outils IA
    { route: "/outils", priority: 0.8, changeFrequency: "monthly" as const },
    {
      route: "/outils/devisflow-ia",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/outils/facture-ia",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/outils/memobot",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      route: "/outils/immo-alert-ia",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },

    // 📝 Blog
    { route: "/blog", priority: 0.7, changeFrequency: "weekly" as const },

    // ⚖️ Pages légales
    {
      route: "/mentions-legales",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      route: "/politique-confidentialite",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      route: "/conditions-generales-de-vente",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      route: "/conditions-generales-d-utilisation",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      route: "/conformite-ia-act",
      priority: 0.5,
      changeFrequency: "yearly" as const,
    },
    { route: "/faq", priority: 0.6, changeFrequency: "monthly" as const },
  ];

  // 📝 Articles de blog — dossiers content/*.mdx
  // À chaque nouvel article, ajouter une ligne ici avec sa date de publication.
  // lastModified = date de modification du fichier .mdx, visible dans l'explorateur.
  const blogPosts = [
    {
      slug: "5-idees-recues-ia-artisans",
      lastModified: new Date("2026-09-24T10:30:00+02:00"),
    },
    {
      slug: "anythingllm-et-lmstudio",
      lastModified: new Date("2026-09-29T15:36:00+02:00"),
    },
    {
      slug: "assistant-ia-opportunites-immobilieres",
      lastModified: new Date("2026-11-03T08:43:00+01:00"),
    },
    {
      slug: "atelier-artisan-ai-posts-reseaux-sociaux",
      lastModified: new Date("2026-11-25T17:03:00+01:00"),
    },
    {
      slug: "automatisation-ia-guide-tpe",
      lastModified: new Date("2026-09-24T09:14:00+02:00"),
    },
    {
      slug: "automatisation-quittances-agence-soissons",
      lastModified: new Date("2026-10-01T11:17:00+02:00"),
    },
    {
      slug: "correction-copie-eleve",
      lastModified: new Date("2026-10-21T14:52:00+02:00"),
    },
    {
      slug: "generateur-devis-artisan",
      lastModified: new Date("2026-10-15T10:10:00+02:00"),
    },
    {
      slug: "geo-invisible-chatgpt-pme",
      lastModified: new Date("2026-11-19T10:56:00+01:00"),
    },
    {
      slug: "j-ai-automatise-les-revisions-de-ma-fille",
      lastModified: new Date("2026-09-29T07:42:00+02:00"),
    },
    {
      slug: "jarvis-mon-assistant-ia-personnel",
      lastModified: new Date("2026-09-29T15:59:00+02:00"),
    },
    {
      slug: "memobot-assistant-ia-base-connaissances-pme",
      lastModified: new Date("2026-11-13T07:57:00+01:00"),
    },
    {
      slug: "scan-facture",
      lastModified: new Date("2026-10-20T15:07:00+02:00"),
    },
    {
      slug: "site-web-clients-seo-analytics-cro",
      lastModified: new Date("2026-11-18T15:01:00+01:00"),
    },
    {
      slug: "strava_jarvis",
      lastModified: new Date("2026-09-29T07:15:00+02:00"),
    },
    {
      slug: "usurpation-identite-facebook-signalement",
      lastModified: new Date("2026-11-25T17:19:00+01:00"),
    },
    {
      slug: "veille-immobiliere",
      lastModified: new Date("2026-10-26T15:23:00+01:00"),
    },
  ];

  return [
    ...routes.map(({ route, priority, changeFrequency }) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
    })),
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

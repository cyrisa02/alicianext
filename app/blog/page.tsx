// app/blog/page.tsx
import Link from "next/link";
import { getAllSlugs, getArticleBySlug } from "@/lib/blog";

export default function BlogIndex() {
  const slugs = getAllSlugs();

  // Guide pilier en page TSX autonome :
  // app/blog/comment-gagner-du-temps-administratif-tpe/page.tsx
  // Il n'est pas lu depuis content/, donc on l'ajoute manuellement à la liste.
  const featuredGuide = {
    slug: "comment-gagner-du-temps-administratif-tpe",
    frontmatter: {
      title: "Comment gagner du temps sur l’administratif en TPE grâce à l’IA",
      date: "2026-12-14",
      description:
        "Devis, relances, factures et e-mails : une méthode concrète en 30 jours pour gagner du temps sur l’administratif de votre TPE, avec ou sans IA.",
    },
  };

  type BlogCard = {
    slug: string;
    frontmatter: {
      title: string;
      date: string;
      description: string;
    };
  };

  const articles: BlogCard[] = slugs
    .filter((slug) => slug !== featuredGuide.slug)
    .map((slug) => {
      const article = getArticleBySlug(slug);

      return {
        slug: article.slug,
        frontmatter: {
          title: String(article.frontmatter.title ?? ""),
          date: String(article.frontmatter.date ?? ""),
          description: String(article.frontmatter.description ?? ""),
        },
      };
    });

  articles.push(featuredGuide);

  // Tri par date décroissante
  articles.sort(
    (a, b) =>
      new Date(b.frontmatter.date).getTime() -
      new Date(a.frontmatter.date).getTime(),
  );

  return (
    <div className="bg-[#0A0A0A] text-gray-300 antialiased min-h-screen">
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-12">
          Blog
        </h1>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => {
            const isFeaturedGuide = article.slug === featuredGuide.slug;

            return (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className={
                  isFeaturedGuide
                    ? "block p-6 bg-gray-900/70 border border-[#00FFB3]/50 rounded-xl shadow-lg shadow-[#00FFB3]/5 transition-colors hover:border-[#00FFB3]"
                    : "block p-6 bg-gray-900/50 border border-gray-800 rounded-xl transition-colors hover:border-gray-600"
                }
              >
                {isFeaturedGuide && (
                  <span className="mb-4 inline-block rounded-full bg-[#00FFB3] px-3 py-1 text-xs font-bold uppercase tracking-wide text-black">
                    Guide pilier
                  </span>
                )}

                <h2 className="text-xl font-bold text-white mb-2">
                  {article.frontmatter.title}
                </h2>

                <p className="text-sm text-gray-400 mb-4">
                  {new Date(article.frontmatter.date).toLocaleDateString(
                    "fr-FR",
                    {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    },
                  )}
                </p>

                <p className="text-gray-300 line-clamp-3">
                  {article.frontmatter.description}
                </p>

                {isFeaturedGuide && (
                  <span className="mt-5 inline-block font-semibold text-[#00FFB3]">
                    Lire le guide →
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}

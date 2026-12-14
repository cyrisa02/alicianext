import React from "react";
import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "./icons/SocialIcons";

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Section principale en 5 colonnes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr_1fr] gap-8 mb-8">
          {/* Colonne 1 : Marque & Contact */}
          <div className="text-center lg:text-left">
            <Link
              href="/"
              className="text-2xl font-bold text-white inline-block mb-4 hover:opacity-80 transition-opacity"
            >
              Alic<span className="text-[#6366F1]">IA</span>-GPT
            </Link>
            <p className="text-gray-400 text-sm mb-4">
              Activité de conseil en Intelligence Artificielle portée par la
              coopérative ESSOR dans le cadre d’un Contrat d’Appui au Projet
              d’Entreprise (CAPE). Basé à Soissons, Cyril Gourdon accompagne les
              artisans et TPE dans leur transformation digitale.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <p>Siège ESSOR : 20 avenue Jean Rostand, 60000 Beauvais</p>
              <p>Interventions depuis Soissons (02200)</p>
              <p>
                📞{" "}
                <a
                  href="tel:+33615603344"
                  className="hover:text-blue-400 transition-colors"
                >
                  +33 6 15 60 33 44
                </a>
              </p>
              <p>
                📧{" "}
                <a
                  href="mailto:contact@alicia-gpt.com"
                  className="hover:text-blue-400 transition-colors"
                >
                  contact@alicia-gpt.com
                </a>
              </p>
              <p>
                <strong>SIRET ESSOR : </strong> 827 987 595 00028
              </p>
              <p>
                <strong>TVA : </strong> FR86827987595
              </p>
              <p>Lun. – Ven. : 09:00 – 18:00</p>
              <p>
                <a
                  href="https://cooperative-essor.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Coopérative ESSOR
                </a>
              </p>
            </div>
          </div>

          {/* Colonne 2 : Support & Navigation */}
          <div className="text-center lg:text-left">
            <h3 className="text-white font-semibold mb-4">
              Support & Navigation
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  href="/faq"
                  className="font-medium text-[#6366F1] hover:text-[#00FFB3] transition-colors"
                >
                  Questions Fréquentes (FAQ)
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="hover:text-white transition-colors"
                >
                  Nous Contacter
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="hover:text-white transition-colors"
                >
                  Nos Services
                </Link>
              </li>
              <li>
                <Link
                  href="/outils"
                  className="hover:text-white transition-colors"
                >
                  Réalisations
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-white transition-colors"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Départements d'intervention */}
          <div className="text-center lg:text-left">
            <h3 className="text-white font-semibold mb-4">
              Départements d’intervention
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  href="/agence-ia-aisne"
                  className="hover:text-white transition-colors"
                >
                  Aisne (02) — Soissons
                </Link>
              </li>
              <li>
                <Link
                  href="/consultant-ia-oise"
                  className="hover:text-white transition-colors"
                >
                  Oise (60) — Compiègne
                </Link>
              </li>
              <li>
                <Link
                  href="/agence-ia-reims-marne"
                  className="hover:text-white transition-colors"
                >
                  Marne (51) — Reims
                </Link>
              </li>
              <li>
                <Link
                  href="/consultant-ia-seine-et-marne"
                  className="hover:text-white transition-colors"
                >
                  Seine-et-Marne (77) — Meaux
                </Link>
              </li>
              <li className="pt-2 mt-2 border-t border-gray-800">
                <Link
                  href="/ia-locale-souveraine-pme"
                  className="text-[#00FFB3] hover:text-white transition-colors font-medium"
                >
                  🛡️ IA locale & souveraine
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Pages villes */}
          <div className="text-center lg:text-left">
            <h3 className="text-white font-semibold mb-4">
              Consultant IA par ville
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  href="/agence-ia-aisne"
                  className="hover:text-white transition-colors"
                >
                  Consultant IA à Soissons
                </Link>
              </li>
              <li>
                <Link
                  href="/consultant-ia-laon"
                  className="hover:text-white transition-colors"
                >
                  Consultant IA à Laon
                </Link>
              </li>
              <li>
                <Link
                  href="/consultant-ia-chateau-thierry"
                  className="hover:text-white transition-colors"
                >
                  Consultant IA à Château-Thierry
                </Link>
              </li>
              <li>
                <Link
                  href="/consultant-ia-compiegne"
                  className="hover:text-white transition-colors"
                >
                  Consultant IA à Compiègne
                </Link>
              </li>
              <li>
                <Link
                  href="/consultant-ia-noyon"
                  className="hover:text-white transition-colors"
                >
                  Consultant IA à Noyon
                </Link>
              </li>
              <li>
                <Link
                  href="/consultant-ia-meaux"
                  className="hover:text-white transition-colors"
                >
                  Consultant IA à Meaux
                </Link>
              </li>
              <li>
                <Link
                  href="/consultant-ia-reims"
                  className="hover:text-white transition-colors"
                >
                  Consultant IA à Reims
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 5 : Informations Légales */}
          <div className="text-center lg:text-left">
            <h3 className="text-white font-semibold mb-4">
              Informations Légales
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  href="/mentions-legales"
                  className="hover:text-white transition-colors"
                >
                  Mentions Légales
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-confidentialite"
                  className="hover:text-white transition-colors"
                >
                  Politique de Confidentialité
                </Link>
              </li>
              <li>
                <Link
                  href="/conditions-generales-de-vente"
                  className="hover:text-white transition-colors"
                >
                  CGV
                </Link>
              </li>
              <li>
                <Link
                  href="/conditions-generales-d-utilisation"
                  className="hover:text-white transition-colors"
                >
                  CGU
                </Link>
              </li>
              <li>
                <Link
                  href="/conformite-ia-act"
                  className="hover:text-white transition-colors"
                >
                  Conformité IA Act
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Ligne de séparation et Barre du bas */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Réseaux sociaux */}
          <div className="flex space-x-6">
            <a
              href="https://www.linkedin.com/in/cyril-gourdon/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#0077B5] transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-6 w-6" />
            </a>
            <a
              href="https://github.com/cyrisa02"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="h-6 w-6" />
            </a>
          </div>
          {/* Copyright et Zone géographique */}
          <div className="text-center md:text-right">
            <p className="text-gray-500 text-sm mb-1">
              © {new Date().getFullYear()} AlicIA-GPT. Tous droits réservés.
            </p>
            <p className="text-sm text-gray-500">
              Basé à Soissons • Siège ESSOR à Beauvais • Aisne (02) • Oise (60)
              • Marne (51) • Seine-et-Marne (77)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

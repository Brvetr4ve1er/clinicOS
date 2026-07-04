import type { Metadata } from "next";
import {
  SITE,
  DOCTOR,
  CONTACT,
  LOCATION,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Mentions légales & confidentialité",
  description:
    "Mentions légales, politique de confidentialité et gestion des cookies du site Omni-Diabétologie — Dr Brahim Cherfia, Constantine.",
  alternates: {
    canonical: `${SITE.url}/mentions-legales`,
    languages: {
      fr: `${SITE.url}/mentions-legales`,
      ar: `${SITE.url}/ar/mentions-legales`,
    },
  },
  openGraph: {
    title: "Mentions légales — Omni-Diabétologie",
    description: "Informations légales et politique de confidentialité.",
    url: `${SITE.url}/mentions-legales`,
    type: "website",
  },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "25 mai 2026";

export default function MentionsLegalesPage() {
  return (
    <article className="section">
      <div className="container mx-auto max-w-2xl">
        <header className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Informations légales
          </p>
          <h1 className="mt-2 text-h1 font-display balance">
            Mentions légales & confidentialité
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Dernière mise à jour : {LAST_UPDATED}
          </p>
        </header>

        <nav aria-label="Sommaire" className="mb-10 rounded-2xl bg-card p-4 ring-1 ring-border text-sm">
          <p className="font-semibold text-foreground">Sommaire</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            <li>
              <a href="#mentions" className="hover:text-primary">
                1. Mentions légales
              </a>
            </li>
            <li>
              <a href="#confidentialite" className="hover:text-primary">
                2. Politique de confidentialité
              </a>
            </li>
            <li>
              <a href="#cookies" className="hover:text-primary">
                3. Cookies
              </a>
            </li>
          </ul>
        </nav>

        <div className="prose prose-lg max-w-none text-foreground/85">
          <section id="mentions" className="scroll-mt-24">
            <h2>1. Mentions légales</h2>
            <p>
              Le présent site est édité par <strong>{DOCTOR.fullName}</strong>, médecin
              diabétologue et généraliste exerçant à titre libéral.
            </p>
            <ul>
              <li>
                <strong>Cabinet :</strong> {DOCTOR.cabinetNameFr}
              </li>
              <li>
                <strong>Adresse :</strong> {LOCATION.fullAddressFr}
              </li>
              <li>
                <strong>Téléphone :</strong>{" "}
                <a href={`tel:${CONTACT.phoneCompact}`} dir="ltr">
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <strong>Email :</strong>{" "}
                <a href={`mailto:${CONTACT.emailPrimary}`}>{CONTACT.emailPrimary}</a>
              </li>
            </ul>
            <p>
              <strong>Hébergeur :</strong> Vercel Inc., 440 N Barranca Ave #4133, Covina,
              CA 91723, USA — <a href="https://vercel.com">vercel.com</a>.
            </p>
            <p>
              <strong>Directeur de la publication :</strong> {DOCTOR.fullName}.
            </p>
            <p>
              Le contenu de ce site est fourni à titre informatif. Il ne constitue ni un avis
              médical, ni une consultation. En cas de symptôme ou de question, consultez un
              professionnel de santé.
            </p>
          </section>

          <section id="confidentialite" className="scroll-mt-24">
            <h2>2. Politique de confidentialité</h2>
            <p>
              Ce site est volontairement sobre : il ne demande aucun compte utilisateur et ne
              stocke aucune donnée personnelle.
            </p>
            <h3>Formulaire de rendez-vous</h3>
            <p>
              Le formulaire de rendez-vous ne transmet aucune donnée à un serveur. Il pré-remplit
              un message sur WhatsApp avec les informations que vous avez saisies (prénom,
              téléphone, motif, message). C'est vous qui choisissez ensuite d'envoyer ce message
              au cabinet. Les informations restent donc dans votre conversation WhatsApp et dans
              les serveurs de Meta selon leurs propres conditions.
            </p>
            <h3>Statistiques d'audience</h3>
            <p>
              Avec votre accord, le site utilise Google Analytics 4 avec une adresse IP anonymisée
              pour mesurer l'audience et améliorer le service. Aucune donnée nominative n'est
              collectée par cet outil.
            </p>
            <h3>Vos droits</h3>
            <p>
              Vous pouvez à tout moment demander la suppression de votre conversation WhatsApp
              avec le cabinet en nous écrivant à{" "}
              <a href={`mailto:${CONTACT.emailPrimary}`}>{CONTACT.emailPrimary}</a>.
            </p>
          </section>

          <section id="cookies" className="scroll-mt-24">
            <h2>3. Cookies</h2>
            <p>
              Ce site utilise uniquement les cookies techniques nécessaires à son fonctionnement
              et, le cas échéant, les cookies de mesure d'audience anonyme déposés par Google
              Analytics 4.
            </p>
            <p>
              Vous pouvez désactiver ces cookies depuis les paramètres de votre navigateur ou
              installer un module additionnel de désactivation de Google Analytics, disponible à
              l'adresse{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
              >
                tools.google.com/dlpage/gaoptout
              </a>
              .
            </p>
            <p>
              Aucun cookie publicitaire, de profilage ou de revente n'est utilisé sur ce site.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

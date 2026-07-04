import type { Metadata } from "next";
import {
  CalendarPlus,
  Stethoscope,
  ClipboardCheck,
  FileText,
  Pill,
  CreditCard,
  ClipboardList,
  Video,
  Phone,
  Mail,
} from "lucide-react";
import { SITE, CONTACT } from "@/lib/constants";
import { getGroupedHoursSummary } from "@/lib/utils/hours";
import { ReservationForm } from "@/components/forms/ReservationForm";

export const metadata: Metadata = {
  title: "Prendre rendez-vous",
  description:
    "Réservez votre consultation au cabinet du Dr Cherfia à Constantine via WhatsApp. Téléconsultation possible. Horaires, documents à apporter et déroulement.",
  alternates: {
    canonical: `${SITE.url}/reservation`,
    languages: {
      fr: `${SITE.url}/reservation`,
      ar: `${SITE.url}/ar/reservation`,
    },
  },
  openGraph: {
    title: "Prendre rendez-vous — Dr Brahim Cherfia",
    description:
      "Cabinet ou téléconsultation : prenez RDV en moins d'une minute sur WhatsApp.",
    url: `${SITE.url}/reservation`,
    type: "website",
  },
};

const STEPS = [
  {
    icon: CalendarPlus,
    title: "Prise de RDV",
    body:
      "Envoyez votre message sur WhatsApp avec votre prénom, motif et créneau souhaité. Nous confirmons rapidement.",
  },
  {
    icon: Stethoscope,
    title: "Consultation",
    body:
      "Au cabinet ou en téléconsultation : examen clinique, écoute, explications claires et plan de soin personnalisé.",
  },
  {
    icon: ClipboardCheck,
    title: "Suivi",
    body:
      "Vous repartez avec un compte-rendu et des consignes. Un rappel WhatsApp est possible pour les suivis.",
  },
];

const CHECKLIST = [
  { icon: CreditCard, label: "Carte d'identité ou pièce d'identité" },
  { icon: FileText, label: "Ordonnances précédentes" },
  { icon: ClipboardList, label: "Derniers bilans biologiques (glycémie, HbA1c, etc.)" },
  { icon: Pill, label: "Liste des médicaments en cours" },
];

export default function ReservationPage() {
  const hours = getGroupedHoursSummary("fr");
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient pattern-overlay relative">
        <div className="container relative z-10 py-16 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
            Réservation
          </p>
          <h1 className="mt-2 text-display text-white balance max-w-3xl">
            Prendre rendez-vous
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/85 pretty md:text-lg">
            Simple, rapide, sans attente — un message WhatsApp suffit. Choisissez consultation au
            cabinet ou téléconsultation.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="section">
        <div className="container mx-auto max-w-2xl">
          <ReservationForm variant="page" locale="fr" />
        </div>
      </section>

      {/* Comment se déroule une consultation */}
      <section className="section section-alt">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-h2 font-display balance">
              Comment se déroule une consultation ?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Trois étapes simples, pensées pour vous mettre à l'aise.
            </p>
          </div>
          <ol className="mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="relative flex flex-col gap-3 rounded-2xl bg-card p-6 ring-1 ring-border"
              >
                <span className="absolute -top-3 left-6 inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-light text-primary">
                  <step.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg leading-snug">{step.title}</h3>
                <p className="text-sm text-muted-foreground pretty">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* À apporter */}
      <section className="section">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-h2 font-display balance">Ce qu'il faut apporter</h2>
          <p className="mt-3 text-muted-foreground">
            Pour gagner du temps lors de la consultation, pensez à préparer :
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {CHECKLIST.map((item) => (
              <li
                key={item.label}
                className="flex items-start gap-3 rounded-2xl bg-card p-4 ring-1 ring-border"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm text-foreground/85">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Téléconsultation */}
      <section className="section section-alt">
        <div className="container mx-auto max-w-3xl">
          <div className="rounded-2xl bg-card p-6 ring-1 ring-border md:p-8">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary">
                <Video className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-h3 font-display">Téléconsultation</h2>
                <p className="mt-2 text-sm text-foreground/85 pretty">
                  Pour les suivis simples, le renouvellement d'ordonnance ou les questions cliniques,
                  une consultation par vidéo WhatsApp est possible. Indiquez « téléconsultation »
                  dans votre message — nous vous transmettrons le créneau et les instructions
                  d'appel vidéo.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <li>· Préparez vos derniers résultats et la liste de vos médicaments.</li>
                  <li>· Choisissez un endroit calme avec une bonne connexion.</li>
                  <li>· Une ordonnance peut être envoyée par message ou e-mail si nécessaire.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 rounded-2xl bg-card p-6 ring-1 ring-border md:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-primary">
                Contact direct
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                  <a
                    href={`tel:${CONTACT.phoneCompact}`}
                    className="font-medium text-foreground hover:text-primary"
                    dir="ltr"
                  >
                    {CONTACT.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                  <a
                    href={`mailto:${CONTACT.emailPrimary}`}
                    className="break-all text-foreground hover:text-primary"
                  >
                    {CONTACT.emailPrimary}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-primary">
                Horaires d'ouverture
              </h3>
              <dl className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {hours.map((row) => (
                  <div key={row.label} className="flex justify-between gap-3">
                    <dt>{row.label}</dt>
                    <dd className="text-foreground/85">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

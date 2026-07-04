import type { Metadata } from "next";
import { SITE, DOCTOR } from "@/lib/constants";
import { buildReservationWhatsApp } from "@/lib/utils/whatsapp";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { DoctorAvatar } from "@/components/doctor/DoctorAvatar";
import { CertificationList } from "@/components/trust/CertificationList";

export const metadata: Metadata = {
  title: "À propos — Dr Brahim Cherfia",
  description:
    "Diabétologue et médecin généraliste à Constantine depuis plus de 10 ans, Dr Brahim Cherfia exerce une médecine d'écoute centrée sur le patient.",
  alternates: {
    canonical: `${SITE.url}/a-propos`,
    languages: {
      fr: `${SITE.url}/a-propos`,
      ar: `${SITE.url}/ar/a-propos`,
    },
  },
  openGraph: {
    title: "À propos du Dr Brahim Cherfia — Diabétologue à Constantine",
    description:
      "Plus de 10 ans d'expérience en diabétologie, médecine générale et suivi chronique. IDF/EASD certifié.",
    url: `${SITE.url}/a-propos`,
    type: "profile",
  },
};

const FORMATIONS = [
  { year: "2024", label: "20ème Cours International de Diabétologie — JMS Pr Malek" },
  { year: "2023–2025", label: "Cycle continu IDF / EASD — Études en diabétologie" },
  { year: "2023", label: "Diabète et Ramadan (DAR) — Certificat IDF-DAR" },
  { year: "Continu", label: "Médecine générale et suivi des maladies chroniques" },
  { year: "Continu", label: "ECG et échographie en cabinet" },
];

export default function AboutPage() {
  const reservationHref = buildReservationWhatsApp({ firstName: "", locale: "fr" });

  return (
    <>
      {/* Hero strip */}
      <section className="hero-gradient pattern-overlay relative">
        <div className="container relative z-10 grid items-center gap-8 py-16 md:grid-cols-[auto_1fr] md:py-20">
          <DoctorAvatar size="xl" rounded="2xl" />
          <div className="space-y-3 text-center md:text-start">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
              {DOCTOR.title.fr}
            </p>
            <h1 className="text-display text-white balance">{DOCTOR.fullName}</h1>
            <p className="max-w-2xl text-base text-white/85 pretty md:text-lg">
              Plus de 10 ans à accompagner les patients de Constantine — diabète, obésité,
              maladies chroniques et médecine de proximité.
            </p>
          </div>
        </div>
      </section>

      {/* Biographie */}
      <section className="section">
        <div className="container mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Biographie
          </p>
          <h2 className="mt-2 text-h2 font-display">Un médecin de famille pour Constantine</h2>
          <div className="prose prose-lg mt-6 max-w-none text-foreground/85">
            <p>
              Diabétologue et médecin généraliste, j'exerce depuis plus de dix ans au cabinet
              d'El Khroub, Constantine. Ma formation initiale en médecine générale a été complétée
              par un parcours continu en diabétologie, certifié par l'International Diabetes Federation
              (IDF) et l'European Association for the Study of Diabetes (EASD).
            </p>
            <p>
              Ma pratique repose sur un principe simple : prendre le temps. Le temps d'écouter,
              le temps d'expliquer, le temps de comprendre le contexte familial, professionnel
              et culturel de chaque patient. Le diabète, l'obésité, les maladies chroniques —
              ces conditions ne se traitent pas en une visite, elles s'accompagnent dans la durée.
            </p>
            <p>
              Je suis attaché à Constantine et à sa région. Mon engagement, au-delà du cabinet,
              passe par la formation continue, la pédagogie auprès des patients, et la transmission
              d'une information médicale claire — sur les réseaux comme en consultation.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section section-alt">
        <div className="container mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Certifications
          </p>
          <h2 className="mt-2 text-h2 font-display">Formation et accréditations</h2>
          <div className="mt-8">
            <CertificationList variant="timeline" locale="fr" />
          </div>
        </div>
      </section>

      {/* Formations & congrès */}
      <section className="section">
        <div className="container mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Formations & congrès
          </p>
          <h2 className="mt-2 text-h2 font-display">Mise à jour continue</h2>
          <ul className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card">
            {FORMATIONS.map((f) => (
              <li
                key={f.label}
                className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <span className="text-sm font-medium text-foreground">{f.label}</span>
                <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-primary">
                  {f.year}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Patient philosophy quote */}
      <section className="section section-alt">
        <div className="container mx-auto max-w-2xl text-center">
          <blockquote className="font-display text-2xl leading-snug text-foreground md:text-3xl">
            « Je ne traite pas un dossier — j'accompagne une personne. »
          </blockquote>
          <p className="mt-4 text-sm text-muted-foreground">— Dr Brahim Cherfia</p>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-h2 font-display balance">
            Prendre rendez-vous avec Dr Cherfia
          </h2>
          <p className="mt-3 text-muted-foreground">
            Un message WhatsApp suffit. Nous fixons un créneau rapidement.
          </p>
          <div className="mt-6">
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={reservationHref}
                target="_blank"
                rel="noopener noreferrer"
                data-source="about_cta"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Prendre rendez-vous sur WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

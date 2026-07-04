/**
 * Arabic About page. Mirrors (fr)/a-propos/page.tsx — inlined sections with
 * Station A's DoctorAvatar + CertificationList components, all in AR copy.
 */

import type { Metadata } from "next";
import { DOCTOR } from "@/lib/constants";
import { buildReservationWhatsApp } from "@/lib/utils/whatsapp";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { DoctorAvatar } from "@/components/doctor/DoctorAvatar";
import { CertificationList } from "@/components/trust/CertificationList";
import { PhysicianSchema } from "@/components/seo/PhysicianSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { buildPageMetadata } from "@/components/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "نبذة عنا — د. إبراهيم شرفية",
  description:
    "د. إبراهيم شرفية، طبيب السكري والطب العام في قسنطينة منذ أكثر من 10 سنوات. منهج إنساني يصغي إلى المرضى، شهادات IDF/EASD وDAR.",
  path: "/a-propos",
  locale: "ar",
});

const FORMATIONS = [
  { year: "2024", label: "الدورة الدولية العشرون في طب السكري — JMS البروفيسور مالك" },
  {
    year: "2023–2025",
    label: "دورة مستمرة IDF / EASD — دراسات في طب السكري",
  },
  { year: "2023", label: "السكري ورمضان (DAR) — شهادة IDF-DAR" },
  { year: "مستمر", label: "الطب العام ومتابعة الأمراض المزمنة" },
  { year: "مستمر", label: "تخطيط القلب والتصوير بالموجات في العيادة" },
];

export default function ArAboutPage() {
  const reservationHref = buildReservationWhatsApp({
    firstName: "",
    locale: "ar",
  });

  return (
    <>
      <PhysicianSchema locale="ar" rich />
      <BreadcrumbSchema
        items={[
          { name: "الرئيسية", url: "/ar" },
          { name: "نبذة عنا", url: "/ar/a-propos" },
        ]}
      />

      {/* Hero strip */}
      <section className="hero-gradient pattern-overlay relative">
        <div className="container relative z-10 grid items-center gap-8 py-16 md:grid-cols-[auto_1fr] md:py-20">
          <DoctorAvatar size="xl" rounded="2xl" />
          <div className="space-y-3 text-center md:text-start">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
              {DOCTOR.title.ar}
            </p>
            <h1 className="text-display text-white balance">
              {DOCTOR.fullName}
            </h1>
            <p className="max-w-2xl text-base text-white/85 pretty md:text-lg">
              أكثر من 10 سنوات في مرافقة مرضى قسنطينة — السكري، السمنة، الأمراض
              المزمنة، والطب القريب.
            </p>
          </div>
        </div>
      </section>

      {/* Biographie */}
      <section className="section">
        <div className="container mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            السيرة الذاتية
          </p>
          <h2 className="mt-2 text-h2 font-display">
            طبيب عائلة لمدينة قسنطينة
          </h2>
          <div className="prose prose-lg mt-6 max-w-none text-foreground/85">
            <p>
              طبيب السكري والطب العام، أمارس منذ أكثر من عشر سنوات في عيادة
              الخروب بقسنطينة. تكويني الأولي في الطب العام عُزّز بمسار مستمر في
              طب السكري، مُعتمد من الاتحاد الدولي للسكري (IDF) والجمعية
              الأوروبية لدراسة السكري (EASD).
            </p>
            <p>
              منهجي يقوم على مبدأ بسيط: أخذ الوقت الكافي. الوقت للإصغاء، الوقت
              للشرح، الوقت لفهم السياق العائلي والمهني والثقافي لكل مريض. السكري
              والسمنة والأمراض المزمنة — هذه الحالات لا تُعالج في زيارة واحدة،
              بل تُرافَق على المدى الطويل.
            </p>
            <p>
              أنا متعلّق بقسنطينة ومنطقتها. التزامي يتجاوز جدران العيادة عبر
              التكوين المستمر، والتربية الصحية للمرضى، ونقل معلومة طبية واضحة —
              على الشبكات الاجتماعية كما في الاستشارة.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section section-alt">
        <div className="container mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            الشهادات
          </p>
          <h2 className="mt-2 text-h2 font-display">التكوين والاعتمادات</h2>
          <div className="mt-8">
            <CertificationList variant="timeline" locale="ar" />
          </div>
        </div>
      </section>

      {/* Formations & congrès */}
      <section className="section">
        <div className="container mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            التكوينات والمؤتمرات
          </p>
          <h2 className="mt-2 text-h2 font-display">تحديث مستمر</h2>
          <ul className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card">
            {FORMATIONS.map((f) => (
              <li
                key={f.label}
                className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <span className="text-sm font-medium text-foreground">
                  {f.label}
                </span>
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
            «لا أعالج ملفًا — بل أرافق شخصًا.»
          </blockquote>
          <p className="mt-4 text-sm text-muted-foreground">
            — د. إبراهيم شرفية
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-h2 font-display balance">
            احجز موعدًا مع د. شرفية
          </h2>
          <p className="mt-3 text-muted-foreground">
            رسالة واتساب واحدة تكفي. سنحدد الموعد بسرعة.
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
                احجز موعدًا عبر واتساب
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

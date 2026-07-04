/**
 * Arabic reservation page. Mirrors (fr)/reservation/page.tsx — inlined hero +
 * ReservationForm + steps + checklist + télémédecine, all in AR copy.
 */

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
import { CONTACT } from "@/lib/constants";
import { getGroupedHoursSummary } from "@/lib/utils/hours";
import { ReservationForm } from "@/components/forms/ReservationForm";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { buildPageMetadata } from "@/components/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "احجز موعدًا",
  description:
    "احجز موعدًا في عيادة د. شرفية بقسنطينة عبر واتساب. استشارة عن بُعد ممكنة. الساعات، الوثائق التي يجب إحضارها، وتفاصيل سير الاستشارة.",
  path: "/reservation",
  locale: "ar",
});

const STEPS = [
  {
    icon: CalendarPlus,
    title: "حجز الموعد",
    body:
      "أرسل رسالتك عبر واتساب مع اسمك، سبب الاستشارة، والوقت المرغوب. نُؤكد بسرعة.",
  },
  {
    icon: Stethoscope,
    title: "الاستشارة",
    body:
      "في العيادة أو عن بُعد: فحص سريري، إصغاء، شرح واضح، وخطة علاج شخصية.",
  },
  {
    icon: ClipboardCheck,
    title: "المتابعة",
    body:
      "تخرج بتقرير وتعليمات. تذكير واتساب متاح للمتابعات اللاحقة.",
  },
];

const CHECKLIST = [
  { icon: CreditCard, label: "بطاقة الهوية أو وثيقة تعريف" },
  { icon: FileText, label: "الوصفات الطبية السابقة" },
  {
    icon: ClipboardList,
    label: "آخر التحاليل البيولوجية (السكر، HbA1c، إلخ.)",
  },
  { icon: Pill, label: "قائمة الأدوية الحالية" },
];

export default function ArReservationPage() {
  const hours = getGroupedHoursSummary("ar");
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "الرئيسية", url: "/ar" },
          { name: "احجز موعدًا", url: "/ar/reservation" },
        ]}
      />

      {/* Hero */}
      <section className="hero-gradient pattern-overlay relative">
        <div className="container relative z-10 py-16 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
            الحجز
          </p>
          <h1 className="mt-2 text-display text-white balance max-w-3xl">
            احجز موعدًا
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/85 pretty md:text-lg">
            بسيط، سريع، بدون انتظار — رسالة واتساب واحدة تكفي. اختر استشارة في
            العيادة أو عن بُعد.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="section">
        <div className="container mx-auto max-w-2xl">
          <ReservationForm variant="page" locale="ar" />
        </div>
      </section>

      {/* Comment se déroule une consultation */}
      <section className="section section-alt">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-h2 font-display balance">
              كيف تجري الاستشارة؟
            </h2>
            <p className="mt-3 text-muted-foreground">
              ثلاث خطوات بسيطة مصمّمة لراحتك.
            </p>
          </div>
          <ol className="mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="relative flex flex-col gap-3 rounded-2xl bg-card p-6 ring-1 ring-border"
              >
                <span className="absolute -top-3 start-6 inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-light text-primary">
                  <step.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground pretty">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* À apporter */}
      <section className="section">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-h2 font-display balance">ما يجب إحضاره</h2>
          <p className="mt-3 text-muted-foreground">
            لتوفير الوقت خلال الاستشارة، احرص على تحضير:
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
                <h2 className="text-h3 font-display">الاستشارة عن بُعد</h2>
                <p className="mt-2 text-sm text-foreground/85 pretty">
                  للمتابعات البسيطة، وتجديد الوصفات، والأسئلة السريرية، تتوفر
                  استشارة بالفيديو عبر واتساب. أضف عبارة «استشارة عن بُعد» في
                  رسالتك — وسنرسل لك الموعد وتعليمات مكالمة الفيديو.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <li>· جهّز آخر النتائج وقائمة أدويتك.</li>
                  <li>· اختر مكانًا هادئًا مع اتصال جيد.</li>
                  <li>
                    · يمكن إرسال الوصفة الطبية برسالة أو بريد إلكتروني عند
                    الحاجة.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 rounded-2xl bg-card p-6 ring-1 ring-border md:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-primary">
                التواصل المباشر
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
                ساعات العمل
              </h3>
              <dl className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {hours.map((row) => (
                  <div
                    key={row.label}
                    className="flex justify-between gap-3"
                  >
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

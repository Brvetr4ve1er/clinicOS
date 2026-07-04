import { CONTACT, SERVICES_NAV, type ServiceSlug } from "@/lib/constants";

const BASE = `https://wa.me/${CONTACT.phoneWhatsApp}`;

export interface ReservationPayload {
  firstName: string;
  phone?: string;
  service?: ServiceSlug;
  consultationType?: "cabinet" | "teleconsultation";
  message?: string;
  locale?: "fr" | "ar";
}

export function buildReservationWhatsApp(data: ReservationPayload): string {
  const locale = data.locale ?? "fr";
  const serviceTitle = data.service
    ? SERVICES_NAV.find((s) => s.slug === data.service)
    : undefined;

  const lines =
    locale === "ar"
      ? [
          `السلام عليكم دكتور شرفية،`,
          ``,
          `أرغب في حجز موعد.`,
          `الاسم: ${data.firstName}`,
          data.phone ? `الهاتف: ${data.phone}` : null,
          serviceTitle ? `الخدمة: ${serviceTitle.titleAr}` : null,
          data.consultationType
            ? `النوع: ${data.consultationType === "cabinet" ? "في العيادة" : "عبر الفيديو"}`
            : null,
          data.message ? `الرسالة: ${data.message}` : null,
          ``,
          `شكراً.`,
        ]
      : [
          `Bonjour Dr Cherfia,`,
          ``,
          `Je souhaite prendre rendez-vous.`,
          `Nom : ${data.firstName}`,
          data.phone ? `Téléphone : ${data.phone}` : null,
          serviceTitle ? `Service : ${serviceTitle.titleFr}` : null,
          data.consultationType
            ? `Type : ${data.consultationType === "cabinet" ? "Au cabinet" : "Téléconsultation"}`
            : null,
          data.message ? `Message : ${data.message}` : null,
          ``,
          `Merci.`,
        ];

  const text = lines.filter(Boolean).join("\n");
  return `${BASE}?text=${encodeURIComponent(text)}`;
}

export function buildServiceInquiryWhatsApp(
  serviceSlug: ServiceSlug,
  locale: "fr" | "ar" = "fr"
): string {
  const service = SERVICES_NAV.find((s) => s.slug === serviceSlug);
  if (!service) return BASE;
  const title = locale === "ar" ? service.titleAr : service.titleFr;
  const text =
    locale === "ar"
      ? `السلام عليكم دكتور شرفية،\n\nأود الاستفسار عن خدمة "${title}".\n\nشكراً.`
      : `Bonjour Dr Cherfia,\n\nJe souhaite des informations sur "${title}".\n\nMerci.`;
  return `${BASE}?text=${encodeURIComponent(text)}`;
}

export const whatsappBase = BASE;

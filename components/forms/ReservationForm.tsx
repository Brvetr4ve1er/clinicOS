"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES_NAV, type ServiceSlug } from "@/lib/constants";
import { buildReservationWhatsApp } from "@/lib/utils/whatsapp";
import { Events } from "@/lib/utils/analytics";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export interface ReservationFormProps {
  /** "section" — compact card (homepage). "page" — full standalone variant. */
  variant?: "section" | "page";
  locale?: "fr" | "ar";
  className?: string;
  /** Optional pre-selected service. */
  defaultService?: ServiceSlug;
}

const ALGERIAN_PHONE = /^(?:\+?213|0)?[5-7]\d{8}$/;

const MESSAGES = {
  fr: {
    title: "Prendre rendez-vous",
    subtitle: "Simple, rapide, sans attente",
    firstName: "Prénom *",
    firstNamePh: "Votre prénom",
    firstNameErr: "Merci d'indiquer votre prénom (2 caractères minimum).",
    phone: "Téléphone *",
    phonePh: "+213 5 XX XX XX XX",
    phoneErr: "Numéro algérien invalide (ex. : 0561 23 45 67).",
    service: "Motif de consultation *",
    servicePh: "— Choisir un motif —",
    serviceErr: "Sélectionnez un motif de consultation.",
    consultationType: "Type de consultation",
    cabinet: "Au cabinet",
    teleconsultation: "Téléconsultation",
    message: "Message (facultatif)",
    messagePh: "Précisez un symptôme, une heure souhaitée, etc.",
    messageErr: "Votre message ne doit pas dépasser 300 caractères.",
    submit: "Envoyer sur WhatsApp",
    privacy:
      "Vos informations restent dans votre conversation WhatsApp — aucun stockage sur ce site.",
    charCount: (n: number) => `${n} / 300`,
  },
  ar: {
    title: "احجز موعداً",
    subtitle: "بسيط، سريع، بدون انتظار",
    firstName: "الاسم *",
    firstNamePh: "اسمك",
    firstNameErr: "يرجى إدخال اسمك (حرفان على الأقل).",
    phone: "الهاتف *",
    phonePh: "+213 5 XX XX XX XX",
    phoneErr: "رقم جزائري غير صالح (مثال: 0561 23 45 67).",
    service: "سبب الاستشارة *",
    servicePh: "— اختر سبباً —",
    serviceErr: "يرجى اختيار سبب للاستشارة.",
    consultationType: "نوع الاستشارة",
    cabinet: "في العيادة",
    teleconsultation: "عن بُعد",
    message: "رسالة (اختياري)",
    messagePh: "أعراض، وقت مفضل، إلخ.",
    messageErr: "يجب ألا تتجاوز الرسالة 300 حرفاً.",
    submit: "أرسل عبر واتساب",
    privacy:
      "تبقى معلوماتك في محادثة واتساب — لا يتم تخزينها على هذا الموقع.",
    charCount: (n: number) => `${n} / 300`,
  },
};

function buildSchema(t: typeof MESSAGES.fr) {
  return z.object({
    firstName: z
      .string({ required_error: t.firstNameErr })
      .trim()
      .min(2, t.firstNameErr)
      .max(60, t.firstNameErr),
    phone: z
      .string({ required_error: t.phoneErr })
      .trim()
      .regex(ALGERIAN_PHONE, t.phoneErr),
    service: z.enum(
      SERVICES_NAV.map((s) => s.slug) as [ServiceSlug, ...ServiceSlug[]],
      { errorMap: () => ({ message: t.serviceErr }) }
    ),
    consultationType: z.enum(["cabinet", "teleconsultation"]),
    message: z
      .string()
      .max(300, t.messageErr)
      .optional()
      .or(z.literal("")),
  });
}

type FormValues = z.infer<ReturnType<typeof buildSchema>>;

export function ReservationForm({
  variant = "section",
  locale = "fr",
  className,
  defaultService,
}: ReservationFormProps) {
  const t = MESSAGES[locale];
  const prefersReducedMotion = useReducedMotion();
  const [submitted, setSubmitted] = React.useState(false);

  const schema = React.useMemo(() => buildSchema(t), [t]);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "",
      phone: "",
      service: defaultService ?? ("" as ServiceSlug),
      consultationType: "cabinet",
      message: "",
    },
    mode: "onTouched",
  });

  const messageValue = watch("message") ?? "";

  React.useEffect(() => {
    Events.reservationStart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (data: FormValues) => {
    Events.reservationSubmit(data.service);
    Events.whatsappClick("reservation_form", { service: data.service });

    const url = buildReservationWhatsApp({
      firstName: data.firstName,
      phone: data.phone,
      service: data.service,
      consultationType: data.consultationType,
      message: data.message || undefined,
      locale,
    });

    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const wrapperClass =
    variant === "section"
      ? ""
      : "card-soft p-6 md:p-10";

  const motionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-50px" },
        transition: { duration: 0.5, ease: "easeOut" as const },
      };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      {...motionProps}
      className={cn(wrapperClass, className)}
      aria-label={t.title}
    >
      {variant === "page" && (
        <header className="mb-6 text-center">
          <h2 className="text-h2 font-display">{t.title}</h2>
          <p className="mt-2 text-muted-foreground">{t.subtitle}</p>
        </header>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="rdv-firstName">{t.firstName}</Label>
          <Input
            id="rdv-firstName"
            autoComplete="given-name"
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? "rdv-firstName-err" : undefined}
            placeholder={t.firstNamePh}
            {...register("firstName")}
          />
          {errors.firstName && (
            <p id="rdv-firstName-err" role="alert" className="text-xs text-destructive">
              {errors.firstName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="rdv-phone">{t.phone}</Label>
          <Input
            id="rdv-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "rdv-phone-err" : undefined}
            placeholder={t.phonePh}
            {...register("phone")}
          />
          {errors.phone && (
            <p id="rdv-phone-err" role="alert" className="text-xs text-destructive">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 space-y-2">
        <Label htmlFor="rdv-service">{t.service}</Label>
        <select
          id="rdv-service"
          aria-invalid={!!errors.service}
          aria-describedby={errors.service ? "rdv-service-err" : undefined}
          className={cn(
            "flex h-11 w-full rounded-xl border border-input/80 bg-card px-4 py-2 text-sm",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "transition-colors"
          )}
          {...register("service")}
        >
          <option value="">{t.servicePh}</option>
          {SERVICES_NAV.map((s) => (
            <option key={s.slug} value={s.slug}>
              {locale === "ar" ? s.titleAr : s.titleFr}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="rdv-service-err" role="alert" className="text-xs text-destructive">
            {errors.service.message}
          </p>
        )}
      </div>

      <fieldset className="mt-5 space-y-2">
        <legend className="text-sm font-medium text-foreground">
          {t.consultationType}
        </legend>
        <Controller
          control={control}
          name="consultationType"
          render={({ field }) => (
            <div className="grid grid-cols-2 gap-2">
              {(["cabinet", "teleconsultation"] as const).map((value) => {
                const checked = field.value === value;
                return (
                  <label
                    key={value}
                    className={cn(
                      "flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200",
                      checked
                        ? "border-primary bg-primary-light text-primary shadow-soft"
                        : "border-border/70 bg-card text-foreground hover:border-primary/30 hover:-translate-y-px"
                    )}
                  >
                    <input
                      type="radio"
                      className="sr-only"
                      value={value}
                      checked={checked}
                      onChange={() => field.onChange(value)}
                    />
                    {value === "cabinet" ? t.cabinet : t.teleconsultation}
                  </label>
                );
              })}
            </div>
          )}
        />
      </fieldset>

      <div className="mt-5 space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="rdv-message">{t.message}</Label>
          <span className="text-xs text-muted-foreground">
            {t.charCount(messageValue.length)}
          </span>
        </div>
        <Textarea
          id="rdv-message"
          rows={3}
          maxLength={300}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "rdv-message-err" : undefined}
          placeholder={t.messagePh}
          {...register("message")}
        />
        {errors.message && (
          <p id="rdv-message-err" role="alert" className="text-xs text-destructive">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <Button
          type="submit"
          variant="whatsapp"
          size="lg"
          disabled={isSubmitting}
          className="w-full"
        >
          {submitted ? (
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          ) : (
            <WhatsAppIcon className="h-5 w-5" />
          )}
          {t.submit}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Button>
        <p className="text-center text-xs text-muted-foreground">{t.privacy}</p>
      </div>
    </motion.form>
  );
}

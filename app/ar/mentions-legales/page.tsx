/**
 * Arabic legal notices page. Merged mentions légales + privacy + cookies.
 * Mirrors FR (mentions-legales) — narrow container, prose styling.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, LOCATION, SITE, DOCTOR } from "@/lib/constants";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { buildPageMetadata } from "@/components/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "الإشعارات القانونية — د. شرفية",
  description:
    "الإشعارات القانونية، سياسة الخصوصية، وملفات تعريف الارتباط لموقع د. إبراهيم شرفية، طبيب السكري في قسنطينة.",
  path: "/mentions-legales",
  locale: "ar",
  noIndex: false,
});

const LAST_UPDATED = "2026-05-25";

export default function ArMentionsLegalesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "الرئيسية", url: "/ar" },
          { name: "الإشعارات القانونية", url: "/ar/mentions-legales" },
        ]}
      />
      <section className="section">
        <div className="container container-narrow max-w-2xl">
          <header className="mb-10">
            <h1 className="text-h1 mb-2">الإشعارات القانونية</h1>
            <p className="text-sm text-muted-foreground">
              آخر تحديث: {LAST_UPDATED}
            </p>
          </header>

          <article className="prose prose-lg max-w-none text-foreground/85">
            <h2 id="mentions" className="text-h2 mt-12 mb-3">
              ١. الإشعارات القانونية
            </h2>
            <p>
              <strong>صاحب الموقع:</strong> {DOCTOR.fullName} —{" "}
              {DOCTOR.cabinetNameAr}.
            </p>
            <ul>
              <li>
                <strong>العنوان:</strong> {LOCATION.fullAddressAr}
              </li>
              <li>
                <strong>الهاتف:</strong>{" "}
                <a href={`tel:${CONTACT.phoneCompact}`}>{CONTACT.phone}</a>
              </li>
              <li>
                <strong>البريد الإلكتروني:</strong>{" "}
                <a href={`mailto:${CONTACT.emailPrimary}`}>
                  {CONTACT.emailPrimary}
                </a>
              </li>
              <li>
                <strong>الاستضافة:</strong> Vercel Inc., 440 N Barranca Ave
                #4133, Covina, CA 91723, USA.
              </li>
              <li>
                <strong>تطوير:</strong> Omni-Diabétologie — {SITE.url}
              </li>
            </ul>

            <h2 id="confidentialite" className="text-h2 mt-12 mb-3">
              ٢. سياسة الخصوصية
            </h2>
            <p>
              لا يخزّن هذا الموقع أي بيانات شخصية على خوادمه. نموذج حجز الموعد
              يفتح محادثة واتساب لدى المتصفّح أو الهاتف الخاص بك — لا تُرسل
              المعلومات إلى أي خادم تابع للموقع.
            </p>
            <p>
              يتمّ تبادل البيانات المرسلة عبر واتساب مباشرة بينك وبين العيادة،
              ضمن شروط استخدام Meta Platforms, Inc.
            </p>
            <p>
              لممارسة حقّك في الوصول إلى بياناتك أو تعديلها أو حذفها، يمكنك
              مراسلتنا على:{" "}
              <a href={`mailto:${CONTACT.emailPrimary}`}>
                {CONTACT.emailPrimary}
              </a>
              .
            </p>

            <h2 id="cookies" className="text-h2 mt-12 mb-3">
              ٣. ملفات تعريف الارتباط (Cookies)
            </h2>
            <p>
              يستخدم هذا الموقع فقط ملفات تعريف الارتباط الخاصة بـ Google
              Analytics 4 (GA4) لقياس الزيارات بطريقة مجهولة الهوية (تخفي عنوان
              IP). لا توجد ملفات تعريف ارتباط إعلانية.
            </p>
            <p>
              يمكنك تعطيل تعقّب GA4 عبر إعدادات الخصوصية في متصفّحك أو عبر إضافة{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Analytics Opt-out
              </a>
              .
            </p>

            <h2 id="propriete" className="text-h2 mt-12 mb-3">
              ٤. الملكية الفكرية
            </h2>
            <p>
              جميع محتويات هذا الموقع (نصوص، صور، شعارات، تصميم) محمية بموجب
              حقوق المؤلف. كل إعادة إنتاج، حتى جزئية، تتطلّب إذنًا كتابيًا
              مسبقًا.
            </p>

            <h2 id="responsabilite" className="text-h2 mt-12 mb-3">
              ٥. حدود المسؤولية
            </h2>
            <p>
              المعلومات الصحية المقدّمة على هذا الموقع لها قيمة إعلامية. لا
              تحلّ محلّ استشارة طبية مع طبيبك. للحصول على استشارة شخصية، يُرجى
              حجز موعد عبر{" "}
              <Link href="/ar/reservation">صفحة الحجز</Link>.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

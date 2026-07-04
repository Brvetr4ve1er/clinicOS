/**
 * Dr Cherfia's certifications & continued-education credentials.
 * Used by the TrustSection (homepage) and the About page timeline.
 * Spec source: SPEC.md §G.3 — exactly 5 items in this order.
 */

export interface Certification {
  /** Stable identifier — used for keys and anchors. */
  id: string;
  /** Year or year range as string (display-only). */
  year: string;
  titleFr: string;
  titleAr: string;
  /** Issuing body or congress organizer. */
  issuer: string;
  descriptionFr: string;
  descriptionAr: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: "jms-malek-2024",
    year: "2024",
    titleFr: "20ème Cours International de Diabétologie — JMS Pr Malek",
    titleAr: "الدورة الدولية العشرون لطب السكري — JMS البروفسور مالك",
    issuer: "Journées Médicales de Sétif (JMS) — Pr Malek",
    descriptionFr:
      "Cours international annuel de référence en diabétologie, couvrant les avancées thérapeutiques, la prise en charge du diabète de type 1 et 2, et les complications micro- et macro-vasculaires.",
    descriptionAr:
      "دورة دولية سنوية مرجعية في طب السكري، تغطي التطورات العلاجية، التكفل بالسكري من النوعين الأول والثاني، والمضاعفات الوعائية الدقيقة والكبرى.",
  },
  {
    id: "idf-easd-2023-2025",
    year: "2023 — 2025",
    titleFr: "Certificats IDF / EASD — Études continues en Diabétologie",
    titleAr: "شهادات IDF / EASD — الدراسات المستمرة في طب السكري",
    issuer:
      "International Diabetes Federation · European Association for the Study of Diabetes",
    descriptionFr:
      "Cycles de formation continue validés par la Fédération Internationale du Diabète (IDF) et l'Association Européenne pour l'Étude du Diabète (EASD), incluant les recommandations actualisées sur l'insulinothérapie, les nouveaux antidiabétiques et la prévention cardiovasculaire.",
    descriptionAr:
      "دورات تدريب مستمر مُعتمدة من الاتحاد الدولي للسكري (IDF) والجمعية الأوروبية لدراسة السكري (EASD)، تشمل التوصيات المحدّثة حول العلاج بالأنسولين، الأدوية الجديدة المضادة للسكري والوقاية القلبية الوعائية.",
  },
  {
    id: "dar-2023",
    year: "2023",
    titleFr: "Certificat Diabète et Ramadan (DAR)",
    titleAr: "شهادة السكري ورمضان (DAR)",
    issuer: "Diabetes and Ramadan International Alliance",
    descriptionFr:
      "Certification spécialisée dans la prise en charge du diabète pendant le mois de Ramadan : stratification du risque, adaptation des traitements, éducation du patient et gestion des hypo- et hyperglycémies durant le jeûne.",
    descriptionAr:
      "شهادة متخصصة في التكفل بالسكري خلال شهر رمضان: تصنيف المخاطر، تكييف العلاجات، تثقيف المريض وإدارة هبوط وارتفاع نسبة الجلوكوز أثناء الصيام.",
  },
  {
    id: "medecine-generale-fc",
    year: "Formation continue",
    titleFr: "Médecine générale et suivi chronique",
    titleAr: "الطب العام والمتابعة المزمنة",
    issuer: "Formation médicale continue",
    descriptionFr:
      "Mise à jour régulière des recommandations en médecine générale : hypertension, dyslipidémies, insuffisance rénale chronique, prévention cardiovasculaire et coordination des soins.",
    descriptionAr:
      "تحديث منتظم للتوصيات في الطب العام: ارتفاع ضغط الدم، اضطرابات الدهون، القصور الكلوي المزمن، الوقاية القلبية الوعائية وتنسيق العلاجات.",
  },
  {
    id: "ecg-echo-fc",
    year: "Formation continue",
    titleFr: "ECG et échographie en cabinet",
    titleAr: "تخطيط القلب والتصوير بالموجات في العيادة",
    issuer: "Formation médicale continue",
    descriptionFr:
      "Compétences pratiques en électrocardiographie de premier recours et en échographie ciblée (thyroïdienne, abdominale) réalisées au cabinet pour un diagnostic rapide.",
    descriptionAr:
      "كفاءات عملية في تخطيط القلب الأولي والتصوير المستهدف بالموجات فوق الصوتية (الدرقي، البطني) المُنجز في العيادة لتشخيص سريع.",
  },
];

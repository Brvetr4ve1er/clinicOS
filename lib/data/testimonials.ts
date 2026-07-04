/**
 * Patient testimonials — verified Google Business reviews (paraphrased per SPEC §G.2).
 * All ratings are 5 stars. Source: Google.
 */

export interface Testimonial {
  nameFr: string;
  nameAr: string;
  contentFr: string;
  contentAr: string;
  rating: 5;
  source: "google";
  /** ISO date string. */
  date: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    nameFr: "Karim D.",
    nameAr: "كريم د.",
    contentFr:
      "Docteur très attentif, prend le temps d'expliquer chaque étape du traitement. Je recommande sans hésiter.",
    contentAr:
      "طبيب منتبه جداً، يأخذ الوقت لشرح كل مرحلة من العلاج. أوصي به دون تردد.",
    rating: 5,
    source: "google",
    date: "2025-09-14",
  },
  {
    nameFr: "Fatima B.",
    nameAr: "فاطمة ب.",
    contentFr:
      "Grande attention, explications claires, très professionnel. Il répond patiemment à toutes les questions.",
    contentAr:
      "اهتمام كبير، شرح واضح، احترافية عالية. يُجيب بصبر عن كل الأسئلة.",
    rating: 5,
    source: "google",
    date: "2025-07-22",
  },
  {
    nameFr: "Ahmed L.",
    nameAr: "أحمد ل.",
    contentFr:
      "Médecin compétent, toujours à l'écoute. Je suis suivi depuis 2 ans pour mon diabète et je suis très satisfait.",
    contentAr:
      "طبيب كفء، مُصغٍ دائماً. أتابع علاجي معه منذ سنتين بسبب السكري، وأنا راض جداً.",
    rating: 5,
    source: "google",
    date: "2025-05-30",
  },
  {
    nameFr: "Nassim K.",
    nameAr: "نسيم ك.",
    contentFr:
      "Un docteur de premier ordre, que Dieu vous accorde le succès dans votre service aux patients.",
    contentAr:
      "طبيب من الطراز الأول، وفقكم الله في خدمة المرضى.",
    rating: 5,
    source: "google",
    date: "2025-03-11",
  },
  {
    nameFr: "Samira M.",
    nameAr: "سميرة م.",
    contentFr:
      "Merci pour votre réactivité et votre disponibilité. Consultation rapide et rassurante.",
    contentAr:
      "شكراً على سرعة استجابتكم وتوفّركم. الاستشارة كانت سريعة ومُطمئنة.",
    rating: 5,
    source: "google",
    date: "2024-12-05",
  },
];

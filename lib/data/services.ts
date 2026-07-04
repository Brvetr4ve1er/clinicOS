/**
 * Full bilingual definitions for the 8 services offered by Dr Cherfia.
 * Voice: doctor-first-person, plain, conservative, patient-targeted (45-70 yo).
 * Spec source: SPEC.md §G.1.
 */

import type { ServiceSlug } from "@/lib/constants";

export interface Service {
  /** URL slug — also the key into SERVICES_NAV. */
  slug: ServiceSlug;
  /** Lucide-react icon component *name* (string). Consumer imports the icon. */
  icon: string;
  /** Hex background for the icon circle on cards. */
  color: string;

  titleFr: string;
  titleAr: string;

  summaryFr: string;
  summaryAr: string;

  whatIsItFr: string;
  whatIsItAr: string;

  whenToConsultFr: string[];
  whenToConsultAr: string[];

  ourApproachFr: string;
  ourApproachAr: string;

  relatedSlugs: ServiceSlug[];
  /** Index into TESTIMONIALS array (0-4). */
  relatedTestimonialIndex: number;
}

export const SERVICES: Service[] = [
  {
    slug: "diabete",
    icon: "Activity",
    color: "#E8F5F0",
    titleFr: "Diabète & Glycémie",
    titleAr: "السكري ونسبة الجلوكوز",
    summaryFr:
      "Prise en charge complète du diabète de type 1 et 2, suivi glycémique et éducation thérapeutique.",
    summaryAr:
      "تكفل شامل بمرض السكري من النوع الأول والثاني، متابعة نسبة الجلوكوز والتثقيف العلاجي.",
    whatIsItFr:
      "Le diabète est une maladie chronique qui touche aujourd'hui plus d'un adulte sur dix en Algérie. Mal contrôlé, il fragilise les yeux, les reins, le cœur et les nerfs. Bien pris en charge, il permet de mener une vie pleine et active. Mon rôle est de poser un diagnostic précis (type 1, type 2, gestationnel, prédiabète), d'établir un objectif glycémique réaliste avec vous, et de construire un plan de traitement qui s'inscrit dans votre quotidien.",
    whatIsItAr:
      "السكري مرض مزمن يصيب اليوم أكثر من بالغ من كل عشرة في الجزائر. إذا لم يُضبط، فإنه يُضعف العينين والكليتين والقلب والأعصاب. وعند التكفل به جيداً، يسمح بحياة كاملة ونشطة. دوري هو وضع تشخيص دقيق (النوع الأول، الثاني، سكري الحمل، ما قبل السكري)، وتحديد هدف للجلوكوز واقعي معكم، وبناء خطة علاج تتلاءم مع حياتكم اليومية.",
    whenToConsultFr: [
      "Soif et envies d'uriner fréquentes, surtout la nuit",
      "Fatigue inhabituelle, perte de poids inexpliquée",
      "Antécédents familiaux de diabète (parent, frère, sœur)",
      "Surpoids, hypertension, ou cholestérol élevé",
      "Diabète déjà connu mais glycémie instable",
      "Grossesse en cours ou désir de grossesse",
    ],
    whenToConsultAr: [
      "العطش الشديد وكثرة التبول، خاصة في الليل",
      "إرهاق غير معتاد، فقدان وزن غير مبرر",
      "وجود حالات سكري في العائلة (والد، أخ، أخت)",
      "زيادة في الوزن، ضغط دم مرتفع، أو ارتفاع الكوليسترول",
      "سكري معروف ولكن مع تذبذب في نسبة الجلوكوز",
      "حمل حالي أو رغبة في الحمل",
    ],
    ourApproachFr:
      "Je commence par une consultation longue pour comprendre votre mode de vie, votre alimentation et votre historique médical. Un bilan glycémique (HbA1c, glycémie à jeun, parfois auto-mesures) précise la situation. Je vous explique vos résultats simplement, sans jargon. Le traitement — qu'il soit alimentaire, oral ou par insuline — est discuté ensemble et ajusté progressivement. Le suivi régulier (tous les 3 à 6 mois selon l'équilibre) permet d'anticiper les complications avant qu'elles ne s'installent.",
    ourApproachAr:
      "أبدأ باستشارة طويلة لفهم نمط حياتكم وغذائكم وتاريخكم الطبي. يُحدد فحص نسبة الجلوكوز (HbA1c، جلوكوز الصيام، أحياناً القياسات الذاتية) الوضع. أشرح لكم نتائجكم ببساطة، دون مصطلحات معقدة. يُناقش العلاج — سواء كان غذائياً، فموياً أو بالأنسولين — معاً ويُعدّل تدريجياً. تسمح المتابعة المنتظمة (كل 3 إلى 6 أشهر حسب التوازن) باستباق المضاعفات قبل أن تستقر.",
    relatedSlugs: ["obesite-nutrition", "suivi-medical", "maladies-chroniques"],
    relatedTestimonialIndex: 2,
  },

  {
    slug: "obesite-nutrition",
    icon: "Scale",
    color: "#FFF8E8",
    titleFr: "Obésité & Nutrition",
    titleAr: "السمنة والتغذية",
    summaryFr:
      "Approche médicale du surpoids et de l'obésité, plan nutritionnel personnalisé.",
    summaryAr:
      "مقاربة طبية لزيادة الوزن والسمنة، خطة تغذية شخصية.",
    whatIsItFr:
      "L'obésité n'est pas un manque de volonté — c'est une maladie métabolique complexe, influencée par la génétique, le mode de vie, le stress et certaines hormones. En Algérie, près d'un adulte sur trois est en surpoids, et les chiffres augmentent. L'enjeu n'est pas le poids affiché sur la balance, mais la santé métabolique globale : glycémie, tension, cholestérol, qualité du sommeil et énergie au quotidien.",
    whatIsItAr:
      "السمنة ليست نقصاً في الإرادة — إنها مرض استقلابي معقد، تتأثر بالوراثة، نمط الحياة، التوتر وبعض الهرمونات. في الجزائر، حوالي شخص بالغ من كل ثلاثة يعاني من زيادة الوزن، والأرقام في تصاعد. الرهان ليس الوزن المعروض على الميزان، بل الصحة الاستقلابية الشاملة: السكر، الضغط، الكوليسترول، جودة النوم والطاقة اليومية.",
    whenToConsultFr: [
      "IMC supérieur à 25 (surpoids) ou 30 (obésité)",
      "Tour de taille élevé (> 94 cm homme, > 80 cm femme)",
      "Tentatives de régimes répétées sans résultat durable",
      "Apnées du sommeil, ronflements, somnolence diurne",
      "Cholestérol, triglycérides ou tension élevés",
      "Recherche d'un accompagnement médical structuré",
    ],
    whenToConsultAr: [
      "مؤشر كتلة الجسم يفوق 25 (زيادة وزن) أو 30 (سمنة)",
      "محيط خصر مرتفع (أكثر من 94 سم للرجل، 80 سم للمرأة)",
      "محاولات حمية متكررة دون نتيجة دائمة",
      "انقطاع التنفس أثناء النوم، الشخير، النعاس النهاري",
      "ارتفاع في الكوليسترول، الدهون الثلاثية أو الضغط",
      "البحث عن مرافقة طبية منظمة",
    ],
    ourApproachFr:
      "Je propose une consultation initiale longue pour évaluer votre composition corporelle, vos habitudes alimentaires réelles (et non celles que l'on croit avoir), votre niveau d'activité et les éventuelles causes hormonales ou médicamenteuses. Un bilan biologique précise le terrain métabolique. Le plan que je construis avec vous est progressif, durable, sans interdits absolus ni promesses irréalistes — l'objectif est une perte de poids modérée (5 à 10 % du poids initial) suffisante pour transformer les paramètres de santé. Le suivi mensuel les premiers mois sécurise l'évolution.",
    ourApproachAr:
      "أقترح استشارة أولية طويلة لتقييم تركيب جسمكم، عاداتكم الغذائية الحقيقية (لا تلك التي تظنون أنكم تتبعونها)، مستوى نشاطكم والأسباب الهرمونية أو الدوائية المحتملة. يُحدد فحص بيولوجي الأرضية الاستقلابية. الخطة التي أضعها معكم متدرجة، دائمة، دون منوعات مطلقة ولا وعود غير واقعية — الهدف هو خسارة وزن معتدلة (5 إلى 10٪ من الوزن الأولي) كافية لتحويل مؤشرات الصحة. تؤمن المتابعة الشهرية في الأشهر الأولى التطور.",
    relatedSlugs: ["diabete", "maladies-chroniques", "thyroide"],
    relatedTestimonialIndex: 1,
  },

  {
    slug: "thyroide",
    icon: "Zap",
    color: "#F0F4FF",
    titleFr: "Thyroïde",
    titleAr: "الغدة الدرقية",
    summaryFr:
      "Dépistage et suivi des dysfonctions thyroïdiennes : hypothyroïdie, hyperthyroïdie, nodules.",
    summaryAr:
      "كشف ومتابعة اضطرابات الغدة الدرقية: قصور، فرط نشاط، وعقيدات.",
    whatIsItFr:
      "La thyroïde est une petite glande située à la base du cou. Elle règle votre métabolisme, votre énergie, votre humeur et votre poids. Quand elle fonctionne trop (hyperthyroïdie) ou trop peu (hypothyroïdie), les symptômes sont souvent flous : fatigue, prise ou perte de poids, anxiété, troubles du sommeil. Un simple bilan sanguin (TSH, T4, parfois anticorps) permet d'en avoir le cœur net.",
    whatIsItAr:
      "الغدة الدرقية غدة صغيرة في قاعدة الرقبة. تُنظّم استقلابكم، طاقتكم، مزاجكم ووزنكم. عندما تعمل بشكل مفرط (فرط نشاط) أو ضعيف (قصور)، تكون الأعراض غالباً غامضة: إرهاق، زيادة أو فقدان وزن، قلق، اضطرابات نوم. تحليل دم بسيط (TSH، T4، أحياناً الأجسام المضادة) يسمح بالحصول على إجابة واضحة.",
    whenToConsultFr: [
      "Fatigue persistante malgré un sommeil suffisant",
      "Prise ou perte de poids inexpliquée",
      "Frilosité excessive ou sensation constante de chaud",
      "Palpitations, tremblements, anxiété nouvelle",
      "Goitre visible ou nodule palpé à la base du cou",
      "Antécédent familial de maladie thyroïdienne",
    ],
    whenToConsultAr: [
      "إرهاق مستمر رغم النوم الكافي",
      "زيادة أو فقدان وزن غير مبرر",
      "حساسية مفرطة للبرد أو إحساس دائم بالحرارة",
      "خفقان، رعشة، قلق جديد",
      "تضخم مرئي أو عقيدة محسوسة في قاعدة الرقبة",
      "تاريخ عائلي لمرض في الغدة الدرقية",
    ],
    ourApproachFr:
      "Le diagnostic repose sur un examen clinique du cou et un bilan biologique ciblé. Si nécessaire, une échographie thyroïdienne — que je réalise au cabinet — précise la structure de la glande et caractérise un éventuel nodule. Le traitement est adapté au type de dysfonction : substitution par hormone thyroïdienne pour l'hypothyroïdie, freinage ou orientation spécialisée pour les hyperthyroïdies. Le suivi annuel suffit dans la grande majorité des cas une fois l'équilibre obtenu.",
    ourApproachAr:
      "يستند التشخيص إلى فحص سريري للرقبة وتحاليل بيولوجية مستهدفة. عند الحاجة، يُحدد تصوير بالموجات فوق الصوتية للغدة الدرقية — أُجريه في العيادة — بنية الغدة ويُميّز عقيدة محتملة. يُكيّف العلاج حسب نوع الاضطراب: تعويض بهرمون الغدة الدرقية للقصور، تثبيط أو توجيه متخصص لفرط النشاط. متابعة سنوية تكفي في معظم الحالات بمجرد الحصول على التوازن.",
    relatedSlugs: ["maladies-chroniques", "echographie", "suivi-medical"],
    relatedTestimonialIndex: 4,
  },

  {
    slug: "maladies-chroniques",
    icon: "HeartPulse",
    color: "#FFF0F0",
    titleFr: "Maladies chroniques",
    titleAr: "الأمراض المزمنة",
    summaryFr:
      "Suivi de l'hypertension, du cholestérol et des comorbidités métaboliques.",
    summaryAr:
      "متابعة ضغط الدم، الكوليسترول والأمراض الاستقلابية المرافقة.",
    whatIsItFr:
      "L'hypertension, l'excès de cholestérol, l'insuffisance rénale débutante, la goutte ou les troubles métaboliques associés sont rarement isolés. Ils s'installent en silence et leur prise en charge repose sur la régularité plutôt que sur l'urgence. Mon rôle est d'évaluer le risque cardiovasculaire global, de coordonner les bilans annuels et d'ajuster les traitements au fil du temps.",
    whatIsItAr:
      "ارتفاع ضغط الدم، فرط الكوليسترول، القصور الكلوي البدئي، النقرس أو الاضطرابات الاستقلابية المرافقة نادراً ما تكون منفصلة. تستقر في صمت وتتطلب تكفلاً منتظماً أكثر منه طارئاً. دوري هو تقييم الخطر القلبي الوعائي الشامل، تنسيق الفحوص السنوية وتعديل العلاجات مع مرور الوقت.",
    whenToConsultFr: [
      "Tension artérielle élevée mesurée à domicile ou en pharmacie",
      "Cholestérol ou triglycérides connus mais non suivis",
      "Diabète associé à une autre maladie chronique",
      "Antécédents cardiaques familiaux (infarctus, AVC précoce)",
      "Fatigue, essoufflement à l'effort, douleurs articulaires",
      "Besoin d'un suivi global et coordonné",
    ],
    whenToConsultAr: [
      "ضغط دم مرتفع مُقاس في المنزل أو في الصيدلية",
      "كوليسترول أو دهون ثلاثية معروفة دون متابعة",
      "سكري مع مرض مزمن آخر",
      "تاريخ عائلي قلبي (احتشاء، سكتة دماغية مبكرة)",
      "إرهاق، ضيق تنفس عند الجهد، آلام مفصلية",
      "حاجة لمتابعة شاملة ومنسقة",
    ],
    ourApproachFr:
      "Je commence par un bilan complet : pression artérielle au cabinet et auto-mesures, biologie sanguine, ECG si indiqué. À partir de là, je construis un plan annuel qui combine hygiène de vie, traitement médicamenteux adapté et examens de contrôle aux bonnes échéances. L'objectif n'est pas de multiplier les ordonnances mais de cibler ce qui réduit réellement le risque à dix ans. Je travaille en lien avec les spécialistes (cardiologue, néphrologue, ophtalmologue) quand le dossier le justifie.",
    ourApproachAr:
      "أبدأ بفحص شامل: قياس ضغط الدم في العيادة وقياسات ذاتية، تحاليل دم، تخطيط قلب إذا اقتضى الأمر. انطلاقاً من ذلك، أبني خطة سنوية تجمع بين نمط حياة، علاج دوائي مكيف وفحوص مراقبة في المواعيد المناسبة. الهدف ليس مضاعفة الوصفات بل استهداف ما يُخفّض فعلاً الخطر على عشر سنوات. أعمل بالتنسيق مع المتخصصين (طبيب القلب، الكلية، العيون) عندما يستدعي الملف ذلك.",
    relatedSlugs: ["diabete", "ecg", "suivi-medical"],
    relatedTestimonialIndex: 2,
  },

  {
    slug: "ecg",
    icon: "Heart",
    color: "#FFE8F0",
    titleFr: "ECG & Cardiologie de premier recours",
    titleAr: "تخطيط القلب وطب القلب الأولي",
    summaryFr:
      "Électrocardiogramme au cabinet, dépistage et orientation cardiologique.",
    summaryAr:
      "تخطيط القلب الكهربائي في العيادة، الكشف والتوجيه نحو طبيب القلب.",
    whatIsItFr:
      "L'électrocardiogramme (ECG) enregistre l'activité électrique du cœur. C'est un examen rapide, indolore, non invasif, qui aide à dépister une arythmie, une ancienne ischémie, ou un retentissement cardiaque d'une hypertension ou d'un diabète. Je le réalise au cabinet et l'interprète sur place. Si le tracé révèle une anomalie qui nécessite un avis spécialisé, je vous oriente vers le bon cardiologue.",
    whatIsItAr:
      "تخطيط القلب الكهربائي (ECG) يُسجّل النشاط الكهربائي للقلب. فحص سريع، غير مؤلم، غير اقتحامي، يساعد على كشف اضطراب في النظم، إقفار سابق، أو تأثير قلبي لضغط دم أو سكري. أُجريه في العيادة وأُفسّره في الحال. إذا كشف التخطيط شذوذاً يستلزم رأياً متخصصاً، أُوجّهكم إلى طبيب القلب المناسب.",
    whenToConsultFr: [
      "Palpitations, sensation de cœur qui bat trop vite ou irrégulier",
      "Essoufflement anormal à l'effort ou au repos",
      "Douleurs thoraciques, oppression",
      "Bilan préopératoire demandé par un confrère",
      "Diabète ou hypertension de longue date sans ECG récent",
      "Antécédent familial cardiaque (mort subite, infarctus précoce)",
    ],
    whenToConsultAr: [
      "خفقان، إحساس بنبض القلب السريع أو غير المنتظم",
      "ضيق تنفس غير عادي عند الجهد أو الراحة",
      "آلام صدرية، ضيق",
      "فحص قبل عملية جراحية بطلب من زميل طبيب",
      "سكري أو ضغط دم منذ زمن دون تخطيط قلب حديث",
      "تاريخ عائلي قلبي (وفاة مفاجئة، احتشاء مبكر)",
    ],
    ourApproachFr:
      "Le tracé est réalisé en moins de cinq minutes et interprété pendant la consultation. Je vous explique en termes simples ce que montre l'examen et son lien éventuel avec vos autres pathologies. Quand tout est normal, je vous remets le tracé et le compte-rendu pour votre dossier. Quand une anomalie est détectée, j'organise sans attendre les examens complémentaires (échocardiographie, Holter, épreuve d'effort) avec le spécialiste de référence.",
    ourApproachAr:
      "يُنجز التخطيط في أقل من خمس دقائق ويُفسّر خلال الاستشارة. أشرح لكم بكلمات بسيطة ما يُظهره الفحص وعلاقته المحتملة بأمراضكم الأخرى. عندما يكون كل شيء طبيعياً، أُسلّمكم التخطيط والتقرير لملفكم. عندما يُكتشف شذوذ، أُنظّم دون تأخير الفحوص التكميلية (تخطيط صدى القلب، هولتر، اختبار جهد) مع المتخصص المرجعي.",
    relatedSlugs: ["echographie", "maladies-chroniques", "suivi-medical"],
    relatedTestimonialIndex: 0,
  },

  {
    slug: "echographie",
    icon: "Scan",
    color: "#E8F0FF",
    titleFr: "Échographie au cabinet",
    titleAr: "التصوير بالموجات فوق الصوتية",
    summaryFr:
      "Échographie thyroïdienne et abdominale réalisées sur place.",
    summaryAr:
      "تصوير بالموجات فوق الصوتية للغدة الدرقية والبطن في العيادة.",
    whatIsItFr:
      "L'échographie est une imagerie sans rayons, sans préparation lourde, qui permet de visualiser les organes en temps réel. Au cabinet, je réalise principalement l'échographie thyroïdienne (pour caractériser un nodule, mesurer la glande) et l'échographie abdominale ciblée (foie, vésicule, rate, reins). Ces examens permettent souvent de répondre à une question médicale précise sans attendre un rendez-vous lointain en radiologie.",
    whatIsItAr:
      "التصوير بالموجات فوق الصوتية تصوير بدون أشعة، بدون تحضير ثقيل، يسمح برؤية الأعضاء في الوقت الحقيقي. في العيادة، أُجري بشكل رئيسي تصوير الغدة الدرقية (لتمييز عقيدة، قياس الغدة) والتصوير البطني المُستهدف (الكبد، المرارة، الطحال، الكلى). تسمح هذه الفحوص غالباً بالإجابة عن سؤال طبي محدد دون انتظار موعد بعيد في قسم الأشعة.",
    whenToConsultFr: [
      "Nodule ou goitre thyroïdien à explorer",
      "Suspicion de stéatose hépatique (foie gras) chez un patient diabétique",
      "Calculs biliaires connus ou douleurs de l'hypocondre droit",
      "Surveillance d'une stéatose ou d'un kyste connus",
      "Bilan complémentaire d'un diabète déséquilibré",
      "Avis avant prescription d'un traitement spécifique",
    ],
    whenToConsultAr: [
      "عقيدة أو تضخم في الغدة الدرقية للاستكشاف",
      "اشتباه بالكبد الدهني عند مريض السكري",
      "حصى مرارية معروفة أو آلام في الجانب الأيمن العلوي للبطن",
      "مراقبة الكبد الدهني أو كيس معروف",
      "فحص تكميلي لسكري غير متوازن",
      "رأي قبل وصف علاج محدد",
    ],
    ourApproachFr:
      "L'examen se déroule en consultation, immédiatement après la partie clinique. Vous restez habillé pour l'échographie thyroïdienne ; pour l'abdomen, on demande seulement de découvrir la zone. Je commente le déroulé en temps réel, puis je rédige un compte-rendu clair avec les mesures et la conclusion. Si l'image relève d'un avis radiologique plus poussé (par exemple un nodule classifié EU-TIRADS 4 ou 5), je vous oriente vers un confrère radiologue pour une cytoponction.",
    ourApproachAr:
      "يُجرى الفحص خلال الاستشارة، مباشرة بعد الجزء السريري. تبقون بملابسكم للتصوير الدرقي؛ بالنسبة للبطن، يُطلب فقط كشف المنطقة. أُعلّق على مجرى الفحص في الوقت الحقيقي، ثم أُحرّر تقريراً واضحاً مع القياسات والاستنتاج. إذا استدعت الصورة رأياً إشعاعياً أعمق (مثلاً عقيدة مصنفة EU-TIRADS 4 أو 5)، أُوجّهكم نحو زميل طبيب أشعة لإجراء خزعة.",
    relatedSlugs: ["thyroide", "ecg", "maladies-chroniques"],
    relatedTestimonialIndex: 3,
  },

  {
    slug: "suivi-medical",
    icon: "ClipboardList",
    color: "#F0FFE8",
    titleFr: "Suivi médical général",
    titleAr: "المتابعة الطبية العامة",
    summaryFr:
      "Médecin traitant pour adultes, bilans annuels, prévention, vaccinations.",
    summaryAr:
      "الطبيب المعالج للبالغين، الفحوص السنوية، الوقاية، التلقيحات.",
    whatIsItFr:
      "Au-delà des pathologies métaboliques, je propose un suivi de médecine générale pour les adultes : bilans de santé annuels, dépistages adaptés à l'âge et au profil, vaccinations recommandées, conseils de prévention. C'est souvent le point d'entrée idéal pour faire le point sereinement, sans urgence, et identifier ce qui mérite attention.",
    whatIsItAr:
      "إلى جانب الأمراض الاستقلابية، أُقدّم متابعة طب عام للبالغين: فحوص صحية سنوية، كشوفات مكيّفة مع السن والنمط، تلقيحات موصى بها، نصائح وقائية. غالباً ما تكون نقطة الدخول المثالية لتقييم الوضع بهدوء، دون استعجال، وتحديد ما يستحق الانتباه.",
    whenToConsultFr: [
      "Bilan de santé annuel ou tous les deux ans",
      "Mise à jour des vaccinations adulte (tétanos, grippe, pneumocoque)",
      "Conseils avant un voyage ou un pèlerinage",
      "Renouvellement d'ordonnances de longue durée",
      "Bilan préopératoire ou avis pour un confrère",
      "Avis sur un symptôme persistant non urgent",
    ],
    whenToConsultAr: [
      "فحص صحي سنوي أو كل سنتين",
      "تحديث تلقيحات البالغ (الكزاز، الإنفلونزا، المكورات الرئوية)",
      "نصائح قبل السفر أو الحج",
      "تجديد وصفات طويلة الأمد",
      "فحص قبل عملية جراحية أو رأي لزميل طبيب",
      "رأي حول عرض مستمر غير طارئ",
    ],
    ourApproachFr:
      "La consultation de suivi général dure 30 minutes en moyenne. J'examine vos antécédents personnels et familiaux, je passe en revue les bilans récents et je propose les examens vraiment utiles pour votre âge, votre sexe et vos facteurs de risque. Je privilégie une prévention proportionnée — ni excès d'examens, ni minimisation. Vous repartez avec un plan clair : ce qui est rassurant, ce qui mérite un contrôle, et la date du prochain rendez-vous.",
    ourApproachAr:
      "تستغرق استشارة المتابعة العامة 30 دقيقة في المتوسط. أفحص سوابقكم الشخصية والعائلية، أُراجع الفحوص الأخيرة وأقترح الفحوص المفيدة فعلاً لسنكم وجنسكم وعوامل خطركم. أُفضّل وقاية متناسبة — لا إفراط في الفحوص ولا تقليل من شأنها. تغادرون بخطة واضحة: ما هو مطمئن، وما يستحق مراقبة، وموعد الزيارة القادمة.",
    relatedSlugs: ["maladies-chroniques", "diabete", "consultation-enfants"],
    relatedTestimonialIndex: 1,
  },

  {
    slug: "consultation-enfants",
    icon: "Baby",
    color: "#FFF5E8",
    titleFr: "Pédiatrie générale & diabète infantile",
    titleAr: "طب الأطفال العام وسكري الطفل",
    summaryFr:
      "Consultations courantes pour enfants et suivi du diabète pédiatrique.",
    summaryAr:
      "استشارات الأطفال الشائعة ومتابعة سكري الطفل.",
    whatIsItFr:
      "Je reçois les enfants pour les motifs courants de médecine générale (fièvre, croissance, vaccinations de rattrapage) et, surtout, pour le suivi du diabète infantile et des troubles métaboliques qui débutent dans l'enfance. Une partie importante de mon temps consiste à rassurer les parents et à expliquer la maladie à l'enfant, dans des mots qu'il comprend.",
    whatIsItAr:
      "أستقبل الأطفال للأسباب الشائعة في الطب العام (الحمى، النمو، التلقيحات التعويضية)، وخاصة لمتابعة سكري الطفل والاضطرابات الاستقلابية التي تبدأ في الطفولة. جزء مهم من وقتي يتمثل في طمأنة الوالدين وشرح المرض للطفل بكلمات يفهمها.",
    whenToConsultFr: [
      "Suspicion ou diagnostic de diabète chez un enfant ou adolescent",
      "Surcharge pondérale en cours de croissance",
      "Antécédents familiaux de diabète infantile",
      "Bilan de santé d'un enfant en âge scolaire",
      "Rattrapage de vaccinations",
      "Avis sur croissance, fatigue ou comportement alimentaire",
    ],
    whenToConsultAr: [
      "اشتباه أو تشخيص سكري عند طفل أو مراهق",
      "زيادة وزن خلال النمو",
      "تاريخ عائلي لسكري الأطفال",
      "فحص صحي لطفل في سن الدراسة",
      "تعويض التلقيحات",
      "رأي حول النمو، الإرهاق أو السلوك الغذائي",
    ],
    ourApproachFr:
      "Avec les enfants, je prends le temps. La consultation se fait en présence du parent, mais je m'adresse aussi à l'enfant directement. Pour le diabète pédiatrique, le suivi est conjoint avec le pédiatre endocrinologue référent quand l'âge ou la complexité l'exige. L'éducation thérapeutique est au cœur de la prise en charge : un enfant qui comprend sa maladie devient un adulte qui la gère.",
    ourApproachAr:
      "مع الأطفال، آخذ وقتي. تتم الاستشارة بحضور الوالد، لكنني أتوجه أيضاً إلى الطفل مباشرة. بالنسبة لسكري الأطفال، تكون المتابعة مشتركة مع طبيب أمراض الغدد الصماء للأطفال المرجعي عندما يستدعي السن أو التعقيد ذلك. التثقيف العلاجي في صلب التكفل: طفل يفهم مرضه يصبح بالغاً يُديره.",
    relatedSlugs: ["diabete", "suivi-medical", "obesite-nutrition"],
    relatedTestimonialIndex: 1,
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): ServiceSlug[] {
  return SERVICES.map((s) => s.slug);
}

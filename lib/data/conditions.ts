/**
 * Patient-language condition explainers for the /conditions hub.
 *
 * These are NOT services (lib/data/services.ts) — they are accessible,
 * symptom-first explainers written for 45-70 yo conservative Algerian
 * patients. Each condition links back to the relevant clinical service(s)
 * and to related blog articles.
 *
 * Voice: doctor-first-person, plain, warm, conservative. Medically accurate,
 * no dosages, no drug prescriptions. Always points to a real consultation.
 *
 * Consumed by:
 *   app/(fr)/conditions/**  and  app/ar/conditions/**
 */

import type { ServiceSlug } from "@/lib/constants";

export type ConditionSlug =
  | "diabete-type-1"
  | "diabete-type-2"
  | "obesite"
  | "thyroide"
  | "hypertension"
  | "cholesterol"
  | "syndrome-metabolique"
  | "diabete-gestationnel";

export interface Condition {
  /** URL slug — also the key passed to <ConditionIllustration slug={...} />. */
  slug: ConditionSlug;
  /** Lucide-react icon component *name* (string). Consumer imports the icon. */
  icon: string;
  /** Hex background tint for the icon chip on cards (mint/evergreen family only). */
  color: string;

  titleFr: string;
  titleAr: string;

  /** One-line teaser for the index cards. */
  shortFr: string;
  shortAr: string;

  /** "Qu'est-ce que c'est" — 1-2 short paragraphs, joined with \n\n. */
  whatIsItFr: string;
  whatIsItAr: string;

  /** Common symptoms / warning signs (bulleted on the page). */
  symptomsFr: string[];
  symptomsAr: string[];

  /** When to consult Dr Cherfia (bulleted on the page). */
  whenToConsultFr: string[];
  whenToConsultAr: string[];

  /** How Dr Cherfia manages it — 1-2 short paragraphs, joined with \n\n. */
  managementFr: string;
  managementAr: string;

  /** Services that handle this condition (cross-links to /services/<slug>). */
  relatedServiceSlugs: ServiceSlug[];
  /** Blog article slugs that deepen this condition (cross-links to /blog/<slug>). */
  relatedPostSlugs: string[];
}

export const CONDITIONS: Condition[] = [
  {
    slug: "diabete-type-2",
    icon: "Activity",
    color: "#E8F5F0",
    titleFr: "Diabète de type 2",
    titleAr: "السكري من النوع الثاني",
    shortFr:
      "La forme la plus fréquente : le corps fabrique de l'insuline mais y répond mal. Silencieuse, mais maîtrisable quand on la prend tôt.",
    shortAr:
      "الشكل الأكثر شيوعاً: الجسم يُنتج الأنسولين لكنه يستجيب له بشكل سيء. صامت، لكنه قابل للتحكم عند اكتشافه مبكراً.",
    whatIsItFr:
      "Le diabète de type 2 s'installe quand vos cellules répondent de moins en moins bien à l'insuline — ce qu'on appelle l'insulino-résistance. Le pancréas compense en travaillant davantage, jusqu'à s'épuiser. Le sucre s'accumule alors dans le sang.\n\nC'est une maladie silencieuse : beaucoup de personnes vivent avec une glycémie élevée pendant des années sans symptôme. C'est aussi l'une des maladies chroniques que l'on contrôle le mieux quand on la diagnostique à temps.",
    whatIsItAr:
      "يستقر السكري من النوع الثاني عندما تستجيب خلاياكم بشكل أقل فأقل للأنسولين — وهو ما يُسمى مقاومة الأنسولين. يُعوّض البنكرياس بالعمل أكثر، حتى يستنفد. فيتراكم السكر عندئذ في الدم.\n\nإنه مرض صامت: كثير من الأشخاص يعيشون مع نسبة سكر مرتفعة لسنوات دون أعراض. وهو أيضاً من الأمراض المزمنة التي يُتحكم بها على أفضل وجه عند تشخيصها في الوقت المناسب.",
    symptomsFr: [
      "Soif inhabituelle et envies fréquentes d'uriner, surtout la nuit",
      "Fatigue qui ne passe pas malgré le repos",
      "Perte de poids inexpliquée",
      "Vision parfois trouble",
      "Plaies ou infections qui cicatrisent lentement",
      "Souvent : aucun symptôme du tout pendant des années",
    ],
    symptomsAr: [
      "عطش غير معتاد وكثرة التبول، خاصة في الليل",
      "إرهاق لا يزول رغم الراحة",
      "فقدان وزن غير مبرر",
      "رؤية ضبابية أحياناً",
      "جروح أو التهابات تلتئم ببطء",
      "غالباً: لا أعراض إطلاقاً لسنوات",
    ],
    whenToConsultFr: [
      "Vous avez plus de 40 ans et n'avez jamais fait de dépistage",
      "Un parent, frère ou sœur est diabétique",
      "Vous êtes en surpoids, hypertendu ou avec un cholestérol élevé",
      "Vous reconnaissez un ou plusieurs des symptômes ci-dessus",
      "Vous êtes déjà diabétique mais sans suivi depuis plus de six mois",
    ],
    whenToConsultAr: [
      "تجاوزتم سن الأربعين ولم تجروا كشفاً قط",
      "أحد الوالدين أو الأخوة مصاب بالسكري",
      "تعانون من زيادة وزن، ضغط دم مرتفع أو كوليسترول مرتفع",
      "تتعرفون على واحد أو أكثر من الأعراض أعلاه",
      "أنتم سكريون بالفعل لكن دون متابعة منذ أكثر من ستة أشهر",
    ],
    managementFr:
      "Je commence par confirmer le diagnostic avec une glycémie à jeun et une hémoglobine glyquée (HbA1c), puis je fixe avec vous un objectif réaliste — il n'existe pas de « bon chiffre » universel. Le plan combine alimentation simplifiée, activité physique régulière et, si nécessaire, un traitement adapté à votre situation.\n\nUne perte de 5 à 10 % du poids suffit souvent à normaliser la glycémie d'un diabète récent. Le suivi régulier, tous les trois à six mois, permet d'anticiper les complications avant qu'elles ne s'installent.",
    managementAr:
      "أبدأ بتأكيد التشخيص بقياس السكر على الريق والهيموغلوبين السكري (HbA1c)، ثم أُحدّد معكم هدفاً واقعياً — لا يوجد «رقم جيد» عالمي. تجمع الخطة بين غذاء مبسّط، نشاط بدني منتظم، وعند اللزوم علاج مكيّف مع وضعكم.\n\nخسارة 5 إلى 10٪ من الوزن تكفي غالباً لتطبيع سكر سكري حديث. تسمح المتابعة المنتظمة، كل ثلاثة إلى ستة أشهر، باستباق المضاعفات قبل أن تستقر.",
    relatedServiceSlugs: ["diabete", "suivi-medical", "maladies-chroniques"],
    relatedPostSlugs: [
      "diabete-type-2-comprendre-prevenir-controler",
      "hba1c-comprendre-votre-objectif",
      "surveillance-glycemique-guide-pratique",
    ],
  },

  {
    slug: "diabete-type-1",
    icon: "Syringe",
    color: "#E8F5F0",
    titleFr: "Diabète de type 1",
    titleAr: "السكري من النوع الأول",
    shortFr:
      "Une maladie auto-immune : le pancréas ne produit plus d'insuline. Elle débute souvent jeune et nécessite de l'insuline à vie.",
    shortAr:
      "مرض مناعي ذاتي: البنكرياس لم يعد يُنتج الأنسولين. يبدأ غالباً في سن مبكرة ويتطلب الأنسولين مدى الحياة.",
    whatIsItFr:
      "Dans le diabète de type 1, le système immunitaire attaque par erreur les cellules du pancréas qui fabriquent l'insuline. Le corps n'en produit plus du tout. Ce n'est pas lié au mode de vie ni à l'alimentation : c'est une maladie auto-immune qui apparaît souvent chez l'enfant, l'adolescent ou le jeune adulte.\n\nL'insuline devient alors indispensable, tous les jours, pour vivre. Avec un bon accompagnement et les outils d'aujourd'hui, une personne diabétique de type 1 mène une vie pleine, active et sans limites imposées.",
    whatIsItAr:
      "في السكري من النوع الأول، يهاجم الجهاز المناعي خطأً خلايا البنكرياس التي تُصنّع الأنسولين. فلا يُنتج الجسم منه شيئاً. وهذا لا علاقة له بنمط الحياة ولا بالغذاء: إنه مرض مناعي ذاتي يظهر غالباً عند الطفل أو المراهق أو الشاب البالغ.\n\nيصبح الأنسولين عندئذ ضرورياً، كل يوم، للعيش. مع مرافقة جيدة وأدوات اليوم، يعيش المصاب بالسكري من النوع الأول حياة كاملة، نشطة ودون قيود مفروضة.",
    symptomsFr: [
      "Soif intense et besoin d'uriner très fréquent, d'apparition rapide",
      "Perte de poids marquée en quelques semaines",
      "Fatigue importante, faiblesse",
      "Faim excessive malgré la perte de poids",
      "Haleine à l'odeur fruitée (signe d'alerte à ne pas ignorer)",
      "Nausées, douleurs au ventre, respiration rapide en cas d'urgence",
    ],
    symptomsAr: [
      "عطش شديد وحاجة متكررة جداً للتبول، يظهران بسرعة",
      "فقدان وزن ملحوظ في بضعة أسابيع",
      "إرهاق كبير، ضعف",
      "جوع مفرط رغم فقدان الوزن",
      "نَفَس برائحة فواكه (علامة إنذار لا يُستهان بها)",
      "غثيان، آلام في البطن، تنفس سريع في حالة الطوارئ",
    ],
    whenToConsultFr: [
      "Apparition rapide de soif, d'urines fréquentes et de fatigue chez un enfant ou un jeune adulte",
      "Perte de poids rapide et inexpliquée",
      "Antécédent familial de diabète de type 1 ou de maladie auto-immune",
      "Diabète de type 1 connu nécessitant un ajustement de suivi",
      "Tout signe d'alerte (haleine fruitée, vomissements) — consulter sans attendre",
    ],
    whenToConsultAr: [
      "ظهور سريع للعطش وكثرة التبول والإرهاق عند طفل أو شاب بالغ",
      "فقدان وزن سريع وغير مبرر",
      "تاريخ عائلي لسكري النوع الأول أو لمرض مناعي ذاتي",
      "سكري نوع أول معروف يحتاج إلى تعديل المتابعة",
      "أي علامة إنذار (نَفَس برائحة فواكه، تقيؤ) — استشيروا دون تأخير",
    ],
    managementFr:
      "Le diagnostic se confirme rapidement par une prise de sang. La prise en charge repose sur l'insuline, l'auto-surveillance de la glycémie et une éducation thérapeutique solide : apprendre à adapter les doses, reconnaître une hypoglycémie, gérer le sport et les repas.\n\nPour les enfants et adolescents, je travaille en lien avec le pédiatre endocrinologue de référence. Mon rôle est d'assurer un suivi rapproché, de répondre aux questions du quotidien et d'accompagner la famille dans la durée.",
    managementAr:
      "يتأكد التشخيص بسرعة بتحليل دم. يرتكز التكفل على الأنسولين، المراقبة الذاتية لنسبة السكر وتثقيف علاجي متين: تعلّم تعديل الجرعات، التعرف على هبوط السكر، تدبير الرياضة والوجبات.\n\nبالنسبة للأطفال والمراهقين، أعمل بالتنسيق مع طبيب الغدد الصماء للأطفال المرجعي. دوري هو ضمان متابعة عن قرب، الإجابة عن أسئلة الحياة اليومية ومرافقة العائلة على المدى الطويل.",
    relatedServiceSlugs: ["diabete", "consultation-enfants", "suivi-medical"],
    relatedPostSlugs: [
      "surveillance-glycemique-guide-pratique",
      "hba1c-comprendre-votre-objectif",
    ],
  },

  {
    slug: "obesite",
    icon: "Scale",
    color: "#EAF4EC",
    titleFr: "Obésité & surpoids",
    titleAr: "السمنة وزيادة الوزن",
    shortFr:
      "Une maladie métabolique, pas un défaut de volonté. L'objectif n'est pas la balance, mais votre santé globale.",
    shortAr:
      "مرض استقلابي، لا نقص في الإرادة. الهدف ليس الميزان، بل صحتكم الشاملة.",
    whatIsItFr:
      "L'obésité est une maladie chronique, au même titre que le diabète ou l'hypertension. Elle mêle des facteurs génétiques, hormonaux, métaboliques, environnementaux et comportementaux. Le corps défend son poids comme il défend sa température : quand on maigrit, le métabolisme ralentit et l'appétit augmente. Ce sont des mécanismes biologiques, pas une faiblesse de caractère.\n\nL'enjeu n'est pas le chiffre sur la balance, mais la santé métabolique : glycémie, tension, cholestérol, sommeil et énergie au quotidien.",
    whatIsItAr:
      "السمنة مرض مزمن، شأنها شأن السكري أو ضغط الدم. تمزج عوامل وراثية وهرمونية واستقلابية وبيئية وسلوكية. يُدافع الجسم عن وزنه كما يُدافع عن حرارته: عند النحافة، يتباطأ الاستقلاب ويزداد الشهية. هذه آليات بيولوجية، لا ضعف في الطبع.\n\nالرهان ليس الرقم على الميزان، بل الصحة الاستقلابية: السكر، الضغط، الكوليسترول، النوم والطاقة اليومية.",
    symptomsFr: [
      "Indice de masse corporelle (IMC) supérieur à 25 (surpoids) ou 30 (obésité)",
      "Tour de taille élevé : plus de 94 cm chez l'homme, 80 cm chez la femme",
      "Essoufflement à l'effort, fatigue, douleurs articulaires",
      "Ronflements, apnées du sommeil, somnolence en journée",
      "Régimes répétés sans résultat durable",
    ],
    symptomsAr: [
      "مؤشر كتلة الجسم يفوق 25 (زيادة وزن) أو 30 (سمنة)",
      "محيط خصر مرتفع: أكثر من 94 سم للرجل، 80 سم للمرأة",
      "ضيق تنفس عند الجهد، إرهاق، آلام مفصلية",
      "شخير، انقطاع التنفس أثناء النوم، نعاس نهاري",
      "حميات متكررة دون نتيجة دائمة",
    ],
    whenToConsultFr: [
      "Votre IMC dépasse 25 et vous souhaitez en parler médicalement",
      "Vous avez essayé plusieurs régimes sans résultat durable",
      "Vous avez des facteurs associés : diabète, hypertension, apnée du sommeil",
      "Vous prenez du poids depuis un changement de traitement",
      "Vous voulez simplement faire le point, sans pression ni jugement",
    ],
    whenToConsultAr: [
      "يتجاوز مؤشر كتلة جسمكم 25 وترغبون في الحديث عنه طبياً",
      "جرّبتم عدة حميات دون نتيجة دائمة",
      "لديكم عوامل مرافقة: سكري، ضغط دم، انقطاع التنفس أثناء النوم",
      "تزيدون وزناً منذ تغيير في العلاج",
      "ترغبون ببساطة في تقييم الوضع، دون ضغط ولا حكم",
    ],
    managementFr:
      "Je commence par une consultation longue : composition corporelle, habitudes alimentaires réelles, niveau d'activité et recherche de causes hormonales ou médicamenteuses. Un bilan biologique précise le terrain. Je mesure systématiquement le tour de taille, plus parlant que l'IMC seul dans notre population.\n\nLe plan que je construis avec vous est progressif et durable, sans interdits absolus. L'objectif est une perte modérée de 5 à 10 %, suffisante pour transformer vos paramètres de santé. Quand c'est indiqué, des options médicamenteuses récentes peuvent compléter l'approche, au cas par cas.",
    managementAr:
      "أبدأ باستشارة طويلة: تركيب الجسم، العادات الغذائية الحقيقية، مستوى النشاط والبحث عن أسباب هرمونية أو دوائية. يُحدد فحص بيولوجي الأرضية. أقيس بشكل منهجي محيط الخصر، فهو أكثر دلالة من مؤشر كتلة الجسم وحده في مجتمعنا.\n\nالخطة التي أبنيها معكم متدرجة ودائمة، دون ممنوعات مطلقة. الهدف خسارة معتدلة من 5 إلى 10٪، كافية لتحويل مؤشرات صحتكم. عند الاقتضاء، يمكن لخيارات دوائية حديثة أن تُكمّل المقاربة، حالة بحالة.",
    relatedServiceSlugs: ["obesite-nutrition", "diabete", "maladies-chroniques"],
    relatedPostSlugs: [
      "obesite-surpoids-approche-medicale",
      "alimentation-equilibree-diabete-algerie",
      "index-glycemique-charge-glycemique",
    ],
  },

  {
    slug: "thyroide",
    icon: "Zap",
    color: "#EAF2F4",
    titleFr: "Troubles de la thyroïde",
    titleAr: "اضطرابات الغدة الدرقية",
    shortFr:
      "Une petite glande au cou qui règle votre énergie, votre poids et votre humeur. Un simple bilan sanguin suffit à voir clair.",
    shortAr:
      "غدة صغيرة في الرقبة تُنظّم طاقتكم ووزنكم ومزاجكم. تحليل دم بسيط يكفي لرؤية واضحة.",
    whatIsItFr:
      "La thyroïde est une petite glande située à la base du cou. Elle produit des hormones qui règlent votre métabolisme — votre énergie, votre poids, votre température, votre humeur, votre rythme cardiaque. Quand elle fonctionne trop (hyperthyroïdie) ou trop peu (hypothyroïdie), tout l'organisme en ressent les effets.\n\nLes symptômes sont souvent flous et mis sur le compte de la fatigue ou de l'âge. Pourtant, un simple bilan sanguin (TSH, parfois T4 et anticorps) permet d'en avoir le cœur net en quelques jours.",
    whatIsItAr:
      "الغدة الدرقية غدة صغيرة في قاعدة الرقبة. تُنتج هرمونات تُنظّم استقلابكم — طاقتكم، وزنكم، حرارتكم، مزاجكم، نظم قلبكم. عندما تعمل بشكل مفرط (فرط النشاط) أو ضعيف (القصور)، يشعر الجسم كله بآثار ذلك.\n\nالأعراض غالباً غامضة وتُنسب إلى الإرهاق أو السن. ومع ذلك، تحليل دم بسيط (TSH، أحياناً T4 والأجسام المضادة) يسمح بإجابة واضحة في بضعة أيام.",
    symptomsFr: [
      "Hypothyroïdie : fatigue, frilosité, prise de poids, peau sèche, constipation, humeur basse",
      "Hyperthyroïdie : palpitations, tremblements, perte de poids, nervosité, sensation de chaud",
      "Goitre visible ou nodule palpé à la base du cou",
      "Troubles du sommeil sans cause évidente",
      "Cycle menstruel perturbé chez la femme",
    ],
    symptomsAr: [
      "القصور: إرهاق، حساسية للبرد، زيادة وزن، جفاف الجلد، إمساك، مزاج منخفض",
      "فرط النشاط: خفقان، رعشة، فقدان وزن، عصبية، إحساس بالحرارة",
      "تضخم مرئي أو عقيدة محسوسة في قاعدة الرقبة",
      "اضطرابات نوم دون سبب واضح",
      "اضطراب الدورة الشهرية عند المرأة",
    ],
    whenToConsultFr: [
      "Fatigue persistante malgré un sommeil suffisant",
      "Prise ou perte de poids inexpliquée",
      "Palpitations, tremblements ou anxiété nouvelle",
      "Goitre ou nodule perçu au cou",
      "Antécédent familial de maladie thyroïdienne",
    ],
    whenToConsultAr: [
      "إرهاق مستمر رغم النوم الكافي",
      "زيادة أو فقدان وزن غير مبرر",
      "خفقان، رعشة أو قلق جديد",
      "تضخم أو عقيدة محسوسة في الرقبة",
      "تاريخ عائلي لمرض في الغدة الدرقية",
    ],
    managementFr:
      "Le diagnostic associe un examen clinique du cou et un bilan biologique ciblé. Si nécessaire, je réalise une échographie thyroïdienne au cabinet pour mesurer la glande et caractériser un éventuel nodule, sans rendez-vous lointain en radiologie.\n\nLe traitement dépend du type de trouble : substitution hormonale pour l'hypothyroïdie, freinage ou orientation spécialisée pour les hyperthyroïdies. Une fois l'équilibre obtenu, un contrôle annuel suffit dans la grande majorité des cas.",
    managementAr:
      "يجمع التشخيص بين فحص سريري للرقبة وتحاليل بيولوجية مستهدفة. عند الحاجة، أُجري تصويراً بالموجات فوق الصوتية للغدة في العيادة لقياسها وتمييز عقيدة محتملة، دون موعد بعيد في قسم الأشعة.\n\nيعتمد العلاج على نوع الاضطراب: تعويض هرموني للقصور، تثبيط أو توجيه متخصص لفرط النشاط. بمجرد الحصول على التوازن، تكفي مراقبة سنوية في معظم الحالات.",
    relatedServiceSlugs: ["thyroide", "echographie", "suivi-medical"],
    relatedPostSlugs: [
      "hypothyroidie-hyperthyroidie-comprendre",
      "bilan-thyroidien-tsh-t3-t4",
    ],
  },

  {
    slug: "hypertension",
    icon: "HeartPulse",
    color: "#EFF1EC",
    titleFr: "Hypertension artérielle",
    titleAr: "ارتفاع ضغط الدم",
    shortFr:
      "Le « tueur silencieux » : souvent sans symptôme, mais responsable d'AVC et d'infarctus. Se mesure, se contrôle, se vit bien.",
    shortAr:
      "«القاتل الصامت»: غالباً دون أعراض، لكنه مسؤول عن السكتات الدماغية والاحتشاءات. يُقاس، يُضبط، ويُعاش بشكل جيد.",
    whatIsItFr:
      "L'hypertension, c'est une pression du sang trop élevée et durable contre la paroi des artères. On parle d'hypertension à partir de 140/90 mmHg au cabinet (des seuils un peu plus bas à domicile). Le danger, c'est qu'elle ne fait presque jamais mal : on peut vivre des années avec une tension élevée sans le savoir.\n\nNon traitée, elle fatigue le cœur, les reins, le cerveau et les yeux. C'est l'un des principaux facteurs d'AVC et d'infarctus — et l'un des plus simples à contrôler une fois repéré.",
    whatIsItAr:
      "ارتفاع ضغط الدم هو ضغط للدم مرتفع جداً ودائم على جدار الشرايين. نتحدث عن ارتفاع الضغط ابتداءً من 140/90 ملم زئبق في العيادة (عتبات أخفض قليلاً في المنزل). الخطر أنه لا يُسبب الألم تقريباً أبداً: يمكن العيش سنوات مع ضغط مرتفع دون معرفة ذلك.\n\nدون علاج، يُرهق القلب والكليتين والدماغ والعينين. إنه من أهم عوامل السكتة الدماغية والاحتشاء — ومن أبسطها تحكماً بمجرد اكتشافه.",
    symptomsFr: [
      "Le plus souvent : aucun symptôme — d'où l'importance de mesurer",
      "Parfois : maux de tête, surtout le matin",
      "Bourdonnements d'oreilles, vertiges",
      "Saignements de nez à répétition",
      "Essoufflement ou palpitations à l'effort",
    ],
    symptomsAr: [
      "في أغلب الأحيان: لا أعراض — ومن هنا أهمية القياس",
      "أحياناً: صداع، خاصة في الصباح",
      "طنين في الأذنين، دوخة",
      "نزيف أنفي متكرر",
      "ضيق تنفس أو خفقان عند الجهد",
    ],
    whenToConsultFr: [
      "Une tension élevée mesurée à domicile ou en pharmacie",
      "Vous êtes diabétique, en surpoids ou avez un cholestérol élevé",
      "Antécédent familial d'infarctus ou d'AVC précoce",
      "Vous n'avez jamais fait contrôler votre tension après 40 ans",
      "Une hypertension connue mais non suivie régulièrement",
    ],
    whenToConsultAr: [
      "ضغط مرتفع مُقاس في المنزل أو في الصيدلية",
      "أنتم سكريون، تعانون من زيادة وزن أو كوليسترول مرتفع",
      "تاريخ عائلي لاحتشاء أو سكتة دماغية مبكرة",
      "لم تفحصوا ضغطكم قط بعد سن الأربعين",
      "ارتفاع ضغط معروف لكن دون متابعة منتظمة",
    ],
    managementFr:
      "Je confirme le diagnostic par plusieurs mesures, au cabinet et idéalement à domicile, car une seule valeur ne suffit pas. J'évalue ensuite le risque cardiovasculaire global et je recherche un éventuel retentissement par un examen, un ECG et un bilan sanguin.\n\nLa prise en charge associe hygiène de vie (sel, activité, poids, tabac) et, si besoin, un traitement adapté. L'objectif n'est pas de multiplier les médicaments, mais de ramener la tension à une cible sûre et de la maintenir dans le temps.",
    managementAr:
      "أؤكد التشخيص بعدة قياسات، في العيادة ويُفضّل في المنزل، لأن قيمة واحدة لا تكفي. ثم أُقيّم الخطر القلبي الوعائي الشامل وأبحث عن تأثير محتمل بفحص وتخطيط قلب وتحليل دم.\n\nيجمع التكفل بين نمط الحياة (الملح، النشاط، الوزن، التدخين) وعند اللزوم علاج مكيّف. الهدف ليس مضاعفة الأدوية، بل إعادة الضغط إلى هدف آمن والحفاظ عليه مع مرور الوقت.",
    relatedServiceSlugs: ["maladies-chroniques", "ecg", "suivi-medical"],
    relatedPostSlugs: [
      "risque-cardiovasculaire-diabete",
      "diabete-type-2-comprendre-prevenir-controler",
    ],
  },

  {
    slug: "cholesterol",
    icon: "Droplet",
    color: "#EFF1EC",
    titleFr: "Cholestérol & triglycérides",
    titleAr: "الكوليسترول والدهون الثلاثية",
    shortFr:
      "Un excès de graisses dans le sang qui bouche les artères en silence. Tout est question d'équilibre, pas seulement de chiffres.",
    shortAr:
      "فائض من الدهون في الدم يسد الشرايين في صمت. الأمر كله توازن، لا أرقام فقط.",
    whatIsItFr:
      "Le cholestérol est une graisse indispensable à l'organisme, mais en excès il se dépose sur la paroi des artères et les rétrécit peu à peu. On distingue le « mauvais » cholestérol (LDL), qui encrasse les artères, et le « bon » (HDL), qui protège. Les triglycérides sont une autre graisse, souvent liée au sucre, à l'alcool et au surpoids.\n\nComme l'hypertension, l'excès de cholestérol ne fait pas mal. Il se révèle parfois trop tard, lors d'un accident cardiaque. C'est pourquoi le dépistage par une simple prise de sang est si utile.",
    whatIsItAr:
      "الكوليسترول دهن ضروري للجسم، لكنه عند الفائض يترسب على جدار الشرايين ويُضيّقها شيئاً فشيئاً. نُميّز بين الكوليسترول «السيئ» (LDL) الذي يسد الشرايين، و«الجيد» (HDL) الذي يحمي. الدهون الثلاثية دهن آخر، يرتبط غالباً بالسكر والكحول وزيادة الوزن.\n\nمثل ارتفاع الضغط، فائض الكوليسترول لا يُسبب الألم. يظهر أحياناً بعد فوات الأوان، عند حادث قلبي. لهذا يكون الكشف بتحليل دم بسيط مفيداً جداً.",
    symptomsFr: [
      "Aucun symptôme dans l'immense majorité des cas",
      "Parfois, en cas d'excès important : petits dépôts jaunâtres autour des yeux ou sur les tendons",
      "Le risque se révèle souvent par une complication : angine de poitrine, infarctus, AVC",
      "Il se détecte uniquement par une prise de sang (bilan lipidique)",
    ],
    symptomsAr: [
      "لا أعراض في الغالبية العظمى من الحالات",
      "أحياناً، عند الفائض الكبير: ترسبات صفراء صغيرة حول العينين أو على الأوتار",
      "يظهر الخطر غالباً بمضاعفة: ذبحة صدرية، احتشاء، سكتة دماغية",
      "يُكتشف فقط بتحليل دم (فحص الدهون)",
    ],
    whenToConsultFr: [
      "Vous avez plus de 40 ans et n'avez jamais fait de bilan lipidique",
      "Vous êtes diabétique, hypertendu ou fumeur",
      "Antécédent familial de cholestérol élevé ou d'accident cardiaque précoce",
      "Un cholestérol déjà connu mais jamais suivi",
      "Surpoids abdominal ou alimentation très riche",
    ],
    whenToConsultAr: [
      "تجاوزتم سن الأربعين ولم تجروا فحص دهون قط",
      "أنتم سكريون، مرتفعو الضغط أو مدخنون",
      "تاريخ عائلي لكوليسترول مرتفع أو حادث قلبي مبكر",
      "كوليسترول معروف لكن دون متابعة قط",
      "زيادة وزن في البطن أو غذاء غني جداً",
    ],
    managementFr:
      "Le bilan lipidique se fait par une prise de sang, généralement à jeun. Mais je ne traite jamais un chiffre isolé : j'évalue votre risque cardiovasculaire global, qui dépend aussi de l'âge, du tabac, du diabète et de la tension. La cible de cholestérol n'est pas la même pour tout le monde.\n\nLa première étape est toujours l'alimentation et l'activité physique. Quand le risque le justifie, un traitement de fond protège efficacement les artères. Un contrôle régulier permet d'ajuster sans surtraiter.",
    managementAr:
      "يُجرى فحص الدهون بتحليل دم، عادة على الريق. لكنني لا أُعالج أبداً رقماً منفرداً: أُقيّم خطركم القلبي الوعائي الشامل، الذي يعتمد أيضاً على السن والتدخين والسكري والضغط. هدف الكوليسترول ليس نفسه للجميع.\n\nالخطوة الأولى دائماً هي الغذاء والنشاط البدني. عندما يبرّر الخطر ذلك، يحمي علاج أساسي الشرايين بفعالية. تسمح مراقبة منتظمة بالتعديل دون إفراط في العلاج.",
    relatedServiceSlugs: ["maladies-chroniques", "obesite-nutrition", "ecg"],
    relatedPostSlugs: [
      "risque-cardiovasculaire-diabete",
      "index-glycemique-charge-glycemique",
    ],
  },

  {
    slug: "syndrome-metabolique",
    icon: "Layers",
    color: "#E8F5F0",
    titleFr: "Syndrome métabolique",
    titleAr: "المتلازمة الاستقلابية",
    shortFr:
      "Quand surpoids, sucre, tension et cholestérol se combinent. Ensemble, ils multiplient le risque — mais se traitent d'un même plan.",
    shortAr:
      "عندما تجتمع زيادة الوزن والسكر والضغط والكوليسترول. معاً، تُضاعف الخطر — لكنها تُعالج بخطة واحدة.",
    whatIsItFr:
      "Le syndrome métabolique n'est pas une seule maladie, mais l'association de plusieurs facteurs de risque qui voyagent souvent ensemble : un tour de taille élevé, une glycémie limite, une tension un peu haute, des triglycérides élevés et un « bon » cholestérol (HDL) bas.\n\nPris isolément, chacun semble modeste. Réunis, ils multiplient le risque de diabète et de maladie cardiovasculaire. La bonne nouvelle, c'est qu'ils répondent tous aux mêmes leviers : poids, alimentation et activité.",
    whatIsItAr:
      "المتلازمة الاستقلابية ليست مرضاً واحداً، بل اجتماع عدة عوامل خطر تتنقل غالباً معاً: محيط خصر مرتفع، سكر على الحدود، ضغط مرتفع قليلاً، دهون ثلاثية مرتفعة وكوليسترول «جيد» (HDL) منخفض.\n\nمنفرداً، يبدو كل عامل بسيطاً. مجتمعة، تُضاعف خطر السكري ومرض القلب والشرايين. الخبر الجيد أنها تستجيب جميعها لنفس الروافع: الوزن، الغذاء والنشاط.",
    symptomsFr: [
      "Tour de taille élevé (> 94 cm homme, > 80 cm femme) — le signe central",
      "Glycémie à jeun limite ou élevée",
      "Tension artérielle à la limite haute",
      "Triglycérides élevés au bilan sanguin",
      "Bon cholestérol (HDL) bas",
      "Fatigue, somnolence après les repas, prise de poids abdominale",
    ],
    symptomsAr: [
      "محيط خصر مرتفع (أكثر من 94 سم للرجل، 80 سم للمرأة) — العلامة المركزية",
      "سكر على الريق على الحدود أو مرتفع",
      "ضغط دم عند الحد الأعلى",
      "دهون ثلاثية مرتفعة في تحليل الدم",
      "كوليسترول جيد (HDL) منخفض",
      "إرهاق، نعاس بعد الوجبات، زيادة وزن في البطن",
    ],
    whenToConsultFr: [
      "Vous cumulez surpoids abdominal et un ou plusieurs facteurs ci-dessus",
      "Vous avez un prédiabète ou des antécédents familiaux de diabète",
      "Votre dernier bilan montrait plusieurs valeurs « limites »",
      "Vous voulez agir avant que le diabète ne s'installe",
      "Vous souhaitez un plan global plutôt que traiter chaque chiffre séparément",
    ],
    whenToConsultAr: [
      "تجمعون زيادة وزن في البطن وعاملاً أو أكثر مما سبق",
      "لديكم ما قبل السكري أو تاريخ عائلي للسكري",
      "أظهر فحصكم الأخير عدة قيم «على الحدود»",
      "تريدون التحرك قبل أن يستقر السكري",
      "ترغبون في خطة شاملة بدل علاج كل رقم على حدة",
    ],
    managementFr:
      "J'évalue l'ensemble du tableau plutôt que chaque paramètre isolé : tour de taille, glycémie, tension, bilan lipidique et facteurs de risque familiaux. Le syndrome métabolique est avant tout un signal d'alerte précieux — il annonce un diabète et un risque cardiaque encore évitables.\n\nLa prise en charge est unifiée : une perte de poids modérée, une alimentation simplifiée et une activité régulière améliorent simultanément tous les paramètres. C'est l'une des situations où l'on obtient le plus de résultats avec des changements raisonnables.",
    managementAr:
      "أُقيّم اللوحة الكاملة بدل كل مؤشر منفرد: محيط الخصر، السكر، الضغط، فحص الدهون وعوامل الخطر العائلية. المتلازمة الاستقلابية قبل كل شيء إشارة إنذار ثمينة — تُنذر بسكري وخطر قلبي ما زالا قابلين للتفادي.\n\nالتكفل موحّد: خسارة وزن معتدلة، غذاء مبسّط ونشاط منتظم تُحسّن في آن واحد كل المؤشرات. إنها من المواقف التي نحصل فيها على أكبر النتائج بتغييرات معقولة.",
    relatedServiceSlugs: ["diabete", "obesite-nutrition", "maladies-chroniques"],
    relatedPostSlugs: [
      "diabete-type-2-comprendre-prevenir-controler",
      "alimentation-equilibree-diabete-algerie",
      "risque-cardiovasculaire-diabete",
    ],
  },

  {
    slug: "diabete-gestationnel",
    icon: "Baby",
    color: "#EAF4EC",
    titleFr: "Diabète gestationnel",
    titleAr: "سكري الحمل",
    shortFr:
      "Un diabète qui apparaît pendant la grossesse. Bien suivi, il protège la maman et le bébé — et disparaît souvent après l'accouchement.",
    shortAr:
      "سكري يظهر أثناء الحمل. عند متابعته جيداً، يحمي الأم والطفل — ويختفي غالباً بعد الولادة.",
    whatIsItFr:
      "Le diabète gestationnel est une élévation de la glycémie qui apparaît pendant la grossesse, le plus souvent au deuxième trimestre. Les hormones de la grossesse rendent le corps moins sensible à l'insuline ; chez certaines femmes, le pancréas ne suit pas tout à fait.\n\nIl est généralement sans symptôme et se détecte par un test de dépistage proposé à toutes les femmes enceintes à risque. Bien pris en charge, il se contrôle dans la grande majorité des cas et disparaît souvent après l'accouchement — mais il mérite une vraie attention, pour la maman comme pour le bébé.",
    whatIsItAr:
      "سكري الحمل ارتفاع في نسبة السكر يظهر أثناء الحمل، غالباً في الثلث الثاني. تجعل هرمونات الحمل الجسم أقل حساسية للأنسولين؛ وعند بعض النساء، لا يُواكب البنكرياس ذلك تماماً.\n\nيكون عادة دون أعراض ويُكتشف بفحص كشف يُقترح على كل حامل معرّضة للخطر. عند التكفل الجيد، يُضبط في الغالبية العظمى من الحالات ويختفي غالباً بعد الولادة — لكنه يستحق انتباهاً حقيقياً، للأم وللطفل على حد سواء.",
    symptomsFr: [
      "Le plus souvent : aucun symptôme — le dépistage est donc essentiel",
      "Parfois : soif accrue, fatigue, envies fréquentes d'uriner",
      "Détecté par un test de glycémie (test d'hyperglycémie provoquée)",
      "Facteurs de risque : surpoids, âge, antécédent familial de diabète, grossesse précédente concernée",
    ],
    symptomsAr: [
      "في أغلب الأحيان: لا أعراض — لذا الكشف أساسي",
      "أحياناً: عطش متزايد، إرهاق، كثرة التبول",
      "يُكتشف بفحص سكر (اختبار فرط سكر مُحدَث)",
      "عوامل الخطر: زيادة وزن، السن، تاريخ عائلي للسكري، حمل سابق معني",
    ],
    whenToConsultFr: [
      "Vous êtes enceinte et présentez des facteurs de risque de diabète",
      "Un test de dépistage est revenu anormal",
      "Vous avez déjà eu un diabète gestationnel lors d'une grossesse précédente",
      "Vous prévoyez une grossesse et êtes en surpoids ou avez des antécédents familiaux",
      "Vous avez eu un diabète gestationnel et souhaitez un suivi après l'accouchement",
    ],
    whenToConsultAr: [
      "أنتِ حامل ولديكِ عوامل خطر للسكري",
      "عاد فحص كشف غير طبيعي",
      "سبق أن أُصبتِ بسكري الحمل في حمل سابق",
      "تخططين لحمل وتعانين من زيادة وزن أو لديكِ تاريخ عائلي",
      "أُصبتِ بسكري الحمل وترغبين في متابعة بعد الولادة",
    ],
    managementFr:
      "Le suivi est rapproché et bienveillant. Il repose d'abord sur l'alimentation et l'auto-surveillance de la glycémie, que j'apprends à la patiente à interpréter. Beaucoup de femmes contrôlent leur diabète gestationnel par ces seules mesures ; lorsque c'est nécessaire, un traitement compatible avec la grossesse est mis en place en lien avec l'obstétricien.\n\nAprès l'accouchement, je propose un contrôle, car un diabète gestationnel augmente le risque de développer un diabète de type 2 plus tard — ce qui est largement évitable avec un suivi adapté.",
    managementAr:
      "المتابعة عن قرب ولطيفة. ترتكز أولاً على الغذاء والمراقبة الذاتية لنسبة السكر، التي أُعلّم المريضة تفسيرها. كثير من النساء يضبطن سكري الحمل بهذه الإجراءات وحدها؛ وعند اللزوم، يُوضع علاج متوافق مع الحمل بالتنسيق مع طبيب التوليد.\n\nبعد الولادة، أقترح مراقبة، لأن سكري الحمل يرفع خطر الإصابة بسكري النوع الثاني لاحقاً — وهو أمر قابل للتفادي إلى حد كبير بمتابعة مناسبة.",
    relatedServiceSlugs: ["diabete", "suivi-medical", "obesite-nutrition"],
    relatedPostSlugs: [
      "surveillance-glycemique-guide-pratique",
      "alimentation-equilibree-diabete-algerie",
    ],
  },
];

export function getConditionBySlug(slug: string): Condition | undefined {
  return CONDITIONS.find((c) => c.slug === slug);
}

export function getAllConditionSlugs(): ConditionSlug[] {
  return CONDITIONS.map((c) => c.slug);
}

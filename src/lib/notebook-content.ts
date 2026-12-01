/*
 * Lesson copy for the notebook, kept separate from the viewer.
 *
 * Math mini-syntax used inside formulas, answers and problem lines:
 *   {numerator|denominator}  → a real stacked (vertical) fraction
 *   Operators (= + − × ÷ ±) are spaced and centred automatically.
 */

export type TeachingStep =
  | { kind: "text"; text: string }
  /** `side` is the bold side-operation written in the margin (e.g. the inner derivative). */
  | { kind: "formula"; value: string; side?: string };

export type NotebookBlock =
  /** Explanation / rule: bold text with an accent side line, no box. */
  | { kind: "rule"; title?: string; text: string }
  | { kind: "formula-list"; title?: string; rows: { label: string; formula: string }[] }
  /** trick → gold star ★ · pin → 📎 note · warn → 📎 common mistake (red title). */
  | { kind: "note"; tone: "trick" | "pin" | "warn"; title: string; text: string }
  | {
      kind: "example";
      number: number;
      title: string;
      level: string;
      problem: string;
      methods: { label: string; steps: TeachingStep[] }[];
      answer: string;
    }
  | { kind: "exercise-list"; items: { number: number; problem: string }[] }
  | {
      kind: "solution-list";
      items: {
        number: number;
        problem: string;
        steps: TeachingStep[];
        answer: string;
      }[];
    };

export interface NotebookPage {
  id: string;
  /** Unit shown in the page title bar. */
  section: string;
  /** Lesson / page label shown in the title bar and the contents. */
  label: string;
  title: string;
  subtitle?: string;
  blocks: NotebookBlock[];
}

const text = (value: string): TeachingStep => ({ kind: "text", text: value });
const formula = (value: string, side?: string): TeachingStep =>
  side ? { kind: "formula", value, side } : { kind: "formula", value };

export const notebookPages: NotebookPage[] = [
  {
    id: "cover",
    section: "المدخل والمراجعة",
    label: "بداية الكشكول",
    title: "التفاضل والتكامل",
    subtitle: "مراجعة تراكمية + اشتقاق الدوال المثلثية",
    blocks: [
      {
        kind: "rule",
        text: "كشكول مذاكرة للصف التالت الثانوي: شرح خطوة بخطوة، أمثلة متدرجة، تريكات امتحان، واختبار ذاتي بحلوله.",
      },
      {
        kind: "rule",
        title: "حكاية الدرس",
        text: "تخيّل نقطة بتلف على عجلة: جا س وجتا س بيقولولك هي فين، والاشتقاق بيقولك بتجري بسرعة قد إيه في اللحظة دي. يعني القوانين دي مش حفظ وخلاص، دي وصف للحركة.",
      },
      {
        kind: "formula-list",
        title: "هنمشي إزاي؟",
        rows: [
          { label: "المراجعة", formula: "حساب المثلثات + قوانين التفاضل اللي فاتت" },
          { label: "الدرس الأول", formula: "مشتقات جا، جتا، ظا، ظتا، قا، قتا" },
          { label: "التدريب", formula: "٦ أمثلة متدرجة + اختبر نفسك + حلول نموذجية" },
        ],
      },
      {
        kind: "note",
        tone: "pin",
        title: "قبل ما تبدأ",
        text: "كل القوانين هنا شغالة والزاوية بالراديان. لو الزاوية جاية بالدرجات، حوّلها الأول (اضرب في π على ١٨٠).",
      },
      {
        kind: "note",
        tone: "trick",
        title: "تريكة الكشكول",
        text: "في أي مسألة: اكتب نوع الدالة جنبها بالرصاص قبل ما تشتق (مجموع؟ ضرب؟ قسمة؟ مركبة؟). نص الأخطاء بتختفي من الخطوة دي لوحدها.",
      },
    ],
  },
  {
    id: "trig-review",
    section: "المدخل والمراجعة",
    label: "قوانين المثلثات",
    title: "المراجعة التراكمية: حساب المثلثات",
    subtitle: "نلمّ الأساس اللي هنبني عليه الاشتقاق",
    blocks: [
      {
        kind: "rule",
        title: "القاعدة",
        text: "في المثلث القائم: جا = المقابل ÷ الوتر، جتا = المجاور ÷ الوتر، ظا = المقابل ÷ المجاور. ومن هنا بتطلع علاقات المقلوب وباقي المتطابقات.",
      },
      {
        kind: "formula-list",
        rows: [
          { label: "المتطابقة الأساسية", formula: "جا² س + جتا² س = ١" },
          { label: "ظا وقا", formula: "١ + ظا² س = قا² س" },
          { label: "ظتا وقتا", formula: "١ + ظتا² س = قتا² س" },
          { label: "ضعف الزاوية", formula: "جا ٢س = ٢ جا س جتا س" },
          { label: "جتا ضعف الزاوية", formula: "جتا ٢س = جتا² س − جا² س" },
          { label: "تحويل لازم", formula: "س° = {س × π|١٨٠} راديان" },
        ],
      },
      {
        kind: "note",
        tone: "warn",
        title: "غلطة مشهورة",
        text: "جا⁻¹ س معناها الدالة العكسية، مش ١ على جا س. المقلوب اسمه قتا س، والعكسية دي حكاية تانية خالص.",
      },
      {
        kind: "note",
        tone: "trick",
        title: "تريكة امتحان",
        text: "أول ما تشوف جا² س + جتا² س في نص الحل، شيلها وحط ١ على طول قبل ما تشتق. المصحح بيحب الحل النضيف.",
      },
    ],
  },
  {
    id: "previous-rules",
    section: "المدخل والمراجعة",
    label: "قوانين التفاضل السابقة",
    title: "المراجعة التراكمية: التفاضل",
    subtitle: "دي العدّة اللي هنشتغل بيها في كل مثال",
    blocks: [
      {
        kind: "formula-list",
        rows: [
          { label: "قوة س", formula: "{د|دس} (سⁿ) = ن سⁿ⁻¹" },
          { label: "جمع وطرح", formula: "(د ± ق)′ = د′ ± ق′" },
          { label: "ثابت مضروب", formula: "(ث × د)′ = ث × د′" },
          { label: "حاصل ضرب", formula: "(د × ق)′ = د′ × ق + د × ق′" },
          { label: "حاصل قسمة", formula: "({د|ق})′ = {د′ × ق − د × ق′|ق²}" },
          { label: "الدالة المركبة", formula: "ص′ = د′(ق(س)) × ق′(س)" },
        ],
      },
      {
        kind: "rule",
        title: "يعني إيه مشتقة؟",
        text: "المشتقة بتقيس معدل التغيّر اللحظي، أو ميل المماس عند نقطة. بدل ما نسأل الدالة اتحركت قد إيه بين نقطتين، بنسأل: سرعتها قد إيه عند النقطة دي بالظبط؟",
      },
      {
        kind: "note",
        tone: "trick",
        title: "سُلّم الحل",
        text: "حدّد نوع الدالة ← اختار القاعدة ← اشتق اللي جوه لو فيه تركيب ← بسّط بالمتطابقات.",
      },
      {
        kind: "note",
        tone: "warn",
        title: "خلي بالك",
        text: "في قاعدة القسمة البسط فيه سالب، فالترتيب مهم: مشتقة البسط × المقام الأول. لو قلبتهم الإشارة كلها هتتعكس.",
      },
    ],
  },
  {
    id: "derivative-rules",
    section: "الدرس الأول",
    label: "جدول المشتقات",
    title: "اشتقاق الدوال المثلثية",
    subtitle: "الجدول الأساسي، والزاوية س بالراديان",
    blocks: [
      {
        kind: "formula-list",
        rows: [
          { label: "جا س", formula: "(جا س)′ = جتا س" },
          { label: "جتا س", formula: "(جتا س)′ = − جا س" },
          { label: "ظا س", formula: "(ظا س)′ = قا² س" },
          { label: "ظتا س", formula: "(ظتا س)′ = − قتا² س" },
          { label: "قا س", formula: "(قا س)′ = قا س × ظا س" },
          { label: "قتا س", formula: "(قتا س)′ = − قتا س × ظتا س" },
        ],
      },
      {
        kind: "note",
        tone: "trick",
        title: "تريكة السالب",
        text: "أي دالة بتبدأ بـ «جتا» أو «ظتا» أو «قتا» (اللي فيها تاء الـ co) مشتقتها سالبة. احفظ التلاتة الأولانيين والباقي هيجي لوحده.",
      },
      {
        kind: "note",
        tone: "pin",
        title: "لو اللي جوه مش س",
        text: "اشتق الدالة الخارجية زي الجدول، وبعدين اضرب في مشتقة اللي جوه. دي قاعدة السلسلة، وهتشوفها في المثال التالت.",
      },
      {
        kind: "rule",
        title: "المجال",
        text: "ظا س وقا س مش معرّفين لما جتا س = ٠، وظتا س وقتا س مش معرّفين لما جا س = ٠. راعي ده لو السؤال سألك عن المجال.",
      },
    ],
  },
  {
    id: "examples-one-two",
    section: "الدرس الأول",
    label: "أمثلة ١–٢",
    title: "من المباشر للمركّب البسيط",
    subtitle: "ابدأ بالقاعدة، وبعدين راقب الإشارة",
    blocks: [
      {
        kind: "example",
        number: 1,
        title: "جمع دالتين مثلثيتين",
        level: "مباشر",
        problem: "ص = ٤ جا س − ٣ جتا س",
        methods: [
          {
            label: "الطريقة المباشرة",
            steps: [
              text("نشتق كل حد لوحده، والثابت المضروب بيفضل زي ما هو."),
              formula("ص′ = ٤ جتا س − ٣ × (− جا س)", "(جتا س)′ = − جا س"),
              text("سالب في سالب يدّي موجب."),
            ],
          },
        ],
        answer: "ص′ = ٤ جتا س + ٣ جا س",
      },
      {
        kind: "example",
        number: 2,
        title: "ظا وظتا: خلي بالك من السالب",
        level: "تطبيق",
        problem: "ص = ظا س + ظتا س",
        methods: [
          {
            label: "الطريقة الأولى: الجدول",
            steps: [
              formula("ص′ = قا² س + (− قتا² س)", "(ظتا س)′ = − قتا² س"),
              text("علامة + اللي بين الدالتين ما بتلغيش سالب مشتقة ظتا."),
            ],
          },
          {
            label: "الطريقة التانية: متطابقة الأول",
            steps: [
              formula("ص = {جا² س + جتا² س|جا س جتا س} = {٢|جا ٢س}"),
              formula("ص′ = {− ٤ جتا ٢س|جا² ٢س}", "مشتقة الداخل = ٢"),
              text("نفس النتيجة بشكل تاني؛ استخدمها لو السؤال طالب تبسيط."),
            ],
          },
        ],
        answer: "ص′ = قا² س − قتا² س",
      },
    ],
  },
  {
    id: "examples-three-four",
    section: "الدرس الأول",
    label: "أمثلة ٣–٤",
    title: "قاعدة السلسلة والمتطابقات",
    subtitle: "مشتقة اللي جوه عمرها ما تضيع",
    blocks: [
      {
        kind: "example",
        number: 3,
        title: "جا لدالة مركبة",
        level: "متوسط",
        problem: "ص = جا (٣س + {π|٦})",
        methods: [
          {
            label: "قاعدة السلسلة",
            steps: [
              text("الخارجي جا، والداخلي (٣س + π على ٦)."),
              formula("ص′ = جتا (٣س + {π|٦}) × ٣", "مشتقة الداخل = ٣"),
              text("π على ٦ ثابت، يعني مشتقته صفر. لكن معامل س (اللي هو ٣) لازم يظهر."),
            ],
          },
        ],
        answer: "ص′ = ٣ جتا (٣س + {π|٦})",
      },
      {
        kind: "example",
        number: 4,
        title: "جا تربيع س بطريقتين",
        level: "فكرة امتحان",
        problem: "ص = جا² س",
        methods: [
          {
            label: "الطريقة الأولى: السلسلة",
            steps: [
              text("اعتبرها (جا س)²: مشتقة المربع = ٢ × اللي جوه × مشتقة اللي جوه."),
              formula("ص′ = ٢ جا س × جتا س", "مشتقة الداخل = جتا س"),
              formula("ص′ = جا ٢س", "ضعف الزاوية"),
            ],
          },
          {
            label: "الطريقة التانية: ضعف الزاوية",
            steps: [
              formula("ص = {١ − جتا ٢س|٢}"),
              formula("ص′ = {٠ − (− ٢ جا ٢س)|٢}", "مشتقة الداخل = ٢"),
              text("الطريقتين صح؛ التانية بتختصر لما يكون فيه دوال كتير."),
            ],
          },
        ],
        answer: "ص′ = جا ٢س",
      },
    ],
  },
  {
    id: "examples-five-six",
    section: "الدرس الأول",
    label: "أمثلة ٥–٦",
    title: "القسمة والضرب: واختار الطريق الأقصر",
    subtitle: "مش كل دالة لازم نشتقها بشكلها الأصلي",
    blocks: [
      {
        kind: "example",
        number: 5,
        title: "كسر مثلثي بطريقتين",
        level: "متقدم",
        problem: "ص = {جا س|١ + جتا س}",
        methods: [
          {
            label: "الطريقة الأولى: قاعدة القسمة",
            steps: [
              formula("ص′ = {جتا س (١ + جتا س) + جا² س|(١ + جتا س)²}"),
              formula("ص′ = {١ + جتا س|(١ + جتا س)²}", "جا² س + جتا² س = ١"),
            ],
          },
          {
            label: "الطريقة التانية: نص الزاوية",
            steps: [
              formula("ص = ظا {س|٢}"),
              formula("ص′ = {١|٢} قا² {س|٢}", "مشتقة الداخل = ½"),
              text("اختصار حلو لو حافظ متطابقة نص الزاوية."),
            ],
          },
        ],
        answer: "ص′ = {١|١ + جتا س}",
      },
      {
        kind: "example",
        number: 6,
        title: "حاصل ضرب: مباشر أو بمتطابقة",
        level: "تحدّي",
        problem: "ص = جا س × جتا ٢س",
        methods: [
          {
            label: "الطريقة الأولى: قاعدة الضرب",
            steps: [
              formula("ص′ = جتا س جتا ٢س − ٢ جا س جا ٢س", "(جتا ٢س)′ = − ٢ جا ٢س"),
              text("اشتق الأول وسيب التاني، وبعدين سيب الأول واشتق التاني."),
            ],
          },
          {
            label: "الطريقة التانية: ضرب ← مجموع",
            steps: [
              formula("ص = {جا ٣س − جا س|٢}"),
              formula("ص′ = {٣ جتا ٣س − جتا س|٢}", "مشتقة الداخل = ٣"),
            ],
          },
        ],
        answer: "ص′ = جتا س جتا ٢س − ٢ جا س جا ٢س",
      },
      {
        kind: "note",
        tone: "trick",
        title: "تريكة امتحان",
        text: "لو السؤال قال «بطريقتين» يبقى أكيد فيه متطابقة مستخبية. دوّر على ضعف الزاوية أو تحويل الضرب لمجموع.",
      },
    ],
  },
  {
    id: "self-test",
    section: "التدريب والحلول",
    label: "اختبر نفسك",
    title: "اختبر نفسك: من غير ما تبص على الحل",
    subtitle: "حل الأول في ورقة، وبعدين قلّب على الحلول النموذجية",
    blocks: [
      {
        kind: "exercise-list",
        items: [
          { number: 1, problem: "أوجد المشتقة: ص = ٢ جا س − ٥ جتا س" },
          { number: 2, problem: "أوجد المشتقة: ص = ٤ ظا س + ظتا س" },
          { number: 3, problem: "أوجد المشتقة: ص = جتا (٥س − {π|٣})" },
          { number: 4, problem: "أوجد المشتقة بطريقتين: ص = جا² (٢س)" },
          { number: 5, problem: "أوجد المشتقة: ص = {جا س|١ + جتا س}" },
          { number: 6, problem: "أوجد المشتقة بطريقتين: ص = جا س × جتا ٣س" },
        ],
      },
      {
        kind: "note",
        tone: "pin",
        title: "راجع نفسك",
        text: "كتبت مشتقة اللي جوه القوس؟ راجعت إشارة جتا وظتا؟ كل الزوايا بالراديان؟",
      },
    ],
  },
  {
    id: "solutions-one-three",
    section: "التدريب والحلول",
    label: "حلول ١–٣",
    title: "الحلول النموذجية: من ١ لـ ٣",
    subtitle: "خطوات واضحة قبل الناتج النهائي",
    blocks: [
      {
        kind: "solution-list",
        items: [
          {
            number: 1,
            problem: "ص = ٢ جا س − ٥ جتا س",
            steps: [
              text("نشتق الحدين، ومشتقة جتا س فيها سالب."),
              formula("ص′ = ٢ جتا س − ٥ × (− جا س)", "(جتا س)′ = − جا س"),
            ],
            answer: "ص′ = ٢ جتا س + ٥ جا س",
          },
          {
            number: 2,
            problem: "ص = ٤ ظا س + ظتا س",
            steps: [
              text("مشتقة ظا هي قا²، ومشتقة ظتا هي سالب قتا²."),
              formula("ص′ = ٤ قا² س + (− قتا² س)"),
            ],
            answer: "ص′ = ٤ قا² س − قتا² س",
          },
          {
            number: 3,
            problem: "ص = جتا (٥س − {π|٣})",
            steps: [
              text("مشتقة جتا = سالب جا، وبعدين نضرب في مشتقة اللي جوه."),
              formula("ص′ = − جا (٥س − {π|٣}) × ٥", "مشتقة الداخل = ٥"),
            ],
            answer: "ص′ = − ٥ جا (٥س − {π|٣})",
          },
        ],
      },
      {
        kind: "note",
        tone: "trick",
        title: "تريكة المراجعة",
        text: "قبل ما تكتب الناتج النهائي، عدّ الإشارات السالبة: عدد زوجي يبقى موجب، فردي يبقى سالب.",
      },
    ],
  },
  {
    id: "solutions-four-six",
    section: "التدريب والحلول",
    label: "حلول ٤–٦",
    title: "الحلول النموذجية: من ٤ لـ ٦",
    subtitle: "حل مباشر، وبعده الطريق المختصر لما ينفع",
    blocks: [
      {
        kind: "solution-list",
        items: [
          {
            number: 4,
            problem: "ص = جا² (٢س)",
            steps: [
              text("اعتبر جا (٢س) هو اللي جوه، واستخدم السلسلة."),
              formula("ص′ = ٢ جا ٢س × جتا ٢س × ٢", "مشتقة الداخل = ٢"),
              formula("ص′ = ٢ × (٢ جا ٢س جتا ٢س)", "جا ٢أ = ٢ جا أ جتا أ"),
            ],
            answer: "ص′ = ٢ جا ٤س",
          },
          {
            number: 5,
            problem: "ص = {جا س|١ + جتا س}",
            steps: [
              formula("ص′ = {جتا س (١ + جتا س) + جا² س|(١ + جتا س)²}"),
              text("البسط: جتا س + (جتا² س + جا² س) = ١ + جتا س، ونختصر."),
            ],
            answer: "ص′ = {١|١ + جتا س}",
          },
          {
            number: 6,
            problem: "ص = جا س × جتا ٣س",
            steps: [
              formula("ص′ = جتا س جتا ٣س − ٣ جا س جا ٣س", "مشتقة الداخل = ٣"),
              text("أو بالمتطابقة: ص = ½ (جا ٤س − جا ٢س)."),
              formula("ص′ = {١|٢} (٤ جتا ٤س − ٢ جتا ٢س)"),
            ],
            answer: "ص′ = ٢ جتا ٤س − جتا ٢س",
          },
        ],
      },
      {
        kind: "note",
        tone: "pin",
        title: "إتقان مش حفظ",
        text: "لو وصلت لصيغتين مختلفتين، جرّب تحوّل واحدة للتانية بمتطابقة. ساعات الاتنين صح، بس واحدة أبسط.",
      },
    ],
  },
];

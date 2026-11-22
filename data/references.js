// ==========================================
// data/references.js - Scientific Bibliography & Psychometric Foundations
// Multilingual: Arabic, English, French, Hindi, German
// ==========================================

const SCIENTIFIC_REFERENCES = [
    {
        domain: {
            ar: "سمات الشخصية (نموذج العوامل الخمسة الكبرى)",
            en: "Personality Traits (The Big Five Model)",
            fr: "Traits de Personnalité (Modèle Big Five)",
            hi: "व्यक्तित्व लक्षण (बिग फाइव मॉडल)",
            de: "Persönlichkeitsmerkmale (Big-Five-Modell)"
        },
        citation: "Costa, P. T., & McCrae, R. R. (1992). Revised NEO Personality Inventory (NEO-PI-R). Psychological Assessment Resources.",
        description: {
            ar: "الأساس المعياري الذهبي لقياس أبعاد الانبساط، التوافق، الضمير الحي، الاستقرار الانفعالي، والانفتاح الفكري.",
            en: "The gold-standard psychometric benchmark evaluating Extraversion, Agreeableness, Conscientiousness, Neuroticism, and Openness.",
            fr: "La référence d'or évaluant l'Extraversion, l'Agréabilité, la Conscience, le Névrosisme et l'Ouverture.",
            hi: "बहिर्मुखता, सहमति, कर्तव्यनिष्ठा, भावनात्मक स्थिरता और खुलेपन के मूल्यांकन का मानक पैमाना।",
            de: "Der Goldstandard zur Messung von Extraversion, Verträglichkeit, Gewissenhaftigkeit, Neurotizismus und Offenheit."
        }
    },
    {
        domain: {
            ar: "نظرية التعلق والعلاقات الإنسانية",
            en: "Attachment Theory & Interpersonal Relationships",
            fr: "Théorie de l'Attachement et Relations Interpersonnelles",
            hi: "लगाव सिद्धांत और पारस्परिक संबंध",
            de: "Bindungstheorie & Zwischenmenschliche Beziehungen"
        },
        citation: "Bowlby, J. (1988). A Secure Base: Parent-Child Attachment and Healthy Human Development. Basic Books; Brennan, K. A., Clark, C. L., & Shaver, P. R. (1998). ECR-R Scale.",
        description: {
            ar: "النظرية التأسيسية لفهم ديناميكيات الأمان النفسي، التعلق القلق، والتعلق التجنبي في العلاقات الإنسانية.",
            en: "Seminal framework deciphering psychological security, anxious attachment, and avoidant patterns in close bonds.",
            fr: "Cadre théorique fondateur décryptant la sécurité affective, l'attachement anxieux et évitant.",
            hi: "मानसिक सुरक्षा, चिंतायुक्त लगाव और अलगाववादी प्रवृत्तियों को समझने का आधारभूत ढांचा।",
            de: "Fundamentales Modell zur Entschlüsselung von emotionaler Sicherheit, ängstlicher und vermeidender Bindung."
        }
    },
    {
        domain: {
            ar: "الذكاء العاطفي والانفعالي",
            en: "Emotional Intelligence (EQ)",
            fr: "Intelligence Émotionnelle (QE)",
            hi: "भावनात्मक बुद्धिमत्ता (EQ)",
            de: "Emotionale Intelligenz (EQ)"
        },
        citation: "Mayer, J. D., Salovey, P., & Caruso, D. R. (2002). MSCEIT Manual; Goleman, D. (1995). Emotional Intelligence.",
        description: {
            ar: "قياس مهارات الوعي بالذات، إدارة الانفعالات، التعاطف الوجداني، وحل النزاعات البناء.",
            en: "Evaluating self-awareness, emotional regulation, empathic perception, and constructive conflict resolution.",
            fr: "Évaluation de la conscience de soi, de la régulation émotionnelle, de l'empathie et de la gestion de conflits.",
            hi: "आत्म-जागरूकता, भावनात्मक नियंत्रण, सहानुभूति और सकारात्मक संवाद का मूल्यांकन।",
            de: "Erfassung von Selbstwahrnehmung, Emotionsregulation, Empathie und konstruktiver Konfliktlösung."
        }
    },
    {
        domain: {
            ar: "تقدير الذات والكفاءة الذاتية",
            en: "Self-Esteem & Self-Efficacy",
            fr: "Estime de Soi et Sentiment d'Efficacité",
            hi: "आत्मसम्मान और आत्म-प्रभावकारिता",
            de: "Selbstwertgefühl & Selbstwirksamkeit"
        },
        citation: "Rosenberg, M. (1965). Society and the Adolescent Self-Image. Princeton University Press; Bandura, A. (1997). Self-Efficacy.",
        description: {
            ar: "المقياس العالمي لقياس احترام الذات، قبول العيوب الإنسانية، والإيمان بالقدرة على مواجهة التحديات.",
            en: "Global standard measuring unconditional self-worth, acceptance of flaws, and confidence in mastering obstacles.",
            fr: "Échelle de référence mesurant la valeur personnelle inconditionnelle et la confiance face aux défis.",
            hi: "बिना शर्त आत्मसम्मान, कमियों को स्वीकारने और चुनौतियों का सामना करने के आत्मविश्वास का पैमाना।",
            de: "Internationaler Standard zur Messung von bedingungslosem Selbstwert und Zuversicht bei Herausforderungen."
        }
    },
    {
        domain: {
            ar: "المرونة النفسية والصلابة",
            en: "Psychological Resilience & Hardiness",
            fr: "Résilience Psychologique",
            hi: "मानसिक लचीलापन और सहनशक्ति",
            de: "Psychologische Resilienz & Widerstandskraft"
        },
        citation: "Connor, K. M., & Davidson, J. R. (2003). Connor-Davidson Resilience Scale (CD-RISC). Depression and Anxiety.",
        description: {
            ar: "تقييم القدرة على التعافي من الشدائد والأزمات وتحويل الإخفاقات إلى خبرات نمو إيجابية.",
            en: "Assessing bounce-back capacity from adversity and transmuting setbacks into post-traumatic growth.",
            fr: "Mesure de la capacité à surmonter l'adversité et à transformer les épreuves en leviers de croissance.",
            hi: "मुसीबतों से तेजी से उबरने और असफलताओं को सकारात्मक अनुभव में बदलने की क्षमता।",
            de: "Messung der Fähigkeit, Krisen zu bewältigen und Rückschläge in persönliches Wachstum umzuwandeln."
        }
    }
];

window.SCIENTIFIC_REFERENCES = SCIENTIFIC_REFERENCES;

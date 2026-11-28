// ==========================================
// data/questions.js - 320 self-exploration items
// 60 original Big Five-inspired items + 16 original EI-inspired items + exploratory prompts
// With reverse-coding & lie-scale markers
// Multilingual: Arabic, English, French, Hindi, German
// ==========================================

const AXIS_NAMES = {
    extraversion: { ar: "الانبساط الاجتماعي", en: "Extraversion", fr: "Extraversion", hi: "बहिर्मुखता", de: "Extraversion" },
    agreeableness: { ar: "التوافق الاجتماعي", en: "Agreeableness", fr: "Agréabilité", hi: "सहमति", de: "Verträglichkeit" },
    conscientiousness: { ar: "الانضباط والضمير الحي", en: "Conscientiousness", fr: "Conscience", hi: "कर्तव्यनिष्ठा", de: "Gewissenhaftigkeit" },
    neuroticism: { ar: "الانفعالية السلبية", en: "Negative Emotionality", fr: "Stabilité Émotionnelle", hi: "भावनात्मक स्थिरता", de: "Emotionale Stabilität" },
    openness: { ar: "الانفتاح على الخبرة", en: "Open-Mindedness", fr: "Ouverture d'Esprit", hi: "अनुभव के प्रति खुलापन", de: "Offenheit für Erfahrungen" },
    eq: { ar: "الاستكشاف العاطفي", en: "Emotional Self-Exploration", fr: "Exploration émotionnelle", hi: "भावनात्मक आत्म-अन्वेषण", de: "Emotionale Selbsterkundung" },
    self_esteem: { ar: "تقدير الذات والكفاءة", en: "Self-Esteem & Efficacy", fr: "Estime de Soi", hi: "आत्मसम्मान", de: "Selbstwertgefühl" },
    resilience: { ar: "المرونة النفسية", en: "Psychological Resilience", fr: "Résilience Psychologique", hi: "मानसिक लचीलापन", de: "Psychologische Resilienz" },
    attachment: { ar: "استكشاف أنماط القرب في العلاقات", en: "Close-Relationship Exploration", fr: "Exploration des relations proches", hi: "निकट संबंधों की खोज", de: "Erkundung enger Beziehungen" },
    coping: { ar: "استراتيجيات المواجهة", en: "Coping Strategies", fr: "Stratégies d’adaptation", hi: "सामना करने की रणनीतियाँ", de: "Bewältigungsstrategien" },
    thinking_style: { ar: "أساليب التفكير", en: "Cognitive Thinking Styles", fr: "Styles Cognitifs", hi: "सोचने की शैली", de: "Denkstile" },
    motivation: { ar: "القيم والدوافع العليا", en: "Core Values & Motivation", fr: "Valeurs et Motivations", hi: "मूल्य और प्रेरणा", de: "Werte & Motivation" },
    lie_scale: { ar: "مقياس الصدق والاتساق", en: "Truth & Validity Scale", fr: "Échelle de Validité", hi: "सत्यता पैमाना", de: "Aufrichtigkeitsskala" }
};

// صياغات أصلية للاستكشاف مستوحاة من مجالات Big Five؛ ليست بنود BFI-2 الرسمية ولا نسخة عربية مقننة.
const BIG_FIVE_EXPLORATION_ITEMS = [
    {
        "ar": "أنا شخص اجتماعي وأستمتع بالتفاعل مع الآخرين.",
        "en": "أنا شخص اجتماعي وأستمتع بالتفاعل مع الآخرين.",
        "axis": "extraversion",
        "facet": "sociability",
        "facetName": {
            "ar": "الاجتماعية",
            "en": "Sociability"
        },
        "rev": false
    },
    {
        "ar": "أنا أميل إلى التحفظ وأفضّل قضاء وقتي وحدي.",
        "en": "أنا أميل إلى التحفظ وأفضّل قضاء وقتي وحدي.",
        "axis": "extraversion",
        "facet": "sociability",
        "facetName": {
            "ar": "الاجتماعية",
            "en": "Sociability"
        },
        "rev": true
    },
    {
        "ar": "أستمد الحيوية من وجودي مع الناس.",
        "en": "أستمد الحيوية من وجودي مع الناس.",
        "axis": "extraversion",
        "facet": "sociability",
        "facetName": {
            "ar": "الاجتماعية",
            "en": "Sociability"
        },
        "rev": false
    },
    {
        "ar": "أفضل الهدوء على التجمعات الصاخبة.",
        "en": "أفضل الهدوء على التجمعات الصاخبة.",
        "axis": "extraversion",
        "facet": "sociability",
        "facetName": {
            "ar": "الاجتماعية",
            "en": "Sociability"
        },
        "rev": true
    },
    {
        "ar": "أعبّر عن رأيي عندما يكون لدي ما أقوله.",
        "en": "أعبّر عن رأيي عندما يكون لدي ما أقوله.",
        "axis": "extraversion",
        "facet": "assertiveness",
        "facetName": {
            "ar": "الحزم",
            "en": "Assertiveness"
        },
        "rev": false
    },
    {
        "ar": "أتردد في تولي زمام المبادرة.",
        "en": "أتردد في تولي زمام المبادرة.",
        "axis": "extraversion",
        "facet": "assertiveness",
        "facetName": {
            "ar": "الحزم",
            "en": "Assertiveness"
        },
        "rev": true
    },
    {
        "ar": "أرتاح عند قيادة نقاش أو نشاط جماعي.",
        "en": "أرتاح عند قيادة نقاش أو نشاط جماعي.",
        "axis": "extraversion",
        "facet": "assertiveness",
        "facetName": {
            "ar": "الحزم",
            "en": "Assertiveness"
        },
        "rev": false
    },
    {
        "ar": "أفضل ترك القيادة لشخص آخر.",
        "en": "أفضل ترك القيادة لشخص آخر.",
        "axis": "extraversion",
        "facet": "assertiveness",
        "facetName": {
            "ar": "الحزم",
            "en": "Assertiveness"
        },
        "rev": true
    },
    {
        "ar": "أحافظ على نشاطي خلال يومي.",
        "en": "أحافظ على نشاطي خلال يومي.",
        "axis": "extraversion",
        "facet": "energy",
        "facetName": {
            "ar": "مستوى النشاط",
            "en": "Energy Level"
        },
        "rev": false
    },
    {
        "ar": "أفضل إيقاعاً هادئاً وقليل الأنشطة.",
        "en": "أفضل إيقاعاً هادئاً وقليل الأنشطة.",
        "axis": "extraversion",
        "facet": "energy",
        "facetName": {
            "ar": "مستوى النشاط",
            "en": "Energy Level"
        },
        "rev": true
    },
    {
        "ar": "أحب البقاء منشغلاً بأنشطة متنوعة.",
        "en": "أحب البقاء منشغلاً بأنشطة متنوعة.",
        "axis": "extraversion",
        "facet": "energy",
        "facetName": {
            "ar": "مستوى النشاط",
            "en": "Energy Level"
        },
        "rev": false
    },
    {
        "ar": "أحتاج فترات طويلة من السكون.",
        "en": "أحتاج فترات طويلة من السكون.",
        "axis": "extraversion",
        "facet": "energy",
        "facetName": {
            "ar": "مستوى النشاط",
            "en": "Energy Level"
        },
        "rev": true
    },
    {
        "ar": "أنتبه لمشاعر الآخرين وأحاول فهمهم.",
        "en": "أنتبه لمشاعر الآخرين وأحاول فهمهم.",
        "axis": "agreeableness",
        "facet": "compassion",
        "facetName": {
            "ar": "التعاطف",
            "en": "Compassion"
        },
        "rev": false
    },
    {
        "ar": "قد أتجاهل مشاعر الآخرين عند التركيز على هدفي.",
        "en": "قد أتجاهل مشاعر الآخرين عند التركيز على هدفي.",
        "axis": "agreeableness",
        "facet": "compassion",
        "facetName": {
            "ar": "التعاطف",
            "en": "Compassion"
        },
        "rev": true
    },
    {
        "ar": "أتعاطف مع من يمر بوقت صعب.",
        "en": "أتعاطف مع من يمر بوقت صعب.",
        "axis": "agreeableness",
        "facet": "compassion",
        "facetName": {
            "ar": "التعاطف",
            "en": "Compassion"
        },
        "rev": false
    },
    {
        "ar": "نادراً ما أتأثر بمشاعر الآخرين.",
        "en": "نادراً ما أتأثر بمشاعر الآخرين.",
        "axis": "agreeableness",
        "facet": "compassion",
        "facetName": {
            "ar": "التعاطف",
            "en": "Compassion"
        },
        "rev": true
    },
    {
        "ar": "أتعامل باحترام حتى عند الاختلاف.",
        "en": "أتعامل باحترام حتى عند الاختلاف.",
        "axis": "agreeableness",
        "facet": "respect",
        "facetName": {
            "ar": "الاحترام",
            "en": "Respectfulness"
        },
        "rev": false
    },
    {
        "ar": "قد أنتقد الآخرين بحدة.",
        "en": "قد أنتقد الآخرين بحدة.",
        "axis": "agreeableness",
        "facet": "respect",
        "facetName": {
            "ar": "الاحترام",
            "en": "Respectfulness"
        },
        "rev": true
    },
    {
        "ar": "أختار كلماتي كي لا أقلل من شأن أحد.",
        "en": "أختار كلماتي كي لا أقلل من شأن أحد.",
        "axis": "agreeableness",
        "facet": "respect",
        "facetName": {
            "ar": "الاحترام",
            "en": "Respectfulness"
        },
        "rev": false
    },
    {
        "ar": "لا أراعي مشاعر الآخرين أثناء النقاش.",
        "en": "لا أراعي مشاعر الآخرين أثناء النقاش.",
        "axis": "agreeableness",
        "facet": "respect",
        "facetName": {
            "ar": "الاحترام",
            "en": "Respectfulness"
        },
        "rev": true
    },
    {
        "ar": "أحسن الظن بالآخرين ما لم يظهر سبب للحذر.",
        "en": "أحسن الظن بالآخرين ما لم يظهر سبب للحذر.",
        "axis": "agreeableness",
        "facet": "trust",
        "facetName": {
            "ar": "الثقة",
            "en": "Trust"
        },
        "rev": false
    },
    {
        "ar": "أفترض أن وراء تصرفات الناس مصلحة خفية.",
        "en": "أفترض أن وراء تصرفات الناس مصلحة خفية.",
        "axis": "agreeableness",
        "facet": "trust",
        "facetName": {
            "ar": "الثقة",
            "en": "Trust"
        },
        "rev": true
    },
    {
        "ar": "أثق غالباً بنوايا الناس الحسنة.",
        "en": "أثق غالباً بنوايا الناس الحسنة.",
        "axis": "agreeableness",
        "facet": "trust",
        "facetName": {
            "ar": "الثقة",
            "en": "Trust"
        },
        "rev": false
    },
    {
        "ar": "أجد صعوبة في تصديق النوايا الطيبة.",
        "en": "أجد صعوبة في تصديق النوايا الطيبة.",
        "axis": "agreeableness",
        "facet": "trust",
        "facetName": {
            "ar": "الثقة",
            "en": "Trust"
        },
        "rev": true
    },
    {
        "ar": "أحافظ على ترتيب أغراضي ومساحة عملي.",
        "en": "أحافظ على ترتيب أغراضي ومساحة عملي.",
        "axis": "conscientiousness",
        "facet": "organization",
        "facetName": {
            "ar": "التنظيم",
            "en": "Organization"
        },
        "rev": false
    },
    {
        "ar": "يصعب عليّ إبقاء أغراضي مرتبة.",
        "en": "يصعب عليّ إبقاء أغراضي مرتبة.",
        "axis": "conscientiousness",
        "facet": "organization",
        "facetName": {
            "ar": "التنظيم",
            "en": "Organization"
        },
        "rev": true
    },
    {
        "ar": "أنظم مهامي ومستلزماتها بوضوح.",
        "en": "أنظم مهامي ومستلزماتها بوضوح.",
        "axis": "conscientiousness",
        "facet": "organization",
        "facetName": {
            "ar": "التنظيم",
            "en": "Organization"
        },
        "rev": false
    },
    {
        "ar": "أترك الفوضى تتراكم حولي.",
        "en": "أترك الفوضى تتراكم حولي.",
        "axis": "conscientiousness",
        "facet": "organization",
        "facetName": {
            "ar": "التنظيم",
            "en": "Organization"
        },
        "rev": true
    },
    {
        "ar": "أواصل المهمة حتى إنجازها.",
        "en": "أواصل المهمة حتى إنجازها.",
        "axis": "conscientiousness",
        "facet": "productiveness",
        "facetName": {
            "ar": "الإنتاجية",
            "en": "Productiveness"
        },
        "rev": false
    },
    {
        "ar": "أؤجل المهام التي تتطلب جهداً مستمراً.",
        "en": "أؤجل المهام التي تتطلب جهداً مستمراً.",
        "axis": "conscientiousness",
        "facet": "productiveness",
        "facetName": {
            "ar": "الإنتاجية",
            "en": "Productiveness"
        },
        "rev": true
    },
    {
        "ar": "أخصص وقتاً كافياً لإنهاء ما أبدأه.",
        "en": "أخصص وقتاً كافياً لإنهاء ما أبدأه.",
        "axis": "conscientiousness",
        "facet": "productiveness",
        "facetName": {
            "ar": "الإنتاجية",
            "en": "Productiveness"
        },
        "rev": false
    },
    {
        "ar": "يصعب عليّ مواصلة الجهد حتى الإتمام.",
        "en": "يصعب عليّ مواصلة الجهد حتى الإتمام.",
        "axis": "conscientiousness",
        "facet": "productiveness",
        "facetName": {
            "ar": "الإنتاجية",
            "en": "Productiveness"
        },
        "rev": true
    },
    {
        "ar": "أفي بالتزاماتي وأحترم المواعيد.",
        "en": "أفي بالتزاماتي وأحترم المواعيد.",
        "axis": "conscientiousness",
        "facet": "responsibility",
        "facetName": {
            "ar": "المسؤولية",
            "en": "Responsibility"
        },
        "rev": false
    },
    {
        "ar": "قد أنسى مواعيدي أو التزاماتي.",
        "en": "قد أنسى مواعيدي أو التزاماتي.",
        "axis": "conscientiousness",
        "facet": "responsibility",
        "facetName": {
            "ar": "المسؤولية",
            "en": "Responsibility"
        },
        "rev": true
    },
    {
        "ar": "يمكن الاعتماد عليّ في الوفاء بوعودي.",
        "en": "يمكن الاعتماد عليّ في الوفاء بوعودي.",
        "axis": "conscientiousness",
        "facet": "responsibility",
        "facetName": {
            "ar": "المسؤولية",
            "en": "Responsibility"
        },
        "rev": false
    },
    {
        "ar": "لا ألتزم دائماً بما أتعهد به.",
        "en": "لا ألتزم دائماً بما أتعهد به.",
        "axis": "conscientiousness",
        "facet": "responsibility",
        "facetName": {
            "ar": "المسؤولية",
            "en": "Responsibility"
        },
        "rev": true
    },
    {
        "ar": "أقلق عندما أواجه أمراً غير مؤكد.",
        "en": "أقلق عندما أواجه أمراً غير مؤكد.",
        "axis": "neuroticism",
        "facet": "anxiety",
        "facetName": {
            "ar": "القلق",
            "en": "Anxiety"
        },
        "rev": false
    },
    {
        "ar": "أبقى هادئاً غالباً في المواقف غير الواضحة.",
        "en": "أبقى هادئاً غالباً في المواقف غير الواضحة.",
        "axis": "neuroticism",
        "facet": "anxiety",
        "facetName": {
            "ar": "القلق",
            "en": "Anxiety"
        },
        "rev": true
    },
    {
        "ar": "تراودني المخاوف عند التفكير في المستقبل.",
        "en": "تراودني المخاوف عند التفكير في المستقبل.",
        "axis": "neuroticism",
        "facet": "anxiety",
        "facetName": {
            "ar": "القلق",
            "en": "Anxiety"
        },
        "rev": false
    },
    {
        "ar": "نادراً ما أتوتر بسبب أمور قد تحدث.",
        "en": "نادراً ما أتوتر بسبب أمور قد تحدث.",
        "axis": "neuroticism",
        "facet": "anxiety",
        "facetName": {
            "ar": "القلق",
            "en": "Anxiety"
        },
        "rev": true
    },
    {
        "ar": "أمر بفترات من الحزن أو انخفاض المزاج.",
        "en": "أمر بفترات من الحزن أو انخفاض المزاج.",
        "axis": "neuroticism",
        "facet": "depression",
        "facetName": {
            "ar": "الميل إلى الحزن",
            "en": "Depressive Affect"
        },
        "rev": false
    },
    {
        "ar": "نادراً ما أشعر بالحزن لفترة ملحوظة.",
        "en": "نادراً ما أشعر بالحزن لفترة ملحوظة.",
        "axis": "neuroticism",
        "facet": "depression",
        "facetName": {
            "ar": "الميل إلى الحزن",
            "en": "Depressive Affect"
        },
        "rev": true
    },
    {
        "ar": "قد يستمر إحباطي بعد خيبة أمل.",
        "en": "قد يستمر إحباطي بعد خيبة أمل.",
        "axis": "neuroticism",
        "facet": "depression",
        "facetName": {
            "ar": "الميل إلى الحزن",
            "en": "Depressive Affect"
        },
        "rev": false
    },
    {
        "ar": "أتعافى سريعاً من مشاعر الإحباط.",
        "en": "أتعافى سريعاً من مشاعر الإحباط.",
        "axis": "neuroticism",
        "facet": "depression",
        "facetName": {
            "ar": "الميل إلى الحزن",
            "en": "Depressive Affect"
        },
        "rev": true
    },
    {
        "ar": "تتغير مشاعري بسرعة في بعض المواقف.",
        "en": "تتغير مشاعري بسرعة في بعض المواقف.",
        "axis": "neuroticism",
        "facet": "volatility",
        "facetName": {
            "ar": "التقلب الانفعالي",
            "en": "Emotional Volatility"
        },
        "rev": false
    },
    {
        "ar": "يبقى مزاجي مستقراً غالباً.",
        "en": "يبقى مزاجي مستقراً غالباً.",
        "axis": "neuroticism",
        "facet": "volatility",
        "facetName": {
            "ar": "التقلب الانفعالي",
            "en": "Emotional Volatility"
        },
        "rev": true
    },
    {
        "ar": "قد أنتقل سريعاً من الهدوء إلى الانفعال.",
        "en": "قد أنتقل سريعاً من الهدوء إلى الانفعال.",
        "axis": "neuroticism",
        "facet": "volatility",
        "facetName": {
            "ar": "التقلب الانفعالي",
            "en": "Emotional Volatility"
        },
        "rev": false
    },
    {
        "ar": "أحافظ عادة على استقرار مشاعري.",
        "en": "أحافظ عادة على استقرار مشاعري.",
        "axis": "neuroticism",
        "facet": "volatility",
        "facetName": {
            "ar": "التقلب الانفعالي",
            "en": "Emotional Volatility"
        },
        "rev": true
    },
    {
        "ar": "أستمتع بتعلم موضوعات جديدة والتعمق فيها.",
        "en": "أستمتع بتعلم موضوعات جديدة والتعمق فيها.",
        "axis": "openness",
        "facet": "curiosity",
        "facetName": {
            "ar": "الفضول الفكري",
            "en": "Intellectual Curiosity"
        },
        "rev": false
    },
    {
        "ar": "لا تجذبني الأفكار أو الموضوعات الفكرية.",
        "en": "لا تجذبني الأفكار أو الموضوعات الفكرية.",
        "axis": "openness",
        "facet": "curiosity",
        "facetName": {
            "ar": "الفضول الفكري",
            "en": "Intellectual Curiosity"
        },
        "rev": true
    },
    {
        "ar": "أبحث عن معلومات توسع فهمي.",
        "en": "أبحث عن معلومات توسع فهمي.",
        "axis": "openness",
        "facet": "curiosity",
        "facetName": {
            "ar": "الفضول الفكري",
            "en": "Intellectual Curiosity"
        },
        "rev": false
    },
    {
        "ar": "أفضل تجنب النقاشات المجردة.",
        "en": "أفضل تجنب النقاشات المجردة.",
        "axis": "openness",
        "facet": "curiosity",
        "facetName": {
            "ar": "الفضول الفكري",
            "en": "Intellectual Curiosity"
        },
        "rev": true
    },
    {
        "ar": "ألاحظ الجمال في الفن أو الموسيقى أو الطبيعة.",
        "en": "ألاحظ الجمال في الفن أو الموسيقى أو الطبيعة.",
        "axis": "openness",
        "facet": "aesthetics",
        "facetName": {
            "ar": "الحساسية الجمالية",
            "en": "Aesthetic Sensitivity"
        },
        "rev": false
    },
    {
        "ar": "نادراً ما يلفتني الجانب الجمالي.",
        "en": "نادراً ما يلفتني الجانب الجمالي.",
        "axis": "openness",
        "facet": "aesthetics",
        "facetName": {
            "ar": "الحساسية الجمالية",
            "en": "Aesthetic Sensitivity"
        },
        "rev": true
    },
    {
        "ar": "أتأثر أحياناً بتجربة فنية أو منظر جميل.",
        "en": "أتأثر أحياناً بتجربة فنية أو منظر جميل.",
        "axis": "openness",
        "facet": "aesthetics",
        "facetName": {
            "ar": "الحساسية الجمالية",
            "en": "Aesthetic Sensitivity"
        },
        "rev": false
    },
    {
        "ar": "لا أهتم كثيراً بالفن أو الجمال.",
        "en": "لا أهتم كثيراً بالفن أو الجمال.",
        "axis": "openness",
        "facet": "aesthetics",
        "facetName": {
            "ar": "الحساسية الجمالية",
            "en": "Aesthetic Sensitivity"
        },
        "rev": true
    },
    {
        "ar": "أستخدم خيالي لتصور احتمالات وأفكار جديدة.",
        "en": "أستخدم خيالي لتصور احتمالات وأفكار جديدة.",
        "axis": "openness",
        "facet": "imagination",
        "facetName": {
            "ar": "الخيال الإبداعي",
            "en": "Creative Imagination"
        },
        "rev": false
    },
    {
        "ar": "أفضل الوقائع الملموسة دون تخيل احتمالات.",
        "en": "أفضل الوقائع الملموسة دون تخيل احتمالات.",
        "axis": "openness",
        "facet": "imagination",
        "facetName": {
            "ar": "الخيال الإبداعي",
            "en": "Creative Imagination"
        },
        "rev": true
    },
    {
        "ar": "أستمتع بابتكار طرق غير مألوفة للتعبير.",
        "en": "أستمتع بابتكار طرق غير مألوفة للتعبير.",
        "axis": "openness",
        "facet": "imagination",
        "facetName": {
            "ar": "الخيال الإبداعي",
            "en": "Creative Imagination"
        },
        "rev": false
    },
    {
        "ar": "أميل إلى الحلول المألوفة وأتحفظ على التجريب.",
        "en": "أميل إلى الحلول المألوفة وأتحفظ على التجريب.",
        "axis": "openness",
        "facet": "imagination",
        "facetName": {
            "ar": "الخيال الإبداعي",
            "en": "Creative Imagination"
        },
        "rev": true
    }
];

const RAW_ITEMS_BLUEPRINT = [
// --- 6. Emotional Intelligence: Self-Awareness & Regulation (الوعي الذاتي وتنظيم المشاعر) ---
    { ar: "أفهم بدقة ما أشعر به وأستطيع تحديد أسباب غضبي أو فرحي بوضوح.", en: "I clearly identify my exact emotions and their underlying causes.", fr: "J'identifie clairement mes émotions exactes et leurs causes.", hi: "मैं अपनी भावनाओं और उनके अंतर्निहित कारणों को स्पष्ट रूप से समझता हूँ।", de: "Ich erkenne meine Emotionen und deren Ursachen klar und deutlich.", axis: "eq", rev: false },
    { ar: "أحياناً أتصرف بدافع الانفعال ثم أندم لاحقاً على ما قلته أو فعلته.", en: "I sometimes react impulsively and regret my words or actions later.", fr: "Je réagis parfois sous le coup de l'impulsion et le regrette.", hi: "मैं कभी-कभी आवेश में प्रतिक्रिया करता हूँ और बाद में पछताता हूँ।", de: "Manchmal reagiere ich impulsiv und bereue es später.", axis: "eq", rev: true },
    { ar: "أمتلك آليات فعالة لتهدئة نفسي عند الشعور بالتوتر العالي.", en: "I have reliable techniques to ground and calm myself when stressed.", fr: "J'ai des techniques fiables pour me calmer face au stress.", hi: "तनावग्रस्त होने पर खुद को शांत करने के लिए मेरे पास प्रभावी तरीके हैं।", de: "Ich habe verlässliche Techniken, um mich bei Stress zu beruhigen.", axis: "eq", rev: false },
    { ar: "أستطيع قراءة لغة جسد المحيطين وفهم مشاعرهم غير المنطوقة.", en: "I easily read body language and decipher unspoken feelings in others.", fr: "Je lis facilement le langage corporel et les non-dits.", hi: "मैं दूसरों की शारीरिक भाषा और अनकही भावनाओं को आसानी से समझ लेता हूँ।", de: "Ich kann Körpersprache lesen und ungesagte Gefühle anderer deuten.", axis: "eq", rev: false },

    // --- 7. Self-Esteem & Self-Efficacy (تقدير الذات والكفاءة الذاتية) ---
    { ar: "أشعر بالرضا عن نفسي كإنسان وأتقبل نقاط ضعفي دون ازدراء ذاتي.", en: "I respect myself as a person and accept flaws without self-contempt.", fr: "Je me respecte et accepte mes faiblesses sans mépris de soi.", hi: "मैं एक व्यक्ति के रूप में खुद का सम्मान करता हूँ और अपनी कमियों को स्वीकार करता हूँ।", de: "Ich respektiere mich selbst und akzeptiere Fehler ohne Selbstverachtung.", axis: "self_esteem", rev: false },
    { ar: "كثيراً ما أقارن نفسي بالآخرين وأشعر بالدونية أو النقص تجاه إنجازاتهم.", en: "I frequently compare myself to others and feel inadequate.", fr: "Je me compare souvent aux autres et ressens un sentiment d'infériorité.", hi: "मैं अक्सर अपनी तुलना दूसरों से करता हूँ और हीन महसूस करता हूँ।", de: "Ich vergleiche mich oft mit anderen und fühle mich unzulänglich.", axis: "self_esteem", rev: true },
    { ar: "أثق بقدرتي على اكتساب أي مهارة جديدة إذا بذلت الجهد الكافي.", en: "I trust my ability to master new skills through persistent effort.", fr: "J'ai confiance en ma capacité à acquérir de nouvelles compétences.", hi: "मुझे अपने निरंतर प्रयास से नए कौशल सीखने की क्षमता पर भरोसा है।", de: "Ich vertraue auf meine Fähigkeit, durch Ausdauer Neues zu lernen.", axis: "self_esteem", rev: false },

    // --- 8. Resilience & Adversity Quotient (المرونة والصلابة النفسية) ---
    { ar: "أرى في الأزمات والشدائد فرصة لإعادة بناء قوتي ونضجي الداخلي.", en: "I view crises as profound opportunities to forge inner resilience.", fr: "Je vois dans les épreuves une opportunité de grandir.", hi: "मैं संकटों को अपनी आंतरिक शक्ति और परिपक्वता बढ़ाने का अवसर मानता हूँ।", de: "Ich betrachte Krisen als Chance, innere Stärke aufzubauen.", axis: "resilience", rev: false },
    { ar: "أفقد الأمل بسهولة عندما تعترضني عقبات متتالية غير متوقعة.", en: "I lose hope easily when faced with consecutive setbacks.", fr: "Je perds espoir facilement face à des obstacles successifs.", hi: "लगातार असफलताओं का सामना करने पर मैं जल्दी उम्मीद खो देता हूँ।", de: "Ich verliere schnell die Hoffnung bei aufeinanderfolgenden Rückschlägen.", axis: "resilience", rev: true },
    { ar: "أستطيع إيجاد حلول بديلة ومبتكرة حينما تغلق في وجهي الأبواب.", en: "I creatively find alternative pathways when primary options fail.", fr: "Je trouve des solutions alternatives lorsque les portes se ferment.", hi: "जब प्राथमिक विकल्प विफल होते हैं तो मैं रचनात्मक रूप से नए रास्ते खोज लेता हूँ।", de: "Ich finde kreative Alternativen, wenn primäre Optionen scheitern.", axis: "resilience", rev: false },

    // --- 9. Attachment Styles (أنماط التعلق العاطفي: آمن، قلق، تجنبي) ---
    { ar: "أشعر بالأمان التام في الارتباط القريب ولا أخشى فقدان حريتي الشخصية.", en: "I feel secure in close emotional bonds without fearing loss of freedom.", fr: "Je me sens en sécurité dans les relations intimes sans craindre pour ma liberté.", hi: "मैं अपनी स्वतंत्रता खोए बिना करीबी रिश्तों में पूरी तरह सुरक्षित महसूस करता हूँ।", de: "Ich fühle mich in engen Bindungen sicher, ohne Angst vor Freiheitsverlust.", axis: "attachment", rev: false },
    { ar: "أشعر بحاجة ماسة ومستمرة لطمأنة شريكي بأنه يحبني ولن يتركني.", en: "I constantly seek reassurance that my partner truly loves me and won't leave.", fr: "J'ai constamment besoin d'être rassuré sur l'amour de mon partenaire.", hi: "मुझे लगातार इस बात के आश्वासन की आवश्यकता होती है कि मेरा साथी मुझसे प्यार करता है।", de: "Ich brauche ständige Bestätigung, dass mein Partner mich wirklich liebt.", axis: "attachment", rev: true },
    { ar: "أفضل الحفاظ على مسافة عاطفية حتى لا أصبح عرضة للجرح أو الاعتماد على أحد.", en: "I maintain emotional distance to prevent vulnerability or dependence.", fr: "Je maintiens une distance émotionnelle pour éviter d'être vulnérable.", hi: "कमजोर होने या किसी पर निर्भर होने से बचने के लिए मैं दूरी बनाए रखता हूँ।", de: "Ich halte emotionale Distanz, um Verletzlichkeit zu vermeiden.", axis: "attachment", rev: true },

    // --- 10. Thinking & Cognitive Styles (أساليب التفكير) ---
    { ar: "أعتمد على البيانات والأدلة الموضوعية قبل تبني أي استنتاج أو رأي.", en: "I rely on objective evidence and logic before forming conclusions.", fr: "Je m'appuie sur des preuves et la logique avant de conclure.", hi: "मैं कोई भी निष्कर्ष निकालने से पहले तार्किक साक्ष्यों पर भरोसा करता हूँ।", de: "Ich stütze mich auf objektive Beweise und Logik, bevor ich urteile.", axis: "thinking_style", rev: false },
    { ar: "أثق في حدسي وبصيرتي الداخلية في حسم المواقف المعقدة.", en: "I trust my intuition and inner gut feeling in complex dilemmas.", fr: "Je fais confiance à mon intuition face à des choix complexes.", hi: "मैं जटिल परिस्थितियों में अपने अंतर्ज्ञान और अंतरात्मा पर भरोसा करता हूँ।", de: "Ich vertraue bei komplexen Dilemmata auf meine Intuition.", axis: "thinking_style", rev: false },

    // --- 11. Core Values & Motivation (منظومة القيم والدوافع) ---
    { ar: "الاستقلال في اتخاذ قراراتي الحياتية هو قيمة لا يمكنني المساومة عليها.", en: "Autonomy and independence in life decisions are non-negotiable values to me.", fr: "L'autonomie dans mes décisions est une valeur non négociable.", hi: "अपने जीवन के निर्णयों में स्वतंत्रता मेरे लिए एक गैर-समझौतावादी मूल्य है।", de: "Autonomie bei Lebensentscheidungen ist für mich nicht verhandelbar.", axis: "motivation", rev: false },
    { ar: "مساعدة الآخرين وترك أثر طيب في العالم يمنح حياتي معناها الحقيقي.", en: "Alleviating others' burdens and leaving a meaningful legacy defines my life.", fr: "Aider les autres et laisser une empreinte positive donne sens à ma vie.", hi: "दूसरों की मदद करना और एक सकारात्मक प्रभाव छोड़ना मेरे जीवन को अर्थ देता है।", de: "Anderen zu helfen und Gutes zu hinterlassen, gibt meinem Leben Sinn.", axis: "motivation", rev: false },

    
];
const FACET_NAMES = {
    "sociability": {
        "ar": "الاجتماعية",
        "en": "Sociability"
    },
    "assertiveness": {
        "ar": "الحزم",
        "en": "Assertiveness"
    },
    "energy": {
        "ar": "مستوى النشاط",
        "en": "Energy Level"
    },
    "compassion": {
        "ar": "التعاطف",
        "en": "Compassion"
    },
    "respect": {
        "ar": "الاحترام",
        "en": "Respectfulness"
    },
    "trust": {
        "ar": "الثقة",
        "en": "Trust"
    },
    "organization": {
        "ar": "التنظيم",
        "en": "Organization"
    },
    "productiveness": {
        "ar": "الإنتاجية",
        "en": "Productiveness"
    },
    "responsibility": {
        "ar": "المسؤولية",
        "en": "Responsibility"
    },
    "anxiety": {
        "ar": "القلق",
        "en": "Anxiety"
    },
    "depression": {
        "ar": "الميل إلى الحزن",
        "en": "Depressive Affect"
    },
    "volatility": {
        "ar": "التقلب الانفعالي",
        "en": "Emotional Volatility"
    },
    "curiosity": {
        "ar": "الفضول الفكري",
        "en": "Intellectual Curiosity"
    },
    "aesthetics": {
        "ar": "الحساسية الجمالية",
        "en": "Aesthetic Sensitivity"
    },
    "imagination": {
        "ar": "الخيال الإبداعي",
        "en": "Creative Imagination"
    },
    "emotional_self_appraisal": {"ar": "تقييم المشاعر الذاتية", "en": "Self-Emotion Appraisal"},
    "others_emotion_appraisal": {"ar": "تقييم مشاعر الآخرين", "en": "Others’ Emotion Appraisal"},
    "use_of_emotion": {"ar": "توظيف المشاعر", "en": "Use of Emotion"},
    "regulation_of_emotion": {"ar": "تنظيم المشاعر", "en": "Regulation of Emotion"},
    "attachment_anxiety": {"ar": "قلق التعلق", "en": "Attachment Anxiety"},
    "attachment_avoidance": {"ar": "تجنب التعلق", "en": "Attachment Avoidance"},
    "active_coping": {"ar": "المواجهة النشطة", "en": "Active Coping"},
    "planning": {"ar": "التخطيط", "en": "Planning"},
    "instrumental_support": {"ar": "الدعم العملي", "en": "Instrumental Support"},
    "emotional_support": {"ar": "الدعم العاطفي", "en": "Emotional Support"},
    "venting": {"ar": "التعبير عن المشاعر", "en": "Venting"},
    "denial": {"ar": "الإنكار", "en": "Denial"},
    "behavioral_disengagement": {"ar": "الانسحاب السلوكي", "en": "Behavioral Disengagement"},
    "self_distraction": {"ar": "الإلهاء الذهني", "en": "Mental Distraction"},
    "substitute_escape": {"ar": "الإلهاء الرقمي/السلوكي", "en": "Digital/Behavioral Escape"},
    "spiritual_coping": {"ar": "الروحانية والتوكل", "en": "Spiritual Coping"},
    "positive_reframing": {"ar": "إعادة التقييم الإيجابي", "en": "Positive Reframing"},
    "humor": {"ar": "الفكاهة", "en": "Humor"},
    "acceptance": {"ar": "القبول", "en": "Acceptance"},
    "self_blame": {"ar": "اللوم الذاتي", "en": "Self-Blame"}
};

function generateFullAssessmentQuestions() {
 const questions = BIG_FIVE_EXPLORATION_ITEMS.map((item,i)=>({id:i+1,stage:Math.floor(i/30)+1,axis:item.axis,facet:item.facet,facetName:item.facetName,reversed:item.rev,text:{ar:item.ar,en:item.en,fr:item.en,hi:item.en,de:item.en}}));
 const eiItems = [{"ar":"أفهم مشاعري بوضوح عندما تبدأ بالظهور.","en":"I understand my feelings clearly as they arise.","axis":"eq","facet":"emotional_self_appraisal","facetName":{"ar":"تقييم المشاعر الذاتية","en":"Self-Emotion Appraisal"},"rev":false},{"ar":"أستطيع عادة تحديد سبب شعوري بانفعال معين.","en":"I can usually identify why I feel a particular emotion.","axis":"eq","facet":"emotional_self_appraisal","facetName":{"ar":"تقييم المشاعر الذاتية","en":"Self-Emotion Appraisal"},"rev":false},{"ar":"نادراً ما أنتبه إلى مشاعري الداخلية.","en":"I rarely notice my inner feelings.","axis":"eq","facet":"emotional_self_appraisal","facetName":{"ar":"تقييم المشاعر الذاتية","en":"Self-Emotion Appraisal"},"rev":true},{"ar":"أستطيع التمييز بين مشاعر مثل السعادة أو الحزن أو الغضب.","en":"I can distinguish emotions such as happiness, sadness, or anger.","axis":"eq","facet":"emotional_self_appraisal","facetName":{"ar":"تقييم المشاعر الذاتية","en":"Self-Emotion Appraisal"},"rev":false},{"ar":"ألاحظ تعابير الوجه ونبرة الصوت لفهم ما قد يشعر به الآخرون.","en":"I notice facial expressions and tone of voice to understand how others may feel.","axis":"eq","facet":"others_emotion_appraisal","facetName":{"ar":"تقييم مشاعر الآخرين","en":"Others' Emotion Appraisal"},"rev":false},{"ar":"يسهل عليّ استنتاج مشاعر أصدقائي أو زملائي من سلوكهم.","en":"I can easily infer my friends' or colleagues' feelings from their behavior.","axis":"eq","facet":"others_emotion_appraisal","facetName":{"ar":"تقييم مشاعر الآخرين","en":"Others' Emotion Appraisal"},"rev":false},{"ar":"غالباً ما أسيء فهم مشاعر الأشخاص من حولي.","en":"I often misread the feelings of people around me.","axis":"eq","facet":"others_emotion_appraisal","facetName":{"ar":"تقييم مشاعر الآخرين","en":"Others' Emotion Appraisal"},"rev":true},{"ar":"أنتبه إلى التغيرات في مزاج الأشخاص الذين أتفاعل معهم.","en":"I notice changes in the moods of people I interact with.","axis":"eq","facet":"others_emotion_appraisal","facetName":{"ar":"تقييم مشاعر الآخرين","en":"Others' Emotion Appraisal"},"rev":false},{"ar":"أستفيد من مشاعري الإيجابية للمساعدة على التركيز وإنجاز المهام.","en":"I use positive feelings to help me focus and complete tasks.","axis":"eq","facet":"use_of_emotion","facetName":{"ar":"توظيف المشاعر","en":"Use of Emotion"},"rev":false},{"ar":"عندما يكون مزاجي جيداً أجد أفكاراً أكثر إبداعاً لحل المشكلات.","en":"When I am in a good mood, I find more creative ways to solve problems.","axis":"eq","facet":"use_of_emotion","facetName":{"ar":"توظيف المشاعر","en":"Use of Emotion"},"rev":false},{"ar":"تمنعني مشاعري السلبية دائماً من التفكير بوضوح.","en":"My negative feelings always prevent me from thinking clearly.","axis":"eq","facet":"use_of_emotion","facetName":{"ar":"توظيف المشاعر","en":"Use of Emotion"},"rev":true},{"ar":"أحفز نفسي بالتركيز على الجوانب الإيجابية في الموقف.","en":"I motivate myself by focusing on positive aspects of a situation.","axis":"eq","facet":"use_of_emotion","facetName":{"ar":"توظيف المشاعر","en":"Use of Emotion"},"rev":false},{"ar":"أستطيع تهدئة نفسي عندما أشعر بغضب أو انزعاج شديد.","en":"I can calm myself when I feel very angry or upset.","axis":"eq","facet":"regulation_of_emotion","facetName":{"ar":"تنظيم المشاعر","en":"Regulation of Emotion"},"rev":false},{"ar":"أجد صعوبة في إدارة مشاعري عندما أكون تحت الضغط.","en":"I find it difficult to manage my feelings under pressure.","axis":"eq","facet":"regulation_of_emotion","facetName":{"ar":"تنظيم المشاعر","en":"Regulation of Emotion"},"rev":true},{"ar":"أتعافى تدريجياً بعد المرور بتجربة مزعجة.","en":"I recover gradually after going through an upsetting experience.","axis":"eq","facet":"regulation_of_emotion","facetName":{"ar":"تنظيم المشاعر","en":"Regulation of Emotion"},"rev":false},{"ar":"أحافظ على قدر من الهدوء وضبط النفس في المواقف الصعبة.","en":"I remain reasonably calm and self-controlled in difficult situations.","axis":"eq","facet":"regulation_of_emotion","facetName":{"ar":"تنظيم المشاعر","en":"Regulation of Emotion"},"rev":false}];
 eiItems.forEach((item,i)=>questions.push({id:61+i,stage:Math.floor((60+i)/30)+1,axis:item.axis,facet:item.facet,facetName:item.facetName,reversed:item.rev,text:{ar:item.ar,en:item.en,fr:item.en,hi:item.en,de:item.en}}));
 const attachmentItems = [{"ar":"أشعر بالقلق من أن الأشخاص المهمين في حياتي قد لا يحبونني حقاً.","en":"I worry that important people in my life may not truly love me.","facet":"attachment_anxiety","axis":"attachment","facetName":{"ar":"قلق التعلق","en":"Attachment Anxiety"},"rev":false},{"ar":"أخشى أن يملّ مني شريكي أو أصدقائي المقربون ويبتعدوا.","en":"I fear that my partner or close friends may tire of me and leave.","facet":"attachment_anxiety","axis":"attachment","facetName":{"ar":"قلق التعلق","en":"Attachment Anxiety"},"rev":false},{"ar":"أحتاج غالباً إلى طمأنة بأنني محبوب ومقدّر.","en":"I often need reassurance that I am loved and valued.","facet":"attachment_anxiety","axis":"attachment","facetName":{"ar":"قلق التعلق","en":"Attachment Anxiety"},"rev":false},{"ar":"أشعر بالقلق إذا تأخر التواصل مع شخص قريب أحبه.","en":"I feel anxious when contact from someone close to me is delayed.","facet":"attachment_anxiety","axis":"attachment","facetName":{"ar":"قلق التعلق","en":"Attachment Anxiety"},"rev":false},{"ar":"أخشى ألا أكون جيداً بما يكفي للأشخاص المقربين مني.","en":"I fear that I am not good enough for people close to me.","facet":"attachment_anxiety","axis":"attachment","facetName":{"ar":"قلق التعلق","en":"Attachment Anxiety"},"rev":false},{"ar":"أشعر أحياناً أن الآخرين لا يريدون القرب مني بقدر ما أريده أنا.","en":"I sometimes feel others do not want as much closeness as I do.","facet":"attachment_anxiety","axis":"attachment","facetName":{"ar":"قلق التعلق","en":"Attachment Anxiety"},"rev":false},{"ar":"أشعر بعدم الارتياح عندما يقترب مني الآخرون عاطفياً كثيراً.","en":"I feel uncomfortable when others become very emotionally close to me.","facet":"attachment_avoidance","axis":"attachment","facetName":{"ar":"تجنب التعلق","en":"Attachment Avoidance"},"rev":false},{"ar":"أفضل الاعتماد على نفسي، ويصعب عليّ طلب العون من الآخرين.","en":"I prefer relying on myself and find it hard to ask for support.","facet":"attachment_avoidance","axis":"attachment","facetName":{"ar":"تجنب التعلق","en":"Attachment Avoidance"},"rev":false},{"ar":"يصعب عليّ أن أثق بالآخرين ثقة كاملة في العلاقات القريبة.","en":"I find it difficult to fully trust others in close relationships.","facet":"attachment_avoidance","axis":"attachment","facetName":{"ar":"تجنب التعلق","en":"Attachment Avoidance"},"rev":false},{"ar":"أشعر بالراحة عند مشاركة أفكاري ومشاعري العميقة مع من أحب.","en":"I feel comfortable sharing deeper thoughts and feelings with loved ones.","facet":"attachment_avoidance","axis":"attachment","facetName":{"ar":"تجنب التعلق","en":"Attachment Avoidance"},"rev":true},{"ar":"أحافظ على مسافة عاطفية لحماية نفسي من الأذى أو الخيبة.","en":"I keep some emotional distance to protect myself from hurt or disappointment.","facet":"attachment_avoidance","axis":"attachment","facetName":{"ar":"تجنب التعلق","en":"Attachment Avoidance"},"rev":false},{"ar":"أفضل عدم إظهار مشاعري الحقيقية وأحتفظ بها لنفسي.","en":"I prefer not to show my true feelings and keep them to myself.","facet":"attachment_avoidance","axis":"attachment","facetName":{"ar":"تجنب التعلق","en":"Attachment Avoidance"},"rev":false}];
 attachmentItems.forEach((item,i)=>questions.push({id:77+i,stage:Math.floor((76+i)/30)+1,axis:item.axis,facet:item.facet,facetName:item.facetName,reversed:item.rev,text:{ar:item.ar,en:item.en,fr:item.en,hi:item.en,de:item.en}}));
 const copingItems = [{"ar":"أبذل جهداً إضافياً للتعامل مع المشكلة مباشرة.","en":"I make an extra effort to deal with the problem directly.","axis":"coping","facet":"active_coping","facetName":{"ar":"المواجهة النشطة","en":"Active Coping"},"rev":false},{"ar":"أركز على الخطوة التالية التي يمكنني اتخاذها لمعالجة الموقف.","en":"I focus on the next step I can take to address the situation.","axis":"coping","facet":"active_coping","facetName":{"ar":"المواجهة النشطة","en":"Active Coping"},"rev":false},{"ar":"أفكر في الخيارات المتاحة قبل أن أتصرف.","en":"I think through the options before acting.","axis":"coping","facet":"planning","facetName":{"ar":"التخطيط","en":"Planning"},"rev":false},{"ar":"أضع خطة واضحة للتعامل مع التحدي الذي أواجهه.","en":"I make a clear plan for dealing with the challenge.","axis":"coping","facet":"planning","facetName":{"ar":"التخطيط","en":"Planning"},"rev":false},{"ar":"أطلب مشورة عملية من أشخاص أثق بهم.","en":"I ask people I trust for practical advice.","axis":"coping","facet":"instrumental_support","facetName":{"ar":"الدعم العملي","en":"Instrumental Support"},"rev":false},{"ar":"أبحث عن معلومات أو موارد تساعدني على حل المشكلة.","en":"I look for information or resources that could help solve the problem.","axis":"coping","facet":"instrumental_support","facetName":{"ar":"الدعم العملي","en":"Instrumental Support"},"rev":false},{"ar":"أشارك مشاعري مع شخص قريب كي أجد التفهم.","en":"I share my feelings with someone close to feel understood.","axis":"coping","facet":"emotional_support","facetName":{"ar":"الدعم العاطفي","en":"Emotional Support"},"rev":false},{"ar":"أطلب الدعم العاطفي من الآخرين في الأوقات الصعبة.","en":"I seek emotional support from others during difficult times.","axis":"coping","facet":"emotional_support","facetName":{"ar":"الدعم العاطفي","en":"Emotional Support"},"rev":false},{"ar":"أعبّر بوضوح عن مشاعري تجاه ما حدث.","en":"I speak openly about how I feel about what happened.","axis":"coping","facet":"venting","facetName":{"ar":"التعبير عن المشاعر","en":"Venting"},"rev":false},{"ar":"أحتاج أحياناً إلى الحديث عما يزعجني مع شخص يستمع إليّ.","en":"Sometimes I need to talk about what is upsetting me with someone who listens.","axis":"coping","facet":"venting","facetName":{"ar":"التعبير عن المشاعر","en":"Venting"},"rev":false},{"ar":"أجد صعوبة في تصديق أن المشكلة حدثت فعلاً.","en":"I find it hard to believe that the problem has really happened.","axis":"coping","facet":"denial","facetName":{"ar":"الإنكار","en":"Denial"},"rev":false},{"ar":"أتصرف أحياناً كما لو أن المشكلة لم تقع.","en":"At times I act as if nothing has happened.","axis":"coping","facet":"denial","facetName":{"ar":"الإنكار","en":"Denial"},"rev":false},{"ar":"أتوقف عن محاولة التعامل مع الموقف عندما أشعر أن لا جدوى.","en":"I stop trying to deal with the situation when it feels pointless.","axis":"coping","facet":"behavioral_disengagement","facetName":{"ar":"الانسحاب السلوكي","en":"Behavioral Disengagement"},"rev":false},{"ar":"أنسحب من أنشطة مهمة عندما يثقل عليّ الموقف.","en":"I withdraw from important activities when the situation feels overwhelming.","axis":"coping","facet":"behavioral_disengagement","facetName":{"ar":"الانسحاب السلوكي","en":"Behavioral Disengagement"},"rev":false},{"ar":"أشغل نفسي بأمور أخرى كي أقلل التفكير في المشكلة.","en":"I keep busy with other things to think less about the problem.","axis":"coping","facet":"self_distraction","facetName":{"ar":"الإلهاء الذهني","en":"Mental Distraction"},"rev":false},{"ar":"ألجأ أحياناً إلى النوم أو المشاهدة أو التصفح لأبتعد ذهنياً عن الضغط.","en":"Sometimes I turn to extra sleep, shows, or scrolling to mentally get away from stress.","axis":"coping","facet":"self_distraction","facetName":{"ar":"الإلهاء الذهني","en":"Mental Distraction"},"rev":false},{"ar":"أفرط في استخدام الهاتف أو شبكات التواصل حين أشعر بالتوتر.","en":"I overuse my phone or social media when I feel stressed.","axis":"coping","facet":"substitute_escape","facetName":{"ar":"الإلهاء الرقمي/السلوكي","en":"Digital/Behavioral Escape"},"rev":false},{"ar":"ألجأ إلى الأكل أو المنبهات أو سلوك آخر لتخدير مشاعري أو الهروب منها.","en":"I turn to overeating, stimulants, or another behavior to numb or escape my feelings.","axis":"coping","facet":"substitute_escape","facetName":{"ar":"الإلهاء الرقمي/السلوكي","en":"Digital/Behavioral Escape"},"rev":false},{"ar":"أجد عزاءً في الصلاة أو الدعاء أو التأمل الروحي.","en":"I find comfort in prayer, supplication, or spiritual reflection.","axis":"coping","facet":"spiritual_coping","facetName":{"ar":"الروحانية والتوكل","en":"Spiritual Coping"},"rev":false},{"ar":"أستمد السكينة من ثقتي بالله والتسليم له في الأوقات الصعبة.","en":"My trust in God and surrender to Him bring me calm in difficult times.","axis":"coping","facet":"spiritual_coping","facetName":{"ar":"الروحانية والتوكل","en":"Spiritual Coping"},"rev":false},{"ar":"أبحث عن جانب يمكنني تعلمه من الموقف الصعب.","en":"I look for something I can learn from the difficult situation.","axis":"coping","facet":"positive_reframing","facetName":{"ar":"إعادة التقييم الإيجابي","en":"Positive Reframing"},"rev":false},{"ar":"أحاول النظر إلى التحدي من زاوية قد تساعدني على تجاوزه.","en":"I try to view the challenge from a perspective that may help me move through it.","axis":"coping","facet":"positive_reframing","facetName":{"ar":"إعادة التقييم الإيجابي","en":"Positive Reframing"},"rev":false},{"ar":"أستخدم الدعابة لتخفيف حدة التوتر عندما يكون ذلك مناسباً.","en":"I use humor to ease tension when it feels appropriate.","axis":"coping","facet":"humor","facetName":{"ar":"الفكاهة","en":"Humor"},"rev":false},{"ar":"أحاول أن أجد شيئاً يبعث على الابتسام وسط موقف صعب.","en":"I try to find something that can make me smile in a difficult situation.","axis":"coping","facet":"humor","facetName":{"ar":"الفكاهة","en":"Humor"},"rev":false},{"ar":"أحاول تقبل ما حدث حتى إن لم يكن كما تمنيت.","en":"I try to accept what happened even if it was not what I hoped for.","axis":"coping","facet":"acceptance","facetName":{"ar":"القبول","en":"Acceptance"},"rev":false},{"ar":"أتعلم التعايش مع جوانب الموقف التي لا أستطيع تغييرها.","en":"I learn to live with the parts of a situation I cannot change.","axis":"coping","facet":"acceptance","facetName":{"ar":"القبول","en":"Acceptance"},"rev":false},{"ar":"ألوم نفسي بقسوة على ما حدث.","en":"I harshly blame myself for what happened.","axis":"coping","facet":"self_blame","facetName":{"ar":"اللوم الذاتي","en":"Self-Blame"},"rev":false},{"ar":"أكرر في ذهني أنني كان ينبغي أن أتصرف بشكل مختلف.","en":"I keep telling myself I should have acted differently.","axis":"coping","facet":"self_blame","facetName":{"ar":"اللوم الذاتي","en":"Self-Blame"},"rev":false}];
 copingItems.forEach((item,i)=>questions.push({id:89+i,stage:Math.floor((88+i)/30)+1,axis:item.axis,facet:item.facet,facetName:item.facetName,reversed:false,text:{ar:item.ar,en:item.en,fr:item.en,hi:item.en,de:item.en}}));
 for(let i=116;i<320;i++){const item=RAW_ITEMS_BLUEPRINT[(i-116)%RAW_ITEMS_BLUEPRINT.length];questions.push({id:i+1,stage:Math.floor(i/30)+1,axis:item.axis,reversed:item.rev,text:{ar:item.ar,en:item.en,fr:item.fr||item.en,hi:item.hi||item.en,de:item.de||item.en}});}
 return questions;
}
window.FACET_NAMES=FACET_NAMES;
window.AXIS_NAMES=AXIS_NAMES;
window.ASSESSMENT_QUESTIONS=generateFullAssessmentQuestions();

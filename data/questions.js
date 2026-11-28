// ==========================================
// data/questions.js - 136 core self-exploration items
// 60 Big Five-inspired + 16 emotional + 12 relationship + 28 coping + 20 values items
// With reverse-coded items
// Question text is currently provided in Arabic and English.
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

// Arabic prompts are original self-exploration items informed by broad Big Five theory; they are not official BFI-2 items.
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
    "self_blame": {"ar": "اللوم الذاتي", "en": "Self-Blame"},
    "self_direction": {"ar":"الاستقلال والتوجيه الذاتي","en":"Self-Direction"},
    "stimulation": {"ar":"التحفيز والإثارة","en":"Stimulation"},
    "hedonism": {"ar":"المتعة والاستمتاع","en":"Hedonism"},
    "achievement_values": {"ar":"الإنجاز والكفاءة","en":"Achievement"},
    "power": {"ar":"القوة والمكانة","en":"Power"},
    "security": {"ar":"الأمان والاستقرار","en":"Security"},
    "conformity": {"ar":"الامتثال والتوافق","en":"Conformity"},
    "tradition": {"ar":"التقاليد والأصالة","en":"Tradition"},
    "benevolence": {"ar":"الإحسان والخير","en":"Benevolence"},
    "universalism": {"ar":"العالمية والشمولية","en":"Universalism"},
};


// Original English-language wording for international self-exploration. These items are not a standardized or validated translation of the BFI-2.
const BIG_FIVE_ENGLISH_ITEMS = [["I enjoy social interaction and feel at ease meeting people.","I tend to be reserved and prefer spending time on my own.","Being around other people often energizes me.","I prefer quieter settings to lively group gatherings.","I speak up when I have something to contribute.","I hesitate to take the lead.","I feel comfortable leading a discussion or group activity.","I prefer someone else to take the lead.","I stay active throughout the day.","I prefer a calm pace with relatively few activities.","I enjoy keeping busy with a variety of activities.","I need long periods of quiet and stillness."],["I notice other people’s feelings and try to understand them.","I may overlook other people’s feelings when focused on my own goals.","I feel compassion for people going through a difficult time.","I am rarely affected by other people’s feelings.","I treat people respectfully, even when we disagree.","I can be sharply critical of other people.","I choose my words carefully to avoid belittling anyone.","I do not always take other people’s feelings into account during a discussion.","I give people the benefit of the doubt unless there is reason to be cautious.","I assume people may have a hidden motive.","I generally trust that people mean well.","I find it difficult to believe that people have good intentions."],["I keep my belongings and workspace orderly.","I find it difficult to keep my belongings organized.","I organize my tasks and the materials I need for them.","I let clutter build up around me.","I keep working on a task until it is finished.","I put off tasks that require sustained effort.","I set aside enough time to finish what I start.","I find it difficult to keep going until a task is complete.","I meet my commitments and respect agreed deadlines.","I may forget appointments or commitments.","People can rely on me to keep my promises.","I do not always follow through on what I have agreed to do."],["I feel worried when I face uncertainty.","I usually remain calm when a situation is unclear.","I worry when I think about the future.","I rarely feel tense about things that might happen.","I go through periods of sadness or low mood.","I rarely feel sad for an extended period.","Disappointment can affect my mood for some time.","I recover quickly from feelings of disappointment.","My feelings can change quickly in some situations.","My mood is generally steady.","I can shift quickly from calm to upset.","I can usually keep my emotions steady."],["I enjoy learning about new topics and exploring them in depth.","I am not especially drawn to abstract or intellectual topics.","I seek out information that broadens my understanding.","I prefer to avoid abstract discussions.","I notice beauty in art, music, or the natural world.","Aesthetic details rarely catch my attention.","An artistic experience or a beautiful scene can move me.","I am not very interested in art or beauty.","I use my imagination to picture new possibilities and ideas.","I prefer concrete facts to imagining possibilities.","I enjoy finding original ways to express ideas.","I tend to favor familiar solutions over experimentation."]];
BIG_FIVE_EXPLORATION_ITEMS.forEach((item, index) => { item.en = BIG_FIVE_ENGLISH_ITEMS[Math.floor(index / 12)][index % 12]; });
function generateFullAssessmentQuestions() {
 const questions = BIG_FIVE_EXPLORATION_ITEMS.map((item,i)=>({id:i+1,stage:Math.floor(i/30)+1,axis:item.axis,facet:item.facet,facetName:item.facetName,reversed:item.rev,text:{ar:item.ar,en:item.en,fr:item.en,hi:item.en,de:item.en}}));
 const eiItems = [{"ar":"أفهم مشاعري بوضوح عندما تبدأ بالظهور.","en":"I understand my feelings clearly as they arise.","axis":"eq","facet":"emotional_self_appraisal","facetName":{"ar":"تقييم المشاعر الذاتية","en":"Self-Emotion Appraisal"},"rev":false},{"ar":"أستطيع عادة تحديد سبب شعوري بانفعال معين.","en":"I can usually identify why I feel a particular emotion.","axis":"eq","facet":"emotional_self_appraisal","facetName":{"ar":"تقييم المشاعر الذاتية","en":"Self-Emotion Appraisal"},"rev":false},{"ar":"نادراً ما أنتبه إلى مشاعري الداخلية.","en":"I rarely notice my inner feelings.","axis":"eq","facet":"emotional_self_appraisal","facetName":{"ar":"تقييم المشاعر الذاتية","en":"Self-Emotion Appraisal"},"rev":true},{"ar":"أستطيع التمييز بين مشاعر مثل السعادة أو الحزن أو الغضب.","en":"I can distinguish emotions such as happiness, sadness, or anger.","axis":"eq","facet":"emotional_self_appraisal","facetName":{"ar":"تقييم المشاعر الذاتية","en":"Self-Emotion Appraisal"},"rev":false},{"ar":"ألاحظ تعابير الوجه ونبرة الصوت لفهم ما قد يشعر به الآخرون.","en":"I notice facial expressions and tone of voice to understand how others may feel.","axis":"eq","facet":"others_emotion_appraisal","facetName":{"ar":"تقييم مشاعر الآخرين","en":"Others' Emotion Appraisal"},"rev":false},{"ar":"يسهل عليّ استنتاج مشاعر أصدقائي أو زملائي من سلوكهم.","en":"I can easily infer my friends' or colleagues' feelings from their behavior.","axis":"eq","facet":"others_emotion_appraisal","facetName":{"ar":"تقييم مشاعر الآخرين","en":"Others' Emotion Appraisal"},"rev":false},{"ar":"غالباً ما أسيء فهم مشاعر الأشخاص من حولي.","en":"I often misread the feelings of people around me.","axis":"eq","facet":"others_emotion_appraisal","facetName":{"ar":"تقييم مشاعر الآخرين","en":"Others' Emotion Appraisal"},"rev":true},{"ar":"أنتبه إلى التغيرات في مزاج الأشخاص الذين أتفاعل معهم.","en":"I notice changes in the moods of people I interact with.","axis":"eq","facet":"others_emotion_appraisal","facetName":{"ar":"تقييم مشاعر الآخرين","en":"Others' Emotion Appraisal"},"rev":false},{"ar":"أستفيد من مشاعري الإيجابية للمساعدة على التركيز وإنجاز المهام.","en":"I use positive feelings to help me focus and complete tasks.","axis":"eq","facet":"use_of_emotion","facetName":{"ar":"توظيف المشاعر","en":"Use of Emotion"},"rev":false},{"ar":"عندما يكون مزاجي جيداً أجد أفكاراً أكثر إبداعاً لحل المشكلات.","en":"When I am in a good mood, I find more creative ways to solve problems.","axis":"eq","facet":"use_of_emotion","facetName":{"ar":"توظيف المشاعر","en":"Use of Emotion"},"rev":false},{"ar":"تمنعني مشاعري السلبية دائماً من التفكير بوضوح.","en":"My negative feelings always prevent me from thinking clearly.","axis":"eq","facet":"use_of_emotion","facetName":{"ar":"توظيف المشاعر","en":"Use of Emotion"},"rev":true},{"ar":"أحفز نفسي بالتركيز على الجوانب الإيجابية في الموقف.","en":"I motivate myself by focusing on positive aspects of a situation.","axis":"eq","facet":"use_of_emotion","facetName":{"ar":"توظيف المشاعر","en":"Use of Emotion"},"rev":false},{"ar":"أستطيع تهدئة نفسي عندما أشعر بغضب أو انزعاج شديد.","en":"I can calm myself when I feel very angry or upset.","axis":"eq","facet":"regulation_of_emotion","facetName":{"ar":"تنظيم المشاعر","en":"Regulation of Emotion"},"rev":false},{"ar":"أجد صعوبة في إدارة مشاعري عندما أكون تحت الضغط.","en":"I find it difficult to manage my feelings under pressure.","axis":"eq","facet":"regulation_of_emotion","facetName":{"ar":"تنظيم المشاعر","en":"Regulation of Emotion"},"rev":true},{"ar":"أتعافى تدريجياً بعد المرور بتجربة مزعجة.","en":"I recover gradually after going through an upsetting experience.","axis":"eq","facet":"regulation_of_emotion","facetName":{"ar":"تنظيم المشاعر","en":"Regulation of Emotion"},"rev":false},{"ar":"أحافظ على قدر من الهدوء وضبط النفس في المواقف الصعبة.","en":"I remain reasonably calm and self-controlled in difficult situations.","axis":"eq","facet":"regulation_of_emotion","facetName":{"ar":"تنظيم المشاعر","en":"Regulation of Emotion"},"rev":false}];
 eiItems.forEach((item,i)=>questions.push({id:61+i,stage:Math.floor((60+i)/30)+1,axis:item.axis,facet:item.facet,facetName:item.facetName,reversed:item.rev,text:{ar:item.ar,en:item.en,fr:item.en,hi:item.en,de:item.en}}));
 const attachmentItems = [{"ar":"أشعر بالقلق من أن الأشخاص المهمين في حياتي قد لا يحبونني حقاً.","en":"I worry that important people in my life may not truly love me.","facet":"attachment_anxiety","axis":"attachment","facetName":{"ar":"قلق التعلق","en":"Attachment Anxiety"},"rev":false},{"ar":"أخشى أن يملّ مني شريكي أو أصدقائي المقربون ويبتعدوا.","en":"I fear that my partner or close friends may tire of me and leave.","facet":"attachment_anxiety","axis":"attachment","facetName":{"ar":"قلق التعلق","en":"Attachment Anxiety"},"rev":false},{"ar":"أحتاج غالباً إلى طمأنة بأنني محبوب ومقدّر.","en":"I often need reassurance that I am loved and valued.","facet":"attachment_anxiety","axis":"attachment","facetName":{"ar":"قلق التعلق","en":"Attachment Anxiety"},"rev":false},{"ar":"أشعر بالقلق إذا تأخر التواصل مع شخص قريب أحبه.","en":"I feel anxious when contact from someone close to me is delayed.","facet":"attachment_anxiety","axis":"attachment","facetName":{"ar":"قلق التعلق","en":"Attachment Anxiety"},"rev":false},{"ar":"أخشى ألا أكون جيداً بما يكفي للأشخاص المقربين مني.","en":"I fear that I am not good enough for people close to me.","facet":"attachment_anxiety","axis":"attachment","facetName":{"ar":"قلق التعلق","en":"Attachment Anxiety"},"rev":false},{"ar":"أشعر أحياناً أن الآخرين لا يريدون القرب مني بقدر ما أريده أنا.","en":"I sometimes feel others do not want as much closeness as I do.","facet":"attachment_anxiety","axis":"attachment","facetName":{"ar":"قلق التعلق","en":"Attachment Anxiety"},"rev":false},{"ar":"أشعر بعدم الارتياح عندما يقترب مني الآخرون عاطفياً كثيراً.","en":"I feel uncomfortable when others become very emotionally close to me.","facet":"attachment_avoidance","axis":"attachment","facetName":{"ar":"تجنب التعلق","en":"Attachment Avoidance"},"rev":false},{"ar":"أفضل الاعتماد على نفسي، ويصعب عليّ طلب العون من الآخرين.","en":"I prefer relying on myself and find it hard to ask for support.","facet":"attachment_avoidance","axis":"attachment","facetName":{"ar":"تجنب التعلق","en":"Attachment Avoidance"},"rev":false},{"ar":"يصعب عليّ أن أثق بالآخرين ثقة كاملة في العلاقات القريبة.","en":"I find it difficult to fully trust others in close relationships.","facet":"attachment_avoidance","axis":"attachment","facetName":{"ar":"تجنب التعلق","en":"Attachment Avoidance"},"rev":false},{"ar":"أشعر بالراحة عند مشاركة أفكاري ومشاعري العميقة مع من أحب.","en":"I feel comfortable sharing deeper thoughts and feelings with loved ones.","facet":"attachment_avoidance","axis":"attachment","facetName":{"ar":"تجنب التعلق","en":"Attachment Avoidance"},"rev":true},{"ar":"أحافظ على مسافة عاطفية لحماية نفسي من الأذى أو الخيبة.","en":"I keep some emotional distance to protect myself from hurt or disappointment.","facet":"attachment_avoidance","axis":"attachment","facetName":{"ar":"تجنب التعلق","en":"Attachment Avoidance"},"rev":false},{"ar":"أفضل عدم إظهار مشاعري الحقيقية وأحتفظ بها لنفسي.","en":"I prefer not to show my true feelings and keep them to myself.","facet":"attachment_avoidance","axis":"attachment","facetName":{"ar":"تجنب التعلق","en":"Attachment Avoidance"},"rev":false}];
 attachmentItems.forEach((item,i)=>questions.push({id:77+i,stage:Math.floor((76+i)/30)+1,axis:item.axis,facet:item.facet,facetName:item.facetName,reversed:item.rev,text:{ar:item.ar,en:item.en,fr:item.en,hi:item.en,de:item.en}}));
 const copingItems = [{"ar":"أبذل جهداً إضافياً للتعامل مع المشكلة مباشرة.","en":"I make an extra effort to deal with the problem directly.","axis":"coping","facet":"active_coping","facetName":{"ar":"المواجهة النشطة","en":"Active Coping"},"rev":false},{"ar":"أركز على الخطوة التالية التي يمكنني اتخاذها لمعالجة الموقف.","en":"I focus on the next step I can take to address the situation.","axis":"coping","facet":"active_coping","facetName":{"ar":"المواجهة النشطة","en":"Active Coping"},"rev":false},{"ar":"أفكر في الخيارات المتاحة قبل أن أتصرف.","en":"I think through the options before acting.","axis":"coping","facet":"planning","facetName":{"ar":"التخطيط","en":"Planning"},"rev":false},{"ar":"أضع خطة واضحة للتعامل مع التحدي الذي أواجهه.","en":"I make a clear plan for dealing with the challenge.","axis":"coping","facet":"planning","facetName":{"ar":"التخطيط","en":"Planning"},"rev":false},{"ar":"أطلب مشورة عملية من أشخاص أثق بهم.","en":"I ask people I trust for practical advice.","axis":"coping","facet":"instrumental_support","facetName":{"ar":"الدعم العملي","en":"Instrumental Support"},"rev":false},{"ar":"أبحث عن معلومات أو موارد تساعدني على حل المشكلة.","en":"I look for information or resources that could help solve the problem.","axis":"coping","facet":"instrumental_support","facetName":{"ar":"الدعم العملي","en":"Instrumental Support"},"rev":false},{"ar":"أشارك مشاعري مع شخص قريب كي أجد التفهم.","en":"I share my feelings with someone close to feel understood.","axis":"coping","facet":"emotional_support","facetName":{"ar":"الدعم العاطفي","en":"Emotional Support"},"rev":false},{"ar":"أطلب الدعم العاطفي من الآخرين في الأوقات الصعبة.","en":"I seek emotional support from others during difficult times.","axis":"coping","facet":"emotional_support","facetName":{"ar":"الدعم العاطفي","en":"Emotional Support"},"rev":false},{"ar":"أعبّر بوضوح عن مشاعري تجاه ما حدث.","en":"I speak openly about how I feel about what happened.","axis":"coping","facet":"venting","facetName":{"ar":"التعبير عن المشاعر","en":"Venting"},"rev":false},{"ar":"أحتاج أحياناً إلى الحديث عما يزعجني مع شخص يستمع إليّ.","en":"Sometimes I need to talk about what is upsetting me with someone who listens.","axis":"coping","facet":"venting","facetName":{"ar":"التعبير عن المشاعر","en":"Venting"},"rev":false},{"ar":"أجد صعوبة في تصديق أن المشكلة حدثت فعلاً.","en":"I find it hard to believe that the problem has really happened.","axis":"coping","facet":"denial","facetName":{"ar":"الإنكار","en":"Denial"},"rev":false},{"ar":"أتصرف أحياناً كما لو أن المشكلة لم تقع.","en":"At times I act as if nothing has happened.","axis":"coping","facet":"denial","facetName":{"ar":"الإنكار","en":"Denial"},"rev":false},{"ar":"أتوقف عن محاولة التعامل مع الموقف عندما أشعر أن لا جدوى.","en":"I stop trying to deal with the situation when it feels pointless.","axis":"coping","facet":"behavioral_disengagement","facetName":{"ar":"الانسحاب السلوكي","en":"Behavioral Disengagement"},"rev":false},{"ar":"أنسحب من أنشطة مهمة عندما يثقل عليّ الموقف.","en":"I withdraw from important activities when the situation feels overwhelming.","axis":"coping","facet":"behavioral_disengagement","facetName":{"ar":"الانسحاب السلوكي","en":"Behavioral Disengagement"},"rev":false},{"ar":"أشغل نفسي بأمور أخرى كي أقلل التفكير في المشكلة.","en":"I keep busy with other things to think less about the problem.","axis":"coping","facet":"self_distraction","facetName":{"ar":"الإلهاء الذهني","en":"Mental Distraction"},"rev":false},{"ar":"ألجأ أحياناً إلى النوم أو المشاهدة أو التصفح لأبتعد ذهنياً عن الضغط.","en":"Sometimes I turn to extra sleep, shows, or scrolling to mentally get away from stress.","axis":"coping","facet":"self_distraction","facetName":{"ar":"الإلهاء الذهني","en":"Mental Distraction"},"rev":false},{"ar":"أفرط في استخدام الهاتف أو شبكات التواصل حين أشعر بالتوتر.","en":"I overuse my phone or social media when I feel stressed.","axis":"coping","facet":"substitute_escape","facetName":{"ar":"الإلهاء الرقمي/السلوكي","en":"Digital/Behavioral Escape"},"rev":false},{"ar":"ألجأ إلى الأكل أو المنبهات أو سلوك آخر لتخدير مشاعري أو الهروب منها.","en":"I turn to overeating, stimulants, or another behavior to numb or escape my feelings.","axis":"coping","facet":"substitute_escape","facetName":{"ar":"الإلهاء الرقمي/السلوكي","en":"Digital/Behavioral Escape"},"rev":false},{"ar":"أجد عزاءً في الصلاة أو الدعاء أو التأمل الروحي.","en":"I find comfort in prayer, spiritual reflection, or meditation.","axis":"coping","facet":"spiritual_coping","facetName":{"ar":"الروحانية والتوكل","en":"Spiritual Coping"},"rev":false},{"ar":"أستمد السكينة من ثقتي بالله والتسليم له في الأوقات الصعبة.","en":"During difficult times, I draw on my faith, spiritual beliefs, or contemplative practice, if relevant to me.","axis":"coping","facet":"spiritual_coping","facetName":{"ar":"الروحانية والتوكل","en":"Spiritual Coping"},"rev":false},{"ar":"أبحث عن جانب يمكنني تعلمه من الموقف الصعب.","en":"I look for something I can learn from the difficult situation.","axis":"coping","facet":"positive_reframing","facetName":{"ar":"إعادة التقييم الإيجابي","en":"Positive Reframing"},"rev":false},{"ar":"أحاول النظر إلى التحدي من زاوية قد تساعدني على تجاوزه.","en":"I try to view the challenge from a perspective that may help me move through it.","axis":"coping","facet":"positive_reframing","facetName":{"ar":"إعادة التقييم الإيجابي","en":"Positive Reframing"},"rev":false},{"ar":"أستخدم الدعابة لتخفيف حدة التوتر عندما يكون ذلك مناسباً.","en":"I use humor to ease tension when it feels appropriate.","axis":"coping","facet":"humor","facetName":{"ar":"الفكاهة","en":"Humor"},"rev":false},{"ar":"أحاول أن أجد شيئاً يبعث على الابتسام وسط موقف صعب.","en":"I try to find something that can make me smile in a difficult situation.","axis":"coping","facet":"humor","facetName":{"ar":"الفكاهة","en":"Humor"},"rev":false},{"ar":"أحاول تقبل ما حدث حتى إن لم يكن كما تمنيت.","en":"I try to accept what happened even if it was not what I hoped for.","axis":"coping","facet":"acceptance","facetName":{"ar":"القبول","en":"Acceptance"},"rev":false},{"ar":"أتعلم التعايش مع جوانب الموقف التي لا أستطيع تغييرها.","en":"I learn to live with the parts of a situation I cannot change.","axis":"coping","facet":"acceptance","facetName":{"ar":"القبول","en":"Acceptance"},"rev":false},{"ar":"ألوم نفسي بقسوة على ما حدث.","en":"I harshly blame myself for what happened.","axis":"coping","facet":"self_blame","facetName":{"ar":"اللوم الذاتي","en":"Self-Blame"},"rev":false},{"ar":"أكرر في ذهني أنني كان ينبغي أن أتصرف بشكل مختلف.","en":"I keep telling myself I should have acted differently.","axis":"coping","facet":"self_blame","facetName":{"ar":"اللوم الذاتي","en":"Self-Blame"},"rev":false}];
 copingItems.forEach((item,i)=>questions.push({id:89+i,stage:Math.floor((88+i)/30)+1,axis:item.axis,facet:item.facet,facetName:item.facetName,reversed:false,text:{ar:item.ar,en:item.en,fr:item.en,hi:item.en,de:item.en}}));
 const valueItems = [{"ar":"أفكر وأتصرف بحرية واستقلالية؛ وهذا مهم جداً بالنسبة لي.","en":"It is very important to me to think and act freely and independently.","axis":"motivation","facet":"self_direction","facetName":{"ar":"الاستقلال والتوجيه الذاتي","en":"Self-Direction"},"rev":false},{"ar":"أحب ابتكار طرق جديدة للقيام بالأشياء، وأجد صعوبة في تقبل الروتين الجامد.","en":"I enjoy inventing new ways of doing things and find rigid routines difficult to accept.","axis":"motivation","facet":"self_direction","facetName":{"ar":"الاستقلال والتوجيه الذاتي","en":"Self-Direction"},"rev":false},{"ar":"أحب أن تتضمن حياتي تحديات ومغامرات وتجارب جديدة.","en":"I like my life to include challenges, adventures, and new experiences.","axis":"motivation","facet":"stimulation","facetName":{"ar":"التحفيز والإثارة","en":"Stimulation"},"rev":false},{"ar":"أشعر بالملل سريعاً عندما يكون كل شيء متوقعاً ومتكرراً كل يوم.","en":"I get bored quickly when everything is predictable and repeated every day.","axis":"motivation","facet":"stimulation","facetName":{"ar":"التحفيز والإثارة","en":"Stimulation"},"rev":false},{"ar":"أرى أن الاستمتاع بالحياة والراحة الجسدية من الأمور المهمة في رحلتي.","en":"I see enjoyment in life and physical comfort as important parts of my journey.","axis":"motivation","facet":"hedonism","facetName":{"ar":"المتعة والاستمتاع","en":"Hedonism"},"rev":false},{"ar":"أستمتع بتدليل نفسي وباللحظات البسيطة التي تمنحني السعادة والراحة.","en":"I enjoy treating myself and appreciating simple moments that bring happiness and comfort.","axis":"motivation","facet":"hedonism","facetName":{"ar":"المتعة والاستمتاع","en":"Hedonism"},"rev":false},{"ar":"من المهم لي أن أظهر كفاءتي وأحقق أهدافاً طموحة أضعها لنفسي.","en":"It is important to me to demonstrate competence and achieve ambitious goals I set for myself.","axis":"motivation","facet":"achievement_values","facetName":{"ar":"الإنجاز والكفاءة","en":"Achievement"},"rev":false},{"ar":"أسعى إلى التطور وإلى أن يُقدَّر الجهد والنتائج التي أقدمها.","en":"I seek growth and value having my effort and results recognized.","axis":"motivation","facet":"achievement_values","facetName":{"ar":"الإنجاز والكفاءة","en":"Achievement"},"rev":false},{"ar":"أطمح إلى مكانة أو دور يتيح لي توجيه الأمور واتخاذ قرارات مؤثرة.","en":"I aspire to a position or role that lets me influence matters and make consequential decisions.","axis":"motivation","facet":"power","facetName":{"ar":"القوة والمكانة","en":"Power"},"rev":false},{"ar":"من المهم لي امتلاك الموارد التي تساعدني على توجيه ظروفي ومساري.","en":"It is important to me to have resources that help me shape my circumstances and direction.","axis":"motivation","facet":"power","facetName":{"ar":"القوة والمكانة","en":"Power"},"rev":false},{"ar":"أفضّل العيش في بيئة مستقرة مع مخاطر ومفاجآت غير محسوبة أقل.","en":"I prefer living in a stable environment with fewer unexpected risks and surprises.","axis":"motivation","facet":"security","facetName":{"ar":"الأمان والاستقرار","en":"Security"},"rev":false},{"ar":"أهتم بصحتي وأمان أسرتي واستقرار حياتي على المدى الطويل.","en":"I care about my health, my family's safety, and long-term stability in my life.","axis":"motivation","facet":"security","facetName":{"ar":"الأمان والاستقرار","en":"Security"},"rev":false},{"ar":"من المهم لي أن أتصرف بما يحترم المعايير الاجتماعية ويراعي من حولي.","en":"It is important to me to act in ways that respect social norms and consider those around me.","axis":"motivation","facet":"conformity","facetName":{"ar":"الامتثال والتوافق","en":"Conformity"},"rev":false},{"ar":"أفضل اتباع الإرشادات والقواعد المتفق عليها للمساعدة على الانسجام في العمل أو العلاقات.","en":"I prefer following shared guidelines and rules to support harmony at work or in relationships.","axis":"motivation","facet":"conformity","facetName":{"ar":"الامتثال والتوافق","en":"Conformity"},"rev":false},{"ar":"أجد قيمة وراحة في الحفاظ على العادات أو التقاليد أو المعتقدات التي نشأت عليها.","en":"I find value and comfort in maintaining the customs, traditions, or beliefs I grew up with.","axis":"motivation","facet":"tradition","facetName":{"ar":"التقاليد والأصالة","en":"Tradition"},"rev":false},{"ar":"من المهم لي احترام الممارسات والأفكار الموروثة التي أرى فيها حكمة الأجيال السابقة.","en":"It is important to me to respect inherited practices and ideas in which I see the wisdom of earlier generations.","axis":"motivation","facet":"tradition","facetName":{"ar":"التقاليد والأصالة","en":"Tradition"},"rev":false},{"ar":"من المهم لي مساعدة الأشخاص القريبين مني والاهتمام برفاههم وسعادتهم.","en":"It is important to me to help people close to me and care about their well-being and happiness.","axis":"motivation","facet":"benevolence","facetName":{"ar":"الإحسان والخير","en":"Benevolence"},"rev":false},{"ar":"أثق بدائرتي المقربة، وأبذل جهداً لدعم أفرادها عند الحاجة.","en":"I trust my close circle and make an effort to support its members when needed.","axis":"motivation","facet":"benevolence","facetName":{"ar":"الإحسان والخير","en":"Benevolence"},"rev":false},{"ar":"أؤمن بتساوي الناس في الكرامة وبأهمية معاملتهم بعدل بصرف النظر عن خلفياتهم.","en":"I believe all people have equal dignity and should be treated fairly regardless of their backgrounds.","axis":"motivation","facet":"universalism","facetName":{"ar":"العالمية والشمولية","en":"Universalism"},"rev":false},{"ar":"من المهم لي الاهتمام بقضايا المجتمع أو البيئة أو الإنسانية والمساهمة في تحسين العالم.","en":"It is important to me to care about social, environmental, or humanitarian issues and contribute to a better world.","axis":"motivation","facet":"universalism","facetName":{"ar":"العالمية والشمولية","en":"Universalism"},"rev":false}];
 valueItems.forEach((item,i)=>questions.push({id:117+i,stage:Math.floor((116+i)/30)+1,axis:item.axis,facet:item.facet,facetName:item.facetName,reversed:false,text:{ar:item.ar,en:item.en,fr:item.en,hi:item.en,de:item.en}}));

 return questions;
}
window.FACET_NAMES=FACET_NAMES;
window.AXIS_NAMES=AXIS_NAMES;
window.ASSESSMENT_QUESTIONS=generateFullAssessmentQuestions();

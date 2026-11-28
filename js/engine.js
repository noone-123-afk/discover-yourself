// ==========================================
// js/engine.js - Response Scoring & Book Compiler
// ==========================================

const PsychometricEngine = {
    // حساب درجات المحاور من مصفوفة الإجابات
    computeProfileScores: function(answers) {
        const axisBuckets = {
            extraversion: [],
            agreeableness: [],
            conscientiousness: [],
            neuroticism: [],
            openness: [],
            eq: [],
            self_esteem: [],
            resilience: [],
            attachment: [],
            thinking_style: [],
            motivation: [],
        };

        const valueFacetKeys = ["self_direction","stimulation","hedonism","achievement_values","power","security","conformity","tradition","benevolence","universalism"];
        const facetBuckets = {};

        // تجميع الإجابات بحسب المحور
        Object.values(answers).forEach(ans => {
            if (axisBuckets[ans.axis] && (ans.axis !== "motivation" || valueFacetKeys.includes(ans.facet))) axisBuckets[ans.axis].push(ans.calibrated);
            if (ans.facet) (facetBuckets[ans.facet] ||= []).push(ans.calibrated);
        });

        // تحويل متوسطات الإجابات إلى درجات وصفية (0 - 100) without population norms
        const percentageScores = {};
        Object.keys(axisBuckets).forEach(axis => {
            const list = axisBuckets[axis];
            if (list.length > 0) {
                const avg = list.reduce((a, b) => a + b, 0) / list.length;
                percentageScores[axis] = Math.round(((avg - 1) / 4) * 100);
            } else {
                percentageScores[axis] = 75; // افتراضي متزن
            }
        });

        const facetScores = {};
        Object.keys(window.FACET_NAMES || {}).forEach(facet => {
            const values = facetBuckets[facet] || [];
            facetScores[facet] = values.length ? Number((values.reduce((a,b)=>a+b,0)/values.length).toFixed(2)) : null;
        });

        const meanFor = key => facetScores[key];
        const domainScores = {
            extraversion: ["sociability","assertiveness","energy"],
            agreeableness: ["compassion","respect","trust"],
            conscientiousness: ["organization","productiveness","responsibility"],
            neuroticism: ["anxiety","depression","volatility"],
            openness: ["curiosity","aesthetics","imagination"]
        };
        Object.keys(domainScores).forEach(key => {
            const vals = domainScores[key].map(meanFor).filter(Number.isFinite);
            domainScores[key] = vals.length ? Number((vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(2)) : null;
        });
        const eiFacets = ["emotional_self_appraisal","others_emotion_appraisal","use_of_emotion","regulation_of_emotion"];
        const eiValues = eiFacets.map(meanFor).filter(Number.isFinite);
        const emotionalIntelligenceMean = eiValues.length ? Number((eiValues.reduce((a,b)=>a+b,0)/eiValues.length).toFixed(2)) : null;

        const copingGroupKeys = {
            potentiallySupportive: ["active_coping","planning","instrumental_support","emotional_support","spiritual_coping","positive_reframing","humor","acceptance"],
            situationalExpression: ["venting"],
            potentiallyCostlyWhenOverused: ["denial","behavioral_disengagement","self_distraction","substitute_escape","self_blame"]
        };
        const copingGroupScores = {};
        Object.entries(copingGroupKeys).forEach(([group,keys]) => {
            const values = keys.map(key => facetScores[key]).filter(Number.isFinite);
            copingGroupScores[group] = values.length ? Number((values.reduce((a,b)=>a+b,0)/values.length).toFixed(2)) : null;
        });
        const copingFlexibilityPotential =
            Number.isFinite(facetScores.active_coping) && facetScores.active_coping >= 3.5 &&
            Number.isFinite(facetScores.acceptance) && facetScores.acceptance >= 3.5;
        const attachmentAnxiety = facetScores.attachment_anxiety;
        const attachmentAvoidance = facetScores.attachment_avoidance;
        let attachmentStyle = null;
        if (Number.isFinite(attachmentAnxiety) && Number.isFinite(attachmentAvoidance)) {
            const anxious = attachmentAnxiety > 3;
            const avoidant = attachmentAvoidance > 3;
            attachmentStyle = anxious ? (avoidant ? "fearful" : "anxious") : (avoidant ? "dismissive" : "secure");
        }
        const attachmentProfile = {
            anxiety: attachmentAnxiety,
            avoidance: attachmentAvoidance,
            style: attachmentStyle,
            nearCutoff: Number.isFinite(attachmentAnxiety) && Number.isFinite(attachmentAvoidance) &&
                (Math.abs(attachmentAnxiety-3) <= 0.25 || Math.abs(attachmentAvoidance-3) <= 0.25)
        };

        const valueEntries = valueFacetKeys.map(key=>({key,score:facetScores[key]})).filter(item=>Number.isFinite(item.score)).sort((a,b)=>b.score-a.score);
        const valuesProfile = {
            top: valueEntries.slice(0,3),
            lower: valueEntries.slice(-2).sort((a,b)=>a.score-b.score),
            scores: Object.fromEntries(valueEntries.map(item=>[item.key,item.score]))
        };

        return {
            axisScores: percentageScores,
            facetScores,
            domainScores,
            emotionalIntelligenceMean,
            attachmentProfile,
            copingGroupScores,
            copingFlexibilityPotential,
            valuesProfile,
            matchedArchetype: window.matchPsychologicalArchetype(percentageScores)
        };
    },

    // إنشاء وتحديث رسم الرادار الرسومي عبر Chart.js
    renderRadarChart: function(canvasId, scores, lang) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        if (window.activeChartInstance) window.activeChartInstance.destroy();
        const labelsMap = {
            ar: ["الانبساط", "التوافق", "الضمير الحي", "الانفعالية السلبية", "الانفتاح على الخبرة"],
            en: ["Extraversion", "Agreeableness", "Conscientiousness", "Negative emotionality", "Open-mindedness"],
            fr: ["Extraversion", "Agréabilité", "Conscience", "Émotivité négative", "Ouverture d’esprit"],
            hi: ["बहिर्मुखता", "सहमतिशीलता", "कर्तव्यनिष्ठा", "नकारात्मक भावुकता", "खुलापन"],
            de: ["Extraversion", "Verträglichkeit", "Gewissenhaftigkeit", "Negative Emotionalität", "Offenheit"]
        };
        const keys=["extraversion","agreeableness","conscientiousness","neuroticism","openness"];
        const data=keys.map(key=>Number.isFinite(scores?.[key])?((scores[key]-1)/4)*100:null);
        window.activeChartInstance = new Chart(canvas.getContext("2d"), {
            type: "radar",
            data: { labels: labelsMap[lang] || labelsMap.en, datasets: [{
                label: lang==="ar" ? "نطاق متوسط الإجابات (1–5)، وليس معياراً سكانياً" : "Mapped response range (1–5), not population norms",
                data,
                backgroundColor: "rgba(197, 160, 89, 0.25)",
                borderColor: "#C5A059",
                pointBackgroundColor: "#141414",
                borderWidth: 2
            }]},
            options: { responsive:true, maintainAspectRatio:false, scales:{r:{min:0,max:100,ticks:{stepSize:25},grid:{color:"#EAE1D2"},pointLabels:{font:{family:lang==="ar"?"Cairo":"sans-serif",size:11,weight:"600"}}}},plugins:{legend:{display:false}}}
        });
    },

    renderEmotionalFacetRadar: function(canvasId, scores, lang) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        if (window.emotionalFacetChartInstance) window.emotionalFacetChartInstance.destroy();
        const keys = ["emotional_self_appraisal","others_emotion_appraisal","use_of_emotion","regulation_of_emotion"];
        const labels = keys.map(key => window.FACET_NAMES[key][lang] || window.FACET_NAMES[key].en);
        window.emotionalFacetChartInstance = new Chart(canvas.getContext("2d"), {
            type: "radar",
            data: { labels, datasets: [{
                label: lang === "ar" ? "متوسط الإجابة (1–5)" : "Response mean (1–5)",
                data: keys.map(key => Number.isFinite(scores[key]) ? scores[key] : null),
                backgroundColor: "rgba(197, 160, 89, 0.25)",
                borderColor: "#C5A059", borderWidth: 2,
                pointBackgroundColor: "#141414"
            }]},
            options: { responsive: true, maintainAspectRatio: false,
                scales: { r: { min: 1, max: 5, ticks: { stepSize: 1 }, grid: { color: "#EAE1D2" } } },
                plugins: { legend: { display: false } }
            }
        });
    },

    // توليد ملف الكتاب الكامل كـ PDF مجهز للطباعة
    compilePrintableBook: function(userData, archetype, profileResults, lang) {
        // نفتح نافذة الطباعة المنظمة للمتصفح مع هوية الكتاب
        window.print();
    }
};

window.PsychometricEngine = PsychometricEngine;

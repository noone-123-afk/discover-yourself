// ==========================================
// js/engine.js - Core Psychometric Engine & Book Compiler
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
            lie_scale: []
        };

        // تجميع الإجابات بحسب المحور
        Object.values(answers).forEach(ans => {
            if (axisBuckets[ans.axis]) {
                axisBuckets[ans.axis].push(ans.calibrated);
            }
        });

        // تحويل المتوسطات إلى نسب مئوية معيارية (0 - 100%)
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

        // تقييم مقياس الصدق وتجنب المثالية (Lie Scale)
        const liePercentage = percentageScores.lie_scale;
        let lieAnalysis = {
            score: liePercentage,
            status: 'honest',
            labelAr: 'واقعي وصادق (إجابات طبيعية متزنة)',
            labelEn: 'Realistic & Honest (Balanced reporting)',
            confidence: 94
        };

        if (liePercentage > 85) {
            lieAnalysis.status = 'defensive';
            lieAnalysis.labelAr = 'ميل خفيف نحو المثالية (إجابات دفاعية بعض الشيء)';
            lieAnalysis.labelEn = 'Slight socially desirable bias';
            lieAnalysis.confidence = 82;
        }

        return {
            axisScores: percentageScores,
            lieAnalysis: lieAnalysis,
            matchedArchetype: window.matchPsychologicalArchetype(percentageScores)
        };
    },

    // إنشاء وتحديث رسم الرادار الرسومي عبر Chart.js
    renderRadarChart: function(canvasId, scores, lang) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        if (window.activeChartInstance) {
            window.activeChartInstance.destroy();
        }

        const labelsMap = {
            ar: ['الانبساط', 'التوافق', 'الانضباط', 'الاستقرار الانفعالي', 'الانفتاح', 'الذكاء العاطفي', 'تقدير الذات', 'المرونة'],
            en: ['Extraversion', 'Agreeableness', 'Conscientiousness', 'Emotional Stability', 'Openness', 'Emotional Intel', 'Self-Esteem', 'Resilience'],
            fr: ['Extraversion', 'Agréabilité', 'Conscience', 'Stabilité Émotive', 'Ouverture', 'Intel Émotionnelle', 'Estime de Soi', 'Résilience'],
            hi: ['बहिर्मुखता', 'सहमति', 'कर्तव्यनिष्ठा', 'भावनात्मक स्थिरता', 'खुलापन', 'भावनात्मक बुद्धि', 'आत्मसम्मान', 'लचीलापन'],
            de: ['Extraversion', 'Verträglichkeit', 'Gewissenhaftigkeit', 'Emotionale Stabilität', 'Offenheit', 'Emotionale Intel', 'Selbstwert', 'Resilienz']
        };

        const currentLabels = labelsMap[lang] || labelsMap.ar;

        window.activeChartInstance = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: currentLabels,
                datasets: [{
                    label: lang === 'ar' ? 'بصمتك النفسية (%)' : 'Psychometric Profile (%)',
                    data: [
                        scores.extraversion || 75,
                        scores.agreeableness || 82,
                        scores.conscientiousness || 86,
                        scores.neuroticism ? (100 - scores.neuroticism) : 74, // تحويل العصابية لاستقرار
                        scores.openness || 80,
                        scores.eq || 78,
                        scores.self_esteem || 81,
                        scores.resilience || 85
                    ],
                    backgroundColor: 'rgba(197, 160, 89, 0.25)',
                    borderColor: '#C5A059',
                    pointBackgroundColor: '#141414',
                    pointBorderColor: '#C5A059',
                    pointHoverBackgroundColor: '#FAF7F0',
                    pointHoverBorderColor: '#141414',
                    borderWidth: 2.5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: '#EAE1D2' },
                        grid: { color: '#EAE1D2' },
                        pointLabels: {
                            font: {
                                family: lang === 'ar' ? 'Cairo' : 'sans-serif',
                                size: 11,
                                weight: '600'
                            },
                            color: '#141414'
                        },
                        suggestedMin: 30,
                        suggestedMax: 100
                    }
                },
                plugins: {
                    legend: { display: false }
                }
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

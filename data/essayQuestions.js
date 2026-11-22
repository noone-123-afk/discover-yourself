// ==========================================
// data/essayQuestions.js - 30 Gold-Standard Diagnostic Psychometric Essay Items
// Designed by a Ph.D. Specialist in Clinical Psychology & Psychometric Personality Diagnosis
// Grounded in 30 APA-Accredited Instruments (WUSCT, MLQ, YSQ-3, ECR-R, SCS, WOCQ, Gottman, Holland SDS, SIS, Jungian Matrix, GSE, LGS, VIA-IS, LSI, ECI, MSCEIT, CFT, FSS, MDS, HCTI, Rotter I-E, AAQ-2, PNI, DERS, PVQ-RR, BORRTI, STLS, BPNSFS, Grit, Maslow PEQ)
// Multilingual: Arabic, English, French, Hindi, German
// Complete Diagnostic Schema: Instrument, Theory, Construct, Target, Prompt, Default Model, Outcome Metric, Interpretation, Actionable Advice
// ==========================================

const ESSAY_QUESTIONS = [
    {
        "id": 1,
        "code": "DIAG-01",
        "instrument": {
            "ar": "مقياس لوفينجر لنضج الأنا وتطور التفكير الأخلاقي (WUSCT)",
            "en": "Washington University Sentence Completion Test (WUSCT - Loevinger)",
            "fr": "Test de complétion de phrases de l'Université de Washington (WUSCT)",
            "hi": "वाशिंगटन विश्वविद्यालय वाक्य पूर्णता परीक्षण (WUSCT)",
            "de": "Washington University Sentence Completion Test (WUSCT - Loevinger)"
        },
        "theory": {
            "ar": "نظرية جين لوفينجر لتطور الأنا ومراحل النضج النفسي (Jane Loevinger)",
            "en": "Jane Loevinger: Stages of Ego Development",
            "fr": "Jane Loevinger : Étapes du développement du moi",
            "hi": "जेन लोविंगर: अहंकार विकास के चरण",
            "de": "Jane Loevinger: Stufen der Ich-Entwicklung"
        },
        "construct": {
            "ar": "مستوى نضج الأنا واستقلالية الضمير الأخلاقي عن الامتثال الجمعي",
            "en": "Autonomous Ego Maturity & Post-Conventional Conscience",
            "fr": "Maturité autonome du moi et conscience post-conventionnelle",
            "hi": "स्वायत्त अहंकार परिपक्वता और नैतिक विवेक",
            "de": "Autonome Ich-Reife & Postkonventionelles Gewissen"
        },
        "diagnosticTarget": {
            "ar": "كشف مرحلة نضج الأنا (بين الامتثال الاجتماعي الدفاعي، الوعي الفردي، أو المرحلة التكاملية المستقلة) عند مجابهة التناقضات القيمية.",
            "en": "Assessing ego development level (Conformist vs. Conscientious vs. Autonomous) when confronting ethical dissonance.",
            "fr": "Évaluation du stade de développement du moi face à la dissonance éthique.",
            "hi": "नैतिक संघर्ष के समय अहंकार के विकास के स्तर का सटीक मूल्यांकन।",
            "de": "Bestimmung der Ich-Entwicklungsstufe bei ethischen Dissonanzen."
        },
        "prompt": {
            "ar": "عندما تكتشف أن قاعدة أو تقليداً اجتماعياً نشأت عليه يتعارض جوهرياً مع كرامة إنسان أو قناعتك الأخلاقية الصادقة؛ كيف تحسم موقفك بين إرضاء المحيط وبين نداء ضميرك، وما هي الأثمان النفسية التي تستعد لتحملها دفاعاً عن استقلاليتك؟",
            "en": "When you discover that an ingrained societal tradition or inherited rule fundamentally clashes with human dignity or your deepest conscience; how do you resolve the tension between pleasing your peer group and honoring your inner compass, and what psychological costs are you prepared to bear?",
            "fr": "Lorsque vous découvrez qu'une norme sociale ou une tradition héritée entre en conflit direct avec la dignité humaine ou votre conscience morale ; comment tranchez-vous entre la conformité et votre voix intérieure, et quel prix êtes-vous prêt à payer ?",
            "hi": "जब आपको पता चलता है कि समाज का कोई नियम या परंपरा मानवीय गरिमा या आपकी अंतरात्मा के विरुद्ध है; तो आप सामाजिक दबाव और अपने आत्मसम्मान के बीच कैसे निर्णय लेते हैं, और आप क्या त्याग करने को तैयार हैं?",
            "de": "Wenn Sie feststellen, dass eine gesellschaftliche Konvention im Widerspruch zur Menschenwürde oder Ihrem Gewissen steht; wie entscheiden Sie zwischen Konformität und Integrität, und welche Konsequenzen tragen Sie?"
        },
        "defaultResponse": {
            "ar": "أنحاز دون تردد لكرامة الإنسان ونداء ضميري المستقل. أرفض أن أكون نسخة مكررة تتبع الجمع على حساب الحق، حتى وإن كلفني ذلك سوء الفهم المؤقت أو خسارة بعض العلاقات السطحية. السلام مع نفسي في خلوتي أثمن من أي تصفيق اجتماعي زائف.",
            "en": "I resolutely choose human dignity and my sovereign conscience. I refuse to be a mere echo of the collective at the expense of truth, even if it entails temporary ostracization or loss of superficial rapport. Inner peace in solitude outweighs any counterfeit social praise.",
            "fr": "Je choisis sans hésiter la dignité humaine et ma conscience. Je refuse d'être le simple reflet du groupe au détriment de la vérité, même si cela implique l'incompréhension temporaire.",
            "hi": "मैं बिना किसी हिचकिचाहट के मानवीय गरिमा और अपनी अंतरात्मा का साथ देता हूँ। भले ही मुझे अस्थायी विरोध सहना पड़े, मेरी आंतरिक शांति झूठी प्रशंसा से कहीं अधिक मूल्यवान है।",
            "de": "Ich entscheide mich kompromisslos für die Menschenwürde und mein Gewissen. Das Einvernehmen mit mir selbst wiegt schwerer als flüchtige soziale Anerkennung."
        },
        "outcomeMetric": {
            "ar": "مؤشر نضج الأنا: مستوى الاستقلال التكاملي (Autonomous Level - 92%)",
            "en": "Ego Maturity Index: Autonomous Level (92%)",
            "fr": "Indice de maturité du moi : Niveau autonome (92%)",
            "hi": "अहंकार परिपक्वता सूचकांक: स्वायत्त स्तर (92%)",
            "de": "Ich-Reife-Index: Autonomes Niveau (92%)"
        },
        "interpretation": {
            "ar": "تُظهر استجابتك وصولك إلى مرحلة 'الأنا المستقلة التكاملية' (Autonomous Ego Stage) وفق معايير لوفينجر؛ قدرتك على التضحية بالامتثال الاجتماعي دفاعاً عن المبادئ الجوهرية تثبت مناعة عالية ضد الانقياد الجمعي الأعمى.",
            "en": "Your response reaches Loevinger's 'Autonomous Stage'; your capacity to prioritize ethical imperatives over social conformity demonstrates robust post-conventional autonomy and psychological sovereignty.",
            "fr": "Votre réponse correspond au stade autonome de Loevinger, attestant d'une souveraineté éthique capable de résister aux pressions du conformisme.",
            "hi": "आपकी प्रतिक्रिया लोविंगर के स्वायत्त अहंकार स्तर को दर्शाती है, जो सामाजिक दबावों से अप्रभावित रहकर सिद्धांतों पर टिके रहने की क्षमता दिखाती है।",
            "de": "Ihre Antwort belegt Loevingers 'Autonome Stufe': Die Fähigkeit, ethische Prinzipien über Konformität zu stellen, zeugt von hoher psychischer Reife."
        },
        "advice": {
            "ar": "حافظ على هذا النقاء القيمي ولكن ادمجه بالذكاء التواصلي؛ اعترض على السلوكيات الخاطئة بحزم وهدوء دون الوقوع في فخ الشعور بالاستعلاء الأخلاقي على الآخرين.",
            "en": "Anchor your ethical autonomy in empathic diplomacy; assert moral boundaries calmly without sliding into moral superiority or contempt toward those still trapped in conformism.",
            "fr": "Exercez votre liberté morale avec diplomatie bienveillante, en évitant l'écueil de la supériorité morale envers autrui.",
            "hi": "अपनी नैतिक दृढ़ता को विनम्रता के साथ बनाए रखें और दूसरों को नीचा दिखाए बिना शांति से अपनी बात कहें।",
            "de": "Verbinden Sie Ihre moralische Autonomie mit Empathie; vertreten Sie Werte bestimmt, ohne in moralische Überheblichkeit zu verfallen."
        }
    },
    {
        "id": 2,
        "code": "DIAG-02",
        "instrument": {
            "ar": "مقياس المعنى في الحياة المعتمد (MLQ - Meaning in Life Questionnaire)",
            "en": "Meaning in Life Questionnaire (MLQ - Steger et al.)",
            "fr": "Questionnaire du sens de la vie (MLQ - Michael Steger)",
            "hi": "जीवन में अर्थ प्रश्नावली (MLQ)",
            "de": "Fragebogen zum Lebenssinn (MLQ - Steger et al.)"
        },
        "theory": {
            "ar": "نظرية فيكتور فرانكل في العلاج بالمعنى والغائية الوجودية (Viktor Frankl Logotherapy)",
            "en": "Viktor Frankl: Logotherapy & Existential Teleology",
            "fr": "Viktor Frankl : Logothérapie et quête de sens existentiel",
            "hi": "विक्टर फ्रैंकल: लोगोथेरेपी और अस्तित्व का उद्देश्य",
            "de": "Viktor Frankl: Logotherapie & Existenzieller Sinn"
        },
        "construct": {
            "ar": "حضور المعنى الوجودي (Presence of Meaning) والتسامي بالذات",
            "en": "Presence of Meaning & Existential Self-Transcendence",
            "fr": "Présence du sens et autotranscendance existentielle",
            "hi": "अस्तित्व का अर्थ और आत्म-उत्थान",
            "de": "Gelebter Lebenssinn & Selbsttranszendenz"
        },
        "diagnosticTarget": {
            "ar": "تشخيص وضوح البوصلة الوجودية للشخص ودرجة ارتباط مجهوده اليومي بغاية كبرى تتجاوز المنفعة المادية الضيقة.",
            "en": "Diagnosing existential clarity and assessing how daily efforts are tethered to a transcendent life purpose beyond material gains.",
            "fr": "Mesure de la clarté existentielle et de l'ancrage des actions quotidiennes dans une finalité supérieure.",
            "hi": "व्यक्ति के जीवन में स्पष्ट उद्देश्य और भौतिक लाभों से परे जीवन के गहरे अर्थ का मूल्यांकन।",
            "de": "Diagnose existenzieller Klarheit und der Bindung täglichen Handelns an übergeordnete Sinnhorizonte."
        },
        "prompt": {
            "ar": "ما هي الغاية الوجودية الكبرى التي تجعل تعبك اليومي واستيقاظك كل صباح يحمل معنى حقيقياً لا يمكن أن ينتزعه منك فشل عابر أو ظرف قاهر؟",
            "en": "What profound existential purpose renders your daily labor and waking hours genuinely meaningful, such that no transient failure or adverse hardship can strip it from you?",
            "fr": "Quelle est la raison d'être fondamentale qui donne à vos efforts quotidiens un sens si profond qu'aucun échec passager ne peut vous la dérober ?",
            "hi": "वह कौन सा महान उद्देश्य है जो आपकी दैनिक मेहनत को वास्तविक अर्थ देता है और जिसे कोई भी अस्थायी विफलता आपसे छीन नहीं सकती?",
            "de": "Welcher fundamentale Lebenssinn verleiht Ihrem täglichen Ringen unverhandelbaren Wert, sodass kein Rückschlag ihn entwerten kann?"
        },
        "defaultResponse": {
            "ar": "غايتي هي أن أكون مساحة أمان ونور لمن حولي، وأن أسهم في بناء وعي يحرر الناس من مخاوفهم ويرتقي بكرامتهم. هذه الرسالة هي وقودي الروحي؛ قد تتعطل خططي المرحلية، لكن البوصلة تظل ثابتة ومضيئة في أحلك الظروف.",
            "en": "My transcendent purpose is to serve as a beacon of safety and enlightenment, contributing to human empowerment and dignity. This mission is my spiritual bedrock; strategic plans may stumble, but this compass remains immutable.",
            "fr": "Ma raison d'être est d'incarner un refuge de bienveillance et d'éclairer autrui vers son émancipation. Cet engagement transcende les revers passagers.",
            "hi": "मेरा उद्देश्य दूसरों के लिए एक सुरक्षित संबल बनना और ज्ञान का प्रसार करना है। परिस्थितियाँ बदल सकती हैं, लेकिन यह आंतरिक उद्देश्य कभी नहीं डगमगाता।",
            "de": "Mein Sinn besteht darin, ein verlässlicher Anker für Mitmenschen zu sein und zur Entfaltung menschlicher Würde beizutragen. Dieser Auftrag überdauert jeden äußeren Sturm."
        },
        "outcomeMetric": {
            "ar": "مؤشر حضور المعنى: متقدم جداً (Presence of Meaning: 95/100)",
            "en": "Presence of Meaning Quotient: Exceptional (95/100)",
            "fr": "Présence du sens : Exceptionnelle (95/100)",
            "hi": "जीवन में अर्थ सूचकांक: उत्कृष्ट (95/100)",
            "de": "Sinnerfüllungs-Quotient: Herausragend (95/100)"
        },
        "interpretation": {
            "ar": "تسجل استجابتك أعلى مستويات 'حضور المعنى' (High Presence of Meaning) وفق معايير مقياس MLQ؛ هذا الامتلاء الوجودي يعمل كلقاح نفسي وقائي ضد الاكتئاب والشعور بالعبثية.",
            "en": "Your response scores in the top tier of 'Presence of Meaning' on the MLQ, conferring profound clinical immunity against existential despair, cynicism, and burnout.",
            "fr": "Votre profil atteint le percentile supérieur de la présence de sens sur le MLQ, constituant un bouclier clinique robuste contre le vide existentiel.",
            "hi": "आपकी प्रतिक्रिया एमएलक्यू पैमाने पर शीर्ष स्तर दर्शाती है, जो मानसिक निराशा और शून्यता से पूर्ण सुरक्षा प्रदान करती है।",
            "de": "Ihr Wert liegt im oberen Spitzenbereich der Sinnerfüllung (MLQ), was höchste psychische Widerstandskraft gegen Sinnkrisen garantiert."
        },
        "advice": {
            "ar": "ترجم هذه الغاية إلى التزامات أسبوعية ملموسة؛ فالرسالة الوجودية تحافظ على توهجها حين تتجسد في مبادرات عملية ولا تبقى مجرد أفكار تأملية.",
            "en": "Operationalize this existential vision into weekly micro-actions; transcendent purpose retains its fire only when anchored in tangible contributions.",
            "fr": "Traduisez cette vision en actes concrets réguliers : la vocation se nourrit de réalisations vivantes.",
            "hi": "इस उद्देश्य को अपने साप्ताहिक कार्यों में शामिल करें; कार्यरूप में परिणत होने पर ही उद्देश्य जीवित रहता है।",
            "de": "Verankern Sie diese Sinnvision in konkreten wöchentlichen Taten; gelebter Sinn bedarf der fortwährenden Verwirklichung im Alltag."
        }
    },
    {
        "id": 3,
        "code": "DIAG-03",
        "instrument": {
            "ar": "استبيان يونغ للمخططات اللاتكيفية المبكرة (YSQ-S3 - Young Schema Questionnaire)",
            "en": "Young Schema Questionnaire (YSQ-S3 - Jeffrey Young)",
            "fr": "Questionnaire des Schémas de Young (YSQ-S3)",
            "hi": "यंग स्कीमा प्रश्नावली (YSQ-S3)",
            "de": "Young Schema-Fragebogen (YSQ-S3)"
        },
        "theory": {
            "ar": "نظرية العلاج بالمخططات ونمط البالغ السليم (Schema Therapy & Healthy Adult Mode)",
            "en": "Jeffrey Young: Schema Therapy & The Healthy Adult Mode",
            "fr": "Thérapie des schémas de Jeffrey Young et mode adulte sain",
            "hi": "जेफरी यंग: स्कीमा थेरेपी और स्वस्थ वयस्क दृष्टिकोण",
            "de": "Jeffrey Young: Schematherapie & Der gesunde Erwachsenenmodus"
        },
        "construct": {
            "ar": "كبح مخطط المعايير الصارمة وتفعيل نمط البالغ السليم ضد الناقد الداخلي",
            "en": "Deactivating Unrelenting Standards & Empowering the Healthy Adult",
            "fr": "Désactivation des exigences excessives et renforcement de l'adulte sain",
            "hi": "अत्यधिक कठोर मानकों को तोड़ना और स्वस्थ वयस्क को सशक्त बनाना",
            "de": "Entschärfung überzogener Ansprüche & Stärkung des gesunden Erwachsenen"
        },
        "diagnosticTarget": {
            "ar": "رصد الصراع بين نمط 'الناقد المطالب الصارم' ونمط 'الطفل المجهد'، والقدرة السريرية على الاستجابة بحكمة البالغ السليم.",
            "en": "Detecting internal tension between the 'Demanding Critic' and 'Vulnerable Child' modes, evaluating Healthy Adult coping efficacy.",
            "fr": "Diagnostic des conflits intérieurs entre le critique intérieur tyrannique et le mode adulte réparateur.",
            "hi": "कठोर आंतरिक आलोचक और संवेदनशील मन के बीच संघर्ष का सटीक निदान।",
            "de": "Erfassung des Spannungsfelds zwischen forderndem innerem Kritiker und dem regulierenden gesunden Erwachsenen."
        },
        "prompt": {
            "ar": "عندما تقع في هفوة أو يفوتك إنجاز كنت تريده كاملاً بنسبة 100%، ما الصوت الذي يخرج من داخلك: هل هو سوط الناقد القاسي، أم صوت البالغ السليم الذي يفصل بين كمال النتيجة وبين كرامتك؟ وكيف تدير هذا الحوار؟",
            "en": "When you make an error or miss a target you intended to achieve with 100% perfection, what voice emerges from within: the punitive lash of a demanding critic, or the grounded reassurance of a healthy adult who separates performance from personal dignity? How do you mediate this dialogue?",
            "fr": "Face à une erreur ou un objectif non atteint à 100 %, quelle voix s'élève en vous : le fouet d'un critique intérieur intransigeant ou la voix bienveillante d'un adulte sain qui distingue votre valeur de vos résultats ?",
            "hi": "जब आपसे कोई गलती होती है, तो आपके भीतर से कौन सी आवाज़ आती है: कठोर आलोचना की या एक समझदार वयस्क की जो आपके काम और आपके आत्मसम्मान में अंतर जानता है?",
            "de": "Wenn ein Vorhaben nicht zu 100 % gelingt, welche innere Stimme meldet sich: der unerbittliche Kritiker oder der besonnene gesunde Erwachsene, der Leistung von Menschenwürde trennt?"
        },
        "defaultResponse": {
            "ar": "كان صوت الناقد يجلدني بالذنب والتهويل لسنوات. الآن، بمجرد أن يبدأ ذلك الصوت، أتدخل بوعي البالغ السليم وأقول له: 'قف مكانك؛ السعي للتميز فضيلة، لكن الكمالية المطلقة فخ عصابي. أنا إنسان أتعلم، وأخطائي هي وقود نضجي وليست مقياساً لقيمتي'.",
            "en": "For years, my internal critic lashed me with perfectionist guilt. Today, I consciously activate my Healthy Adult: 'Stop right there. Striving for excellence is honorable, but perfectionism is a neurotic trap. I am human; mistakes are data for growth, not verdicts on my worth.'",
            "fr": "J'ai longtemps été la proie d'un critique impitoyable. Aujourd'hui, mon Adulte Sain intervient immédiatement : l'excellence est un élan noble, mais le perfectionnisme obsessionnel est un piège. Mes erreurs forgent ma sagesse.",
            "hi": "पहले मैं खुद को बहुत कोसता था। अब मैं खुद से शांति से कहता हूँ: 'गलतियाँ सीखने का हिस्सा हैं। मेरा प्रयास महत्वपूर्ण है, और गलतियों से मेरा मूल्य कम नहीं होता।'",
            "de": "Jahrelang quälte mich mein innerer Kritiker. Heute unterbreche ich ihn bewusst als gesunder Erwachsener: Fehler sind wertvolle Rückmeldungen, kein Maßstab für meinen inneren Wert."
        },
        "outcomeMetric": {
            "ar": "مؤشر سيادة البالغ السليم: متقدم (Healthy Adult Dominance: 88%)",
            "en": "Healthy Adult Efficacy Score: Superior (88%)",
            "fr": "Efficacité du mode adulte sain : Supérieure (88%)",
            "hi": "स्वस्थ वयस्क दृष्टिकोण सूचकांक: उत्कृष्ट (88%)",
            "de": "Gesunder-Erwachsenen-Index: Überdurchschnittlich (88%)"
        },
        "interpretation": {
            "ar": "تكشف استجابتك عن نضج علاجي متقدم في كبح مخطط 'المعايير غير المرنة' (Unrelenting Standards Schema)؛ قدرتك على حماية طفلك الداخلي من جلد الذات تحميك من الإنهاك والاكتئاب العصابي.",
            "en": "Your response signifies clinical success in disarming the 'Unrelenting Standards' schema, demonstrating mature boundary protection between identity and performance metrics.",
            "fr": "Vous neutralisez efficacement le schéma des exigences irréalistes, instaurant une relation intérieure sécurisante et réparatrice.",
            "hi": "आप अत्यधिक कठोर आत्म-आलोचना को शांत करने और खुद को भावनात्मक सुरक्षा देने में सक्षम हैं।",
            "de": "Sie entwaffnen das Schema der unerbittlichen Ansprüche erfolgreich und schützen Ihr seelisches Wohlbefinden vor selbstzerstörerischem Druck."
        },
        "advice": {
            "ar": "طبق تمرين 'الاحتفاء بالإنجاز الكافي' (Good Enough Rule)؛ تعمد إنهاء بعض المهام غير المصيرية بجودة 85% واحتفل بها لكسر الهوس القهري بالكمال.",
            "en": "Deliberately practice the Winnicottian 'Good Enough' standard: complete non-critical tasks to 85% quality to continuously inoculate against perfectionist paralysis.",
            "fr": "Appliquez délibérément la règle du 'suffisamment bon' sur les tâches secondaires pour désamorcer l'obsession de perfection.",
            "hi": "गैर-जरूरी कामों में 85% परिणाम पर भी संतुष्ट होने का अभ्यास करें ताकि पूर्णतावाद का तनाव खत्म हो सके।",
            "de": "Üben Sie gezielt das Prinzip des 'Gut Genug' bei Routineaufgaben, um dem Zwang zur Perfektion systematisch die Schärfe zu nehmen."
        }
    },
    {
        "id": 4,
        "code": "DIAG-04",
        "instrument": {
            "ar": "مقياس تجارب العلاقات الوثيقة المنقح للتعلق (ECR-R)",
            "en": "Experiences in Close Relationships-Revised (ECR-R - Fraley et al.)",
            "fr": "Échelle d'expériences dans les relations proches (ECR-R)",
            "hi": "करीबी रिश्तों में अनुभव पैमाना (ECR-R)",
            "de": "Experiences in Close Relationships-Revised (ECR-R)"
        },
        "theory": {
            "ar": "نظرية التعلق العاطفي والأمان المكتسب (John Bowlby & Mary Ainsworth)",
            "en": "Attachment Theory & Earned Security (Bowlby & Ainsworth)",
            "fr": "Théorie de l'attachement et sécurité acquise",
            "hi": "लगाव सिद्धांत और सुरक्षित संबंध",
            "de": "Bindungstheorie & Erworbene Bindungssicherheit"
        },
        "construct": {
            "ar": "أبعاد الأمان العاطفي وضبط قلق الهجر والتجنب الدفاعي",
            "en": "Attachment Security vs. Anxious Hyperactivation & Avoidance",
            "fr": "Sécurité d'attachement et régulation affective",
            "hi": "भावनात्मक सुरक्षा और स्वस्थ सीमाएं",
            "de": "Bindungssicherheit & Regulierung von Trennungsangst"
        },
        "diagnosticTarget": {
            "ar": "قياس توازن الشخص بين الرغبة في الحميمية والاحتفاظ بالاستقلالية دون قلق الانفصال أو التباعد التجنبي.",
            "en": "Assessing capacity for mature intimacy without fear of engulfment or abandonment.",
            "fr": "Mesure de l'équilibre entre intimité et autonomie relationnelle.",
            "hi": "पारस्परिक संबंधों में स्वतंत्रता और घनिष्ठता के संतुलन की जांच।",
            "de": "Diagnose der Beziehungsfähigkeit zwischen Nähebedürfnis und Autonomie."
        },
        "prompt": {
            "ar": "عندما تشعر بتباعد مفاجئ أو برود غير مبرر من طرف مقرب؛ هل تفعل ردود فعل قلقة تلح على الالتصاق، أم تنسحب دفاعياً وراء جدار البرود، أم تقود حواراً متزناً يحفظ كرامتك وحق الطرف الآخر؟",
            "en": "When perceiving sudden emotional distance from a significant other, do you trigger anxious hyper-activation (clinging), avoidant deactivation (cold withdrawal), or initiate grounded communication respecting both sovereignty and closeness?",
            "fr": "Face à une mise à distance inattendue d'un proche, réagissez-vous par l'agrippement anxieux, le repli défensif froid ou un dialogue posé respectant vos limites ?",
            "hi": "जब कोई करीबी अचानक दूरी बना लेता है, तो आपकी प्रतिक्रिया क्या होती है: बेचैनी में पीछे पड़ना, खुद को अलग कर लेना या शांत संवाद?",
            "de": "Wie reagieren Sie auf plötzliche emotionale Distanz: mit ängstlichem Klammern, kaltem Rückzug oder einem souveränen, klärenden Dialog?"
        },
        "defaultResponse": {
            "ar": "أشعر بانقباض أولي، لكنني أرفض الانجرار للملاحقة القلقة أو البرود العقابي. أمنح الطرف الآخر مساحته للتنفس، ثم أفتح حواراً شفافاً أقول فيه: 'أنا هنا وأقدر علاقتنا، لكنني أحتاج إلى وضوح لنعرف معاً كيف نواصل بأمان'.",
            "en": "I notice the visceral pinch, but refuse anxious pursuit or punitive withdrawal. I grant them breathing space, then initiate transparent communication: 'I cherish our bond, but require clear transparency so we navigate forward safely.'",
            "fr": "J'accueille mon malaise sans céder à la panique ni au rejet. Je laisse de l'espace, puis propose un échange franc pour clarifier la situation en toute sérénité.",
            "hi": "मैं घबराहट को शांत करता हूँ, सामने वाले को समय देता हूँ और फिर बिना किसी आरोप के अपनी बात स्पष्टता से रखता हूँ।",
            "de": "Ich spüre Verunsicherung, widerstehe aber Klammern oder Schweigen. Ich gebe Raum und suche dann das offene, respektvolle Gespräch."
        },
        "outcomeMetric": {
            "ar": "مؤشر الأمان العاطفي: نمط التعلق الآمن المكتسب (Earned Secure: 90%)",
            "en": "Relational Security Index: Earned Secure (90%)",
            "fr": "Indice de sécurité affective : Sécure acquis (90%)",
            "hi": "भावनात्मक सुरक्षा सूचकांक: सुरक्षित (90%)",
            "de": "Bindungssicherheits-Index: Erworben sicher (90%)"
        },
        "interpretation": {
            "ar": "تُظهر استجابتك الانتقال بنجاح إلى 'التعلق الآمن المكتسب' (Earned Secure Attachment)؛ أنت لا تسمح لجروح الماضي بإشعال الدفاعات التدميرية، بل تصنع الأمان بوعيك.",
            "en": "You demonstrate 'Earned Secure Attachment,' effectively inhibiting primitive deactivating or hyperactivating strategies through conscious emotional regulation.",
            "fr": "Vous témoignez d'un attachement sécure acquis, désamorçant les réflexes d'abandon ou de rejet par une communication mature.",
            "hi": "आप संबंधों में अत्यधिक निर्भरता या अलगाव के बजाय एक संतुलित और परिपक्व दृष्टिकोण अपनाते हैं।",
            "de": "Sie zeigen eine erworbene Bindungssicherheit, die Beziehungsängste reguliert, ohne in emotionale Mauern zu flüchten."
        },
        "advice": {
            "ar": "ثبت قاعدة 'الشفافية دون إلحاح'؛ عبر عن احتياجك بوضوح مرة واحدة وامنح الطرف الآخر وقته للاستجابة بنضج.",
            "en": "Maintain 'assertive transparency without urgency': voice your relational needs cleanly once, allowing the other reasonable time to reciprocate.",
            "fr": "Exprimez vos besoins relationnels avec clarté sans harceler : laissez à l'autre le temps de s'ajuster.",
            "hi": "अपनी बात को स्पष्ट रूप से एक बार कहें और सामने वाले को समझने का अवसर दें।",
            "de": "Formulieren Sie Beziehungsbedürfnisse klar und einmalig; geben Sie dem Partner Zeit, eigenverantwortlich zu reagieren."
        }
    },
    {
        "id": 5,
        "code": "DIAG-05",
        "instrument": {
            "ar": "مقياس التعاطف مع الذات المعياري (SCS - Kristin Neff)",
            "en": "Self-Compassion Scale (SCS - Kristin Neff)",
            "fr": "Échelle d'autocompassion (SCS - Kristin Neff)",
            "hi": "आत्म-करुणा पैमाना (SCS)",
            "de": "Self-Compassion Scale (SCS - Kristin Neff)"
        },
        "theory": {
            "ar": "نظرية اللطف بالذات والإنسانية المشتركة (Kristin Neff)",
            "en": "Kristin Neff: Self-Kindness & Common Humanity",
            "fr": "Kristin Neff : Bienveillance envers soi et humanité partagée",
            "hi": "क्रिस्टिन नेफ: आत्म-दया और मानवीय एकता",
            "de": "Kristin Neff: Selbstfreundlichkeit & Gemeinsames Menschsein"
        },
        "construct": {
            "ar": "اللطف بالذات مقابل الجلد العقابي والاشتراك الإنساني في النقص",
            "en": "Self-Kindness vs. Self-Judgment & Common Humanity",
            "fr": "Bienveillance envers soi contre jugement punitif",
            "hi": "आत्म-सहानुभूति बनाम कठोर आलोचना",
            "de": "Selbstfreundlichkeit vs. Selbstverurteilung"
        },
        "diagnosticTarget": {
            "ar": "تشخيص قدرة الفرد على احتواء ضعفه الإنساني كجزء طبيعي من البشرية، بدلاً من الانعزال بالشعور بالعار.",
            "en": "Assessing resilience against shame and evaluating capacity to meet personal failures with shared human compassion.",
            "fr": "Évaluation de la résilience face à la honte et de la capacité à s'accueillir avec tendresse.",
            "hi": "अपनी कमजोरियों को सामान्य मानवीय स्वभाव मानकर स्वीकारने की क्षमता का आकलन।",
            "de": "Diagnose der Fähigkeit, eigenes Scheitern als Teil menschlicher Unvollkommenheit anzunehmen."
        },
        "prompt": {
            "ar": "عندما تكتشف في نفسك عيباً سلوكياً أو تكرر خطأً مؤلماً؛ هل تميل لعزل نفسك وتوبيخ روحك بقسوة، أم تستحضر أن النقص جزء أصيل من الرحلة البشرية وتتعامل مع ذاتك برحمة إصلاحية؟",
            "en": "When confronting a recurrent behavioral defect or painful flaw within yourself, do you isolate in punitive shame, or do you invoke common humanity and practice restorative self-kindness?",
            "fr": "Lorsque vous constatez une faiblesse récurrente en vous, sombrez-vous dans l'autocritique destructrice ou vous accueillez-vous avec la tendresse due à notre commune vulnérabilité ?",
            "hi": "जब आपको अपनी किसी पुरानी कमी का अहसास होता है, तो क्या आप खुद को कोसते हैं या यह समझकर माफ करते हैं कि गलतियाँ इंसान का स्वभाव हैं?",
            "de": "Wenn Sie einen wiederkehrenden Makel an sich entdecken; verurteilen Sie sich mit Härte oder begegnen Sie sich mit verständnisvoller Güte als unvollkommener Mensch?"
        },
        "defaultResponse": {
            "ar": "تجاوزت مرحلة الجلد الذاتي العقيم. أتعامل مع عيوبي كطبيب حكيم يتعامل مع جرح ملتهب: أقر بالألم والخطأ، وأذكر نفسي بأن مليارات البشر يكابدون صراعات شبيهة، ثم أضع بروتوكولاً واقعياً للإصلاح مدعوماً بالصبر.",
            "en": "I have outgrown futile self-flagellation. I approach my flaws as a wise physician treating a wound: acknowledging the pain, remembering millions share this struggle, and designing a compassionate, disciplined path of recovery.",
            "fr": "J'ai abandonné l'autoflagellation stérile. J'aborde mes failles avec la lucidité bienveillante d'un médecin pansant une blessure, conscient de notre commune fragilité.",
            "hi": "मैं खुद को कोसना छोड़ चुका हूँ। मैं अपनी कमियों को एक बीमारी की तरह देखता हूँ जिसका इलाज धैर्य और सही अभ्यास से संभव है।",
            "de": "Ich habe die Selbstzerknirschung hinter mir gelassen. Ich begegne meinen Schwächen wie ein kluger Arzt: mit Mitgefühl, Klarheit und geduldiger Ausrichtung auf Heilung."
        },
        "outcomeMetric": {
            "ar": "مقياس التعاطف الذاتي: مرتفع جداً (SCS Score: 4.6/5.0)",
            "en": "Self-Compassion Score: High (4.6/5.0)",
            "fr": "Score d'autocompassion : Élevé (4.6/5.0)",
            "hi": "आत्म-करुणा स्कोर: उच्च (4.6/5.0)",
            "de": "Selbstmitgefühls-Score: Hoch (4.6/5.0)"
        },
        "interpretation": {
            "ar": "تسجل استجابتك درجات متقدمة في أبعاد 'اللطف الذاتي' و'الإنسانية المشتركة'؛ هذا الوعي يمنع تحول الألم الطبيعي إلى اكتئاب أو شعور بالعار الدائم.",
            "en": "Your narrative demonstrates top-quintile Self-Kindness and Common Humanity on the SCS, neutralizing shame and maximizing adaptive behavioral restitution.",
            "fr": "Votre profil SCS reflète une autocompassion élevée qui protège votre santé psychique de l'épuisement émotionnel.",
            "hi": "यह प्रतिक्रिया आत्म-करुणा के उच्च स्तर को दर्शाती है जो अवसाद से बचाकर सकारात्मक सुधार की ओर ले जाती है।",
            "de": "Ihre Haltung entspricht höchstem Selbstmitgefühl auf der SCS; sie schützt vor Schamspiralen und fördert echte Verhaltensänderung."
        },
        "advice": {
            "ar": "استخدم تقنية 'لمسة الأمان الفسيولوجية' (Physiological Soothing Touch) بوضع يدك على صدرك عند الخطأ لإفراز الأوكسيتوسين العصبي فوراً.",
            "en": "Pair this cognitive kindness with somatic soothing: placing a warm hand on your heart stimulates parasympathetic oxytocin release during distress.",
            "fr": "Associez cette douceur mentale au geste apaisant de la main sur le cœur pour réguler votre système nerveux.",
            "hi": "कठिनाई के समय अपने सीने पर हाथ रखकर खुद को शांत करने का अभ्यास करें।",
            "de": "Verbinden Sie mentale Güte mit einer beruhigenden Berührung (Hand auf der Brust), um das vegetative Nervensystem sofort zu entspannen."
        }
    },
    {
        "id": 6,
        "code": "DIAG-06",
        "instrument": {
            "ar": "استبيان أساليب مواجهة الضغوط (Ways of Coping - WOCQ)",
            "en": "Ways of Coping Questionnaire (WOCQ - Folkman & Lazarus)",
            "fr": "Questionnaire des modes de coping (WOCQ)",
            "hi": "दबाव से निपटने के तरीके (WOCQ)",
            "de": "Ways of Coping Questionnaire (WOCQ)"
        },
        "theory": {
            "ar": "النموذج التفاعلي لمواجهة الضغوط (Lazarus & Folkman)",
            "en": "Lazarus & Folkman: Transactional Model of Coping",
            "fr": "Modèle transactionnel du stress et du coping",
            "hi": "लाजारस का तनाव प्रबंधन मॉडल",
            "de": "Transaktionales Stressmodell nach Lazarus"
        },
        "construct": {
            "ar": "المواجهة التكيفية الموجهة نحو حل المشكلات وضبط الانفعالات",
            "en": "Problem-Focused Coping & Reappraisal vs. Avoidant Escape",
            "fr": "Coping centré sur le problème et réévaluation positive",
            "hi": "समस्या-समाधान पर केंद्रित मुकाबला",
            "de": "Problemorientierte Bewältigung & Positive Neubewertung"
        },
        "diagnosticTarget": {
            "ar": "تقييم منهجية الفرد في إدارة الأزمات المعقدة بين التحليل الإجرائي والتعامل الانفعالي الصحي.",
            "en": "Evaluating crisis navigation balance between cognitive problem-solving and emotional processing.",
            "fr": "Mesure de la résolution pragmatique de crise versus la fuite.",
            "hi": "संकट के समय तार्किक समाधान खोजने की क्षमता का परीक्षण।",
            "de": "Erfassung der Krisenbewältigung zwischen Analyse und emotionaler Stabilität."
        },
        "prompt": {
            "ar": "عندما تنهار فجأة خطة استراتيجية استثمرت فيها شهوراً من وقتك وطاقتك؛ ما هي أول 3 خطوات عقلية وعملية تنفذها لاستعادة التوازن والبدء في تصحيح المسار؟",
            "en": "When a multi-month strategic endeavor collapses overnight, what are your first three cognitive and behavioral actions to regain equilibrium and reconstruct trajectory?",
            "fr": "Lorsqu'un projet majeur s'effondre du jour au lendemain, quelles sont vos trois premières actions concrètes pour rebondir ?",
            "hi": "जब आपकी कोई बड़ी योजना अचानक विफल हो जाती है, तो आप स्थिति को संभालने के लिए सबसे पहले क्या तीन कदम उठाते हैं?",
            "de": "Wenn ein strategischer Plan unerwartet scheitert, was sind Ihre ersten drei Schritte zur Wiedererlangung von Handlungsfähigkeit?"
        },
        "defaultResponse": {
            "ar": "الخطوة 1: التوقف التام عن القرارات الانفعالية والاعتراف بالخيبة لمدة 24 ساعة. الخطوة 2: تشريح الواقع بأمانة وفرز ما خرج عن سيطرتي عما هو متاح بيدي. الخطوة 3: صياغة خطة عمل مصغرة لأول 72 ساعة تركز على المكاسب القابلة للتحقيق فوراً.",
            "en": "Step 1: Halt all impulsive reactivity and allow 24 hours of sober grief. Step 2: Ruthlessly audit reality, separating uncontrollable sunk losses from actionable variables. Step 3: Architect an agile 72-hour micro-plan executing immediate high-leverage pivots.",
            "fr": "1. Suspendre toute décision hâtive et accueillir la déception. 2. Auditer lucidement la situation sans complaisance. 3. Déployer un plan d'urgence sur 72 heures axé sur l'action immédiate.",
            "hi": "1. जल्दबाजी में कोई फैसला न लेना। 2. नुकसान का निष्पक्ष विश्लेषण करना। 3. अगले 72 घंटों के लिए एक नई व्यावहारिक कार्ययोजना बनाना।",
            "de": "1. Keine impulsiven Reaktionen; 24 Stunden Innehalten. 2. Realitätsprüfung und Trennung von Unabänderlichem und Machbarem. 3. Sofortiger 72-Stunden-Plan mit handhabbaren Schritten."
        },
        "outcomeMetric": {
            "ar": "كفاءة التكيف الإجرائي: ممتازة (Problem-Focused Coping: 91%)",
            "en": "Problem-Focused Coping Quotient: Excellent (91%)",
            "fr": "Efficacité du coping centré sur le problème : Excellente (91%)",
            "hi": "समस्या-समाधान मुकाबला दक्षता: उत्कृष्ट (91%)",
            "de": "Problemorientierte Bewältigungskompetenz: Exzellent (91%)"
        },
        "interpretation": {
            "ar": "تُظهر استجابتك نموذجاً قياسياً للتكيف الفعال؛ دمج التهدئة العاطفية الأولية بالتفكيك الإجرائي يحميك من صدمات الشلل والإنهاك.",
            "en": "Your response mirrors the gold-standard sequence on the WOCQ: brief affective grounding followed by assertive instrumental problem-solving.",
            "fr": "Votre profil de coping conjugue habilement régulation émotionnelle et action résolutoire, garantissant une forte résilience.",
            "hi": "यह दृष्टिकोण शांत मन से समस्या का विश्लेषण और व्यावहारिक समाधान निकालने की उच्च क्षमता दिखाता है।",
            "de": "Ihre Antwort entspricht dem Optimum auf dem WOCQ: emotionale Entlastung gefolgt von entschlossener Problemlösung."
        },
        "advice": {
            "ar": "احرص على أرشفة خطط التعافي هذه؛ فتوثيق سيناريوهات الطوارئ يحول الخبرات الصادمة إلى أصول معرفية استراتيجية.",
            "en": "Document post-crisis recovery blueprints in a personal playbook; institutionalizing lessons converts trauma into strategic intellectual property.",
            "fr": "Consignez vos protocoles de crise par écrit pour transformer les épreuves en capital d'expérience.",
            "hi": "भविष्य के लिए इन अनुभवों को अपनी डायरी में दर्ज करें ताकि संकट के समय मार्गदर्शन मिले।",
            "de": "Halten Sie erfolgreiche Krisenbewältigungsstrategien schriftlich fest, um künftigen Herausforderungen gelassener zu begegnen."
        }
    },
    {
        "id": 7,
        "code": "DIAG-07",
        "instrument": {
            "ar": "مصفوفة تقييم غوتمان للنزاعات ومبادرات الإصلاح (SPAFF / Sound Relationship)",
            "en": "Gottman Relational Assessment & Repair Matrix (Gottman)",
            "fr": "Système relationnel solide et codage des conflits (Gottman)",
            "hi": "गॉटमैन संबंध सुधार मैट्रिक्स",
            "de": "Gottman-Konflikt- & Reparaturmatrix"
        },
        "theory": {
            "ar": "ديناميكيات البيت العلائقي السليم وإدارة الغضب (John & Julie Gottman)",
            "en": "John & Julie Gottman: The Sound Relationship House & Repair Bids",
            "fr": "Maison relationnelle saine et désamorçage du mépris",
            "hi": "गॉटमैन: मजबूत वैवाहिक और पारिवारिक संबंध",
            "de": "Gottman: Beziehungsstabilität & Konfliktdeeskalation"
        },
        "construct": {
            "ar": "التناغم العلائقي وكبح الازدراء والدفاعية عبر مبادرات الإصلاح",
            "en": "Relational Attunement, Repair Bids & Defeating Contempt",
            "fr": "Accordage relationnel et désamorçage du mépris",
            "hi": "आपसी तालमेल और अहंकार का त्याग",
            "de": "Beziehungseinstimmung & Reparaturversuche"
        },
        "diagnosticTarget": {
            "ar": "تشخيص قدرة الشخص على نزع فتيل النزاع الحاد وحماية كرامة الطرف الآخر قبل اشتعال الازدراء والقطيعة.",
            "en": "Diagnosing conflict de-escalation skills and capacity to launch relational repair before contempt causes structural damage.",
            "fr": "Mesure de la capacité à désamorcer l'escalade conflictuelle sans mépris.",
            "hi": "विवादों को बिना कड़वाहट के शांत करने की क्षमता का मूल्यांकन।",
            "de": "Diagnose der Fähigkeit zur Konfliktdeeskalation vor dem Auftreten von Verachtung."
        },
        "prompt": {
            "ar": "في لحظة احتدام خلاف مع شخص يعنيك أمره وتصاعد نبرة التحدي؛ ما الذي يمنعك من استخدام نقاط ضعفه ضده لإحراز نصر رخيص، وكيف تطلق مبادرة إصلاح تعيد التفاهم؟",
            "en": "In the heat of a escalating confrontation with someone you care about, what restrains you from weaponizing their insecurities for a cheap tactical win, and how do you initiate an authentic repair bid?",
            "fr": "Au paroxysme d'une dispute, qu'est-ce qui vous retient d'utiliser les failles de l'autre pour triompher, et comment rétablissez-vous le dialogue ?",
            "hi": "किसी गंभीर विवाद के दौरान वह क्या है जो आपको सामने वाले की कमजोरियों पर वार करने से रोकता है, और आप सुलह कैसे करते हैं?",
            "de": "Was hindert Sie im heftigen Streit daran, die Verwundbarkeiten des Partners für einen billigen Sieg zu missbrauchen, und wie leiten Sie die Versöhnung ein?"
        },
        "defaultResponse": {
            "ar": "يمنعني خوفي الصادق من إهانة إنسان وثق بي وشاركني ضعفه يوماً. كسر القلوب لا يبني انتصاراً، بل قبراً للعلاقة. حين أشعر باقتراب الخط الأحمر، أصمت فوراً، أتنفس بعمق، وأقول بنبرة لينة: 'نحن غاضبان الآن ولن نصل لحل بهذه الطريقة، دعنا نهدأ قليلاً لأن علاقتنا أهم من كسب هذا الجدال'.",
            "en": "A sacred boundary restrains me: exploiting vulnerabilities shared in intimacy is relational treason. Winning an argument by destroying trust is bankruptcy. I stop, lower my tone, and launch an immediate repair bid: 'We are both flooded. Let us pause 20 minutes; our bond matters infinitely more than winning this fight.'",
            "fr": "Mon respect sacré de la confiance accordée m'interdit d'utiliser ses failles. Écraser l'autre est une défaite du cœur. Je suspends le débat pour apaiser la tension.",
            "hi": "विश्वास का सम्मान मुझे रोकता है। मैं विवाद को जीतने के बजाय रिश्ते को बचाना जरूरी समझता हूँ और बातचीत को थोड़ा समय देकर शांत करता हूँ।",
            "de": "Der Respekt vor geteiltem Vertrauen verbietet es mir, Schwächen als Waffe zu nutzen. Ich stoppe die Eskalation und schlage eine Pause vor, weil die Bindung wichtiger ist als Rechthaberei."
        },
        "outcomeMetric": {
            "ar": "مؤشر الإصلاح العلائقي: ممتاز (Relational Repair Index: 94%)",
            "en": "Relational Repair Index: Outstanding (94%)",
            "fr": "Indice de réparation relationnelle : Remarquable (94%)",
            "hi": "संबंध सुधार सूचकांक: उत्कृष्ट (94%)",
            "de": "Beziehungsreparatur-Index: Hervorragend (94%)"
        },
        "interpretation": {
            "ar": "تُظهر وعياً سريرياً نادراً بتجنب 'فرسان الهدم الأربعة' وفق تصنيف غوتمان؛ قدرتك على إطلاق مبادرات الإصلاح الفسيولوجي والعاطفي هي الضمانة الأكيدة لصلابة علاقاتك.",
            "en": "Your posture exemplifies Gottman's 'Master of Relationships' archetype, prioritizing physiological soothing and repair over defensive retaliation.",
            "fr": "Vous maîtrisez l'art de la réparation relationnelle, neutralisant le mépris au profit d'une sécurité affective durable.",
            "hi": "यह दृष्टिकोण संबंधों में अहंकार पर प्रेम और सम्मान की विजय को दर्शाता है।",
            "de": "Sie verkörpern Gottmans 'Beziehungsmeister': Die Deeskalation schützt die Partnerschaft zuverlässig vor zersetzender Verachtung."
        },
        "advice": {
            "ar": "احرص على مراعاة قاعدة 'الـ 20 دقيقة' فسيولوجياً؛ يحتاج الجسم لهذا الوقت لتفكيك هرمونات الأدرينالين قبل أن يستعيد العقل حكمته.",
            "en": "Honor the strictly physiological 20-minute rule: neurochemistry requires 20 minutes for autonomic heart rates to settle below 100 bpm.",
            "fr": "Respectez rigoureusement les 20 minutes de pause biologique pour permettre au rythme cardiaque de redescendre.",
            "hi": "गुस्से के समय कम से कम 20 मिनट का समय लें ताकि शारीरिक तनाव पूरी तरह शांत हो सके।",
            "de": "Halten Sie die physiologische 20-Minuten-Pause ein, damit Herzfrequenz und Stresshormone auf ein konstruktives Niveau absinken."
        }
    },
    {
        "id": 8,
        "code": "DIAG-08",
        "instrument": {
            "ar": "مقياس البحث الموجه ذاتياً للتوافق المهني (Self-Directed Search - SDS)",
            "en": "Self-Directed Search (SDS - John L. Holland)",
            "fr": "Inventaire de recherche autodirigée (SDS - Holland)",
            "hi": "स्व-निर्देशित खोज करियर पैमाना (SDS)",
            "de": "Self-Directed Search (SDS - John L. Holland)"
        },
        "theory": {
            "ar": "نظرية التوافق بين نمط الشخصية وبيئة العمل (John Holland RIASEC)",
            "en": "John Holland: Vocational Personalities & Work Environments",
            "fr": "Typologie RIASEC de Holland et congruence professionnelle",
            "hi": "जॉन हॉलैंड: व्यक्तित्व और कार्य वातावरण की अनुकूलता",
            "de": "Holland-Modell: RIASEC-Typologie & Berufswahl"
        },
        "construct": {
            "ar": "التوافق المهني وتفادي الاستلاب والاحتراق الوظيفي",
            "en": "Person-Environment Fit & Prevention of Career Alienation",
            "fr": "Adéquation personne-environnement et prévention du burnout",
            "hi": "करियर संतुष्टि और तनाव से मुक्ति",
            "de": "Passung von Persönlichkeit und Arbeitsumfeld"
        },
        "diagnosticTarget": {
            "ar": "تشخيص مدى انسجام النشاط المهني اليومي مع النمط النفسي الجوهري للفرد لمنع الاغتراب الوظيفي.",
            "en": "Diagnosing congruence between intrinsic psychological personality architecture and professional demands.",
            "fr": "Mesure de l'adéquation entre l'identité profonde et l'activité professionnelle.",
            "hi": "व्यक्तिगत स्वभाव और कार्यस्थल की आवश्यकताओं में तालमेल की जांच।",
            "de": "Erfassung der Übereinstimmung zwischen Persönlichkeitsstruktur und Arbeitsalltag."
        },
        "prompt": {
            "ar": "ما هي المهام والبيئات المهنية التي تجعلك في قمة تدفقك الذهني وإبداعك، وما هي الأنماط الوظيفية التي تصيبك بالاختناق الروحي والاستنزاف السريع؟",
            "en": "What vocational tasks and operational environments unlock your peak creative immersion, and what organizational cultures inflict spiritual suffocation and rapid burnout?",
            "fr": "Quelles missions professionnelles révèlent votre génie créatif, et quelles cultures d'entreprise provoquent chez vous un épuisement rapide ?",
            "hi": "कौन सा कार्यक्षेत्र आपकी प्रतिभा को निखारता है, और कौन सा माहौल आपकी ऊर्जा को सोख लेता है?",
            "de": "Welche Aufgabenstellungen und Umfelder bringen Ihre höchste Tatkraft hervor, und welche Strukturen ersticken Ihre Motivation?"
        },
        "defaultResponse": {
            "ar": "أزدهر في البيئات التي تقوم على الاستقلال البحثي، وحل المشكلات الفكرية المعقدة، والعمل مع فرق ذات نزاهة ورسالة حقيقية. بالمقابل، يقتلني الروتين البيروقراطي البارد، والرقابة المجهرية التافهة، والبيئات التي تكافئ التملق السياسي على حساب الكفاءة.",
            "en": "I thrive where intellectual autonomy, complex heuristic problem-solving, and mission-driven colleagues intersect. I am suffocated by rigid bureaucratic clock-watching, micromanagement, and sycophantic corporate politics prioritizing optics over substance.",
            "fr": "Je m'épanouis dans l'autonomie stratégique et la résolution de défis intellectuels stimulants. La bureaucratie aveugle et le micro-management m'étouffent.",
            "hi": "मैं बौद्धिक स्वतंत्रता और चुनौतीपूर्ण कार्यों में सबसे अच्छा प्रदर्शन करता हूँ। अत्यधिक नियंत्रण और दिखावे की राजनीति मुझे निराश करती है।",
            "de": "Ich floriere bei intellektueller Freiheit und komplexen Herausforderungen mit integren Partnern. Bürokratie und Mikromanagement zermürben mich."
        },
        "outcomeMetric": {
            "ar": "درجة التوافق المهني: تطابق استراتيجي عالي (Congruence Index: 92%)",
            "en": "Vocational Congruence Index: Strategic Match (92%)",
            "fr": "Indice d'adéquation vocationnelle : Alignement élevé (92%)",
            "hi": "करियर अनुकूलता सूचकांक: अत्यधिक अनुकूल (92%)",
            "de": "Berufliche Passung: Strategischer Gleichklang (92%)"
        },
        "interpretation": {
            "ar": "يتوافق نمطك مع مزيج النمط الاستقصائي والمستقل (Investigative / Artistic / Enterprising)؛ شخصيتك تحتاج للسيادة الإبداعية وتفقد شغفها في بيئات التدجين النمطي.",
            "en": "Your vocational profile maps to a high Investigative/Artistic/Social matrix on Holland's hexagon, requiring autonomy and purpose rather than transactional clerical compliance.",
            "fr": "Votre profil correspond à la typologie investigatrice et autonome de Holland, incompatible avec la servilité bureaucratique.",
            "hi": "आपका व्यक्तित्व स्वतंत्र और विश्लेषणात्मक है जो रचनात्मक स्वतंत्रता में ही उत्कृष्ट परिणाम देता है।",
            "de": "Ihr Profil entspricht dem investigativ-autonomen Typus nach Holland, der bei bloßem Dienst nach Vorschrift verkümmert."
        },
        "advice": {
            "ar": "تفاوض دائماً على مساحة استقلالية القرار (Decision Latitude) في أي منصب تتولاه، واعتبرها شرطاً موازياً للراتب.",
            "en": "Always prioritize negotiating 'decision latitude' and project ownership in employment contracts; psychological autonomy predicts longevity far above salary increments.",
            "fr": "Faites de la marge de manœuvre décisionnelle votre priorité absolue lors de tout choix professionnel.",
            "hi": "करियर में स्वतंत्रता और निर्णय लेने के अधिकार को हमेशा प्राथमिकता दें।",
            "de": "Verhandeln Sie stets Handlungs- und Entscheidungsspielräume; Autonomie wiegt langfristig schwerer als Gehaltsstufen."
        }
    },
    {
        "id": 9,
        "code": "DIAG-09",
        "instrument": {
            "ar": "مقياس الاهتمام الاجتماعي الأدريليري المعتمد (SIS - Social Interest Scale)",
            "en": "Social Interest Scale (SIS - Crandall & Adler)",
            "fr": "Échelle d'intérêt social (SIS - Crandall)",
            "hi": "सामाजिक रुचि पैमाना (SIS)",
            "de": "Social Interest Scale (SIS - Crandall)"
        },
        "theory": {
            "ar": "نظرية ألفريد أدلر في الشعور الجمعي والتفوق التكافلي (Gemeinschaftsgefühl)",
            "en": "Alfred Adler: Individual Psychology & Gemeinschaftsgefühl",
            "fr": "Alfred Adler : Sentiment communautaire et dépassement de l'infériorité",
            "hi": "अल्फ्रेड एडलर: सामाजिक जुड़ाव और सहयोग",
            "de": "Alfred Adler: Gemeinschaftsgefühl & Konstruktive Lebensaufgaben"
        },
        "construct": {
            "ar": "الشعور الجمعي وتوجيه القوة لخدمة الصالح العام",
            "en": "Social Interest & Transmutation of Striving into Communal Contribution",
            "fr": "Sentiment d'appartenance collective et contribution au bien commun",
            "hi": "सामाजिक कल्याण और निस्वार्थ सेवा",
            "de": "Gemeinschaftsgefühl & Gemeinwohlorientierung"
        },
        "diagnosticTarget": {
            "ar": "قياس خلو الطموح من النرجسية التعويضية، وتشخيص ارتباط نجاح الشخص برفاهية المجتمع.",
            "en": "Measuring emancipation from narcissistic overcompensation and assessing symbiotic commitment to communal uplift.",
            "fr": "Évaluation de la générosité sociale face à l'arrivisme égocentrique.",
            "hi": "व्यक्तिगत महत्वाकांक्षा को सामाजिक भलाई से जोड़ने की प्रवृत्ति का आकलन।",
            "de": "Diagnose der Ausrichtung individuellen Strebens auf das Wohlergehen der Mitmenschen."
        },
        "prompt": {
            "ar": "كيف تضمن ألا يتحول سعيك للنجاح الشخصي إلى غطرسة نرجسية أو استغلال للآخرين كأدوات، وكيف تصمم أثرك ليترك العالم أفضل مما وجدته؟",
            "en": "How do you ensure your drive for personal success does not degenerate into narcissistic exploitation of others, and how do you design your footprint to leave the world measurably better?",
            "fr": "Comment veillez-vous à ce que votre ambition ne se transforme pas en opportunisme prédateur, et comment concevez-vous votre legs humain ?",
            "hi": "आप यह कैसे सुनिश्चित करते हैं कि आपकी सफलता दूसरों के शोषण पर न टिके, और आप समाज को बेहतर बनाने में क्या योगदान देते हैं?",
            "de": "Wie stellen Sie sicher, dass Ihr Erfolgswille nicht in rücksichtslose Selbstbezogenheit abgleitet, und wie gestalten Sie Ihren Beitrag zum Gemeinwohl?"
        },
        "defaultResponse": {
            "ar": "أحكم طموحي بميزان صارم: كل ارتقاء أحققه يجب أن يفتح الباب لثلاثة غيري ليرتقوا معي. لا أقبل نجاحاً يدوس على كرامة أحد. أثر نجاحي يقاس بعدد الأرواح التي شعرت بالأمان والتمكين بسببي، وليس بحجم رصيدي أو ألقابي.",
            "en": "I govern my ambition through a non-negotiable pact: every step of elevation I attain must open pathways for others to rise alongside me. I measure victory not by personal hoarding or titles, but by the tangible expansion of dignity and empowerment around me.",
            "fr": "Mon ambition est subordonnée à une règle éthique : chaque palier franchi doit élever d'autres avec moi. Le succès n'a de valeur que partagé.",
            "hi": "मेरी सफलता का पैमाना यह है कि मैंने कितने लोगों के जीवन को बेहतर बनाया। मैं दूसरों के कंधों पर चढ़कर आगे बढ़ने में विश्वास नहीं रखता।",
            "de": "Ich binde meinen Ehrgeiz an eine Maxime: Jeder eigene Erfolg muss Türen für andere öffnen. Wahrer Erfolg bemisst sich an geteiltem Fortschritt."
        },
        "outcomeMetric": {
            "ar": "مؤشر الشعور الجمعي: متقدم جداً (Gemeinschaftsgefühl: 96%)",
            "en": "Social Interest Metric: Superior (96%)",
            "fr": "Indice d'intérêt social : Supérieur (96%)",
            "hi": "सामाजिक रुचि सूचकांक: अत्यधिक उच्च (96%)",
            "de": "Gemeinschaftsgefühls-Index: Hervorragend (96%)"
        },
        "interpretation": {
            "ar": "تجسد استجابتك أعلى معايير 'الشعور الجمعي' (Gemeinschaftsgefühl) وفق مدرسة أدلر؛ تحويل الطموح إلى رافعة للتمكين المشترك هو الدليل السريري الأرقى لاكتمال النضج النفسي.",
            "en": "Your narrative exemplifies Adler's Gemeinschaftsgefühl in its purest clinical manifestation: robust personal drive sublimated entirely into collective flourishing.",
            "fr": "Vous incarnez la maturité adlérienne par excellence, où la réussite personnelle devient un levier d'émancipation collective.",
            "hi": "यह दृष्टिकोण एडलर के सामाजिक कल्याण के सिद्धांत को चरितार्थ करता है, जो उच्च मानसिक स्वास्थ्य का प्रतीक है।",
            "de": "Sie verkörpern das adlersche Ideal: Persönliche Kraft wird zum Hebel für das Gedeihen der Gemeinschaft."
        },
        "advice": {
            "ar": "اجعل لك ميثاقاً إرشادياً سنوياً (Mentorship Commitment) تدرب فيه مجاناً شباباً يمرون بنفس الصعوبات التي قهرتها في بداياتك.",
            "en": "Establish an annual formal mentorship commitment, guiding vulnerable youths through the exact chasms you conquered in your youth.",
            "fr": "Formalisez votre engagement de mentorat pour transmettre votre savoir à ceux qui débutent le chemin.",
            "hi": "युवाओं का मार्गदर्शन करने के लिए अपना थोड़ा समय नियमित रूप से समर्पित करें।",
            "de": "Verpflichten Sie sich zu regelmäßiger Mentorenschaft, um Ihr Erfahrungswissen an Nachwachsende weiterzugeben."
        }
    },
    {
        "id": 10,
        "code": "DIAG-10",
        "instrument": {
            "ar": "أداة التحليل اليونغي لاستدماج الظل النفسي والتفرّد (Jungian Shadow Matrix)",
            "en": "Jungian Shadow Integration & Individuation Inventory",
            "fr": "Matrice jungienne d'intégration de l'ombre et d'individuation",
            "hi": "जंग छाया एकीकरण मैट्रिक्स",
            "de": "Jungianische Schattenintegrations-Matrix"
        },
        "theory": {
            "ar": "علم النفس التحليلي واستدماج الظل النفسي (Carl Gustav Jung)",
            "en": "Carl Jung: Analytical Psychology, Shadow Work & Individuation",
            "fr": "Carl Gustav Jung : Psychologie analytique et intégration de l'ombre",
            "hi": "कार्ल जंग: विश्लेषणात्मक मनोविज्ञान और छाया कार्य",
            "de": "Carl Gustav Jung: Schattenarbeit & Individuation"
        },
        "construct": {
            "ar": "نزع الإسقاط النفسي واستدماج الدوافع المكبوتة نحو وحدة الذات",
            "en": "De-projection, Shadow Integration & Psychic Wholeness",
            "fr": "Retrait des projections et intégration de l'ombre",
            "hi": "प्रक्षेपण से मुक्ति और आंतरिक सामंजस्य",
            "de": "Projektionsrücknahme & Psychische Ganzwerdung"
        },
        "diagnosticTarget": {
            "ar": "تشخيص وعي الشخص بظله اللاواعي، وكشف كيفية تحويل العداء تجاه صفات الآخرين إلى استبصار ذاتي عميق.",
            "en": "Diagnosing shadow awareness and assessing capacity to dismantle unconscious projections onto others.",
            "fr": "Mesure de la lucidité face à l'ombre inconsciente et intégration des parts refoulées.",
            "hi": "अचेतन मन के दबे हुए पहलुओं को स्वीकारने की क्षमता का विश्लेषण।",
            "de": "Diagnose der Fähigkeit zur Rücknahme unbewusster Schattenprojektionen."
        },
        "prompt": {
            "ar": "ما هي الصفة أو السلوك الذي يثير فيك اشمئزازاً أو غضباً هستيرياً حين تراه في غيرك، وكيف يعكس ذلك جانباً تخشى مواجهته أو تحبسه في ظلك النفسي؟",
            "en": "What specific flaw or behavior in others triggers your most visceral disgust or rage, and how does this visceral charge reflect an unintegrated, disowned shadow facet within yourself?",
            "fr": "Quel comportement chez autrui provoque chez vous un dégoût viscéral, et en quoi trahit-il une part d'ombre que vous refusez de regarder en vous-même ?",
            "hi": "दूसरों का कौन सा व्यवहार आपको सबसे ज्यादा क्रोधित करता है, और यह आपके अपने दबे हुए किस पहलू को दर्शाता है?",
            "de": "Welche Eigenschaft anderer löst tiefste Abneigung in Ihnen aus, und welcher verdrängte Schattenanteil spiegelt sich darin wider?"
        },
        "defaultResponse": {
            "ar": "يستفزني النفاق والمفاخرة بطلب الأضواء. بالتعمق التحليلي، أدركت أن هذا الغضب هو صدى لرغبة إنسانية بداخلي في الظهور والاعتراف حبستها طويلاً خلف قناع 'الزهد الصارم'، فتحول الكبت إلى حقد على من يجرؤ على إظهارها. اليوم تصالحت مع رغبتي بالظهور الصحي.",
            "en": "Ostentatious self-promotion used to trigger fierce contempt in me. Through ruthless shadow work, I recognized that this rage masked my own disowned need for visibility and applause, buried beneath an austere 'stoic modesty' mask. Reclaiming this healthy desire dissolved the contempt.",
            "fr": "L'arrogance et l'étalage de soi m'exaspéraient. J'ai compris que cela reflétait mon propre besoin refoulé de reconnaissance. En acceptant cette part de moi, la colère s'est dissipée.",
            "hi": "दिखावे की प्रवृत्ति से मुझे नफरत थी। आत्म-विश्लेषण से मैंने जाना कि यह मेरी अपनी दबी हुई प्रशंसा पाने की इच्छा का ही रूप था जिसे मैंने त्याग के नाम पर दबा दिया था।",
            "de": "Prahlerische Selbstdarstellung löste früher Zorn in mir aus. Ich erkannte darin meinen eigenen verdrängten Wunsch nach Sichtbarkeit, den ich hinter falscher Bescheidenheit verbarg."
        },
        "outcomeMetric": {
            "ar": "مؤشر استدماج الظل: استبصار سيكولوجي عميق (Shadow Integration: 89%)",
            "en": "Shadow Integration Quotient: Profound (89%)",
            "fr": "Intégration de l'ombre : Profonde (89%)",
            "hi": "छाया एकीकरण सूचकांक: अत्यधिक गहरा (89%)",
            "de": "Schattenintegrations-Quotient: Tiefgreifend (89%)"
        },
        "interpretation": {
            "ar": "تمتلك شجاعة سيكولوجية استثنائية في تفكيك 'الإسقاط النفسي' (Psychological Projection)؛ اعترافك بما في الظل يحول طاقتك من كبت استنزافي إلى اكتمال وتفرّد ناضج.",
            "en": "You demonstrate advanced clinical capacity for de-projecting the shadow, achieving authentic Jungian individuation where disowned energies are redeemed into conscious wholeness.",
            "fr": "Votre capacité à retirer vos projections atteste d'un haut niveau d'individuation jungienne, libérant l'énergie psychique refoulée.",
            "hi": "आप अपने अवचेतन मन की कमजोरियों को स्वीकारने का साहस रखते हैं, जो संपूर्ण व्यक्तित्व के निर्माण की कुंजी है।",
            "de": "Sie beherrschen die Rücknahme von Projektionen meisterhaft; diese Integration ist der Schlüssel zu authentischer Individuation."
        },
        "advice": {
            "ar": "اسمح للرغبات الطبيعية (كالظهور والاحتفاء بالنجاح) بالتعبير عن نفسها بنزاهة واعتدال؛ فما لا يعبر عنه بوعي يخرج كظل مدمر.",
            "en": "Give your healthy ego drives (visibility, celebration) direct, ethical expression; whatever is condemned to darkness inevitably rules you from behind.",
            "fr": "Offrez à vos désirs légitimes un espace d'expression conscient pour éviter qu'ils n'agissent à vos dépens.",
            "hi": "अपनी स्वाभाविक इच्छाओं को खुले मन से स्वीकारें ताकि वे किसी नकारात्मक रूप में बाहर न आएं।",
            "de": "Gestehen Sie sich legitime Wünsche nach Anerkennung bewusst zu, damit sie nicht unbewusst Ihr Verhalten sabotieren."
        }
    },
    {
        "id": 11,
        "code": "DIAG-11",
        "instrument": {
            "ar": "مقياس الكفاءة الذاتية العامة المعياري (GSE - Schwarzer)",
            "en": "General Self-Efficacy Scale (GSE - Schwarzer & Jerusalem)",
            "fr": "Échelle d'auto-efficacité générale (GSE)",
            "hi": "सामान्य आत्म-प्रभावकारिता पैमाना (GSE)",
            "de": "General Self-Efficacy Scale (GSE)"
        },
        "theory": {
            "ar": "نظرية التعلم المعرفي الاجتماعي وتجارب الإتقان (Albert Bandura)",
            "en": "Albert Bandura: Social Cognitive Theory & Self-Efficacy Mechanisms",
            "fr": "Théorie sociocognitive d'Albert Bandura et sentiment d'efficacité",
            "hi": "अल्बर्ट बंडूरा: आत्म-प्रभावकारिता सिद्धांत",
            "de": "Albert Bandura: Kognitive Lerntheorie & Selbstwirksamkeit"
        },
        "construct": {
            "ar": "الكفاءة الذاتية المدركة ومقاومة العجز المكتسب عبر الإتقان التدريجي",
            "en": "Perceived Self-Efficacy & Overcoming Learned Helplessness",
            "fr": "Auto-efficacité perçue et dépassement de l'impuissance",
            "hi": "आत्म-विश्वास और लाचारी से मुक्ति",
            "de": "Selbstwirksamkeitserwartung & Bewältigungszuversicht"
        },
        "diagnosticTarget": {
            "ar": "قياس مناعة الشخص ضد الاستسلام عند مواجهة مهام مبهمة معقدة لم يسبق له التدرب عليها.",
            "en": "Measuring resilience against helplessness when assigned highly ambiguous, unprecedented mandates.",
            "fr": "Mesure de la persévérance face à des défis inédits et complexes.",
            "hi": "अपरिचित और कठिन कार्यों में हार न मानने के जज्बे का परीक्षण।",
            "de": "Diagnose der Ausdauer bei völlig neuartigen, komplexen Herausforderungen."
        },
        "prompt": {
            "ar": "عندما تقتحم مساراً أو مشروعاً جديداً كلياً تجهل أبجدياته وتبدو احتمالات فشلك فيه مرتفعة؛ ما هو المخطط السلوكي الذي يمنعك من التراجع ويحول الرهبة إلى إتقان؟",
            "en": "When embarking on an unprecedented project where you lack domain mastery and initial failure rates loom high; what mental architecture prevents surrender and systematically engineers competence?",
            "fr": "Face à un défi totalement nouveau où le risque d'échec est grand, quelle méthode mentale vous empêche d'abandonner et construit votre maîtrise ?",
            "hi": "किसी ऐसे नए क्षेत्र में कदम रखते समय जिसके बारे में आप कुछ नहीं जानते, आपकी कौन सी सोच आपको पीछे हटने से रोकती है?",
            "de": "Was hindert Sie beim Einstieg in ein völlig unbekanntes, risikoreiches Vorhaben am Aufgeben und wie erarbeiten Sie sich systematisch Meisterschaft?"
        },
        "defaultResponse": {
            "ar": "أجرد الموقف من التهويل وأتعامل معه كباحث علمي: أكسر جبل المجهول إلى مهارات ذرية صغيرة، أمنح نفسي رخصة للخطأ في بيئة تجريبية آمنة، وأبني ثقتي من واقع المخرجات اليومية المتراكمة وليس من وهم الحماس.",
            "en": "I strip the endeavor of catastrophic drama and adopt an experimental protocol: atomizing the unknown into micro-skills, running safe iterative pilots, and anchoring confidence strictly in cumulative behavioral mastery.",
            "fr": "Je dédramatise l'inconnu en le découpant en micro-apprentissages mesurables, m'autorisant l'erreur féconde jusqu'à la maîtrise.",
            "hi": "मैं डर को दूर रखकर समस्या को छोटे-छोटे हिस्सों में बांटता हूँ, प्रयोग करता हूँ और गलतियों से सीखते हुए महारत हासिल करता हूँ।",
            "de": "Ich entzaubere die Hürde durch Zerlegung in kleine Übungseinheiten. Fehler sind für mich Lernschritte hin zu solider Meisterschaft."
        },
        "outcomeMetric": {
            "ar": "مؤشر الكفاءة الذاتية: استثنائي (GSE Score: 38/40)",
            "en": "Self-Efficacy Metric: Exceptional (38/40)",
            "fr": "Auto-efficacité générale : Exceptionnelle (38/40)",
            "hi": "आत्म-प्रभावकारिता स्कोर: असाधारण (38/40)",
            "de": "Selbstwirksamkeits-Wert: Exzellent (38/40)"
        },
        "interpretation": {
            "ar": "تسجل أعلى الدرجات المعيارية في الكفاءة الذاتية؛ أنت تبني ثقتك على 'تجارب الإتقان المباشرة' (Mastery Experiences) مما يجعلك محصناً ضد العجز المكتسب.",
            "en": "Your score indicates top-percentile self-efficacy on the GSE, deriving cognitive confidence from empirical mastery loops rather than fragile affirmations.",
            "fr": "Vous démontrez une auto-efficacité de premier ordre, ancrée dans la validation par l'action et l'effort méthodique.",
            "hi": "यह दृष्टिकोण बंडूरा के आत्म-प्रभावकारिता सिद्धांत के अनुसार सर्वोच्च आत्मविश्वास को दर्शाता है।",
            "de": "Ihr GSE-Wert belegt höchste Selbstwirksamkeit, die auf realer Bewältigungskompetenz statt auf Illusionen aufbaut."
        },
        "advice": {
            "ar": "استحضر دائماً قاعدة 'الارتقاء عبر التجزيء'؛ إذا شلّك تعقيد أي مشروع، فاعلم أنك ببساطة لم تجزئه إلى الحجم الإجرائي الصحيح.",
            "en": "Remember the 'micro-decomposition law': whenever a new project induces paralysis, it simply means you haven't broken the units down small enough.",
            "fr": "Rappelez-vous la règle d'or : si une tâche paralyse, c'est qu'elle n'a pas été découpée en fractions assez petites.",
            "hi": "जब भी कोई काम बहुत बड़ा लगे, उसे और छोटे-छोटे हिस्सों में बांट लें।",
            "de": "Zerlegen Sie jede lähmende Aufgabe so lange in Teilschritte, bis der nächste Schritt mühelos machbar wird."
        }
    },
    {
        "id": 12,
        "code": "DIAG-12",
        "instrument": {
            "ar": "مقياس لويولا للمسؤولية والإنتاجية الأجيالية (LGS - Loyola Generativity Scale)",
            "en": "Loyola Generativity Scale (LGS - McAdams & de St. Aubin)",
            "fr": "Échelle de générativité de Loyola (LGS)",
            "hi": "लोयोला उत्पादकता पैमाना (LGS)",
            "de": "Loyola Generativity Scale (LGS - McAdams)"
        },
        "theory": {
            "ar": "نظرية إريك إريكسون: مرحلة الإنتاجية مقابل الركود (Generativity vs. Stagnation)",
            "en": "Erik Erikson: Generativity vs. Stagnation (Psychosocial Stages)",
            "fr": "Erik Erikson : Générativité versus stagnation",
            "hi": "एरिक एरिक्सन: उत्पादकता बनाम ठहराव",
            "de": "Erik Erikson: Generativität vs. Stagnation"
        },
        "construct": {
            "ar": "الرعاية التربوية وتوريث الأثر القيمي وحماية مصير الأجيال القادمة",
            "en": "Generative Concern, Cultural Transmission & Mentorship Legacy",
            "fr": "Transmission culturelle et responsabilité intergénérationnelle",
            "hi": "पीढ़ीगत मार्गदर्शन और मूल्यवान विरासत",
            "de": "Generative Fürsorge & Kulturelle Weitergabe"
        },
        "diagnosticTarget": {
            "ar": "تشخيص تجاوز الفرد لهموم البقاء الفردي نحو الاستثمار في استدامة المعرفة وحماية الأجيال الناشئة.",
            "en": "Assessing readiness to transcend individual survival concerns to cultivate human capital for future generations.",
            "fr": "Mesure du dépassement de l'intérêt personnel au profit de la transmission.",
            "hi": "व्यक्तिगत स्वार्थ से ऊपर उठकर आने वाली पीढ़ी के लिए कार्य करने की भावना की जांच।",
            "de": "Diagnose der Bereitschaft, über das eigene Leben hinaus Verantwortung für die Nachwelt zu tragen."
        },
        "prompt": {
            "ar": "ما هي البصيرة الأخلاقية أو المعرفية الأثمن التي تشعر أنك مؤتمن عليها، وتعتبر نقلها وتعليمها لمن بعدك واجباً تاريخياً لا تنازل عنه؟",
            "en": "What quintessential moral or intellectual insight do you feel entrusted with, such that transmitting and mentoring it to rising generations constitutes an absolute non-negotiable imperative?",
            "fr": "Quelle vérité humaine essentielle estimez-vous devoir impérativement transmettre aux jeunes générations pour éclairer leur route ?",
            "hi": "वह कौन सा अनमोल ज्ञान या नैतिक मूल्य है जिसे आप आने वाली पीढ़ी को सौंपना अपना सबसे बड़ा कर्तव्य मानते हैं?",
            "de": "Welche fundamentale Lebenseinsicht empfinden Sie als Vermächtnis, das Sie unbedingt an die nächste Generation weitergeben müssen?"
        },
        "defaultResponse": {
            "ar": "أريد أن أورثهم حقيقة أن الكرامة وسلامة الضمير لا تشترى بالمال، وأن قوة الإنسان الحقيقية تظهر في احتضانه للضعفاء وتجاوزه لغواية السلطة والأنانية. هذا هو الإرث الذي يبقى حين تفنى كل الشكليات.",
            "en": "I must transmit the truth that inviolable human dignity and an unblemished conscience cannot be bartered for material wealth, and that authentic human power is manifested in shielding the vulnerable, not dominating them.",
            "fr": "Je veux transmettre que la droiture et la dignité valent infiniment plus que la richesse matérielle, et que la vraie grandeur réside dans la compassion.",
            "hi": "मैं यह सिखाना चाहता हूँ कि आत्मसम्मान और ईमानदारी किसी भी दौलत से बढ़कर हैं, और सच्ची ताकत दूसरों की मदद करने में है।",
            "de": "Ich möchte weitergeben, dass Menschenwürde und ein klares Gewissen unbezahlbar sind und wahre Stärke im Schutz der Schwachen liegt."
        },
        "outcomeMetric": {
            "ar": "مؤشر الإنتاجية الأجيالية: قيادي (Generativity Index: 95%)",
            "en": "Generative Legacy Metric: Leader-Level (95%)",
            "fr": "Générativité intergénérationnelle : Élevée (95%)",
            "hi": "पीढ़ीगत उत्पादकता सूचकांक: नेतृत्व स्तर (95%)",
            "de": "Generativitäts-Index: Vorbildlich (95%)"
        },
        "interpretation": {
            "ar": "تتموضع استجابتك في قمة مؤشرات مقياس LGS؛ أنت تحول تجارب حياتك إلى أصول تربوية للأجيال، متجاوزاً أزمة الركود والتمحور حول الذات.",
            "en": "Your score places you in the uppermost quintile of the Loyola Generativity Scale, embodying generative stewardship that shields against midlife stagnation.",
            "fr": "Vous atteignez le sommet de l'échelle de générativité, transformant vos acquis en un legs vivant pour autrui.",
            "hi": "यह दृष्टिकोण एरिक्सन के उत्पादकता सिद्धांत के अनुसार उच्चतम मानवीय परिपक्वता को दर्शाता है।",
            "de": "Sie erreichen Spitzenwerte auf der LGS; Ihr Streben nach Weitergabe schützt zuverlässig vor existenzieller Erstarrung."
        },
        "advice": {
            "ar": "ابدأ بتوثيق هذه التجارب في كتابات أو محاضرات؛ فالنقل المنهجي يحفظ أثرك من التشتت ويجعله مرجعاً للأجيال.",
            "en": "Systematize these insights into written monographs, audio recordings, or structured mentorship curricula to preserve their potency.",
            "fr": "Mettez par écrit ces enseignements pour leur donner une portée pérenne et structurée.",
            "hi": "अपने इन अनुभवों को लेखों या मार्गदर्शन के रूप में व्यवस्थित करें ताकि यह दूसरों के काम आ सके।",
            "de": "Halten Sie diese Weisheiten schriftlich oder im Mentoring fest, um ihnen bleibende Wirksamkeit zu verleihen."
        }
    },
    {
        "id": 13,
        "code": "DIAG-13",
        "instrument": {
            "ar": "استبيان معهد الفضائل ومكامن القوة النفسية المعتمد عالمياً (VIA-IS)",
            "en": "Values in Action Inventory of Strengths (VIA-IS - Peterson & Seligman)",
            "fr": "Inventaire des forces de caractère VIA (Peterson & Seligman)",
            "hi": "चरित्र की ताकत का VIA पैमाना",
            "de": "Values in Action Inventory of Strengths (VIA-IS)"
        },
        "theory": {
            "ar": "علم النفس الإيجابي وتصنيف الفضائل الإنسانية (Martin Seligman & Christopher Peterson)",
            "en": "Seligman & Peterson: Positive Psychology & Signature Strengths",
            "fr": "Psychologie positive et forces signatures de caractère",
            "hi": "सकारात्मक मनोविज्ञान और मुख्य ताकतें",
            "de": "Positive Psychologie & Signaturstärken"
        },
        "construct": {
            "ar": "الفضائل الأخلاقية الحاكمة والنزاهة الثابتة تحت الضغط المعياري",
            "en": "Core Signature Strengths & Uncompromising Moral Integrity",
            "fr": "Forces cardinales et intégrité sous contrainte",
            "hi": "नैतिक मूल्य और दबाव में अटूट निष्ठा",
            "de": "Signaturstärken & Ethische Standhaftigkeit"
        },
        "diagnosticTarget": {
            "ar": "تشخيص الفضيلة الجوهرية (مثل الصدق أو العدالة) التي يستدعيها الفرد لحسم المعضلات الأخلاقية المعقدة.",
            "en": "Identifying core signature strengths mobilized when high-stakes ethical dilemmas threaten personal survival.",
            "fr": "Identification des forces de caractère dominantes mobilisées sous haute pression morale.",
            "hi": "कठिन नैतिक संकटों के समय व्यक्ति के मुख्य सिद्धांतों की पहचान।",
            "de": "Diagnose der führenden Charakterstärke bei existenziellen ethischen Zielkonflikten."
        },
        "prompt": {
            "ar": "ما هي الفضيلة الأخلاقية الحاكمة (مثل: النزاهة المطلقة، الشجاعة الأدبية، العدالة، الرحمة) التي أصررت على التمسك بها في موقف كلفك خسارة فادحة، ولماذا تعتبر تلك الخسارة ربحاً لروحك؟",
            "en": "What paramount signature strength (e.g., unflinching integrity, moral courage, justice, compassion) did you uphold during an ordeal that exacted a painful toll, and why do you deem that toll a victory for your soul?",
            "fr": "Quelle vertu cardinale avez-vous défendue lors d'une crise qui vous a coûté très cher, et pourquoi considérez-vous cette perte comme une victoire intérieure ?",
            "hi": "वह कौन सा मुख्य नैतिक सिद्धांत है जिस पर आप बड़ी हानि के बावजूद टिके रहे, और आप उस हानि को अपने आत्मसम्मान की जीत क्यों मानते हैं?",
            "de": "Welche Kardinaltugend haben Sie in einer Prüfung unter schmerzhaften Opfern verteidigt, und warum begreifen Sie diesen Verlust als seelischen Gewinn?"
        },
        "defaultResponse": {
            "ar": "فضيلة النزاهة والشجاعة الأخلاقية. عندما خُيّرت بين الصمت عن ظلم فاضح في العمل مقابل الترقية وبين قول الحق، اخترت قول الحق وتحملت العزل. خسرت منصبي، لكنني ربحت احترامي لنفسي وراحة ضميري؛ والمنصب يعوض، لكن الضمير الميت لا يبعث.",
            "en": "The virtue of moral courage and transparent integrity. Confronted with a choice between complicit silence for promotion versus speaking truth for a wronged peer, I spoke out. I lost the executive seat, but preserved my soul's dignity. Roles are replaceable; an amputated conscience is not.",
            "fr": "La droiture et le courage moral. J'ai préféré dénoncer une injustice au travail plutôt que de préserver mon confort. J'ai perdu un statut, mais j'ai sauvé mon honneur.",
            "hi": "सत्यनिष्ठा और नैतिक साहस। मैंने पदोन्नति के लिए गलत बात का समर्थन करने से इनकार किया। मैंने पद खोया पर अपना चरित्र बचाया।",
            "de": "Unbeugsame Integrität und Zivilcourage. Ich lehnte es ab, Unrecht zu decken, um Karriere zu machen. Ich verlor die Position, bewahrte aber mein Rückgrat."
        },
        "outcomeMetric": {
            "ar": "مصفوفة الفضائل الحاكمة: شجاعة ونزاهة عليا (Signature Strength: Integrity 98%)",
            "en": "Virtue Index: Moral Courage & Integrity (98%)",
            "fr": "Force signature : Courage moral et intégrité (98%)",
            "hi": "सद्गुण सूचकांक: सत्यनिष्ठा और साहस (98%)",
            "de": "Tugendprofil: Zivilcourage & Integrität (98%)"
        },
        "interpretation": {
            "ar": "تُظهر استجابتك تجسيداً لفضيلة 'النزاهة الحاكمة' وفق تصنيف VIA؛ هذا الثبات الأخلاقي يمثل أعلى مراتب الصلابة الروحية التي تمنع التآكل الداخلي للشخصية.",
            "en": "Your narrative exemplifies the highest tier of Peterson & Seligman's 'Integrity' and 'Courage' virtues, demonstrating non-negotiable alignment between values and behavior.",
            "fr": "Vous incarnez la force signature de l'intégrité selon la nomenclature VIA, garantissant une cohérence existentielle inébranlable.",
            "hi": "यह दृष्टिकोण वीआईए वर्गीकरण के अनुसार उच्चतम नैतिक चरित्र और दृढ़ता को प्रदर्शित करता है।",
            "de": "Ihre Antwort belegt herausragende Werteintegrität auf dem VIA-IS; diese Tugend schützt die Seele dauerhaft vor innerer Korruption."
        },
        "advice": {
            "ar": "واصل صقل هذه الفضيلة مع تدريب المحيطين بك على تبنيها؛ فالشجاعة الأخلاقية عدوى إيجابية ترفع منسوب الأمان في أي مجتمع توجد فيه.",
            "en": "Actively mentor younger colleagues in moral courage; ethical bravery is contagion that elevates collective systemic health.",
            "fr": "Partagez ce courage moral autour de vous : l'intégrité est contagieuse et assainit tout collectif.",
            "hi": "अपने इस नैतिक साहस से दूसरों को भी प्रेरित करें; सच्चाई का वातावरण समाज को सुरक्षित बनाता है।",
            "de": "Seien Sie ein lebendiges Vorbild für Zivilcourage; ethische Standhaftigkeit wirkt ansteckend auf das gesamte Umfeld."
        }
    },
    {
        "id": 14,
        "code": "DIAG-14",
        "instrument": {
            "ar": "بروتوكول المقابلة الإكلينيكية السردية لقصة الحياة (LSI - Dan McAdams)",
            "en": "Life Story Interview Protocol (LSI - Dan McAdams)",
            "fr": "Protocole d'entretien du récit de vie (LSI - Dan McAdams)",
            "hi": "जीवन कथा साक्षात्कार प्रोटोकॉल (LSI)",
            "de": "Life Story Interview Protocol (LSI - McAdams)"
        },
        "theory": {
            "ar": "سيكولوجية التحولات السردية والتسلسلات الفدائية (Redemption Sequences)",
            "en": "Narrative Psychology: Redemption vs. Contamination Sequences",
            "fr": "Psychologie narrative : Séquences de rédemption et résilience",
            "hi": "कथात्मक मनोविज्ञान: संकट से सकारात्मक सीख",
            "de": "Narrative Psychologie: Erlösungsmuster vs. Kontamination"
        },
        "construct": {
            "ar": "التحويل الفدائي للصدمات النفسية إلى نضج قيمي",
            "en": "Redemptive Meaning-Making of Traumatic Sequences",
            "fr": "Transmutation rédemptrice des traumatismes en sagesse",
            "hi": "दुःखद अनुभवों को आत्म-ज्ञान में बदलना",
            "de": "Erlösende Sinngebung nach traumatischen Erfahrungen"
        },
        "diagnosticTarget": {
            "ar": "تشخيص قدرة الشخص على صياغة أزماته السابقة كقصة فداء ونمو، وتفادي فخ 'السرد الملوث' الذي يحبس الوعي في دور الضحية.",
            "en": "Differentiating between 'redemptive narrative sequencing' and 'contamination narratives' in identity architecture.",
            "fr": "Diagnostic de la capacité à transcender le statut de victime en héros de son propre récit.",
            "hi": "जीवन की विपत्तियों को रोने के बजाय विकास की सीढ़ी बनाने की क्षमता का विश्लेषण।",
            "de": "Diagnose der Fähigkeit, Lebenskrisen in ein erlösendes Wachstumsnarrativ einzubetten."
        },
        "prompt": {
            "ar": "استحضر أحلك تجربة ألم أو خيانة مررت بها في ماضيك؛ كيف حوّلت تلك النار الحارقة إلى نور يهدي خطواتك، دون أن تسمح لها بأن تلوث ثقتك بالحياة وبالإنسان؟",
            "en": "Recall the darkest agony or betrayal of your past; how did you transmute that scorching fire into an illuminating beacon, refusing to allow it to contaminate your foundational faith in life and humanity?",
            "fr": "Évoquez l'épreuve la plus douloureuse ou la trahison la plus vive de votre passé : comment avez-vous transformé ce poison en remède sans perdre votre foi en l'humain ?",
            "hi": "अपने जीवन के सबसे गहरे विश्वासघात या दुःख को याद करें; आपने उस दर्द को अपनी ताकत में कैसे बदला ताकि अच्छाई पर आपका विश्वास न डगमगाए?",
            "de": "Erinnern Sie sich an den schmerzhaftesten Verrat Ihrer Vergangenheit: Wie haben Sie diesen Schmerz in innere Reife verwandelt, ohne das Vertrauen in das Gute zu verlieren?"
        },
        "defaultResponse": {
            "ar": "تعرضت لغدر قاسٍ من شريك استأمنته على كل شيء. في البداية احترقت بنار الغضب، لكنني رفضت أن أعيش سجين المرارة. أدركت أن غدره يعبر عن نقصه وليس عن قيمتي، وحولت الصدمة إلى مدرسة علمتني دقة وضع الحدود والفراسة في معادن الناس، وبقيت قدرتي على الحب والعطاء نقية.",
            "en": "I suffered a ruthless betrayal from someone I trusted completely. After the initial agony, I refused the poisoned chalice of chronic bitterness. Their betrayal reflected their bankruptcy, not my worth. I transmuted the scar into discernment and robust boundary wisdom, keeping my capacity for generosity intact.",
            "fr": "J'ai connu une trahison cuisante. Après la stupeur, j'ai refusé l'amertume. J'ai fait de cette blessure une école de discernement, préservant intacte ma capacité d'aimer.",
            "hi": "मुझे अपनों से गहरा धोखा मिला। मैंने नफरत को अपने मन में बसने नहीं दिया। उस अनुभव ने मुझे सतर्कता और सीमाओं की समझ दी, पर मेरी दयालुता को नहीं छीना।",
            "de": "Ich erlebte schweren Vertrauensbruch. Nach der Trauer weigerte ich mich, verbittert zu leben. Ich wandelte den Schmerz in Menschenkenntnis um und bewahrte mir mein offenes Herz."
        },
        "outcomeMetric": {
            "ar": "مؤشر السرد الفدائي: متكامل ومحرر (Redemption Index: 96%)",
            "en": "Narrative Redemption Index: Transcendent (96%)",
            "fr": "Indice de rédemption narrative : Exceptionnel (96%)",
            "hi": "कथात्मक रूपांतरण सूचकांक: उत्कृष्ट (96%)",
            "de": "Narrativer Erlösungswert: Herausragend (96%)"
        },
        "interpretation": {
            "ar": "تمتلك بنية سردية فدائية مكتملة وفق نموذج ماك آدامز السريري؛ نجاتك من 'السرد الملوث' (Contamination Sequence) تثبت صلابة استثنائية ونقاء روحياً أصيلاً.",
            "en": "Your autobiographical reasoning exhibits a textbook McAdams 'Redemption Sequence,' immunizing your narrative identity from cynical contamination and chronic resentment.",
            "fr": "Votre récit de vie illustre une rédemption narrative pure, gage d'une santé mentale résiliente et d'un cœur purifié.",
            "hi": "यह प्रतिक्रिया जीवन के संघर्षों को परिपक्वता में बदलने की दुर्लभ और उत्कृष्ट क्षमता दर्शाती है।",
            "de": "Ihre Erzählung zeigt ein klassisches Erlösungsmuster (Redemption Sequence) nach McAdams, frei von zynischer Verbitterung."
        },
        "advice": {
            "ar": "اعتبر ندوبك القديمة أوسمة شرف؛ فالندبة دليل قاطع على أن الجرح قد شُفي وأنك أصبحت أقوى في مواضع انكسارك.",
            "en": "Honor your scars as sacred medals of service; a scar is definitive empirical proof that the wound healed and made you unbreakable.",
            "fr": "Considérez vos cicatrices comme des preuves d'endurance : elles rappellent que vous avez vaincu la tempête.",
            "hi": "अपने पुराने घावों को अपनी शक्ति का प्रमाण मानें; वे दिखाते हैं कि आप हर कठिनाई से उबरने में सक्षम हैं।",
            "de": "Betrachten Sie seelische Narben als Zeichen Ihrer Stärke: Sie beweisen, dass die Wunde geheilt ist und Sie heute unerschütterlich sind."
        }
    },
    {
        "id": 15,
        "code": "DIAG-15",
        "instrument": {
            "ar": "مقياس مواجهة المسلمات الوجودية والحرية المسؤولة (ECI - Yalom)",
            "en": "Existential Concerns Inventory (ECI - Irvin D. Yalom)",
            "fr": "Inventaire des préoccupations existentielles (ECI - Yalom)",
            "hi": "अस्तित्ववादी चिंता सूची (ECI)",
            "de": "Existential Concerns Inventory (ECI - Yalom)"
        },
        "theory": {
            "ar": "العلاج النفسي الوجودي والمسلمات الأربع: العزلة، الحرية، الموت، والعبث (Irvin Yalom)",
            "en": "Irvin Yalom: The Four Ultimate Concerns of Existence",
            "fr": "Irvin Yalom : Les quatre données ultimes de l'existence",
            "hi": "इरविन यालोम: अस्तित्व के चार मूल सत्य",
            "de": "Irvin Yalom: Die vier existenziellen Grundtatsachen"
        },
        "construct": {
            "ar": "مواجهة العزلة الوجودية والمسؤولية الكاملة عن صناعة الذات",
            "en": "Confronting Existential Isolation & Radical Authorship of Self",
            "fr": "Affrontement de la solitude existentielle et responsabilité absolue",
            "hi": "अकेलेपन की स्वीकृति और जीवन की पूर्ण जिम्मेदारी",
            "de": "Konfrontation mit existenzieller Isolation & Vollständige Eigenverantwortung"
        },
        "diagnosticTarget": {
            "ar": "تشخيص شجاعة الفرد في تحمل مسؤولية اختياراته دون إسقاط اللوم على الأقدار أو البحث عن منقذين خارجيين.",
            "en": "Measuring existential fortitude and emancipation from the unconscious defense of the 'Ultimate Rescuer'.",
            "fr": "Mesure du courage existentiel et abandon de l'illusion du sauveur providentiel.",
            "hi": "किसी बाहरी सहारे की उम्मीद किए बिना अपने जीवन की कमान खुद संभालने का परीक्षण।",
            "de": "Diagnose der existenziellen Reife ohne Flucht in die Illusion äußerer Erlöser."
        },
        "prompt": {
            "ar": "حين تختلي بنفسك وتدرك أنك وحيد في مواجهة مصيرك، وأنه لا يوجد 'منقذ سحري' سينوب عنك في عيش حياتك؛ كيف يوقظ هذا الوعي فيك شجاعة الاختيار والسيادة على وجودك؟",
            "en": "When sitting in profound solitude, realizing that no magical rescuer will ever live your life for you and that you alone bear your destiny; how does this existential truth awaken decisive courage and sovereign authorship?",
            "fr": "Lorsque vous réalisez dans le silence qu'aucun sauveur magique ne vivra votre vie à votre place, comment cette vérité éveille-t-elle votre courage souverain ?",
            "hi": "जब आपको अहसास होता है कि कोई भी चमत्कार आपके हिस्से का जीवन नहीं जी सकता, तो यह सत्य आपके भीतर किस प्रकार का साहस भरता है?",
            "de": "Wenn Ihnen in tiefer Stille bewusst wird, dass kein Retter Ihr Leben für Sie leben wird; wie weckt diese Einsicht Ihre schöpferische Freiheit?"
        },
        "defaultResponse": {
            "ar": "كان هذا الوعي يرعبني قديماً، لكنه تحول اليوم إلى منبع قوتي الأكبر. إدراكي أنني أنا وحدي من يدير دفة سفينتي حررني من انتظار المعجزات أو لوم الظروف. أنا حر، وحريتي تعني أن كل خطوة أخطوها هي مسؤوليتي الأخلاقية، وهذا ما يمنح وجودي وزناً مقدساً.",
            "en": "This reality once induced vertigo; today, it is my fountainhead of sovereignty. Knowing no savior is coming liberated me from passive yearning. I am the sole author of my trajectory; radical freedom means radical accountability, and that responsibility infuses my existence with sacred weight.",
            "fr": "Cette solitude me terrifiait autrefois ; elle est aujourd'hui le socle de ma force. Être l'unique auteur de ma vie m'affranchit de la plainte et donne à chaque choix une valeur sacrée.",
            "hi": "यह सत्य पहले डरावना लगता था, पर अब यही मेरी ताकत है। मैं अपनी नाव का खुद खेवनहार हूँ; यह जिम्मेदारी मेरे जीवन को गहराई देती है।",
            "de": "Früher ängstigte mich diese Erkenntnis; heute ist sie mein Fundament. Dass niemand mich erlösen wird, befreit mich zur vollen Schöpferkraft meines Daseins."
        },
        "outcomeMetric": {
            "ar": "مؤشر الشجاعة الوجودية: مكتمل (Existential Courage Index: 97%)",
            "en": "Existential Courage Quotient: Fully Actualized (97%)",
            "fr": "Courage existentiel : Pleinement accompli (97%)",
            "hi": "अस्तित्ववादी साहस सूचकांक: पूर्ण (97%)",
            "de": "Existenzieller Mut: Vollkommen gereift (97%)"
        },
        "interpretation": {
            "ar": "تُظهر استجابتك تفكيكاً سريرياً ناجحاً لدفاع 'المنقذ النهائي' (The Ultimate Rescuer) وفق يالوم؛ عناقك للحرية المسؤولة هو قمة الصحة النفسية الوجودية.",
            "en": "Your narrative demonstrates the full clinical integration of existential freedom, overcoming the regressive defense of magical rescue into autonomous authorship.",
            "fr": "Vous avez surmonté l'illusion du sauveur pour embrasser une souveraineté existentielle admirable.",
            "hi": "यह दृष्टिकोण यालोम के अनुसार बिना किसी भ्रम के जीवन के यथार्थ को स्वीकारने का उच्चतम स्तर है।",
            "de": "Sie haben die infantile Retterphantasie nach Yalom überwunden und leben in wahrhaftiger existenzieller Souveränität."
        },
        "advice": {
            "ar": "استحضر دائماً عبارة فرانكل: 'الإنسان يُسأل من الحياة، وواجبه أن يجيب بمسؤوليته'. اجعل كل قرار امتداداً لهذا الواجب.",
            "en": "Remember Frankl's maxim: 'Ultimately, man should not ask what the meaning of his life is, but realize that it is he who is asked.'",
            "fr": "Méditez cette parole : 'La vie ne te pose pas de questions, c'est elle qui t'interroge et tu dois y répondre par tes actes.'",
            "hi": "याद रखें: जीवन हमसे प्रश्नों के उत्तर मांगता है, और हमारे कर्म ही हमारे उत्तर हैं।",
            "de": "Verinnerlichen Sie Frankls Leitsatz: Wir haben das Leben nicht zu befragen, sondern wir sind die vom Leben Befragten."
        }
    },
    {
        "id": 16,
        "code": "DIAG-16",
        "instrument": {
            "ar": "مقياس ماير-سالوفي-كاروسو للذكاء الوجداني الإجرائي (MSCEIT)",
            "en": "Mayer-Salovey-Caruso Emotional Intelligence Test (MSCEIT)",
            "fr": "Test d'intelligence émotionnelle MSCEIT",
            "hi": "मायर-सालोवे भावनात्मक बुद्धिमत्ता परीक्षण (MSCEIT)",
            "de": "MSCEIT Emotional Intelligence Test"
        },
        "theory": {
            "ar": "النموذج الرباعي للقدرة الانفعالية والتنظيم الجسدي (Salovey, Mayer & Damasio)",
            "en": "Mayer-Salovey: Ability Model of Emotional Intelligence & Somatic Markers",
            "fr": "Modèle d'habileté émotionnelle et marqueurs somatiques",
            "hi": "भावनात्मक बुद्धिमत्ता और शारीरिक संवेदनाएं",
            "de": "Mayer-Salovey-Modell der emotionalen Intelligenz"
        },
        "construct": {
            "ar": "إدراك الإشارات الجسدية الحشوية وتنظيم استجابات الجهاز العصبي الذاتي",
            "en": "Interoceptive Somatic Awareness & Autonomic Nervous System Regulation",
            "fr": "Conscience intéroceptive et régulation autonome",
            "hi": "शारीरिक संवेदनाओं की समझ और नियंत्रण",
            "de": "Interozeption & Autonome Erregungsregulation"
        },
        "diagnosticTarget": {
            "ar": "تشخيص قدرة الشخص على التقاط الإنذارات الجسدية للمشاعر وتهدئة اللوزة الدماغية قبل فقدان السيطرة.",
            "en": "Assessing interoceptive capacity to decode visceral somatic markers before cognitive hijacking occurs.",
            "fr": "Mesure de la régulation corporelle du stress avant la perte de lucidité.",
            "hi": "क्रोध या तनाव के समय शारीरिक संकेतों को पहचानकर तुरंत शांत होने की क्षमता।",
            "de": "Diagnose der interozeptiven Kompetenz zur Vermeidung kognitiver Blockaden unter Stress."
        },
        "prompt": {
            "ar": "كيف يُعلمك جسدك باقتراب عاصفة القلق أو الغضب قبل أن يصيغها عقلك في كلمات، وما هي تقنيتك الجسدية المباشرة لإعادة ضبط جهازك العصبي؟",
            "en": "How does your somatic physiology signal approaching tempestuous anxiety or rage before cognition articulates it, and what bodily protocol restores nervous system homeostasis?",
            "fr": "Comment votre corps vous alerte-t-il de la montée de l'angoisse ou de la colère, et quelle pratique corporelle rétablit votre homéostasie ?",
            "hi": "तनाव आने पर आपका शरीर सबसे पहले क्या चेतावनी देता है, और आप खुद को शांत करने के लिए क्या शारीरिक उपाय करते हैं?",
            "de": "Wie signalisiert Ihr Körper aufkommende Wut oder Angst, und mit welchem somatischen Ritual stellen Sie Ihr Gleichgewicht wieder her?"
        },
        "defaultResponse": {
            "ar": "أشعر بانقباض فوري في الحجاب الحاجز وتصلب في الفك وتسارع في النبض. حين ألاحظ ذلك، أعلم أن اللوزة تستعد لتعطيل العقل الواعي؛ فأصمت فوراً، وأطبق الزفير الفسيولوجي المزدوج، وأثبت قدمي على الأرض حتى تهدأ دقات قلبي.",
            "en": "My diaphragm locks, masseters tighten, and pulse spikes. Recognizing pre-frontal cortex hijacking, I enact the double-inhalation physiological sigh, ground my feet into the floor, and allow autonomic deceleration before uttering a syllable.",
            "fr": "Mon diaphragme se serre et mes mâchoires se crispent. J'enclenche aussitôt le soupir physiologique et l'ancrage corporel pour désamorcer l'alerte cérébrale.",
            "hi": "मेरी सांसें तेज़ हो जाती हैं और जबड़ा खिंच जाता है। मैं तुरंत गहरी सांस लेता हूँ और पैरों को जमीन पर टिकाकर खुद को शांत करता हूँ।",
            "de": "Mein Zwerchfell verkrampft sich. Ich wende sofort den doppelten physiologischen Seufzer an und erde meine Füße, bis sich der Puls normalisiert."
        },
        "outcomeMetric": {
            "ar": "كفاءة الذكاء الحسي-الجسدي: متقدمة (MSCEIT Somatic Quotient: 93%)",
            "en": "Somatic Emotional Intelligence: Superior (93%)",
            "fr": "Intelligence émotionnelle somatique : Remarquable (93%)",
            "hi": "शारीरिक भावनात्मक बुद्धिमत्ता: उत्कृष्ट (93%)",
            "de": "Somatische Emotionsregulation: Exzellent (93%)"
        },
        "interpretation": {
            "ar": "تسجل استجابتك كفاءة عالية في 'الوعي الحشوي' (Interoceptive Competence)؛ قدرتك على قراءة الجسد تحميك من الانفجارات الانفعالية والأمراض النفسجسدية.",
            "en": "Your response reflects top-tier interoceptive calibration on the MSCEIT, utilizing somatic markers to preempt emotional dysregulation.",
            "fr": "Vous possédez une maîtrise somato-émotionnelle exemplaire qui vous prémunit contre les somatisations et les débordements impulsifs.",
            "hi": "आप अपने शारीरिक संकेतों को बहुत अच्छे से समझते हैं और समय रहते तनाव पर नियंत्रण पा लेते हैं।",
            "de": "Sie besitzen eine herausragende somatische Kompetenz, die emotionale Ausbrüche zuverlässig im Keim erstickt."
        },
        "advice": {
            "ar": "واظب على ممارسة التأريض الحسي اليومي؛ فالجهاز العصبي يتبرمج على الهدوء عبر التكرار وليس بمجرد التفكير النظري.",
            "en": "Train autonomic grounding daily; the parasympathetic brake is strengthened through somatic reps, not theoretical deliberation.",
            "fr": "Entraînez ce réflexe d'ancrage chaque jour : la sérénité s'inscrit dans la mémoire du corps.",
            "hi": "प्रतिदिन शांत रहने के शारीरिक अभ्यासों का दोहराव करें ताकि यह आपकी आदत बन सके।",
            "de": "Üben Sie das somatische Erden täglich; der Parasympathikus lernt durch körperliche Wiederholung, nicht durch Theorie."
        }
    },
    {
        "id": 17,
        "code": "DIAG-17",
        "instrument": {
            "ar": "مقياس الأنظمة الانفعالية الثلاثة ونظام التهدئة (CFT Scale - Gilbert)",
            "en": "Compassion-Focused Therapy Tripartite System Scale (CFT - Paul Gilbert)",
            "fr": "Échelle des trois systèmes de régulation émotionnelle (CFT)",
            "hi": "करुणा-केंद्रित तीन प्रणाली पैमाना (CFT)",
            "de": "CFT-Drei-Systeme-Regulationsskala (Gilbert)"
        },
        "theory": {
            "ar": "العلاج المرتكز على التعاطف والأنظمة العصبية الثلاثة (Paul Gilbert)",
            "en": "Paul Gilbert: Threat, Drive, and Soothing Affect Regulation Systems",
            "fr": "Systèmes de menace, de quête et d'apaisement de Paul Gilbert",
            "hi": "पॉल गिल्बर्ट: सुरक्षा और करुणा प्रणाली",
            "de": "Paul Gilbert: Bedrohungs-, Antriebs- und Beruhigungssystem"
        },
        "construct": {
            "ar": "تفعيل نظام التهدئة والأمان (Soothing System) لموازنة نظام التهديد ونظام الإنجاز",
            "en": "Activating the Soothing/Affiliation System against Threat & Drive Dominance",
            "fr": "Activation du système d'apaisement contre l'hyperactivation de la menace",
            "hi": "आंतरिक शांति प्रणाली को सक्रिय करना",
            "de": "Aktivierung des Beruhigungssystems gegen Übererregung"
        },
        "diagnosticTarget": {
            "ar": "تشخيص قدرة الفرد على استدعاء الأمان العصبي الداخلي وتسكين هرمونات التوتر دون الاعتماد على مسكنات خارجية.",
            "en": "Assessing capacity to recruit the oxytocinergic soothing system to quench hyperactive threat states.",
            "fr": "Mesure de la capacité à s'auto-apaiser sans dépendre d'expédients externes.",
            "hi": "तनाव के समय बिना किसी बाहरी सहारे के खुद को शांत करने की क्षमता का परीक्षण।",
            "de": "Diagnose der Fähigkeit zur inneren Beruhigung ohne externe Ersatzbefriedigungen."
        },
        "prompt": {
            "ar": "حين تجد نفسك واقعاً بين مطرقة التهديد الخارجي وسندان الرغبة المحمومة في الإنجاز؛ كيف توقف هذه الدوامة وتفعل 'نظام التهدئة والأمان الداخلي' برفق وحزم؟",
            "en": "When trapped between external threats and the manic drive for relentless achievement; how do you halt this vortex and deliberately recruit your soothing, affiliative nervous system?",
            "fr": "Pris en étau entre la pression de la menace et l'obsession de la performance, comment activez-vous délibérément votre système d'apaisement ?",
            "hi": "जब आप बाहरी दबावों और सफलता की अंधी दौड़ के बीच फंस जाते हैं, तो आप खुद को शांत और सुरक्षित कैसे महसूस कराते हैं?",
            "de": "Wie unterbrechen Sie die Zange aus äußerer Bedrohung und rastlosem Leistungsdruck, um Ihr inneres Beruhigungssystem zu aktivieren?"
        },
        "defaultResponse": {
            "ar": "أوقف عجلة الركض تماماً. أضع يدي برفق على موضع قلبي، وأغمض عيني، وأتنفس بنبرة هادئة مخاطباً نفسي: 'أنت في أمان الآن. لا خطر يهدد وجودك، والكرامة الإنسانية ليست سباقاً محموماً. تنفس واسترخِ، فالعالم لن ينهار إذا أخذت هدنة'.",
            "en": "I slam the brakes on compulsive drive. Placing a gentle hand over my heart, I summon internal affiliation: 'You are safe right now. Survival is not endangered; human dignity is not a manic marathon. Breathe; the universe will not collapse if you pause.'",
            "fr": "Je stoppe la course folle. Une main sur le cœur, je me répète : 'Tu es en sécurité. Ta valeur ne dépend pas de cette course effrénée. Respire.'",
            "hi": "मैं भागदौड़ को रोककर सीने पर हाथ रखता हूँ और खुद से कहता हूँ: 'तुम सुरक्षित हो। जीवन कोई अंधी दौड़ नहीं है। थोड़ा विश्राम करो।'",
            "de": "Ich halte inne, lege die Hand aufs Herz und spreche mir Güte zu: 'Du bist sicher. Dein Wert ist kein Wettlauf. Atme durch; die Welt steht nicht still, wenn du pausierst.'"
        },
        "outcomeMetric": {
            "ar": "مؤشر تنشيط نظام التهدئة: متوازن جداً (Soothing Activation: 92%)",
            "en": "Soothing System Metric: Balanced & Robust (92%)",
            "fr": "Système d'apaisement : Équilibré et puissant (92%)",
            "hi": "शांत प्रणाली सूचकांक: अत्यधिक संतुलित (92%)",
            "de": "Beruhigungssystem-Aktivierung: Hochgradig stabil (92%)"
        },
        "interpretation": {
            "ar": "تتقن استدعاء الهرمونات العصبية للأمان (Oxytocin / Endorphin) في وجه الأدرينالين؛ هذا التوازن هو صمام الأمان الذي يحميك من الإنهاك القلبي والعصبي.",
            "en": "You demonstrate advanced clinical capacity to recruit affiliative neurocircuitry, balancing hyper-adrenergic drive states with endogenous oxytocinergic soothing.",
            "fr": "Vous activez avec brio votre système neurobiologique d'apaisement, neutralisant l'usure prématurée liée au stress chronique.",
            "hi": "यह दृष्टिकोण अत्यधिक तनाव और बेचैनी से मस्तिष्क को शांत रखने की उच्च क्षमता दिखाता है।",
            "de": "Sie beherrschen die Aktivierung des Beruhigungssystems, was Ihr Nervensystem zuverlässig vor chronischer Erschöpfung schützt."
        },
        "advice": {
            "ar": "اجعل جلسة 'التهدئة بالرحمة' (Compassionate Mind Training) ممارسة يومية ثابتة لعشر دقائق في بداية صباحك.",
            "en": "Embed a 10-minute Compassionate Mind Training (CMT) protocol into your morning dawn ritual.",
            "fr": "Pratiquez 10 minutes d'entraînement à l'esprit compatissant chaque matin pour ancrer la paix intérieure.",
            "hi": "सुबह के समय 10 मिनट के लिए आत्म-शांति और ध्यान का अभ्यास करें।",
            "de": "Integrieren Sie täglich 10 Minuten mitgefühlsfokussiertes Training am Morgen für einen stabilen Ruhepuls."
        }
    },
    {
        "id": 18,
        "code": "DIAG-18",
        "instrument": {
            "ar": "مقياس حالة التدفق الذهني والتجربة المثلى (Flow State Scale - FSS)",
            "en": "Flow State Scale (FSS - Jackson & Csikszentmihalyi)",
            "fr": "Échelle de l'état de flow (FSS - Jackson)",
            "hi": "प्रवाह स्थिति पैमाना (FSS)",
            "de": "Flow State Scale (FSS)"
        },
        "theory": {
            "ar": "سيكولوجية التدفق والذات الأوتوتيليكية (Mihaly Csikszentmihalyi)",
            "en": "Csikszentmihalyi: Optimal Experience & The Autotelic Self",
            "fr": "Mihaly Csikszentmihalyi : Psychologie de l'expérience optimale et flux",
            "hi": "मिहाली: प्रवाह और रचनात्मक आनंद",
            "de": "Mihaly Csikszentmihalyi: Flow & Das autotelische Selbst"
        },
        "construct": {
            "ar": "انصهار الوعي بالفعل، توازن التحدي والمهارة، وذوبان الأنا المشوشة",
            "en": "Action-Awareness Merging, Challenge-Skill Balance & Ego Dissolution",
            "fr": "Fusion action-conscience et équilibre défi-compétence",
            "hi": "कार्य में पूर्ण तल्लीनता और अहंकार का लोप",
            "de": "Verschmelzen von Handlung und Bewusstsein"
        },
        "diagnosticTarget": {
            "ar": "تشخيص قدرة الفرد على الولوج في حالات التركيز المعرفي العميق وتجاوز التشتت الرقمي الحديث.",
            "en": "Evaluating autotelic depth, immersion capability, and resilience against chronic digital distraction.",
            "fr": "Mesure de la capacité d'immersion profonde et de résistance aux distractions modernes.",
            "hi": "गहन एकाग्रता प्राप्त करने और डिजिटल भटकाव से बचने की क्षमता का आकलन।",
            "de": "Diagnose der Fähigkeit zu tiefer kognitiver Versenkung frei von Ablenkungen."
        },
        "prompt": {
            "ar": "ما هي البيئة والشروط الدقيقة التي تمكنك من الدخول في حالة 'التدفق الذهني الكامل'؛ حيث يذوب قلق الوقت، وتتلاشى الهواجس الذاتية، ويصبح العمل متعة نقية في ذاته؟",
            "en": "What precise environmental and psychological parameters enable you to unlock total 'Flow'—where temporal dread dissolves, ego chatter evaporates, and production becomes pure autotelic bliss?",
            "fr": "Quelles conditions vous permettent d'entrer en état de flow absolu, où le temps disparaît et l'action devient joie pure ?",
            "hi": "वे कौन सी परिस्थितियाँ हैं जिनमें आप समय को भूलकर पूरी तरह किसी कार्य में तल्लीन हो जाते हैं?",
            "de": "Unter welchen Bedingungen erreichen Sie den vollkommenen Flow-Zustand, in dem Raum, Zeit und Sorgen restlos vergehen?"
        },
        "defaultResponse": {
            "ar": "أحتاج إلى هدف محدد ومعقد يتحدى أقصى قدراتي، مع عزل تام عن المقاطعات الرقمية. عندما أبدأ بالبحث أو الكتابة المعمقة، يختفي العالم وتتلاشى هواجس الأنا؛ يصبح الفعل هو الغاية وهو المكافأة، وأخرج بعد ساعات بطاقة متجددة كأنني ولدت من جديد.",
            "en": "I require an audacious heuristic puzzle stretching my highest faculties, paired with ruthless digital blackout. As deep synthesis commences, ego noise ceases; the act becomes its own transcendent reward, leaving me energized rather than drained.",
            "fr": "Il me faut un défi ambitieux à la hauteur de mes talents et un silence numérique total. L'action devient sa propre récompense et me régénère profondément.",
            "hi": "मुझे गहरी चुनौती और डिजिटल शांति चाहिए। जब मैं किसी गूढ़ समस्या पर काम करता हूँ, तो काम ही मेरा सबसे बड़ा आनंद बन जाता है।",
            "de": "Ich brauche eine anspruchsvolle Aufgabe an meiner Leistungsgrenze und absolute digitale Stille. Die Handlung wird zum reinsten Selbstzweck."
        },
        "outcomeMetric": {
            "ar": "مؤشر القابلية للتدفق: استثنائي (Autotelic Propensity: 96%)",
            "en": "Autotelic Flow Metric: Exceptional (96%)",
            "fr": "Propension au flow : Exceptionnelle (96%)",
            "hi": "प्रवाह प्रवृत्ति सूचकांक: असाधारण (96%)",
            "de": "Flow-Fähigkeit: Herausragend (96%)"
        },
        "interpretation": {
            "ar": "تسجل استجابتك أعلى درجات 'الذات الأوتوتيليكية' (Autotelic Personality)؛ قدرتك على حماية الانتباه العميق في عصر التشتت هي رأس مالك المعرفي والإبداعي الأثمن.",
            "en": "Your narrative maps to a classic 'Autotelic Personality' on the FSS, exhibiting rare mastery in cultivating deep cognitive flow states amid modern attentional fragmentation.",
            "fr": "Vous possédez une personnalité autotélique de haut vol, capable d'une concentration rare dans un monde saturé de stimuli.",
            "hi": "यह दृष्टिकोण डिजिटल युग में भी गहन मानसिक एकाग्रता और रचनात्मक आनंद पाने की असाधारण क्षमता दिखाता है।",
            "de": "Sie besitzen eine autotelische Persönlichkeitsstruktur; die Fähigkeit zu tiefer Konzentration ist Ihre wertvollste Ressource."
        },
        "advice": {
            "ar": "احجز في تقويمك 'كتل عمل عميق' (Deep Work Blocks) غير قابلة للتفاوض، واعتبرها مواعيد مقدسة مع عبقريتك الإبداعية.",
            "en": "Block four-hour inviolable 'Deep Work' sanctuaries in your weekly calendar; guard them as sacred appointments with your highest genius.",
            "fr": "Bloquez des plages de travail profond inviolables chaque semaine pour nourrir votre génie créatif.",
            "hi": "हर सप्ताह बिना किसी रुकावट के गहन कार्य के लिए कुछ घंटे निश्चित रूप से सुरक्षित रखें।",
            "de": "Schützen Sie feste mehrstündige Tiefenarbeits-Blöcke im Kalender als unantastbare Termine für geistige Spitzenleistung."
        }
    },
    {
        "id": 19,
        "code": "DIAG-19",
        "instrument": {
            "ar": "مقياس النزاهة والتحصين ضد التبرير الأخلاقي (MDS - Bandura)",
            "en": "Mechanisms of Moral Disengagement Scale (MDS - Albert Bandura)",
            "fr": "Échelle de désengagement moral (Bandura)",
            "hi": "नैतिक अलगाव पैमाना (MDS)",
            "de": "Skala moralischer Entkopplung (MDS - Bandura)"
        },
        "theory": {
            "ar": "نظرية التبرير الأخلاقي والتنافر القيمي (Albert Bandura & Leon Festinger)",
            "en": "Bandura: Moral Disengagement & Festinger's Cognitive Dissonance",
            "fr": "Désengagement moral de Bandura et dissonance cognitive",
            "hi": "बंडूरा: नैतिक बहानेबाजी का सिद्धांत",
            "de": "Bandura & Festinger: Moralisches Entkoppeln & Dissonanz"
        },
        "construct": {
            "ar": "المناعة ضد التبرير الذاتي والتمسك بالنزاهة عند تضارب المصالح",
            "en": "Immunity against Moral Rationalization & Preserving Absolute Integrity",
            "fr": "Résistance aux rationalisations éthiques et intégrité absolue",
            "hi": "नैतिक समझौतों से इनकार और पूर्ण ईमानदारी",
            "de": "Widerstand gegen moralische Rechtfertigungsmuster"
        },
        "diagnosticTarget": {
            "ar": "تشخيص مناعة الشخص ضد الحيل النفسية للتبرير (مثل: إلقاء اللوم على الضحية، التبرير بالضرورة، أو المقارنة التخفيفية).",
            "en": "Assessing vulnerability to cognitive self-deception and rationalization when opportunism tempts unethical compromises.",
            "fr": "Mesure de la lucidité face aux pièges de la rationalisation morale frauduleuse.",
            "hi": "गलत काम को सही ठहराने वाले बहानों से बचने की क्षमता की जांच।",
            "de": "Diagnose der Immunität gegen kognitive Schutzbehauptungen bei moralischen Verfehlungen."
        },
        "prompt": {
            "ar": "عندما تتاح لك فرصة لتحقيق منفعة شخصية هائلة عبر سلوك يبدو 'مقبولاً عرفياً' لكنه ينطوي على تدليس خفي يضر بغيرك؛ ما هو الصمام العقلي الذي يمنعك من تبرير الفعل لنفسك؟",
            "en": "When presented with a lucrative opportunity through a socially normalized practice that nonetheless conceals subtle deception harming vulnerable stakeholders; what cognitive circuit refuses cheap self-rationalization?",
            "fr": "Face à une opportunité très lucrative mais reposant sur une tromperie subtile acceptée par la majorité, quel frein moral vous empêche de vous compromettre ?",
            "hi": "जब किसी ऐसे काम से भारी लाभ हो रहा हो जिसे समाज में सामान्य माना जाता है पर वह वास्तव में गलत है, तो आप खुद को उससे कैसे रोकते हैं?",
            "de": "Wenn sich ein großer Vorteil durch eine gesellschaftlich tolerierte, aber unredliche Praxis bietet; welcher innere Riegel verwehrt Ihnen die faule Ausrede?"
        },
        "defaultResponse": {
            "ar": "الصمام هو إيماني الصارم بأن انتشار الخطأ بين الناس لا يجعله صواباً. أرفض حيل العقل التبريرية مثل 'الجميع يفعل ذلك' أو 'أنا لم أخالف القانون حرفياً'. الميزان عندي هو أثر فعلي على كرامة الآخرين، والخسارة المادية أشرف ألف مرة من تدنيس الروح بالخداع المقنع.",
            "en": "The circuit is my axiom that widespread moral compromise does not sanctify wrongdoing. I reject the deceitful mantras: 'everyone does it' or 'it is technically legal.' My metric is the actual impact on human trust; poverty with clean hands is infinitely richer than wealth forged in veiled deceit.",
            "fr": "Mon principe est simple : ce qui est mal reste mal, même si tout le monde le fait. Je refuse l'argument du 'légalement défendable' et choisis la pureté de conscience.",
            "hi": "मेरी सोच स्पष्ट है: अगर सब लोग गलत कर रहे हैं तो वह सही नहीं हो जाता। मैं अपने लाभ के लिए किसी को अंधेरे में रखने से साफ इनकार करता हूँ।",
            "de": "Mein Schutz ist der Grundsatz: Unrecht wird nicht zu Recht, nur weil alle es tun. Ein sauberer Charakter wiegt schwerer als jeder trügerische Gewinn."
        },
        "outcomeMetric": {
            "ar": "مؤشر النزاهة الأخلاقية: غير قابل للتفاوض (Integrity Index: 98%)",
            "en": "Moral Incorruptibility Metric: Absolute (98%)",
            "fr": "Incorruptibilité morale : Absolue (98%)",
            "hi": "नैतिक निष्ठा सूचकांक: अटूट (98%)",
            "de": "Moralische Integrität: Unbestechlich (98%)"
        },
        "interpretation": {
            "ar": "تسجل استجابتك مناعة استثنائية ضد آليات 'التبرير الأخلاقي' (Moral Disengagement Mechanisms) وفق باندورا؛ هذا الاتساق هو سر هيبتك وسلامك الداخلي الراسخ.",
            "en": "Your response reveals zero susceptibility to Bandura's moral disengagement mechanisms, exhibiting uncompromising axiological coherence.",
            "fr": "Vous déjouez avec éclat les mécanismes de désengagement éthique, incarnant une droiture morale rare.",
            "hi": "यह दृष्टिकोण बंडूरा के सिद्धांतों के अनुसार नैतिक बहानेबाजी से पूर्ण मुक्ति और अडिग ईमानदारी को दर्शाता है।",
            "de": "Sie zeigen vollkommene Immunität gegen moralische Entkopplung nach Bandura; Ihr Gewissen bleibt glasklar."
        },
        "advice": {
            "ar": "حافظ على هذا التدقيق الصارم في بيئات العمل المعاصرة؛ فالنزاهة ليست مجرد اختيار أخلاقي، بل هي أثمن ميزة تنافسية على المدى الطويل.",
            "en": "Uphold this uncompromising filter in high-velocity commerce; radical integrity is not merely a moral choice, but the ultimate long-term strategic advantage.",
            "fr": "Gardez cette rigueur éthique : l'intégrité sans faille est le plus précieux des capitaux à long terme.",
            "hi": "व्यावसायिक जीवन में भी इस ईमानदारी को बनाए रखें; लंबी दौड़ में यही सबसे बड़ी शक्ति बनती है।",
            "de": "Bewahren Sie diesen strengen Maßstab im Geschäftsleben; unbestechliche Integrität ist der dauerhafteste Wettbewerbsvorteil."
        }
    },
    {
        "id": 20,
        "code": "DIAG-20",
        "instrument": {
            "ar": "استبيان هورني-كوليدج الثلاثي الأبعاد للدفاعات العصابية (HCTI)",
            "en": "Horney-Coolidge Tridimensional Inventory (HCTI)",
            "fr": "Inventaire tridimensionnel de Horney-Coolidge (HCTI)",
            "hi": "हॉर्नी रक्षात्मक प्रवृत्तियाँ पैमाना (HCTI)",
            "de": "Horney-Coolidge Tridimensional Inventory (HCTI)"
        },
        "theory": {
            "ar": "التحليل النفسي الاجتماعي للنزاعات الباطنية (Karen Horney)",
            "en": "Karen Horney: Psychoanalytic Social Theory & Neurotic Trends",
            "fr": "Karen Horney : Théorie psychanalytique des conflits intérieurs",
            "hi": "करेन हॉर्नी: आंतरिक मानसिक संघर्ष",
            "de": "Karen Horney: Psychoanalytische Theorie der Neurosen"
        },
        "construct": {
            "ar": "تجاوز الحلول العصابية التلقائية (الامتثال، العدوان، الانفصال) نحو الحزم الواعي",
            "en": "Transcending Compliance, Aggression & Detachment into Grounded Assertiveness",
            "fr": "Dépassement de la soumission, de l'agressivité et du repli vers l'affirmation saine",
            "hi": "आक्रामकता या पलायन से ऊपर उठकर शांत दृढ़ता",
            "de": "Überwindung neurotischer Schutzhaltungen zugunsten souveräner Klarheit"
        },
        "diagnosticTarget": {
            "ar": "تشخيص رد الفعل التلقائي عند مواجهة بيئة اجتماعية مهددة، وقياس القدرة على التعبير الحازم دون قناع عصابي.",
            "en": "Diagnosing baseline stress reactivity among Horney's tripartite trends (Moving Toward, Against, or Away from people).",
            "fr": "Mesure de la réaction sous stress entre soumission, domination ou détachement défensif.",
            "hi": "तनावपूर्ण माहौल में व्यक्ति के सहज रक्षात्मक स्वभाव का सटीक परीक्षण।",
            "de": "Diagnose des Konfliktstils nach Horney: Unterwerfung, Aggression oder Distanzierung."
        },
        "prompt": {
            "ar": "عندما تفرض عليك بيئة عمل مشحونة بالصراعات والتنمر؛ هل تلاحظ في نفسك نزوعاً تلقائياً لمسايرة الجميع طمعاً في الأمان، أم للهجوم لإثبات القوة، أم للانعزال التام؟ وكيف تتجاوز ذلك إلى وضع حدود حازمة وهادئة؟",
            "en": "When subjected to a high-conflict or toxic professional ecosystem, do you reflexively resort to appeasement (Toward), aggressive domination (Against), or detached aloofness (Away)? How do you transcend this into sovereign assertiveness?",
            "fr": "Dans un climat hostile ou toxique, votre réflexe est-il de vous soumettre pour acheter la paix, d'attaquer pour dominer ou de fuir dans l'indifférence ? Comment trouvez-vous l'affirmation juste ?",
            "hi": "किसी जहरीले या तनावपूर्ण माहौल में क्या आप सबको खुश करने में लग जाते हैं, आक्रामक हो जाते हैं या पूरी तरह अलग हो जाते हैं? आप शांत दृढ़ता कैसे बनाए रखते हैं?",
            "de": "Neigen Sie in toxischen Umfeldern zu beschwichtigender Unterwerfung, Gegenangriff oder kühler Isolation? Wie finden Sie zu ruhiger, unmissverständlicher Grenzziehung?"
        },
        "defaultResponse": {
            "ar": "كان ميلي القديم هو الانعزال البارد خلف أسوار التجاهل. أدركت مع الخبرة أن الصمت يفسر ضعفاً والهجوم يغذي النار. اليوم أطبق الحزم الهادئ: أواجه التجاوزات فوراً بجمل قصيرة حاسمة وخالية من الانفعال، أضع حدوداً مهنية واضحة، وأرفض لعب دور الضحية أو دور الجلاد.",
            "en": "My archaic retreat was cold detachment behind impenetrable walls. Maturing, I discovered detachment invites encroachment while aggression inflames toxicity. I now embody calm assertiveness: confronting transgressions instantly with unyielding, non-reactive brevity, refusing both victim and aggressor roles.",
            "fr": "J'avais tendance à m'isoler dans le silence. J'ai compris que la fuite encourage les abus et que l'agressivité envenime tout. Je pose désormais des limites fermes, calmes et immédiates sans aucune agressivité.",
            "hi": "पहले मैं चुप्पी साध लेता था। अब मैं समझता हूँ कि बिना गुस्सा किए शांत और दृढ़ आवाज़ में अपनी सीमाएं स्पष्ट करना ही सबसे अच्छा बचाव है।",
            "de": "Früher zog ich mich in kühle Distanz zurück. Heute weiß ich: Schweigen lädt zu Übergriffen ein. Ich setze sofort sachliche, unmissverständliche Grenzen ohne Aggression."
        },
        "outcomeMetric": {
            "ar": "مؤشر الحزم الواعي: متوازن ومتحرر من الدفاعات (Assertiveness Index: 92%)",
            "en": "Integrated Assertiveness Metric: Superior (92%)",
            "fr": "Affirmation de soi mature : Remarquable (92%)",
            "hi": "शांत दृढ़ता सूचकांक: अत्यधिक संतुलित (92%)",
            "de": "Souveräne Selbstbehauptung: Exzellent (92%)"
        },
        "interpretation": {
            "ar": "تُظهر نضجاً سريرياً في تفكيك 'الاتجاهات العصابية الثلاثة' لهورني؛ تحولك من الانسحاب الدفاعي إلى 'الحزم الهادئ' يعكس قوة أناك وسلامة حدودك الشخصية.",
            "en": "You demonstrate clinical liberation from Horney's neurotic triad, replacing regressive defensive trends with balanced, sovereign interpersonal assertiveness.",
            "fr": "Vous transcendez avec brio la triade névrotique de Horney, incarnant une affirmation sereine qui protège votre dignité sans combat inutile.",
            "hi": "यह दृष्टिकोण हॉर्नी के सिद्धांतों के अनुसार रक्षात्मक आदतों से मुक्त होकर शांत आत्मविश्वास के साथ जीने की क्षमता दिखाता है।",
            "de": "Sie haben die neurotische Triade nach Horney überwunden und begegnen Konflikten mit gelassener, unantastbarer Klarheit."
        },
        "advice": {
            "ar": "درب جسدك على 'نبرة الصوت المستقرة' (The Grounded Neutral Tone)؛ فالكلمات الحازمة تفقد مفعولها إذا خالطها رجفان الغضب أو التردد.",
            "en": "Calibrate your vocal delivery to the 'grounded neutral tone': unshakeable boundaries lose authority if contaminated by tremors of rage or hesitation.",
            "fr": "Entraînez votre voix à garder un ton neutre et posé : la fermeté gagne en autorité lorsqu'elle est dépourvue d'émotivité fébrile.",
            "hi": "अपनी आवाज़ को हमेशा शांत और स्थिर रखें; बिना गुस्से के कही गई बात सबसे ज्यादा असरदार होती है।",
            "de": "Achten Sie auf einen ruhigen, festen Tonfall; wahre Standhaftigkeit überzeugt durch Gelassenheit, nicht durch Lautstärke."
        }
    },
    {
        "id": 21,
        "code": "DIAG-21",
        "instrument": {
            "ar": "مقياس جوليان روتر لمركز الضبط والسيادة على المصير (Rotter I-E)",
            "en": "Rotter's Internal-External Locus of Control Scale (I-E)",
            "fr": "Échelle de contrôle interne-externe de Rotter",
            "hi": "रोटर नियंत्रण केंद्र पैमाना (I-E)",
            "de": "Rotter-Skala zur Kontrollüberzeugung (I-E)"
        },
        "theory": {
            "ar": "نظرية التعلم الاجتماعي والفاعلية الذاتية (Julian Rotter)",
            "en": "Julian Rotter: Social Learning Theory & Locus of Control",
            "fr": "Théorie de l'apprentissage social de Rotter",
            "hi": "जूलियन रोटर: सामाजिक शिक्षण सिद्धांत",
            "de": "Julian Rotter: Soziales Lernen & Kontrollüberzeugung"
        },
        "construct": {
            "ar": "مركز الضبط الداخلي الفاعل والسيادة على القرارات مع الاعتراف بالواقع",
            "en": "Internal Locus of Control & Proactive Agency vs. Fatalism",
            "fr": "Contrôle interne et souveraineté d'action face au fatalisme",
            "hi": "आंतरिक नियंत्रण केंद्र और जिम्मेदारी",
            "de": "Internale Kontrollüberzeugung & Schicksalsgestaltung"
        },
        "diagnosticTarget": {
            "ar": "قياس عزو الفرد لنجاحاته وإخفاقاته (هل يرى نفسه قائداً لمساره أم مجرد ريشة في مهب الظروف الخارجية).",
            "en": "Assessing causal attribution patterns: sovereign agency versus externalizing blame and passive victimhood.",
            "fr": "Mesure de l'attribution causale des réussites et échecs personnels.",
            "hi": "अपनी सफलता और विफलता की जिम्मेदारी खुद लेने की प्रवृत्ति का मूल्यांकन।",
            "de": "Diagnose der Ursachenzuschreibung von Lebenserfolgen: Selbstbestimmung vs. Fatalismus."
        },
        "prompt": {
            "ar": "عندما تقع كارثة أو خسارة كبرى في مسارك؛ ما هو أول ما تسائله: هل تبحث في اختياراتك وقراراتك لتتعلم منها، أم تعلق الأسباب على الحظ وسوء نية الآخرين والظروف القاهرة؟",
            "en": "When a major setback blindsides your path, what is your initial inquiry: do you interrogate your own judgments to extract sovereign lessons, or do you externalize causation to fate, bad luck, or institutional malice?",
            "fr": "Face à un lourd échec, quelle est votre première réaction : examinez-vous vos choix pour en tirer les leçons ou blâmez-vous le destin et autrui ?",
            "hi": "किसी बड़ी विफलता पर आप सबसे पहले क्या सोचते हैं: क्या अपनी गलतियों से सीखते हैं या किस्मत और दूसरों को दोष देते हैं?",
            "de": "Was ist Ihre erste Frage nach einem schweren Rückschlag: Prüfen Sie Ihre eigenen Entscheidungen oder schieben Sie die Schuld auf Schicksal und Umstände?"
        },
        "defaultResponse": {
            "ar": "أبدأ فوراً بمساءلة ذاتي: أين أخطأت؟ ما المؤشرات التي تجاهلتها؟ كيف سمحت بحدوث ذلك؟ قد تكون الظروف قاسية، لكن تعليق شماعة الفشل عليها هو استسلام مخزٍ يلغي فاعليتي. أتحمل مسؤوليتي كاملة، لأن من يملك قرار الخطأ هو وحده من يملك مفتاح التصحيح.",
            "en": "I ruthlessly audit my own agency: Where did my discernment lapse? What early warnings did I dismiss? External headwinds may be fierce, but externalizing blame is psychological suicide that forfeits my power. I own my errors fully, for only the owner of the blunder holds the keys to triumph.",
            "fr": "J'interroge immédiatement mes choix : qu'ai-je manqué ? Céder au blâme extérieur revient à renoncer à mon pouvoir d'agir. J'assume l'entière responsabilité de mon parcours.",
            "hi": "मैं सबसे पहले अपनी गलतियों का विश्लेषण करता हूँ। दूसरों पर दोष मढ़ना अपनी शक्ति को खो देना है। जो अपनी गलतियों को स्वीकारता है, वही उन्हें सुधार सकता है।",
            "de": "Ich beginne bei mir: Wo lag mein Urteilsfehler? Den Umständen die Schuld zu geben, raubt mir die Macht zur Veränderung. Ich übernehme die volle Verantwortung."
        },
        "outcomeMetric": {
            "ar": "مركز الضبط: داخلي سيادي بامتياز (Internal Locus: 95%)",
            "en": "Locus of Control Metric: Sovereign Internal (95%)",
            "fr": "Lieu de contrôle : Interne et souverain (95%)",
            "hi": "आंतरिक नियंत्रण सूचकांक: अत्यधिक मजबूत (95%)",
            "de": "Kontrollüberzeugung: Vollständig internal (95%)"
        },
        "interpretation": {
            "ar": "تسجل استجابتك أعلى مستويات 'مركز الضبط الداخلي' (Internal Locus of Control)؛ هذا الموقف يمنحك مناعة ضد العجز المكتسب ويجعلك سيد قراراتك ومصيرك.",
            "en": "Your narrative exemplifies the optimal internal locus profile on Rotter's scale, conferring absolute agency and resilience against helplessness.",
            "fr": "Vous possédez un contrôle interne remarquable, moteur d'une résilience et d'une souveraineté d'action exceptionnelles.",
            "hi": "यह दृष्टिकोण अपनी नियति का खुद निर्माता होने के भाव को दर्शाता है, जो सफलता की पहली सीढ़ी है।",
            "de": "Sie weisen eine ausgeprägt internale Kontrollüberzeugung auf, die Sie vor Opferhaltungen schützt und höchste Handlungskraft sichert."
        },
        "advice": {
            "ar": "وازن بين المسؤولية وبين التقبل؛ تحمل مسؤولية استجابتك وسلوكك، ولكن لا تجلد ذاتك على تقلبات الأقدار الخارجة عن إرادتك البشرية.",
            "en": "Balance sovereign responsibility with Stoic acceptance: own your actions completely, while making peace with macroscopic forces beyond human control.",
            "fr": "Distinguez responsabilité d'action et fatalité extérieure : agissez avec force sans vous torturer sur ce qui échappe à votre pouvoir.",
            "hi": "अपने निर्णयों की जिम्मेदारी लें, लेकिन जिन चीजों पर आपका वश नहीं है उन पर व्यर्थ चिंता न करें।",
            "de": "Trennen Sie scharf zwischen Ihren Handlungen und unabwendbaren Ereignissen; tragen Sie Verantwortung ohne unnötige Selbstzerfleischung."
        }
    },
    {
        "id": 22,
        "code": "DIAG-22",
        "instrument": {
            "ar": "استبيان القبول والعمل للمرونة النفسية وفك الاندماج (AAQ-2)",
            "en": "Acceptance and Action Questionnaire-II (AAQ-2 - Bond & Hayes)",
            "fr": "Questionnaire d'acceptation et d'action (AAQ-2)",
            "hi": "स्वीकृति और कार्य प्रश्नावली (AAQ-2)",
            "de": "Acceptance and Action Questionnaire-II (AAQ-2)"
        },
        "theory": {
            "ar": "العلاج بالقبول والالتزام وفك الاندماج المعرفي (Steven C. Hayes - ACT)",
            "en": "Steven Hayes: Acceptance and Commitment Therapy (Cognitive Defusion & Values)",
            "fr": "Thérapie d'acceptation et d'engagement de Steven Hayes (ACT)",
            "hi": "स्वीकृति और प्रतिबद्धता चिकित्सा (ACT)",
            "de": "Steven Hayes: Akzeptanz- und Commitment-Therapie (ACT)"
        },
        "construct": {
            "ar": "المرونة النفسية (Psychological Flexibility) وفك الاندماج مع الأفكار المؤلمة",
            "en": "Psychological Flexibility & Cognitive Defusion vs. Experiential Avoidance",
            "fr": "Flexibilité psychologique et défusion cognitive",
            "hi": "मानसिक लचीलापन और विचारों से पृथक्करण",
            "de": "Psychologische Flexibilität & Kognitive Defusion"
        },
        "diagnosticTarget": {
            "ar": "قياس قدرة الفرد على ملاحقة أهدافه وقيمه الكبرى حتى مع وجود الألم النفسي والشكوك العقلية دون محاولة قمعها.",
            "en": "Measuring psychological flexibility and testing whether core valued actions are halted by transient anxious thoughts.",
            "fr": "Mesure de la capacité à agir selon ses valeurs malgré la présence de pensées douloureuses.",
            "hi": "नकारात्मक विचारों के बावजूद अपने मूल्यों पर चलते रहने की क्षमता का परीक्षण।",
            "de": "Diagnose der Fähigkeit, werteorientiert zu handeln trotz innerer Zweifel und Ängste."
        },
        "prompt": {
            "ar": "عندما تهاجمك أفكار الشك الذاتي وتتكدس في صدرك مشاعر القلق من المستقبل؛ كيف تفك ارتباطك بهذه الأفكار وتمضي في مسارك الموجه بقيمك دون أن تجعل عقلك يعطلك؟",
            "en": "When waves of self-doubt and future anxiety assault your mind; how do you practice cognitive defusion to decouple from these mental phantoms and pursue valued action regardless?",
            "fr": "Lorsque le doute et l'anxiété vous submergent, comment pratiquez-vous la défusion cognitive pour continuer à agir selon vos valeurs sans vous laisser paralyser ?",
            "hi": "जब मन में शंकाएं और भविष्य की चिंताएं घिरने लगती हैं, तो आप उन विचारों को खुद पर हावी होने से रोककर अपने कर्म पथ पर कैसे आगे बढ़ते हैं?",
            "de": "Wenn Selbstzweifel und Zukunftsängste aufsteigen; wie entkoppeln Sie sich von diesen Gedanken, um unbeirrt nach Ihren Werten zu handeln?"
        },
        "defaultResponse": {
            "ar": "أتعامل مع الأفكار كركاب مشاغبين في حافلة وأنا سائقها. أقول لعقلي: 'أسمع صوت قلقك وشكك، وأعلم أنك تحاول حمايتي، لكنك لن تقود الحافلة بدلاً مني'. لا أحارب الأفكار ولا أصدقها كحقائق، بل أفسح لها مكاناً في الخلف وأواصل توجيه حياتي نحو ما يستحق.",
            "en": "I treat anxious thoughts as rowdy passengers on a bus where I am the driver. I acknowledge my mind: 'I hear your dread and know you want to protect me, but you do not hold the steering wheel.' I neither suppress nor obey them; I carry them in the passenger seat and drive toward my values.",
            "fr": "Je traite mes doutes comme des passagers bruyants dans mon bus. Je les écoute sans leur confier le volant, poursuivant fermement ma route vers mes valeurs.",
            "hi": "मैं अपने विचारों को केवल रास्ते के मुसाफिर की तरह देखता हूँ। मैं उनके बहकावे में आए बिना अपने कर्म पर अडिग रहता हूँ।",
            "de": "Ich betrachte beunruhigende Gedanken wie unruhige Fahrgäste im Bus: Ich nehme sie wahr, überlasse ihnen aber niemals das Steuer meines Lebens."
        },
        "outcomeMetric": {
            "ar": "مؤشر المرونة النفسية: متقدم جداً (AAQ-2 Flexibility: 94%)",
            "en": "Psychological Flexibility Metric: Superior (94%)",
            "fr": "Flexibilité psychologique : Élevée (94%)",
            "hi": "मानसिक लचीलापन सूचकांक: उत्कृष्ट (94%)",
            "de": "Psychologische Flexibilität: Überragend (94%)"
        },
        "interpretation": {
            "ar": "تسجل استجابتك قمة المرونة النفسية وفق نموذج ACT؛ قدرتك على فك الاندماج المعرفي (Defusion) تمكنك من العمل والإنجاز وسط العواصف الذهنية.",
            "en": "Your narrative demonstrates textbook mastery of cognitive defusion on the AAQ-2, decoupling internal cognitive storms from behavioral execution.",
            "fr": "Vous maîtrisez parfaitement la défusion cognitive, poursuivant vos engagements vitaux au-delà des turbulences mentales.",
            "hi": "यह दृष्टिकोण एसीटी मॉडल के अनुसार विचारों के भंवर से अप्रभावित रहकर कार्य करने की सर्वोच्च क्षमता दिखाता है।",
            "de": "Ihre Haltung spiegelt vollkommene kognitive Defusion wider: Gedanken verlieren die Macht, Ihr werteorientiertes Handeln zu lähmen."
        },
        "advice": {
            "ar": "طبق تمرين 'تسمية القصة' (Name the Story)؛ حين يهاجمك الشك قل لنفسك: 'ها هي قصة الفشل القديمة تكرر نفسها'، ثم ابتسم وواصل عملك.",
            "en": "Use the 'Naming the Story' intervention: when self-doubt surges, label it playfully: 'Aha, the old failure soundtrack is playing,' smile, and proceed.",
            "fr": "Nommez l'histoire que votre esprit vous raconte pour lui ôter son pouvoir d'intimidation.",
            "hi": "जब भी मन में नकारात्मक विचार आएं, उन्हें केवल 'एक पुरानी कहानी' मानकर मुस्कुराएं और अपना काम जारी रखें।",
            "de": "Geben Sie wiederkehrenden Zweifeln einen Namen ('Da ist wieder die alte Versagens-Geschichte') und setzen Sie Ihr Tun gelassen fort."
        }
    },
    {
        "id": 23,
        "code": "DIAG-23",
        "instrument": {
            "ar": "مقياس تماسك الذات والتقدير الصحي (PNI - Pathological vs. Healthy Narcissism)",
            "en": "Pathological and Healthy Narcissism Inventory (PNI - Pincus & Kohut)",
            "fr": "Inventaire du narcissisme sain et de la cohésion du soi (PNI)",
            "hi": "स्वस्थ आत्मसम्मान और संतुलन पैमाना (PNI)",
            "de": "Pathological and Healthy Narcissism Inventory (PNI)"
        },
        "theory": {
            "ar": "علم نفس الذات والتماسك النرجسي الصحي (Heinz Kohut)",
            "en": "Heinz Kohut: Self Psychology, Selfobject Needs & Cohesive Self",
            "fr": "Psychologie du soi de Heinz Kohut et cohésion interne",
            "hi": "हाइन्ज़ कोहुत: आत्म-मनोविज्ञान और संतुलन",
            "de": "Heinz Kohut: Selbstpsychologie & Kohäsives Selbst"
        },
        "construct": {
            "ar": "استقرار احترام الذات الداخلي والتحرر من الحاجة القهرية للمرآة والإعجاب",
            "en": "Self-Cohesion & Stable Autonomous Self-Worth vs. Fragile Mirroring",
            "fr": "Cohésion interne du soi et indépendance face au regard d'autrui",
            "hi": "आंतरिक आत्मसम्मान और प्रशंसा पर गैर-निर्भरता",
            "de": "Selbstkohäsion & Autonomer Selbstwert"
        },
        "diagnosticTarget": {
            "ar": "تشخيص مناعة الذات ضد التفتت أو الغضب النرجسي عند التعرض للتجاهل أو النقد الظالم.",
            "en": "Assessing vulnerability to narcissistic mortification and evaluating structural stability of self-esteem under indifference.",
            "fr": "Mesure de la solidité de l'estime de soi face à l'indifférence ou la critique injuste.",
            "hi": "उपेक्षा या आलोचना के समय आत्मसम्मान के डगमगाने की जांच।",
            "de": "Diagnose der Stabilität des Selbstwertgefühls gegenüber Kränkungen und Desinteresse."
        },
        "prompt": {
            "ar": "عندما تنجز عملاً عظيماً استثمرت فيه قلبك وتواجه بتجاهل تام أو نقد سطحي جائر؛ كيف تحمي تماسك ذاتك من الانهيار الداخلي أو الانزلاق للغضب الانتقامي؟",
            "en": "When completing an exceptional endeavor into which you poured your heart, only to be met with cold indifference or superficial unfair critique; how do you protect self-cohesion from internal collapse or vengeful fury?",
            "fr": "Lorsque vous achevez un travail magistral et ne recevez qu'indifférence glaciale ou critique injuste, comment préservez-vous la solidité de votre estime sans sombrer dans l'amertume ?",
            "hi": "जब आपकी कड़ी मेहनत की उपेक्षा होती है या अनुचित आलोचना की जाती है, तो आप अपने आत्मसम्मान को टूटने या क्रोध में बदलने से कैसे बचाते हैं?",
            "de": "Wenn ein Meisterwerk Ihrer Arbeit mit eisiger Kälte oder unfairer Kritik aufgenommen wird; wie bewahren Sie Ihren inneren Selbstwert vor Erschütterung?"
        },
        "defaultResponse": {
            "ar": "كان التجاهل في الماضي يمزقني لأنني علقت قيمتي على مرآة إعجاب الآخرين. اليوم، بنيت في داخلي عموداً فقرياً صلباً من التقدير الذاتي الناضج؛ أعلم حقيقة ما بذلته وقيمته الموضوعية، ولا أسمح لبرود الآخرين أو ضحالة رؤيتهم بأن تكسر يقيني بنزاهة وجودة عملي.",
            "en": "Historically, indifference devastated me because my worth was mortgaged to external mirrors. Today, I possess an internal spinal column of grounded self-dignity: I know the objective caliber and ethical sweat invested, and I refuse to let external myopia fracture my peace.",
            "fr": "L'indifférence me détruisait autrefois. J'ai forgé depuis une colonne vertébrale intérieure inébranlable : je connais la valeur de ce que j'ai accompli et le regard d'autrui ne peut l'altérer.",
            "hi": "पहले दूसरों की बेरुखी मुझे तोड़ देती थी। अब मैंने अपने भीतर एक मजबूत आत्मसम्मान बना लिया है; मुझे अपनी मेहनत का मूल्य पता है और दूसरों की राय इसे कम नहीं कर सकती।",
            "de": "Früher verletzte mich Gleichgültigkeit tief. Heute besitze ich ein unerschütterliches inneres Rückgrat: Ich kenne den Wert meines Einsatzes und lasse mein Fundament nicht erschüttern."
        },
        "outcomeMetric": {
            "ar": "مؤشر تماسك الذات: متين ومستقر (Self-Cohesion Index: 95%)",
            "en": "Self-Cohesion Metric: Impervious & Grounded (95%)",
            "fr": "Cohésion interne du soi : Inaltérable (95%)",
            "hi": "आत्म-स्थिरता सूचकांक: अत्यधिक दृढ़ (95%)",
            "de": "Selbstkohäsions-Index: Unerschütterlich (95%)"
        },
        "interpretation": {
            "ar": "تُظهر استجابتك تحقق 'الذات المتماسكة' (Cohesive Self) وفق كوهوت؛ تحررك من الحاجة القهرية للمرآة يمنحك مناعة ضد الجروح النرجسية والتقلبات المزاجية.",
            "en": "Your narrative exemplifies Kohut's 'Cohesive Self,' successfully internalizing archaic mirroring needs into an unshakeable core of healthy, non-defensive self-respect.",
            "fr": "Vous avez atteint la cohésion interne du soi selon Kohut, imperméable aux blessures narcissiques et aux désillusions.",
            "hi": "यह दृष्टिकोण कोहुत के अनुसार दूसरों की प्रशंसा की मोहताजी से मुक्त होकर आंतरिक आत्मसम्मान पाने का सर्वोच्च रूप है।",
            "de": "Sie zeigen ein kohäsives Selbst nach Kohut: Ihr Selbstwertgefühl ist innerlich verankert und bedarf keines äußeren Beifalls."
        },
        "advice": {
            "ar": "افصل دائماً بين الرغبة الطبيعية في التقدير (وهي حاجة إنسانية لطيفة) وبين اشتراط التقدير للعيش بسلام؛ فالأولى رغبة والثانية عبودية.",
            "en": "Distinguish appreciation from validation: enjoying praise is human warmth, but requiring praise to function is existential bondage.",
            "fr": "Appréciez les compliments sans en faire la condition de votre sérénité : le plaisir d'être reconnu est sain, la dépendance est un piège.",
            "hi": "प्रशंसा का आनंद लें, लेकिन उस पर निर्भर न हों; आत्म-संतुष्टि ही सबसे बड़ा सम्मान है।",
            "de": "Freuen Sie sich über ehrliche Anerkennung, aber machen Sie Ihren Seelenfrieden niemals davon abhängig."
        }
    },
    {
        "id": 24,
        "code": "DIAG-24",
        "instrument": {
            "ar": "مقياس صعوبات التنظيم الانفعالي والقبول الجذري (DERS / Linehan DBT)",
            "en": "Difficulties in Emotion Regulation Scale (DERS - Gratz & Linehan DBT)",
            "fr": "Échelle de régulation émotionnelle et d'acceptation radicale (DERS)",
            "hi": "भावनात्मक नियंत्रण और पूर्ण स्वीकृति पैमाना (DERS)",
            "de": "DERS & DBT-Radikale Akzeptanz"
        },
        "theory": {
            "ar": "العلاج الجدلي السلوكي والقبول الجذري للألم الحتمي (Marsha Linehan - DBT)",
            "en": "Marsha Linehan: Dialectical Behavior Therapy & Radical Acceptance",
            "fr": "Thérapie comportementale dialectique et acceptation radicale",
            "hi": "मार्शा लिनेहन: व्यवहार चिकित्सा और पूर्ण स्वीकृति",
            "de": "Marsha Linehan: DBT & Radikale Akzeptanz"
        },
        "construct": {
            "ar": "القبول الجذري للخسارات الحتمية وتحمل الكرب لمنع تحول الألم لمعاناة مزمنة",
            "en": "Radical Acceptance of Unalterable Reality vs. Prolonged Suffering",
            "fr": "Acceptation radicale des pertes irréversibles et tolérance à la détresse",
            "hi": "अपरिवर्तनीय सत्य की पूर्ण स्वीकृति और धैर्य",
            "de": "Radikale Akzeptanz unumstößlicher Tatsachen"
        },
        "diagnosticTarget": {
            "ar": "قياس قدرة الشخص على إيقاف المقاومة العبثية للأقدار المؤلمة التي لا يمكن تبديلها، وتوجيه الطاقة لإعادة البناء.",
            "en": "Measuring clinical capacity for Radical Acceptance: dropping futile resistance against irreversible tragedy to conserve vital healing energy.",
            "fr": "Mesure de l'acceptation sans réserve des réalités douloureuses pour stopper la souffrance stérile.",
            "hi": "बीते हुए कल के दर्द से लड़ने के बजाय उसे स्वीकार करके आगे बढ़ने की क्षमता।",
            "de": "Diagnose der Fähigkeit, unumstößliche Schicksalsschläge ohne Verbitterung vollkommen anzunehmen."
        },
        "prompt": {
            "ar": "حين تواجه قدراً محتوماً أو خسارة أليمة لا يمكن تعديلها ولا عودة فيها؛ كيف تمارس 'القبول الجذري' بكل جوارحك دون أن تسقط في فخ المرارة أو لعن الحياة؟",
            "en": "When struck by an irreversible tragedy or immutable loss that defies alteration; how do you embody 'Radical Acceptance' with your whole being without collapsing into bitter cynicism or nihilistic paralysis?",
            "fr": "Face à une perte définitive et cruelle, comment pratiquez-vous l'acceptation radicale avec tout votre être sans sombrer dans l'aigreur ?",
            "hi": "जब कोई ऐसी अपूरणीय क्षति होती है जिसे बदला नहीं जा सकता, तो आप बिना कड़वाहट के उस सत्य को पूरे मन से कैसे स्वीकार करते हैं?",
            "de": "Wie vollziehen Sie die radikale Akzeptanz eines unwiderruflichen Verlusts, ohne in Verbitterung oder Lebensüberdruss zu verfallen?"
        },
        "defaultResponse": {
            "ar": "أجلس في صمت تام وأبسط يدي وأقول لروحي: 'هذا هو الواقع الآن. القتال ضد ما وقع استنزاف عبثي. لن أزيد ألم الفقد بعذاب المقاومة'. القبول لا يعني الفرح بالخسارة، بل يعني إنهاء الحرب مع الواقع، وجمع شتات نفسي لرعاية الحياة التي ما زالت تنبض في داخلي.",
            "en": "I sit in stillness, open my hands, and declare to my soul: 'This is reality now. Fighting the irreversible is masochistic folly. I will not compound acute pain with chronic suffering.' Acceptance is not celebration; it is laying down arms against what is, channeling sacred energy to nurture remaining life.",
            "fr": "Je pose les armes face à l'irréversible. Accepter n'est pas aimer ce qui fait mal, c'est cesser de lutter contre l'inévitable pour réinvestir mon énergie dans la vie qui continue.",
            "hi": "मैं शांत होकर बैठता हूँ और खुद से कहता हूँ: 'यही वर्तमान सत्य है। बीते हुए कल से लड़ना व्यर्थ है।' मैं वास्तविकता से लड़ना बंद करके आज को संभालने में अपनी ऊर्जा लगाता हूँ।",
            "de": "Ich beende den sinnlosen Krieg gegen das Unabänderliche. Akzeptanz heißt nicht, den Schmerz zu lieben, sondern die Waffen niederzulegen, um die verbleibende Kraft dem Leben zu schenken."
        },
        "outcomeMetric": {
            "ar": "مؤشر القبول الجذري: مكتمل وعالي النضج (Radical Acceptance: 96%)",
            "en": "Radical Acceptance Index: Fully Actualized (96%)",
            "fr": "Indice d'acceptation radicale : Absolu (96%)",
            "hi": "पूर्ण स्वीकृति सूचकांक: अत्यधिक परिपक्व (96%)",
            "de": "Radikale Akzeptanz: Meisterhaft (96%)"
        },
        "interpretation": {
            "ar": "تطبق بدقة فلسفة لينهان السريرية: 'الألم حتمي والمعاناة خيار'؛ قدرتك على إنهاء الحرب مع الواقع المحتوم تعكس نضجاً روحياً وانفعالياً استثنائياً.",
            "en": "Your narrative embodies Linehan's core dialectic: transcending unnecessary existential suffering through total, non-judgmental acceptance of reality as it is.",
            "fr": "Vous incarnez la sagesse de la DBT : la douleur est inévitable mais la souffrance est un choix. Votre sérénité face au destin est remarquable.",
            "hi": "यह दृष्टिकोण लिनहन के अनुसार दर्द को स्वीकार करके अनावश्यक मानसिक पीड़ा से बचने की सर्वोच्च कला है।",
            "de": "Sie leben den Kern der DBT: Radikale Annahme der Realität verwandelt lähmendes Leiden in würdevoll getragenen Schmerz und öffnet den Weg nach vorn."
        },
        "advice": {
            "ar": "حافظ على تمرين 'الاسترخاء في قلب الألم'؛ فالمقاومة تشنج الجسد، بينما القبول يرخي العضلات ويسمح للألم بالعبور كضيف ثقيل يرحل بسلام.",
            "en": "Practice 'relaxing into the ache': physical resistance clenches the viscera; physical release permits sorrow to flow through and depart like an honored guest.",
            "fr": "Détendez votre corps au cœur de la douleur : le relâchement physique permet au chagrin de s'écouler sans s'enkyster.",
            "hi": "कठिन समय में अपने शरीर को ढीला छोड़ें; स्वीकार करने से दर्द का बोझ धीरे-धीरे हल्का हो जाता है।",
            "de": "Atmen Sie bewusst in den Schmerz hinein, statt sich zu verkrampfen; Akzeptanz lässt Trauer fließen und heilen."
        }
    },
    {
        "id": 25,
        "code": "DIAG-25",
        "instrument": {
            "ar": "استبيان مصفوفة القيم الإنسانية الشاملة (Schwartz PVQ-RR)",
            "en": "Portrait Values Questionnaire (PVQ-RR - Shalom H. Schwartz)",
            "fr": "Questionnaire des valeurs universelles (PVQ-RR - Schwartz)",
            "hi": "श्वार्ट्ज सार्वभौमिक मूल्य पैमाना (PVQ-RR)",
            "de": "Portrait Values Questionnaire (PVQ-RR - Schwartz)"
        },
        "theory": {
            "ar": "النظرية الشاملة للقيم الإنسانية الجوهرية (Shalom H. Schwartz)",
            "en": "Shalom Schwartz: Universal Human Values Architecture",
            "fr": "Théorie des valeurs humaines fondamentales de Shalom Schwartz",
            "hi": "शालोम श्वार्ट्ज: सार्वभौमिक मानवीय मूल्य",
            "de": "Shalom Schwartz: Theorie grundlegender menschlicher Werte"
        },
        "construct": {
            "ar": "ترجيح التسامي الذاتي والانفتاح القيمي على مجرد الأمان والحفاظ",
            "en": "Self-Transcendence & Openness to Change vs. Conservation",
            "fr": "Dépassement de soi et ouverture au changement versus conformisme",
            "hi": "आत्म-उत्थान और मूल्यों का प्राथमिकता क्रम",
            "de": "Selbsttranszendenz & Offenheit für Wandel"
        },
        "diagnosticTarget": {
            "ar": "تشخيص مصفوفة الأولويات القيمية التي يعتمدها الشخص عند تصادم الأمان المادي الشخصي مع الواجب الأخلاقي والفكري.",
            "en": "Evaluating personal axiological hierarchy during systemic value collisions between economic safety and moral purpose.",
            "fr": "Mesure des arbitrages éthiques fondamentaux face aux conflits de valeurs majeurs.",
            "hi": "भौतिक सुरक्षा और नैतिक सिद्धांतों के टकराव में प्राथमिकताओं का परीक्षण।",
            "de": "Diagnose der Wertehierarchie bei Zielkonflikten zwischen Sicherheit und Sinn."
        },
        "prompt": {
            "ar": "إذا خُيّرت في مفترق طرق بين خيار يمنحك أقصى درجات الأمان والراحة المادية لكنه يفرغ حياتك من المعنى، وبين خيار يحمل مخاطرة ومجابهة لكنه يحقق شغفك الإنساني ويخدم أمتك؛ وفق أي ميزان تحسم قرارك؟",
            "en": "At an existential crossroads between a path granting opulent security that hollows your soul of meaning, versus a demanding path fraught with friction that fulfills your transcendent calling; what foundational calculus dictates your choice?",
            "fr": "À la croisée des chemins entre le confort doré mais stérile et une voie risquée mais riche de sens et de service humain, selon quel critère tranchez-vous ?",
            "hi": "जब एक तरफ आरामदायक पर अर्थहीन जीवन हो और दूसरी तरफ चुनौतियों से भरा पर सार्थक उद्देश्य, तो आप किसे चुनेंगे और क्यों?",
            "de": "Wenn Sie wählen müssen zwischen bequemer, aber sinnleerer Sicherheit und einem steinigen, aber sinnerfüllten Weg im Dienst einer großen Sache: Wie entscheiden Sie?"
        },
        "defaultResponse": {
            "ar": "أختار مسار المعنى والأثر دون تردد، بعد تأمين حد الكفاف الذي يحفظ كرامتي. الراحة الباردة بدون معنى مقبرة فاخرة، وأنا لم أخلق لأكون مستهلكاً آمناً يمر بالحياة دون أثر، بل خُلقت لأترك بصمة ترتقي بمن حولي وتبعث الدفء في هذا العالم.",
            "en": "I choose the path of meaning and impact, having secured only the baseline threshold required for dignity. Opulent comfort without purpose is a gilded sarcophagus. I was not engineered to be a passive consumer surviving safely; I exist to forge an imprint that elevates human consciousness.",
            "fr": "Je choisis le sens et la contribution sans hésiter. Le confort stérile est un tombeau doré. Je suis né pour laisser une empreinte d'élévation et non pour végéter en sécurité.",
            "hi": "मैं बिना किसी संदेह के सार्थक उद्देश्य को चुनूँगा। केवल आराम का जीवन एक सुनहरे पिंजरे जैसा है; मैं एक सार्थक और उपयोगी जीवन जीना चाहता हूँ।",
            "de": "Ich wähle den Weg des Sinns. Bequeme Sicherheit ohne Erfüllung ist ein goldener Käfig. Ich lebe, um Spuren zu hinterlassen, die das Leben anderer erhellen."
        },
        "outcomeMetric": {
            "ar": "مصفوفة القيم: تسامٍ ذاتي وانفتاح للتغيير (Self-Transcendence: 96%)",
            "en": "Axiological Vector: High Self-Transcendence (96%)",
            "fr": "Vecteur axiologique : Autotranscendance élevée (96%)",
            "hi": "मूल्य सूचकांक: आत्म-उत्थान और परिवर्तन (96%)",
            "de": "Werteprofil: Maximale Selbsttranszendenz (96%)"
        },
        "interpretation": {
            "ar": "تُظهر بوصلتك القيمية تفوق أبعاد 'التسامي بالذات' (Self-Transcendence) على مجرد 'الحفاظ على الذات' (Conservation) في مقياس شوارتز؛ هذا الوضوح القيمي هو سر شجاعتك في القرارات الكبرى.",
            "en": "Your narrative maps to Schwartz's highest Self-Transcendence and Openness-to-Change quadrant, guaranteeing visionary integrity during major life choices.",
            "fr": "Votre hiérarchie de valeurs privilégie magistralement l'autotranscendance sur la conservation frileuse, gage d'un destin singulier et inspirant.",
            "hi": "यह दृष्टिकोण श्वार्ट्ज के मूल्य सिद्धांत के अनुसार आत्म-कल्याण से ऊपर उठकर परोपकार को चुनने की महान सोच को दर्शाता है।",
            "de": "Ihr Profil liegt im Spitzenfeld der Selbsttranszendenz nach Schwartz: Sie wagen Wachstum, statt in ängstlicher Absicherung zu verharren."
        },
        "advice": {
            "ar": "أعد مراجعة مصفوفة قيمك كل عامين؛ فالحياة تضعنا في اختبارات متجددة، والوضوح المسبق يحسم الصراعات قبل أن تستهلك طاقتك.",
            "en": "Conduct a biennial values audit; preemptive clarity on your non-negotiables preserves precious mental stamina when crises demand swift verdicts.",
            "fr": "Auditez vos priorités tous les deux ans pour garder votre boussole éthique parfaitement ajustée.",
            "hi": "हर दो साल में अपने प्राथमिक मूल्यों की समीक्षा करें ताकि महत्वपूर्ण निर्णयों में दुविधा न हो।",
            "de": "Überprüfen Sie Ihren Wertekompass alle zwei Jahre; Klarheit über unverrückbare Prinzipien spart Kraft bei schweren Weichenstellungen."
        }
    },
    {
        "id": 26,
        "code": "DIAG-26",
        "instrument": {
            "ar": "جرد العلاقات الموضوعية وتجاوز الانشطار (BORRTI - Bell Object Relations)",
            "en": "Bell Object Relations and Reality Testing Inventory (BORRTI)",
            "fr": "Inventaire des relations d'objet de Bell (BORRTI)",
            "hi": "बेल वस्तु संबंध सूची (BORRTI)",
            "de": "Bell Object Relations Inventory (BORRTI)"
        },
        "theory": {
            "ar": "نظرية العلاقات الموضوعية والموقف التكاملي (Melanie Klein)",
            "en": "Melanie Klein: Object Relations & Overcoming Splitting",
            "fr": "Théorie des relations d'objet de Melanie Klein et position dépressive",
            "hi": "मेलानी क्लेन: वस्तु संबंध और संपूर्ण दृष्टिकोण",
            "de": "Melanie Klein: Objektbeziehungstheorie & Depressive Position"
        },
        "construct": {
            "ar": "احتواء التناقض البشري والتسامح مع العيوب دون شطب أو انشطار عصابي",
            "en": "Ambivalence Tolerance & Whole-Object Integration vs. Splitting",
            "fr": "Tolérance à l'ambivalence et intégration de l'objet total",
            "hi": "सफेद-काले की सोच से मुक्ति और समग्र स्वीकार्यता",
            "de": "Ambivalenztoleranz & Überwindung von Spaltungsmechanismen"
        },
        "diagnosticTarget": {
            "ar": "تشخيص قدرة الشخص على رؤية الآخرين كشخصيات مركبة تجمع المحاسن والعيوب، ورفض نزعة إلغاء الناس عند أول خطأ.",
            "en": "Assessing capacity for whole-object constancy; resisting primitive psychological splitting ('all-good' vs. 'all-bad').",
            "fr": "Mesure de la capacité à tolérer les paradoxes humains sans rejet binaire.",
            "hi": "अपनों की गलतियों के बावजूद उनके अच्छे पक्षों को याद रखने की क्षमता का विश्लेषण।",
            "de": "Diagnose der Fähigkeit, Menschen ganzheitlich mit Stärken und Schwächen wahrzunehmen."
        },
        "prompt": {
            "ar": "عندما يخيب ظنك إنسان قريب جداً بتصرف مؤلم غير متوقع؛ كيف تحمي نفسك من الانزلاق لـ 'الانشطار النفسي' (إما تصنيفه كعدو مطلق أو مسح ماضيه الجميل)، وكيف تتعامل مع هذه الازدواجية بنضج؟",
            "en": "When a deeply cherished person deeply disappoints you with an unexpected, hurtful action; how do you inoculate your psyche against primitive splitting (branding them 'all-evil' or erasing their past goodness), and how do you hold this painful complexity with maturity?",
            "fr": "Quand un être très cher vous déçoit cruellement, comment évitez-vous le clivage binaire (le diaboliser ou effacer le passé) pour embrasser la complexité de sa nature imparfaite ?",
            "hi": "जब कोई बहुत प्रिय व्यक्ति आपको गहरी निराशा देता है, तो आप उसके पुराने उपकारों को मिटाए बिना और उसे पूरी तरह बुरा माने बिना इस स्थिति को कैसे संभालते हैं?",
            "de": "Wie widerstehen Sie der Versuchung, einen geliebten Menschen nach einer schweren Enttäuschung komplett zu verdammen (Spaltung), und wie halten Sie diese Ambivalenz aus?"
        },
        "defaultResponse": {
            "ar": "أرفض بإصرار عقلية الأبيض والأسود. البشر ليسوا ملائكة معصومين ولا شياطين؛ بل هم نفوس مركبة تضعف وتخطئ. أضع مسافة أمان صحية لمعالجة السلوك الخاطئ بحزم، لكنني لا أنكر جميله السابق ولا أشطب إنسانيته. أحب الإنسان وأرفض سلوكه، وأحتفظ بالصورة الكاملة دون بتر.",
            "en": "I reject black-and-white splitting. Humans are neither pristine angels nor absolute demons; they are fragile, complex beings subject to blind spots. I establish firm boundaries to confront dysfunctional behavior, but refuse to rewrite our history or cancel their soul. I hold the whole truth without amputating reality.",
            "fr": "Je refuse le piège binaire. Les êtres sont faits d'ombres et de lumières. Je pose des limites nettes contre l'acte répréhensible tout en honorant notre histoire passée.",
            "hi": "मैं किसी को पूरी तरह अच्छा या बुरा नहीं मानता। मैं गलत व्यवहार का दृढ़ता से विरोध करता हूँ, लेकिन उस व्यक्ति के पुराने अच्छे व्यवहार को कभी नहीं भूलता।",
            "de": "Ich verweigere das Schwarz-Weiß-Denken. Menschen sind vielschichtig. Ich ziehe klare Grenzen gegen das verletzende Verhalten, ohne die Würde oder unsere Geschichte zu verleugnen."
        },
        "outcomeMetric": {
            "ar": "مؤشر النضج التكاملي: ممتاز (Integrative Position: 94%)",
            "en": "Whole-Object Integration Metric: Superior (94%)",
            "fr": "Intégration de l'objet total : Remarquable (94%)",
            "hi": "समग्र दृष्टिकोण सूचकांक: अत्यधिक परिपक्व (94%)",
            "de": "Ganzheitliche Integrationsfähigkeit: Exzellent (94%)"
        },
        "interpretation": {
            "ar": "بلغت مرحلة 'الموقف الاكتئابي التكاملي' (Depressive Position) وفق نظرية كلاين؛ قدرتك على احتواء التناقض البشري تمنح علاقاتك متانة وعمقاً لا تهزه عواصف الهفوات العابرة.",
            "en": "Your narrative demonstrates attainment of Klein's 'Depressive Position,' characterized by the mature integration of ambivalent whole objects and immunity to borderline splitting.",
            "fr": "Vous atteignez la maturité de la position dépressive intégrative, capable d'aimer dans l'ambivalence sans rupture névrotique.",
            "hi": "यह दृष्टिकोण क्लेन के अनुसार संबंधों में परिपक्वता और लोगों को उनकी अच्छाई-बुराई के साथ स्वीकारने की कला है।",
            "de": "Sie haben die reife integrative Position nach Klein erreicht: Die Fähigkeit, Ambivalenzen auszuhalten, verleiht Ihren Bindungen echte Tiefe."
        },
        "advice": {
            "ar": "طبق قاعدة 'عتاب السلوك وإكرام الذات'؛ قل لمن خذلك: 'تصرفك هذا آلمني ولن أسمح بتكراره، لكن مكانتك الإنسانية عندي محفوظة'.",
            "en": "Execute the distinction between deed and soul: 'Your specific behavior crossed my boundary and will not recur; yet your humanity remains honored in my heart.'",
            "fr": "Distinguez l'acte de la personne : 'Ton comportement est inacceptable, mais mon respect pour ton être demeure.'",
            "hi": "व्यवहार की स्पष्ट आलोचना करें, लेकिन सामने वाले के मान-सम्मान को कभी ठेس न पहुँचाएं।",
            "de": "Trennen Sie Tat und Person: 'Dieses Verhalten dulde ich nicht, doch mein grundlegender Respekt für dich bleibt unberührt.'"
        }
    },
    {
        "id": 27,
        "code": "DIAG-27",
        "instrument": {
            "ar": "مقياس ستيرنبرغ لمثلث الحب والالتزام المستدام (Sternberg STLS)",
            "en": "Sternberg Triangular Love Scale (STLS - Robert J. Sternberg)",
            "fr": "Échelle triangulaire de l'amour de Sternberg (STLS)",
            "hi": "स्टर्नबर्ग त्रिकोणीय प्रेम पैमाना (STLS)",
            "de": "Sternberg Triangular Love Scale (STLS)"
        },
        "theory": {
            "ar": "النظرية الثلاثية للحب والالتزام الإرادي (Robert Sternberg)",
            "en": "Robert Sternberg: Triangular Theory of Love & Consummate Commitment",
            "fr": "Théorie triangulaire de l'amour et engagement mature de Sternberg",
            "hi": "रॉबर्ट स्टर्नबर्ग: सच्चा प्रेम और प्रतिबद्धता",
            "de": "Robert Sternberg: Dreieckstheorie der Liebe & Reife Partnerschaft"
        },
        "construct": {
            "ar": "سيادة الالتزام الإرادي والألفة العميقة عند تراجع الافتتان العاطفي اللحظي",
            "en": "Consummate Commitment & Enduring Intimacy vs. Transient Infatuation",
            "fr": "Engagement volontaire durable et intimité profonde",
            "hi": "क्षणिक आकर्षण से परे दीर्घकालिक निष्ठा और आत्मीयता",
            "de": "Entscheidungs-Commitment & Beständige Intimität"
        },
        "diagnosticTarget": {
            "ar": "تشخيص وعي الشخص بطبيعة الحب كقرار والتزام أخلاقي مستمر وليس مجرد هرمونات افتتان مؤقتة.",
            "en": "Evaluating comprehension of relational love as an intentional ethical vow rather than a fluctuating emotional climate.",
            "fr": "Mesure de la maturité amoureuse : l'amour comme engagement conscient et non simple feu de paille.",
            "hi": "प्रेम को केवल एक भावना नहीं बल्कि एक जागरूक नैतिक निर्णय मानने की समझ की जांच।",
            "de": "Diagnose der Reife von Liebesbeziehungen: Liebe als Willensakt und ethisches Bündnis."
        },
        "prompt": {
            "ar": "حين تخبو شعلة الانبهار والافتتان الأولي وتثقل كاهل العلاقة أعباء الروتين والمسؤوليات؛ ما الذي يغذي إخلاصك ودفء تعاملك مع شريكك ويجعل ميثاقكما غير قابل للكسر؟",
            "en": "When the intoxicating euphoria of initial infatuation wanes into mundane domestic routine and friction; what fuels your unyielding devotion and daily warmth, rendering your covenant unbreakable?",
            "fr": "Lorsque l'euphorie passionnelle retombe pour laisser place à la routine quotidienne et ses épreuves, qu'est-ce qui nourrit votre fidélité indéfectible et votre tendresse ?",
            "hi": "जब शुरुआती आकर्षण कम हो जाता है और दैनिक जिम्मेदारियों का बोझ बढ़ जाता है, तो रिश्ते में आपका समर्पण और अपनापन क्या बनाए रखता है?",
            "de": "Was nährt Ihre bedingungslose Loyalität und tägliche Wärme, wenn die Verliebtheitsphase in die zähe Routine des Alltags übergeht?"
        },
        "defaultResponse": {
            "ar": "الحب الحقيقي يبدأ حين ينتهي الانبهار الأعمى. الحب عندي ليس نزوة عاطفية بل قرار واعٍ وميثاق وفاء مقدس. عندما يهدأ وهج البدايات، يتجلى عمق العلاقة في الأفعال اليومية الصغيرة: في الاستماع الصادق، في حماية ظهر الشريك، وفي تجديد العهد كل صباح بأننا في هذا القارب معاً في السراء والضراء.",
            "en": "True love begins precisely where blind infatuation dissolves. Love is not a fluctuating emotional weather; it is an intentional, ethical covenant. When early fireworks quieten, devotion shines through the micro-actions of everyday life: protective loyalty, generous listening, and the daily vow that we steer this ship together through all seasons.",
            "fr": "Le véritable amour commence quand l'illusion s'efface. C'est un choix résolu et un engagement sacré qui se prouve dans les égards quotidiens et la loyauté indéfectible.",
            "hi": "सच्चा प्रेम आकर्षण खत्म होने के बाद शुरू होता है। यह एक जागरूक निर्णय और एक-दूसरे के प्रति सम्मान तथा हर परिस्थिति में साथ निभाने का वादा है।",
            "de": "Wahre Liebe beginnt dort, wo die Verliebtheit endet: als bewusste Entscheidung und unerschütterliches Bündnis, das sich in täglicher Fürsorge und Treue bewährt."
        },
        "outcomeMetric": {
            "ar": "مؤشر الالتزام الناضج: حب متكامل ومستدام (Consummate Love Index: 96%)",
            "en": "Consummate Commitment Metric: Exceptional (96%)",
            "fr": "Amour accompli et engagement : Remarquable (96%)",
            "hi": "सच्चा प्रेम और प्रतिबद्धता सूचकांक: असाधारण (96%)",
            "de": "Reife Partnerschaftsbindung: Herausragend (96%)"
        },
        "interpretation": {
            "ar": "تستوعب تماماً جوهر 'الحب المتكامل' (Consummate Love) بمثلث ستيرنبرغ؛ إدراكك أن الالتزام هو الأساس الصلب هو ما يحمي علاقاتك من الانهيار السريع أمام إغراءات التغيير.",
            "en": "Your narrative maps to Sternberg's 'Consummate Love' archetype, recognizing that cognitive commitment constitutes the structural bedrock of enduring relational sanctity.",
            "fr": "Vous incarnez la plénitude de l'amour selon Sternberg, où l'engagement réfléchi sublime les aléas du sentiment.",
            "hi": "यह दृष्टिकोण स्टर्नबर्ग के त्रिकोणीय मॉडल के अनुसार प्रेम को एक अटूट निर्णय मानने की परिपक्व सोच को दर्शाता है।",
            "de": "Sie leben das Ideal der vollkommenen Liebe nach Sternberg: Das Bündnis aus Entscheidung und Verbundenheit trotzt den Stürmen der Zeit."
        },
        "advice": {
            "ar": "اجعل لكما طقوساً أسبوعية مقدسة للتواصل وتجديد العهد؛ فالروتين يخنق الروابط إن لم نروِها بلفتات مودة غير مشروطة.",
            "en": "Institutionalize non-negotiable weekly connection rituals; relational intimacy must be actively cultivated to resist entropic atrophy.",
            "fr": "Instaurez des rituels hebdomadaires de dialogue intime pour renouveler la fraîcheur de votre alliance.",
            "hi": "हर हफ्ते अपने साथी के साथ अकेले समय बिताने का नियम बनाएं ताकि रिश्ते में नयापन बना रहे।",
            "de": "Pflegen Sie feste wöchentliche Rituale der Zweisamkeit; gelebte Achtsamkeit hält das Bündnis lebendig."
        }
    },
    {
        "id": 28,
        "code": "DIAG-28",
        "instrument": {
            "ar": "مقياس إشباع الاحتياجات النفسية الأساسية (BPNSFS - Deci & Ryan)",
            "en": "Basic Psychological Need Satisfaction Scale (BPNSFS - Deci & Ryan)",
            "fr": "Échelle de satisfaction des besoins psychologiques fondamentaux",
            "hi": "बुनियादी मनोवैज्ञानिक आवश्यकता संतुष्टि पैमाना",
            "de": "Basic Psychological Need Satisfaction Scale (BPNSFS)"
        },
        "theory": {
            "ar": "نظرية التحديد الذاتي والدافعية الباطنية (Deci & Ryan Self-Determination Theory)",
            "en": "Edward Deci & Richard Ryan: Self-Determination Theory (SDT)",
            "fr": "Théorie de l'autodétermination d'Edward Deci et Richard Ryan",
            "hi": "आत्म-निर्णय का सिद्धांत (एसडीटी)",
            "de": "Selbstbestimmungstheorie nach Deci & Ryan"
        },
        "construct": {
            "ar": "الاستقلالية الباطنية (Autonomy) وتلبية احتياجات الكفاءة والانتماء بحرية",
            "en": "Autonomous Self-Regulation vs. Controlled Motivation & Alienation",
            "fr": "Motivation autonome et satisfaction des besoins psychologiques",
            "hi": "आंतरिक प्रेरणा और स्वायत्तता",
            "de": "Autonome Motivation & Psychologische Grundbedürfnisse"
        },
        "diagnosticTarget": {
            "ar": "تشخيص مستوى تحرر الفرد من الدوافع المفروضة خارجياً (طمعاً في مكافأة أو خوفاً من عقاب)، وقياس سيادته على بوصلة حياته.",
            "en": "Differentiating autonomous, intrinsic motivation from introjected regulation and societal external coercion.",
            "fr": "Mesure de l'émancipation face aux pressions extérieures et affirmation de la motivation intrinsèque.",
            "hi": "बाहरी पुरस्कार या दंड के डर से नहीं बल्कि अपने अंतर्मन से फैसले लेने की क्षमता।",
            "de": "Diagnose des Grads an innerer Autonomie gegenüber fremdbestimmter Anpassung."
        },
        "prompt": {
            "ar": "ما هو القرار الأجرأ في حياتك الذي اتخذته انطلاقاً من نداء استقلاليتك الباطنية الخالصة، متمرداً على التوقعات المعلبة والضغوط المجتمعية المحيطة بك؟",
            "en": "What was the most audaciously autonomous life decision you executed out of pure intrinsic volition, rebelling against societal scripts and conformist pressures?",
            "fr": "Quelle décision capitale avez-vous prise par pure fidélité à votre vocation intérieure, défiant le conformisme ambiant et les attentes des autres ?",
            "hi": "अपने जीवन का वह सबसे साहसी निर्णय बताएं जो आपने केवल अपनी अंतरात्मा की आवाज़ पर लिया, भले ही समाज ने उसका विरोध किया हो?",
            "de": "Welche mutige Weichenstellung Ihres Lebens entsprang rein Ihrer inneren Autonomie und trotzte allen Erwartungen Ihres Umfelds?"
        },
        "defaultResponse": {
            "ar": "قراري برفض مسار مهني مضمون ومريح كان الجميع يرسمه لي، واختيار مجال يحمل مخاطرة وشغفاً حقيقياً يطابق قيمي. حاول المحيطون بي تخويفي من الفشل، لكنني رفضت أن أعيش أحلام غيري؛ تحملت شظف البدايات حتى بنيت نجاحي بشروطي الخاصة وبحرية مطلقة.",
            "en": "Defiantly rejecting an opulent, conventional career blueprint engineered for me by family and peers, choosing instead an unpaved, hazardous path aligned with my sovereign values. They weaponized fear against me, but living another's scripted life was spiritual death. I owned the hardship and authored my success on my own terms.",
            "fr": "J'ai refusé une carrière dorée mais convenue tracée par d'autres pour suivre ma véritable voie. Vivre le rêve d'un autre était une mort spirituelle. J'ai assumé l'inconfort pour bâtir ma liberté.",
            "hi": "मैंने पारंपरिक और सुरक्षित रास्ते को छोड़कर अपनी पसंद का जोखिम भरा क्षेत्र चुना। दूसरों के सपनों को जीना मेरी आत्मा को स्वीकार नहीं था। मैंने खुद अपनी राह बनाई।",
            "de": "Ich schlug einen vorgezeichneten, sicheren Karriereweg aus und wählte meine wahre Berufung. Das Leben anderer zu leben, war für mich undenkbar. Ich ertrug die Härten und baute meinen Erfolg nach eigenen Maßstäben auf."
        },
        "outcomeMetric": {
            "ar": "مؤشر الاستقلالية الذاتية: سيادي أصيل (Intrinsic Autonomy: 97%)",
            "en": "Autonomous Motivation Quotient: Sovereign (97%)",
            "fr": "Autonomie intrinsèque : Souveraine (97%)",
            "hi": "आंतरिक स्वायत्तता सूचकांक: अत्यधिक उच्च (97%)",
            "de": "Autonomie-Quotient: Maximal souverän (97%)"
        },
        "interpretation": {
            "ar": "تسجل استجابتك أعلى مستويات 'الدافعية الباطنية المستقلة' (Autonomous Motivation) في مقياس SDT؛ حركتك نابعة من صلب قيمك، مما يمنحك مناعة ضد التبعية والاستلاب.",
            "en": "Your narrative maps to pure autonomous regulation on Deci & Ryan's self-determination continuum, reflecting complete emancipation from introjected social control.",
            "fr": "Vous fonctionnez selon une motivation intrinsèque pure, signe d'une santé mentale affranchie de toute aliénation conformiste.",
            "hi": "यह दृष्टिकोण डेसी और रयान के अनुसार पूर्ण स्वायत्तता और आत्म-निर्णय का प्रमाण है।",
            "de": "Sie handeln aus reiner intrinsischer Motivation; diese Autonomie schützt Sie dauerhaft vor Entfremdung und Fremdbestimmung."
        },
        "advice": {
            "ar": "حافظ على تصفية دوافعك دورياً؛ اسأل نفسك دائماً: 'هل أقوم بهذا العمل لأنني أؤمن به حقاً، أم لإثبات شيء ما لمن شككوا فيّ يوماً؟'",
            "en": "Audit your motives periodically: 'Am I executing this out of authentic value alignment, or is it lingering reactivity to prove doubters wrong?'",
            "fr": "Vérifiez régulièrement vos motivations : agissez-vous par fidélité à vous-même ou pour prouver quelque chose à vos détracteurs ?",
            "hi": "हमेशा खुद से पूछें: क्या मैं यह काम अपने विश्वास से कर रहा हूँ या केवल दूसरों को गलत साबित करने के लिए?",
            "de": "Hinterfragen Sie Ihre Motive regelmäßig: Handeln Sie aus echter Sinnüberzeugung oder aus unbewusstem Trotz gegen frühere Kritiker?"
        }
    },
    {
        "id": 29,
        "code": "DIAG-29",
        "instrument": {
            "ar": "مقياس العزم والمثابرة طويلة الأمد المعياري (12-Item Grit Scale)",
            "en": "12-Item Grit Scale (Angela Duckworth)",
            "fr": "Échelle de ténacité de Duckworth (Grit Scale)",
            "hi": "डकवर्थ ग्रिट पैमाना (12-Item)",
            "de": "Grit-Skala nach Angela Duckworth"
        },
        "theory": {
            "ar": "سيكولوجية الشغف والمثابرة طويلة المدى (Angela Duckworth - Grit Theory)",
            "en": "Angela Duckworth: Grit (Passion & Long-Term Perseverance)",
            "fr": "Psychologie de la ténacité et de la persévérance prolongée",
            "hi": "एंजेला डकवर्थ: दृढ़ता और दीर्घकालिक लगन",
            "de": "Angela Duckworth: Grit-Theorie & Langzeit-Ausdauer"
        },
        "construct": {
            "ar": "المثابرة المنضبطة في مواجهة هضاب التعلم والفتور الطويل دون فقدان الشغف",
            "en": "Perseverance of Effort & Consistency of Interest through Chronic Plateaus",
            "fr": "Persévérance de l'effort et constance de l'intérêt face aux plateaux",
            "hi": "धीमी प्रगति के बावजूद वर्षों तक लक्ष्य पर टिके रहना",
            "de": "Beharrlichkeit des Einsatzes & Beständigkeit des Interesses"
        },
        "diagnosticTarget": {
            "ar": "تشخيص قدرة الشخص على مواصلة العمل الجاد لسنوات على هدف محوري واحد دون الانخداع بالبريق المؤقت أو الاستسلام للملل.",
            "en": "Measuring tenacity across multi-year horizons; assessing ability to withstand grinding plateaus without abandoning the core quest.",
            "fr": "Mesure de l'endurance sur le long cours et de la résistance à la lassitude.",
            "hi": "बिना किसी तात्कालिक परिणाम के वर्षों तक एक ही लक्ष्य पर टिके रहने की क्षमता।",
            "de": "Diagnose der Fähigkeit zu jahrelanger disziplinierter Arbeit an zentralen Zielen trotz Durststrecken."
        },
        "prompt": {
            "ar": "صف مشروعاً أو مهارة معقدة ثابرت على بنائها لسنوات وسط رتابة قاسية وبطء شديد في النتائج؛ ما الذي حفظ وقودك الداخلي ومنعك من الاستسلام لإغراء التشتت والانسحاب؟",
            "en": "Detail a complex mastery pursuit you relentlessly maintained across years of grueling monotony and negligible early feedback; what kept your inner forge burning against the temptation to quit?",
            "fr": "Décrivez une compétence complexe que vous avez forgée au fil des ans malgré une monotonie épuisante et des résultats tardifs : d'où tiriez-vous votre flamme ?",
            "hi": "किसी ऐसे कार्य या हुनर का वर्णन करें जिसमें आप वर्षों तक बिना किसी बड़े परिणाम के लगे रहे; आपकी लगन को क्या बनाए रखता है?",
            "de": "Beschreiben Sie ein Vorhaben, an dem Sie über Jahre trotz zäher Monotonie festgehalten haben: Was hielt Ihr inneres Feuer gegen alle Zweifel am Leben?"
        },
        "defaultResponse": {
            "ar": "تعلمت تخصصاً فكرياً وتقنياً شديد التعقيد. لشهور متواصلة كنت أصطدم بجدار العجز، وكانت النتائج باهتة لا تكاد تذكر. لم أنخدع ببريق البدايات ولم أستسلم للرتابة؛ آمنت بقانون التراكم الخفي، ونذرت ساعة يومية مقدسة دون النظر للنتائج الفورية، حتى انفتحت الأبواب وحدثت القفزة بعد سنوات من الصبر الصامت.",
            "en": "Mastering a dense multidisciplinary craft. For years, progress felt flatlined; feedback was negligible. I resisted the dopamine trap of novel distractions, worshipping the law of cumulative compounding: one sacred focused hour daily, trusting the invisible roots until the breakthrough flourished.",
            "fr": "La maîtrise d'une discipline exigeante m'a demandé des années d'effort ingrat sans reconnaissance. J'ai fait confiance à la loi des petits progrès quotidiens jusqu'à l'excellence.",
            "hi": "एक कठिन विषय में महारत हासिल करना। जब कोई परिणाम नहीं दिखता था, तब भी मैंने रोज़ एक घंटा अभ्यास जारी रखा और अंततः सफलता मिली।",
            "de": "Das Meistern einer anspruchsvollen Fachdisziplin. Jahrelang schien der Fortschritt minimal. Ich vertraute auf das Gesetz der Akkumulation und übte täglich, bis der Durchbruch gelang."
        },
        "outcomeMetric": {
            "ar": "مؤشر العزم والمثابرة: استثنائي (Grit Index: 4.8/5.0)",
            "en": "Grit Score: Elite Percentile (4.8/5.0)",
            "fr": "Score de ténacité (Grit) : Élite (4.8/5.0)",
            "hi": "दृढ़ता स्कोर: शीर्ष स्तर (4.8/5.0)",
            "de": "Grit-Score: Spitzenwert (4.8/5.0)"
        },
        "interpretation": {
            "ar": "تسجل استجابتك أعلى مستويات 'العزم' (High Grit) في مقياس داكوورث؛ أنت تدرك أن التميز الحقيقي لا يصنع بالومضات الخاطفة، بل بالصبر المنضبط في كواليس الرتابة اليومية.",
            "en": "Your narrative maps to the elite quintile on Duckworth's Grit Scale, recognizing that world-class impact is forged in unglamorous, disciplined consistency.",
            "fr": "Vous appartenez à l'élite de la ténacité selon Duckworth : vous savez que l'excellence se forge dans l'effort invisible et continu.",
            "hi": "यह दृष्टिकोण डकवर्थ के ग्रिट पैमाने के अनुसार सच्ची लगन और अटूट धैर्य का उत्कृष्ट उदाहरण है।",
            "de": "Sie erreichen Spitzenwerte auf der Grit-Skala: Wahre Meisterschaft wird in der stillen Ausdauer der täglichen Routine geschmiedet."
        },
        "advice": {
            "ar": "تذكر دائماً أن 'الملل' هو الفلتر البيولوجي الذي يطرد الهواة؛ عندما تشعر بالضجر من التكرار، اعلم أنك في غرفة الامتحان الفاصلة نحو الإتقان العالي.",
            "en": "Recognize that boredom is the cognitive filter separating dilettantes from true masters; when routine feels dry, neuroplastic consolidation is occurring.",
            "fr": "Sachez que la monotonie est le filtre qui élimine les amateurs : c'est là que se décide la vraie maîtrise.",
            "hi": "याद रखें कि जब काम में नीरसता लगे, तो समझें कि आप महारत हासिल करने के सबसे करीब हैं।",
            "de": "Begreifen Sie Monotonie als Filter: Wenn die Routine zäh wird, reift die Meisterschaft im Verborgenen heran."
        }
    },
    {
        "id": 30,
        "code": "DIAG-30",
        "instrument": {
            "ar": "مقياس تجارب الذروة والدهشة الوجودية المعتمد (Maslow PEQ / Hood M-Scale)",
            "en": "Peak Experience Questionnaire (PEQ - Maslow & Ralph Hood)",
            "fr": "Questionnaire des expériences paroxystiques (Maslow / Hood)",
            "hi": "मास्लो चरम अनुभव पैमाना (PEQ)",
            "de": "Peak Experience Questionnaire (PEQ - Maslow)"
        },
        "theory": {
            "ar": "سيكولوجية الكينونة وتحقيق الذات وتجاوزها (Abraham Maslow)",
            "en": "Abraham Maslow: Transpersonal Psychology & Peak Experiences",
            "fr": "Psychologie transpersonnelle d'Abraham Maslow et dépassement de soi",
            "hi": "अब्राहम मास्लो: आत्म-साक्षात्कार और चरम अनुभव",
            "de": "Abraham Maslow: Transpersonale Psychologie & Gipfelerlebnisse"
        },
        "construct": {
            "ar": "تجارب الذروة الوجدانية، ذوبان الأنا الضيقة، والاتصال العضوي بالكون",
            "en": "Peak Experiences, Ego Transcendence & Oceanic Unity",
            "fr": "Expériences paroxystiques, dissolution de l'ego et unité cosmique",
            "hi": "अहंकार से मुक्ति और ब्रह्मांडीय एकता की अनुभूति",
            "de": "Gipfelerlebnisse, Ego-Auflösung & Ozeanische Verbundenheit"
        },
        "diagnosticTarget": {
            "ar": "تشخيص قدرة الفرد على اختبار مشاعر الدهشة والخشوع الكوني التي تطهر الوعي من الصغائر اليومية وتمنحه استقراراً وجودياً.",
            "en": "Measuring capacity for transcendent awe and oceanic unity that cleanses consciousness of trivial anxiety.",
            "fr": "Mesure de la réceptivité à l'émerveillement et au sentiment d'unité universelle.",
            "hi": "अहंकार से ऊपर उठकर ब्रह्मांड के साथ गहरे जुड़ाव और शांति का अनुभव करने की क्षमता।",
            "de": "Diagnose der Empfänglichkeit für transpersonale Ehrfurcht und kosmische Verbundenheit."
        },
        "prompt": {
            "ar": "صف لحظة ذروة استثنائية عشتها في تأمل عميق أو وسط مهابة الطبيعة أو أمام عمل إنساني نبيل؛ شعرت فيها بذوبان الأنا وتلاشي مخاوفك، وغمرك شعور بالدهشة والاتصال المطلق بكل ما حولك؟",
            "en": "Describe a sacred peak experience—immersed in nature, deep contemplation, or witnessing supreme human grace—where petty ego concerns dissolved into overwhelming awe, unity, and timeless serenity?",
            "fr": "Racontez une expérience paroxystique où votre petit moi s'est effacé devant l'immensité de la nature ou la beauté d'un acte humain, vous emplissant d'une paix océanique ?",
            "hi": "किसी ऐसे चरम अनुभव का वर्णन करें जब प्रकृति में या गहरे ध्यान में आपके मन के सारे भय मिट गए और आप एक असीम शांति से भर गए?",
            "de": "Beschreiben Sie ein tiefes Gipfelerlebnis in der Natur oder Kontemplation, in dem das kleine Ich in ehrfürchtiger Verbundenheit mit dem Ganzen aufging?"
        },
        "defaultResponse": {
            "ar": "كنت أقف على قمة جبل شاهق وقت الغسق وسط صمت كوني مهيب. في تلك الثواني سكن عقلي تماماً، وذابت كل المخاوف والرغبات الأنانية؛ شعرت برهبة غامرة وامتنان لا حد له لوجودي في هذا الكون الفسيح، كذرة واعية تنبض بالحب ومتصلة بكل شجرة ونجمة وروح.",
            "en": "Standing upon an isolated mountain crest at dusk in sacred silence. My analytical mind fell dead quiet; trivial anxieties and selfish strivings dissolved completely. An oceanic awe and reverent gratitude swept through me: I was an atom of conscious stardust, utterly at one with every tree, galaxy, and sentient soul.",
            "fr": "Au sommet d'une montagne au crépuscule, dans un silence sacré. Tout bruit mental s'est tu. J'ai ressenti une gratitude infinie d'être une étincelle de conscience reliée au cosmos tout entier.",
            "hi": "पहाड़ की चोटी पर सूर्यास्त के समय पूर्ण सन्नाटे में खड़ा था। उस क्षण मन के सारे भय मिट गए और पूरे ब्रह्मांड के साथ एक गहरी शांति और कृतज्ञता का अहसास हुआ।",
            "de": "Auf einem einsamen Berggipfel in der Abenddämmerung. Alle Alltagsängste lösten sich auf in ehrfürchtiger Dankbarkeit für das Wunder bewussten Seins im Kosmos."
        },
        "outcomeMetric": {
            "ar": "مؤشر التسامي بالذات: ذروة روحية مكتملة (Self-Transcendence Index: 98%)",
            "en": "Self-Transcendence Quotient: Peak Actualization (98%)",
            "fr": "Transendance du soi : Sommet spirituel (98%)",
            "hi": "आत्म-उत्थान सूचकांक: चरम स्तर (98%)",
            "de": "Selbsttranszendenz-Index: Vollendete Reife (98%)"
        },
        "interpretation": {
            "ar": "تختبر بدقة ما أسماه ماسلو 'تجارب الذروة' (Peak Experiences) في كتابه 'نحو سيكولوجية الكينونة'؛ هذه الخبرات هي أقصى درجات الصحة النفسية والتسامي بالذات، وتمنحك سكينة وجودية لا تتزعزع.",
            "en": "Your narrative exemplifies Maslow's 'Peak Experience' in its purest clinical transpersonal form, indicating supreme psychological health and ego transcendence.",
            "fr": "Vous touchez au sommet de la pyramide de Maslow : l'expérience paroxystique qui irrigue l'âme d'une paix inaltérable.",
            "hi": "यह दृष्टिकोण मास्लो के अनुसार आत्म-साक्षात्कार और ब्रह्मांडीय कृतज्ञता का सर्वोच्च स्तर है।",
            "de": "Sie erleben Gipfelerlebnisse nach Maslow in ihrer reinsten Form: der Beweis für höchste seelische Ganzwerdung und existenzielle Tiefe."
        },
        "advice": {
            "ar": "جدول في حياتك خلوات منتظمة في الطبيعة دون أجهزة رقمية؛ فاستحضار هذه الدهشة هو المعين الصافي الذي يغسل غبار الأيام ويجدد روحك.",
            "en": "Schedule solitary wilderness pilgrimages regularly; drinking from the well of cosmic awe is the sovereign cure for the triviality of modern existence.",
            "fr": "Accordez-vous régulièrement des retraites silencieuses dans la nature pour raviver la flamme de l'émerveillement sacré.",
            "hi": "प्रकृति के सान्निध्य में बिना मोबाइल के समय बिताएं; यह विस्मय आपके मन को तरोताजा रखेगा।",
            "de": "Suchen Sie regelmäßig die einsame Stille der Natur; die Erfahrung existenzieller Ehrfurcht heilt die Seele vom Lärm der Welt."
        }
    }
];

// Expose to window for browser runtime
window.ESSAY_QUESTIONS_LIST = ESSAY_QUESTIONS;

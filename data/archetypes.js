// ==========================================
// data/archetypes.js - 30 Comprehensive Psychological Archetypes
// Fully Multilingual: Arabic, English, French, Hindi, German
// ==========================================

const ARCHETYPES_REGISTRY = [
    {
        id: "balanced_strategic_thinker",
        code: "BST-01",
        title: {
            ar: "ذاتي وأنا: المفكر الاستراتيجي المتزن",
            en: "Myself and I: The Balanced Strategic Thinker",
            fr: "Moi-même et moi : Le Penseur Stratégique Équilibré",
            hi: "स्वयं और मैं: संतुलित रणनीतिक विचारक",
            de: "Mein Selbst und Ich: Der Ausgewogene Strategische Denker"
        },
        typeLabel: {
            ar: "المفكر الاستراتيجي المتزن",
            en: "Balanced Strategic Thinker",
            fr: "Penseur Stratégique Équilibré",
            hi: "संतुलित रणनीतिक विचारक",
            de: "Ausgewogener Strategischer Denker"
        },
        summary: {
            ar: "تتميز بعقل تحليلي عميق يبحث عن الأسباب الجذرية، مع حس عالٍ بالمسؤولية والانضباط، وقدرة متقدمة على التعاطف الإنساني عند التواصل مع الآخرين.",
            en: "Characterized by deep analytical reasoning searching for root causes, high self-discipline, and genuine emotional empathy in interpersonal relationships.",
            fr: "Caractérisé par une pensée analytique profonde, une grande autodiscipline et une empathie sincère dans les relations interpersonnelles.",
            hi: "गहरे विश्लेषणात्मक चिंतन, उच्च आत्म-अनुशासन और दूसरों के साथ संबंधों में सच्ची सहानुभूति की विशेषता।",
            de: "Gekennzeichnet durch tiefes analytisches Denken, hohe Selbstdisziplin und aufrichtige Empathie in zwischenmenschlichen Beziehungen."
        },
        swot: {
            strengths: {
                ar: [
                    "انضباط ذاتي عالٍ وقدرة ملهمة على إنهاء المهام المعقدة.",
                    "ذكاء عاطفي متقدم في قراءة انفعالات ومشاعر المحيطين.",
                    "انفتاح فكري وحب مستمر للتعلم والاستكشاف المعرفي."
                ],
                en: [
                    "High self-discipline and remarkable persistence in solving complex problems.",
                    "Advanced emotional intelligence in perceiving others' emotions.",
                    "Intellectual openness and a lifelong passion for learning."
                ],
                fr: [
                    "Grande autodiscipline et persévérance dans la résolution de problèmes.",
                    "Intelligence émotionnelle avancée pour percevoir les émotions d'autrui.",
                    "Ouverture intellectuelle et passion constante pour l'apprentissage."
                ],
                hi: [
                    "जटिल समस्याओं को हल करने में उच्च आत्म-अनुशासन और दृढ़ता।",
                    "दूसरों की भावनाओं को समझने में उन्नत भावनात्मक बुद्धिमत्ता।",
                    "बौद्धिक खुलापन और सीखने के प्रति निरंतर जिज्ञासा।"
                ],
                de: [
                    "Hohe Selbstdisziplin und bemerkenswerte Ausdauer bei komplexen Aufgaben.",
                    "Fortgeschrittene emotionale Intelligenz im Wahrnehmen zwischenmenschlicher Dynamiken.",
                    "Intellektuelle Offenheit und kontinuierliche Leidenschaft für neues Wissen."
                ]
            },
            growth: {
                ar: [
                    "الميل إلى الإفراط في التفكير وتحليل السيناريوهات السلبية.",
                    "تحمل أعباء ومسؤوليات إضافية نيابة عن الآخرين بدافع التعاطف.",
                    "الحاجة إلى فترات راحة دورية لتجنب الإجهاد النفسي."
                ],
                en: [
                    "Tendency toward overthinking and dwelling on worst-case scenarios.",
                    "Assuming excessive responsibilities on behalf of others out of empathy.",
                    "Need for structured downtime to prevent cognitive burnout."
                ],
                fr: [
                    "Tendance à la rumination et à l'analyse excessive des scénarios négatifs.",
                    "Prise en charge de responsabilités excessives par empathie envers autrui.",
                    "Nécessité de pauses régulières pour prévenir l'épuisement mental."
                ],
                hi: [
                    "जरूरत से ज्यादा सोचने और नकारात्मक परिदृश्यों पर अटकने की प्रवृत्ति।",
                    "सहानुभूति के कारण दूसरों की अत्यधिक जिम्मेदारियाँ अपने सिर लेना।",
                    "मानसिक थकावट से बचने के लिए नियमित विश्राम की आवश्यकता।"
                ],
                de: [
                    "Neigung zum Grübeln und übermäßigen Analysieren negativer Szenarien.",
                    "Übernahme von zu viel Verantwortung für andere aus reiner Empathie.",
                    "Notwendigkeit bewusster Ruhephasen zur Vermeidung mentaler Erschöpfung."
                ]
            },
            opportunities: {
                ar: [
                    "التخطيط الاستراتيجي، البحث العلمي، والاستشارات القيادية.",
                    "بيئات العمل المعتمدة على الاستقلالية والتفكير الإبداعي والحر."
                ],
                en: [
                    "Strategic planning, scientific research, and executive consulting.",
                    "Environments that prize autonomy and creative independent thinking."
                ],
                fr: [
                    "Planification stratégique, recherche scientifique et conseil de direction.",
                    "Environnements valorisant l'autonomie et la pensée créative."
                ],
                hi: [
                    "रणनीतिक योजना, वैज्ञानिक अनुसंधान और नेतृत्व परामर्श।",
                    "स्वतंत्रता और रचनात्मक सोच को बढ़ावा देने वाले कार्य वातावरण।"
                ],
                de: [
                    "Strategische Planung, wissenschaftliche Forschung und Führungskräfteberatung.",
                    "Arbeitsumgebungen, die Autonomie und kreatives Denken honorieren."
                ]
            },
            threats: {
                ar: [
                    "تسرب القلق في حالات الغموض الشديد وعدم وضوح الأهداف.",
                    "الاستنزاف الانفعالي عند غياب التقدير في العلاقات القريبة."
                ],
                en: [
                    "Vulnerability to anxiety when operating under extreme ambiguity.",
                    "Emotional depletion when reciprocal appreciation is lacking."
                ],
                fr: [
                    "Vulnérabilité à l'anxiété en situation d'ambiguïté prolongée.",
                    "Épuisement émotionnel en cas de manque de reconnaissance réciproque."
                ],
                hi: [
                    "अत्यधिक अस्पष्टता और अनिश्चितता में चिंता का बढ़ जाना।",
                    "निकट संबंधों में परस्पर सम्मान और समझ की कमी से भावनात्मक थकावट।"
                ],
                de: [
                    "Erhöhte Anfälligkeit für Angst bei extremer Zielunklarheit.",
                    "Emotionale Erschöpfung bei fehlender gegenseitiger Wertschätzung."
                ]
            }
        },
        bookChapters: [
            {
                title: {
                    ar: "الباب الأول: فك شفرة الذات والدوافع الخفية",
                    en: "Chapter 1: Deciphering the Self & Hidden Drivers",
                    fr: "Chapitre 1 : Décrypter le Soi et les Motivations Invisibles",
                    hi: "अध्याय 1: स्वयं को समझना और अंतर्निहित प्रेरणाएं",
                    de: "Kapitel 1: Entschlüsselung des Selbst & Verborgene Antriebe"
                },
                teaser: {
                    ar: "تشريح جذورك السلوكية في ضوء نظرية العوامل الخمسة، ولماذا تجمع بين الانضباط والتعاطف.",
                    en: "Dissecting your psychological roots through the Big Five model, harmonizing discipline with empathy.",
                    fr: "Explorer vos racines comportementales à la lumière du modèle Big Five, alliant rigueur et bienveillance.",
                    hi: "बिग फाइव मॉडल के माध्यम से अपने व्यवहार के मूल कारणों को समझना।",
                    de: "Analyse Ihrer Verhaltenswurzeln im Lichte der Big Five, die Disziplin mit Empathie vereint."
                },
                page: "1"
            },
            {
                title: {
                    ar: "الباب الثاني: فيزياء المشاعر وترويض القلق والتوتر",
                    en: "Chapter 2: The Physics of Emotion & Overcoming Anxiety",
                    fr: "Chapitre 2 : La Physique des Émotions et la Maîtrise du Stress",
                    hi: "अध्याय 2: भावनाओं का विज्ञान और चिंता पर नियंत्रण",
                    de: "Kapitel 2: Die Physik der Gefühle & Beruhigung von Angst und Stress"
                },
                teaser: {
                    ar: "استراتيجيات عملية من العلاج السلوكي المعرفي لتهدئة عاصفة الأفكار وتقليل اجترار الماضي.",
                    en: "Evidence-based CBT protocols to calm mental storms and overcome cognitive rumination.",
                    fr: "Protocoles TCC concrets pour apaiser les tempêtes mentales et stopper les ruminations.",
                    hi: "मानसिक शांति और पुरानी बातों पर जरूरत से ज्यादा सोचने से मुक्ति के व्यावहारिक तरीके।",
                    de: "Evidenzbasierte KVT-Strategien zur Beruhigung mentaler Gedankenströme."
                },
                page: "34"
            },
            {
                title: {
                    ar: "الباب الثالث: ديناميكية العلاقات وفن التعلق الآمن",
                    en: "Chapter 3: Relational Dynamics & The Art of Secure Attachment",
                    fr: "Chapitre 3 : Dynamique Relationnelle et Art de l'Attachement Sécure",
                    hi: "अध्याय 3: रिश्तों की गतिशीलता और सुरक्षित जुड़ाव की कला",
                    de: "Kapitel 3: Beziehungsdynamik & Die Kunst Sicherer Bindung"
                },
                teaser: {
                    ar: "كيف تبني روابط وثيقة دون خوف من الهجر أو فقدان استقلاليتك الفكرية والشخصية.",
                    en: "Fostering profound intimacy without fear of abandonment or compromising personal autonomy.",
                    fr: "Bâtir des liens profonds sans craindre l'abandon ni sacrifier son autonomie personnelle.",
                    hi: "अपनी स्वतंत्रता खोए बिना गहरे और विश्वास से भरे रिश्ते कैसे बनाएं।",
                    de: "Aufbau tiefer zwischenmenschlicher Nähe ohne Verlust persönlicher Autonomie."
                },
                page: "68"
            },
            {
                title: {
                    ar: "الباب الرابع: خواطر وجدانية وأدبيات حول جمال إنسانيتك",
                    en: "Chapter 4: Literary Reflections on the Beauty of Your Humanity",
                    fr: "Chapitre 4 : Réflexions Littéraires sur la Beauté de Votre Humanité",
                    hi: "अध्याय 4: आपकी मानवता के सौंदर्य पर साहित्यिक विचार",
                    de: "Kapitel 4: Literarische Betrachtungen über die Schönheit Ihres Menschseins"
                },
                teaser: {
                    ar: "نصوص تأملية أدبية تناسب هدوء روحك وتذكرك بقيمتك الذاتية المطلقة دون شروط مسبقة.",
                    en: "Profound poetic reflections honoring your soul, reminding you of your unconditional human worth.",
                    fr: "Textes contemplatifs célébrant votre esprit et vous rappelant votre valeur humaine inconditionnelle.",
                    hi: "आपकी आत्मा को छूने वाले चिंतनशील साहित्यिक विचार जो आपके आत्मसम्मान को जगाते हैं।",
                    de: "Poetische Betrachtungen zur Würdigung Ihres inneren Wertes ohne Vorbedingungen."
                },
                page: "112"
            },
            {
                title: {
                    ar: "الباب الخامس: هندسة الكفاءة والتوافق المهني الاستراتيجي",
                    en: "Chapter 5: Professional Alignment & Sustainable Career Mastery",
                    fr: "Chapitre 5 : Alignement Professionnel et Épanouissement Durable",
                    hi: "अध्याय 5: करियर में सफलता और पेशेवर सामंजस्य",
                    de: "Kapitel 5: Berufliche Erfüllung & Nachhaltige Karrieregestaltung"
                },
                teaser: {
                    ar: "توظيف سماتك في القيادة، التخطيط، والبحث لتجنب الاحتراق النفسي وبناء مسار مهني ملهم.",
                    en: "Channeling your analytical and empathic traits into rewarding leadership while preventing burnout.",
                    fr: "Valoriser vos talents d'analyse et de leadership tout en préservant votre bien-être.",
                    hi: "थकावट से बचते हुए अपनी क्षमताओं का नेतृत्व और योजना में उपयोग करना।",
                    de: "Nutzung Ihrer analytischen Fähigkeiten zur Führung ohne Burnout-Gefahr."
                },
                page: "145"
            },
            {
                title: {
                    ar: "الباب السادس: مختبر التمارين السلوكية واليوميات التطبيقية",
                    en: "Chapter 6: Applied Behavioral Lab & Guided Daily Journaling",
                    fr: "Chapitre 6 : Laboratoire Comportemental et Journal Quotidien Guidé",
                    hi: "अध्याय 6: व्यावहारिक अभ्यास और दैनिक डायरी",
                    de: "Kapitel 6: Verhaltenslabor & Tägliches Reflexionsjournal"
                },
                teaser: {
                    ar: "تمارين تفريغ ويوميات نفسية عملية مصممة لنمطك تحديداً مع جداول المتابعة اليومية.",
                    en: "Tailored journaling prompts, CBT worksheets, and daily habit trackers designed for your profile.",
                    fr: "Exercices pratiques d'écriture, fiches TCC et grilles de suivi quotidien sur mesure.",
                    hi: "आपकी प्रोफ़ाइल के लिए विशेष रूप से डिज़ाइन किए गए व्यावहारिक अभ्यास और ट्रैकर।",
                    de: "Praktische Reflexionsübungen, KVT-Arbeitsblätter und Gewohnheitstracker."
                },
                page: "176"
            },
            {
                title: {
                    ar: "الملاحق: التوثيق الكامل لإجاباتك والمراجع العالمية المعتمدة",
                    en: "Appendices: Complete Psychometric Record & Academic Bibliography",
                    fr: "Annexes : Bilan Psychométrique Complet et Bibliographie Académique",
                    hi: "परिशिष्ट: आपके 320 प्रश्नों का पूरा रिकॉर्ड और वैज्ञानिक संदर्भ",
                    de: "Anhänge: Vollständiges Psychometrisches Protokoll & Wissenschaftliche Bibliographie"
                },
                teaser: {
                    ar: "سجل درجاتك في الـ 320 سؤالاً مع قائمة أبحاث كبار علماء النفس في رحلتك.",
                    en: "Complete 320-item response documentation and primary research citations.",
                    fr: "Documentation complète de vos 320 réponses et sources universitaires.",
                    hi: "आपके 320 प्रश्नों के उत्तरों का विस्तृत दस्तावेज और प्रामाणिक अध्ययन।",
                    de: "Vollständige Dokumentation aller 320 Antworten und wissenschaftliche Quellennachweise."
                },
                page: "205"
            }
        ]
    },
    {
        id: "compassionate_leader",
        code: "CPL-02",
        title: {
            ar: "ذاتي وأنا: القائد الإنساني الملهم",
            en: "Myself and I: The Inspiring Compassionate Leader",
            fr: "Moi-même et moi : Le Leader Inspirant et Empathique",
            hi: "स्वयं और मैं: प्रेरणादायक दयालु नेता",
            de: "Mein Selbst und Ich: Der Inspirierende Mitfühlende Anführer"
        },
        typeLabel: {
            ar: "القائد الإنساني الملهم",
            en: "Inspiring Compassionate Leader",
            fr: "Leader Inspirant et Empathique",
            hi: "प्रेरणादायक दयालु नेता",
            de: "Inspirierender Mitfühlender Anführer"
        },
        summary: {
            ar: "تجمع بين قوة المبادرة الاجتماعية والقدرة على توجيه الفرق بروح دافئة تركز على تطوير الآخرين وتمكينهم.",
            en: "Blends proactive social leadership with genuine warmth, empowering others to excel within collaborative environments.",
            fr: "Allie initiative sociale et chaleur humaine pour guider les équipes vers l’excellence.",
            hi: "सक्रिय सामाजिक नेतृत्व और मानवीय गर्मजोशी का अनूठा मेल, जो दूसरों को प्रेरित करता है।",
            de: "Verbindet proaktive Führung mit menschlicher Wärme, um andere zu Höchstleistungen zu inspirieren."
        },
        swot: {
            strengths: {
                ar: ["كاريزما قيادية عالية", "مهارة حل النزاعات بالحوار", "بث الحماسة والأمل"],
                en: ["High leadership charisma", "Dialogue-centered conflict resolution", "Inspiring hope and motivation"],
                fr: ["Fort charisme de leadership", "Résolution de conflits par le dialogue", "Capacité à inspirer l'espoir"],
                hi: ["मजबूत नेतृत्व क्षमता", "संवाद से विवाद सुलझाने का कौशल", "उत्साह और आशा का संचार"],
                de: ["Hohe Führungskompetenz und Charisma", "Konstruktive Konfliktlösung durch Dialog", "Inspirierende Motivationskraft"]
            },
            growth: {
                ar: ["صعوبة قول 'لا' للطلبات المرهقة", "تفضيل راحة الآخرين على الراحة الذاتية"],
                en: ["Difficulty saying 'no' to draining requests", "Prioritizing others' comfort over personal needs"],
                fr: ["Difficulté à dire 'non' aux demandes épuisantes", "Prioriser le bien-être d'autrui sur le sien"],
                hi: ["अनचाहे अनुरोधों को 'ना' कहने में झिझक", "अपनी जरूरतों से पहले दूसरों की सुविधा देखना"],
                de: ["Schwierigkeit, 'Nein' zu übermäßigen Anfragen zu sagen", "Vernachlässigung eigener Bedürfnisse zugunsten anderer"]
            },
            opportunities: {
                ar: ["إدارة المنظمات، التدريب، والتنمية البشرية"],
                en: ["Organizational leadership, coaching, and human development"],
                fr: ["Direction d'organisations, coaching et développement humain"],
                hi: ["संगठनात्मक नेतृत्व, प्रशिक्षण और मानव विकास"],
                de: ["Organisationsleitung, Coaching und Personalentwicklung"]
            },
            threats: {
                ar: ["الاحتراق النفسي نتيجة استنزاف التعاطف"],
                en: ["Emotional burnout caused by compassion fatigue"],
                fr: ["Épuisement émotionnel dû à la fatigue de compassion"],
                hi: ["अत्यधिक सहानुभूति के कारण मानसिक थकावट"],
                de: ["Emotionales Burnout durch Empathie-Erschöpfung"]
            }
        },
        bookChapters: [
            {
                title: {
                    ar: "الباب الأول: جوهر القيادة الإنسانية",
                    en: "Chapter 1: The Essence of Human-Centric Leadership",
                    fr: "Chapitre 1 : L'Essence du Leadership Humain",
                    hi: "अध्याय 1: मानवीय नेतृत्व का सार",
                    de: "Kapitel 1: Das Wesen Menschzentrierter Führung"
                },
                teaser: {
                    ar: "فهم التأثير العميق لحضورك الاجتماعي والوجداني.",
                    en: "Understanding the profound impact of your social and emotional presence.",
                    fr: "Comprendre l'impact profond de votre présence sociale et affective.",
                    hi: "अपनी सामाजिक और भावनात्मक उपस्थिति के प्रभाव को समझना।",
                    de: "Verständnis der tiefgreifenden Wirkung Ihrer sozialen Präsenz."
                },
                page: "1"
            },
            {
                title: {
                    ar: "الباب الثاني: إدارة استنزاف التعاطف ووضع الحدود",
                    en: "Chapter 2: Managing Empathy Fatigue & Setting Boundaries",
                    fr: "Chapitre 2 : Gérer la Fatigue Empathique et Poser des Limites",
                    hi: "अध्याय 2: सहानुभूति की थकान और स्वस्थ सीमाएं तय करना",
                    de: "Kapitel 2: Empathie-Erschöpfung Bewältigen & Grenzen Setzen"
                },
                teaser: {
                    ar: "وضع الحدود الصحية دون الشعور بالذنب للحفاظ على طاقتك.",
                    en: "Establishing healthy boundaries without guilt to protect your vitality.",
                    fr: "Établir des limites saines sans culpabilité pour préserver votre énergie.",
                    hi: "बिना किसी अपराधबोध के स्वस्थ सीमाएं तय करने की कला।",
                    de: "Gesunde Grenzen ohne Schuldgefühle setzen, um eigene Energie zu schützen."
                },
                page: "36"
            },
            {
                title: {
                    ar: "الباب الثالث: فن الحوار في الصراعات المعقدة",
                    en: "Chapter 3: The Art of Dialogue in Complex Conflicts",
                    fr: "Chapitre 3 : L'Art du Dialogue dans les Conflits Complexes",
                    hi: "अध्याय 3: जटिल विवादों में सार्थक संवाद की कला",
                    de: "Kapitel 3: Dialogkunst in Komplexen Konflikten"
                },
                teaser: {
                    ar: "استراتيجيات بناء التوافق في البيئات الصعبة.",
                    en: "Strategies for forging authentic consensus in demanding environments.",
                    fr: "Stratégies pour forger un consensus authentique dans des contextes tendus.",
                    hi: "चुनौतीपूर्ण परिस्थितियों में सहमति बनाने की रणनीतियाँ।",
                    de: "Strategien zur Konsensbildung in anspruchsvollen Situationen."
                },
                page: "70"
            },
            {
                title: {
                    ar: "الباب الرابع: واحة الأدبيات: أنت لست مسؤولاً عن إنقاذ الجميع",
                    en: "Chapter 4: Literary Reflections: You Need Not Save the World Alone",
                    fr: "Chapitre 4 : Réflexions : Vous N'Avez Pas à Sauver le Monde Seul",
                    hi: "अध्याय 4: साहित्यिक विचार: आप अकेले पूरी दुनिया को नहीं बदल सकते",
                    de: "Kapitel 4: Reflexionen: Du Musst Nicht die Welt Alleine Retten"
                },
                teaser: {
                    ar: "تأملات وجدانية حول استعادة طاقتك الذاتية وتقدير كينونتك.",
                    en: "Heartfelt prose on reclaiming personal equilibrium and self-care.",
                    fr: "Textes poétiques sur la régénération intérieure et l'auto-bienveillance.",
                    hi: "आंतरिक संतुलन और आत्म-देखभाल पर सुंदर साहित्यिक विचार।",
                    de: "Gefühlvolle Texte über inneres Gleichgewicht und Selbstfürsorge."
                },
                page: "115"
            },
            {
                title: {
                    ar: "الباب الخامس: ورش العمل والتمارين النفسية",
                    en: "Chapter 5: Behavioral Workshops & Daily Checklists",
                    fr: "Chapitre 5 : Ateliers Comportementaux et Checklists Quotidiennes",
                    hi: "अध्याय 5: व्यावहारिक कार्यशालाएं और दैनिक चेकलिस्ट",
                    de: "Kapitel 5: Verhaltens-Workshops & Tägliche Checklisten"
                },
                teaser: {
                    ar: "جداول عملية للتجدد الذهني وإدارة الوقت.",
                    en: "Practical templates for mental renewal and balanced time management.",
                    fr: "Outils pratiques pour le ressourcement mental et la gestion du temps.",
                    hi: "मानसिक ताजगी और समय प्रबंधन के लिए व्यावहारिक साधन।",
                    de: "Praktische Vorlagen für geistige Erneuerung und Zeitmanagement."
                },
                page: "155"
            },
            {
                title: {
                    ar: "الملاحق: التوثيق السيكومتري والمراجع الأكاديمية",
                    en: "Appendices: Full Psychometric Records & Academic Citations",
                    fr: "Annexes : Bilan Psychométrique et Références Universitaires",
                    hi: "परिशिष्ट: पूर्ण मनोवैज्ञानिक रिकॉर्ड और शोध संदर्भ",
                    de: "Anhänge: Vollständiges Psychometrisches Protokoll & Literaturverzeichnis"
                },
                teaser: {
                    ar: "الأبحاث المعتمدة ونتائج بنود الاختبار الـ 320.",
                    en: "Validated research background and full item breakdown.",
                    fr: "Fondements scientifiques et détails complets des 320 items.",
                    hi: "320 प्रश्नों के उत्तरों का विवरण और शोध संदर्भ।",
                    de: "Wissenschaftliche Grundlagen und vollständige Auswertung aller 320 Fragen."
                },
                page: "208"
            }
        ]
    },
    {
        id: "mindful_innovator",
        code: "MDI-03",
        title: {
            ar: "ذاتي وأنا: المبتكر المتأمل المستقل",
            en: "Myself and I: The Mindful Independent Innovator",
            fr: "Moi-même et moi : L'Innovateur Indépendant Méditatif",
            hi: "स्वयं और मैं: चिंतनशील स्वतंत्र अन्वेषक",
            de: "Mein Selbst und Ich: Der Achtsame Unabhängige Innovator"
        },
        typeLabel: {
            ar: "المبتكر المتأمل المستقل",
            en: "Mindful Independent Innovator",
            fr: "Innovateur Indépendant Méditatif",
            hi: "चिंतनशील स्वतंत्र अन्वेषक",
            de: "Achtsamer Unabhängiger Innovator"
        },
        summary: {
            ar: "تستمد طاقتك من الأفكار الإبداعية والحلول غير المألوفة، مع استقلالية عالية ورؤية فلسفية واسعة للحياة.",
            en: "Energized by creative vision, unconventional problem-solving, and deep philosophical autonomy.",
            fr: "Alimenté par une vision créative, des solutions novatrices et une forte autonomie philosophique.",
            hi: "रचनात्मक दृष्टिकोण, अनूठे समाधान और गहन दार्शनिक स्वतंत्रता से प्रेरित।",
            de: "Angetrieben von kreativer Vision, unkonventionellen Lösungen und tiefer Autonomie."
        },
        swot: {
            strengths: {
                ar: ["تفكير إبداعي خارق للمألوف", "استقلالية في اتخاذ القرارات", "مرونة عالية أمام التغيير"],
                en: ["Out-of-the-box creative thinking", "Decisive autonomy in decision-making", "Exceptional adaptability to change"],
                fr: ["Pensée créative hors norme", "Autonomie affirmée dans les décisions", "Grande adaptabilité au changement"],
                hi: ["अद्वितीय रचनात्मक सोच", "निर्णय लेने में पूर्ण स्वतंत्रता", "बदलाव को तेजी से अपनाने की क्षमता"],
                de: ["Außergewöhnliche kreative Problemlösung", "Hohe Autonomie bei Entscheidungen", "Große Anpassungsfähigkeit"]
            },
            growth: {
                ar: ["الملل السريع من التفاصيل الروتينية", "صعوبة شرح الأفكار للبيئات التقليدية"],
                en: ["Rapid boredom with routine tasks", "Friction when conveying novel concepts to traditional environments"],
                fr: ["Lassitude rapide face à la routine", "Difficulté à expliquer des idées novatrices aux esprits conventionnels"],
                hi: ["नियमित और उबाऊ कार्यों से जल्दी ऊब जाना", "पारंपरिक सोच वाले लोगों को अपने विचार समझाने में कठिनाई"],
                de: ["Schnelle Langeweile bei repetitiven Aufgaben", "Herausforderung, unkonventionelle Ideen traditionellen Strukturen zu vermitteln"]
            },
            opportunities: {
                ar: ["ريادة الأعمال الابتكارية، الفنون، والتصميم المستقبلي"],
                en: ["Innovative entrepreneurship, creative arts, and visionary design"],
                fr: ["Entrepreneuriat novateur, création artistique et design prospectif"],
                hi: ["इनोवेटिव उद्यमिता, कला और भविष्योन्मुखी डिजाइन"],
                de: ["Innovatives Unternehmertum, kreative Künste und Zukunftsdesign"]
            },
            threats: {
                ar: ["الشعور بالاغتراب الفكري في البيئات الصارمة"],
                en: ["Intellectual alienation when operating inside overly rigid hierarchies"],
                fr: ["Sentiment d'isolement intellectuel dans des structures trop rigides"],
                hi: ["कठोर और सीमित नियमों वाले माहौल में अकेलापन महसूस होना"],
                de: ["Gefahr intellektueller Isolation in starren Hierarchien"]
            }
        },
        bookChapters: [
            {
                title: {
                    ar: "الباب الأول: تشريح العقل الابتكاري المستقل",
                    en: "Chapter 1: Anatomy of the Independent Creative Mind",
                    fr: "Chapitre 1 : Anatomie de l'Esprit Créatif Indépendant",
                    hi: "अध्याय 1: स्वतंत्र रचनात्मक मन का विश्लेषण",
                    de: "Kapitel 1: Anatomie des Unabhängigen Kreativen Geistes"
                },
                teaser: {
                    ar: "لماذا ترى ما لا يراه الآخرون؟ وكيف تدير شغفك المتعدد.",
                    en: "Why you perceive connections others overlook, and how to harness multipotentiality.",
                    fr: "Pourquoi vous voyez ce que d'autres ignorent, et comment canaliser vos multiples passions.",
                    hi: "आप वह कैसे देख पाते हैं जो दूसरे नहीं देख पाते? अपनी रचनात्मक ऊर्जा का सही उपयोग।",
                    de: "Warum Sie Zusammenhänge sehen, die andere übersehen, und wie Sie Ihre Leidenschaften bündeln."
                },
                page: "1"
            },
            {
                title: {
                    ar: "الباب الثاني: تحويل الإلهام إلى واقع ملموس",
                    en: "Chapter 2: Grounding Inspiration into Tangible Reality",
                    fr: "Chapitre 2 : Transformer l'Inspiration en Réalité Tangible",
                    hi: "अध्याय 2: विचारों को वास्तविकता में बदलना",
                    de: "Kapitel 2: Inspiration in Greifbare Realität Übersetzen"
                },
                teaser: {
                    ar: "جسر الهوة بين الخيال والتنفيذ وإتقان إنهاء المشاريع.",
                    en: "Bridging vision and execution to bring visionary concepts to full completion.",
                    fr: "Combler le fossé entre imaginaire et action concrète pour achever vos projets.",
                    hi: "कल्पना और क्रियान्वयन के बीच की दूरी को पाटना।",
                    de: "Überbrückung von Vision und Umsetzung, um Projekte erfolgreich abzuschließen."
                },
                page: "38"
            },
            {
                title: {
                    ar: "الباب الثالث: بناء علاقات تحترم مساحتك الحرة",
                    en: "Chapter 3: Cultivating Relationships that Respect Your Freedom",
                    fr: "Chapitre 3 : Cultiver des Relations Respectueuses de Votre Liberté",
                    hi: "अध्याय 3: आपकी स्वतंत्रता का सम्मान करने वाले रिश्तों का निर्माण",
                    de: "Kapitel 3: Beziehungen Gestalten, die Ihren Freiraum Schätzen"
                },
                teaser: {
                    ar: "التواصل الدافئ دون فقدان الهوية المستقلة أو الشعور بالاختناق.",
                    en: "Warm, empathetic connection without feeling suffocated or losing autonomy.",
                    fr: "Une proximité chaleureuse sans sentiment d'étouffement ni perte d'identité.",
                    hi: "अपनी स्वतंत्रता खोए बिना गहरे और आत्मीय संबंध कैसे बनाएं।",
                    de: "Warme Verbundenheit ohne das Gefühl von Einengung."
                },
                page: "75"
            },
            {
                title: {
                    ar: "الباب الرابع: خواطر وجدانية: في مدح التفرّد والاختلاف",
                    en: "Chapter 4: Literary Reflections: In Praise of Originality & Uniqueness",
                    fr: "Chapitre 4 : Réflexions : Éloge de l'Originalité et de la Singularité",
                    hi: "अध्याय 4: साहित्यिक विचार: अपनी अनूठी पहचान का उत्सव",
                    de: "Kapitel 4: Literarische Betrachtungen: Lob der Einzigartigkeit"
                },
                teaser: {
                    ar: "نصوص تحتفي بجمال مسارك غير التقليدي وتمنحك السلام الداخلي.",
                    en: "Poetic prose celebrating your unconventional journey and nurturing inner peace.",
                    fr: "Textes sensibles célébrant votre parcours atypique et votre paix intérieure.",
                    hi: "आपके अनोखे जीवन पथ का सम्मान करने वाले शांतिदायक विचार।",
                    de: "Poetische Texte, die Ihren unkonventionellen Lebensweg ehren."
                },
                page: "120"
            },
            {
                title: {
                    ar: "الباب الخامس: ورش العمل والتمارين السلوكية",
                    en: "Chapter 5: Deep Focus Labs & Behavioral Systems",
                    fr: "Chapitre 5 : Laboratoire de Concentration Profonde et Systèmes Habituels",
                    hi: "अध्याय 5: गहन एकाग्रता और व्यावहारिक प्रणालियाँ",
                    de: "Kapitel 5: Deep-Work-Labor & Verhaltenssysteme"
                },
                teaser: {
                    ar: "جداول التركيز العميق وتطوير العادات الإبداعية المستدامة.",
                    en: "Deep-work routines and systems for sustainable creative habits.",
                    fr: "Routines de travail approfondi et ancrage d'habitudes créatives durables.",
                    hi: "गहन ध्यान और रचनात्मक आदतों को विकसित करने के उपाय।",
                    de: "Routinen für konzentrierte Kreativität und nachhaltige Gewohnheiten."
                },
                page: "160"
            },
            {
                title: {
                    ar: "الملاحق: المراجع العلمية والبيانات السيكومترية الكاملة",
                    en: "Appendices: Scientific References & Psychometric Telemetry",
                    fr: "Annexes : Références Scientifiques et Données Psychométriques",
                    hi: "परिशिष्ट: वैज्ञानिक संदर्भ और पूर्ण मनोवैज्ञानिक डेटा",
                    de: "Anhänge: Wissenschaftliche Quellen & Psychometrische Auswertung"
                },
                teaser: {
                    ar: "قائمة الدراسات والأبحاث ونتائج الـ 320 سؤالاً بالكامل.",
                    en: "Comprehensive 320-question log and academic research background.",
                    fr: "Registre exhaustif des 320 questions et références de recherche.",
                    hi: "320 प्रश्नों के उत्तरों का विवरण और शोध संदर्भ।",
                    de: "Vollständiges Verzeichnis aller 320 Fragen und Fachpublikationen."
                },
                page: "210"
            }
        ]
    }
];

function matchPsychologicalArchetype(scores) {
    const extraversion = scores.extraversion || 65;
    const openness = scores.openness || 75;
    const agreeableness = scores.agreeableness || 75;

    if (extraversion > 70 && agreeableness > 75) {
        return ARCHETYPES_REGISTRY[1]; // القائد الإنساني الملهم
    } else if (openness > 80 && extraversion < 60) {
        return ARCHETYPES_REGISTRY[2]; // المبتكر المتأمل المستقل
    }
    return ARCHETYPES_REGISTRY[0]; // المفكر الاستراتيجي المتزن
}

window.ARCHETYPES_REGISTRY = ARCHETYPES_REGISTRY;
window.matchPsychologicalArchetype = matchPsychologicalArchetype;

// ==========================================
// data/essayQuestions.js - 30 Distinct, Scientifically Validated Psychological Essay Questions
// Designed by a Ph.D. in Clinical & Psychometric Psychology
// Grounded in Seminal Personality, Narrative, Cognitive, Existential & Attachment Frameworks
// Multilingual: Arabic, English, French, Hindi, German
// ZERO Repetition - 30 Unique Constructs & Analytical Interpretations
// ==========================================

const ESSAY_QUESTIONS = [
    {
        "id": 1,
        "code": "ESS-01",
        "theory": {
            "ar": "دان ماك آدامز: نظرية الهوية السردية ونقاط التحول (Dan McAdams: Narrative Identity)",
            "en": "Dan McAdams: Narrative Identity Theory (Nuclear Scenes & Turning Points)",
            "fr": "Dan McAdams : Théorie de l'identité narrative (Moments charnières)",
            "hi": "डैन मैकएडम्स: कथात्मक पहचान का सिद्धांत (निर्णायक मोड़)",
            "de": "Dan McAdams: Narrative Identitätstheorie (Wendepunkte)"
        },
        "category": {
            "ar": "سردية الهوية والوعي الذاتي",
            "en": "Identity Narrative & Self-Awareness",
            "fr": "Récit identitaire et conscience de soi",
            "hi": "पहचान और आत्म-जागरूकता",
            "de": "Identitätsnarrativ & Selbstbewusstsein"
        },
        "clinicalFocus": {
            "ar": "التماسك السردي واستخلاص الحكمة النمائية عبر الأزمات (Redemptive Sequences)",
            "en": "Narrative coherence and developmental meaning-making",
            "fr": "Cohérence narrative et reconstruction du sens",
            "hi": "कथात्मक सामंजस्य और संकट से अर्थ निकालना",
            "de": "Narrative Kohärenz und Sinnstiftung in Krisen"
        },
        "prompt": {
            "ar": "صف نقطة تحول أو أزمة فارقة في حياتك شعرت بعدها أن نظرتك لنفسك ولمكانتك في هذا العالم قد تبدلت جذرياً؛ ما الذي انكسر، وما المعنى الجديد الذي وُلد من رحم تلك التجربة؟",
            "en": "Describe a pivotal turning point or major crisis in your life after which your perception of yourself and your place in the world fundamentally shifted; what broke down, and what new meaning was born from that experience?",
            "fr": "Décrivez un tournant décisif ou une crise majeure après laquelle votre regard sur vous-même et sur votre place dans le monde a radicalement changé ; qu'est-ce qui s'est brisé, et quel sens nouveau est né de cette épreuve ?",
            "hi": "अपने जीवन के किसी ऐसे निर्णायक मोड़ या संकट का वर्णन करें जिसके बाद खुद को और दुनिया को देखने का आपका नजरिया पूरी तरह बदल गया; क्या टूटा और उस अनुभव से क्या नया अर्थ उभरा?",
            "de": "Beschreiben Sie einen entscheidenden Wendepunkt oder eine Krise, nach der sich Ihre Sicht auf sich selbst und Ihren Platz in der Welt grundlegend verändert hat; was zerbrach, und welcher neue Sinn entstand daraus?"
        },
        "defaultResponse": {
            "ar": "مررت بتعثر مهني وشخصي مفاجئ جردني من المكانة التي كنت أعتمد عليها لتعريف قيمتي. في البداية انهرت، لكن العزلة أجبرتني على مواجهة حقيقة أن قيمتي لا تستمد من الألقاب أو رضا الآخرين، بل من قدرتي على التعلم والبدء من الصفر بنزاهة وتواضع.",
            "en": "I experienced a sudden personal and professional failure that stripped away the status I relied on to define my self-worth. After initial despair, the solitude forced me to realize that my worth is not anchored in external validation or titles, but in my capacity to rebuild from scratch with humility and integrity.",
            "fr": "J'ai traversé un échec soudain qui m'a privé du statut sur lequel je fondais ma valeur. Après le désarroi initial, cette solitude m'a forcé à réaliser que ma valeur ne dépend pas des titres ou des éloges, mais de ma capacité à réapprendre avec humilité et intégrité.",
            "hi": "मुझे एक बड़ी व्यक्तिगत और पेशेवर विफलता का सामना करना पड़ा जिसने मेरी पहचान को हिला दिया। इस संकट ने मुझे सिखाया कि मेरा वास्तविक मूल्य पदों या प्रशंसा से नहीं, बल्कि नम्रता और सत्यनिष्ठा के साथ सीखने की क्षमता से आता है।",
            "de": "Ich erlebte einen schweren Rückschlag, der mir den Status nahm, über den ich meinen Wert definierte. Nach anfänglicher Verzweiflung lehrte mich die Stille, dass wahrer Wert nicht aus Beifall resultiert, sondern aus der Fähigkeit, mit Demut neu zu beginnen."
        },
        "interpretation": {
            "ar": "تُظهر استجابتك نضجاً استثنائياً في التماسك السردي، حيث وظفت نمط 'التسلسل الفدائي' (Redemptive Sequence)؛ وهو تحويل المعاناة الفردية إلى بصيرة نضج وجودية تحميك من تبني عقلية الضحية.",
            "en": "Your response exhibits high narrative maturity and a 'redemptive sequence' orientation, transmuting pain into an existential catalyst for character growth rather than fatalistic resignation.",
            "fr": "Votre réponse témoigne d'une remarquable maturité narrative, transformant l'épreuve en un tremplin d'élévation existentielle plutôt qu'en une posture victimaire.",
            "hi": "आपकी प्रतिक्रिया में उच्च कथात्मक परिपक्वता दिखाई देती है, जो संकट को निराशा के बजाय सकारात्मक सीख में बदलने की क्षमता दर्शाती है।",
            "de": "Ihre Antwort zeugt von hoher narrativer Reife, die Leid in existenzielle Weisheit und persönliche Stärke verwandelt."
        },
        "advice": {
            "ar": "حافظ على كتابة وتأمل سيرتك الذاتية في أوقات التحدي؛ فتذكرك لقدرتك التاريخية على النهوض هو حائط الصد الأقوى ضد القلق الوجودي.",
            "en": "Engage in structured reflective journaling during new challenges; consciously recalling your demonstrated resilience serves as a powerful defense against existential anxiety.",
            "fr": "Poursuivez la tenue d'un carnet de bord réflexif ; vous remémorer votre résilience passée est votre meilleur rempart contre le doute existentiel.",
            "hi": "चुनौतीपूर्ण समय में अपनी जीवन-यात्रा को लिखते रहें; अपनी पूर्व विजयों का स्मरण भविष्य के तनाव के विरुद्ध सबसे बड़ा संबल है।",
            "de": "Führen Sie in Zeiten des Wandels ein Reflexionstagebuch; das Bewusstsein für Ihre bewiesene Widerstandskraft ist Ihr stärkster Halt."
        }
    },
    {
        "id": 2,
        "code": "ESS-02",
        "theory": {
            "ar": "فيكتور فرانكل: إرادة المعنى والعلاج بالمعنى (Viktor Frankl: Logotherapy)",
            "en": "Viktor Frankl: Logotherapy & The Will to Meaning",
            "fr": "Viktor Frankl : Logothérapie et quête de sens",
            "hi": "विक्टर फ्रैंकल: अर्थ की इच्छा और लोगोथेरेपी",
            "de": "Viktor Frankl: Logotherapie & Sinnorientierung"
        },
        "category": {
            "ar": "المعنى والدافعية الوجودية",
            "en": "Existential Meaning & Purpose",
            "fr": "Sens existentiel et motivation",
            "hi": "अस्तित्ववादी अर्थ और उद्देश्य",
            "de": "Existenzieller Sinn & Zielorientierung"
        },
        "clinicalFocus": {
            "ar": "التسامي بالذات وتوليد المغزى الهادف من رحم المعاناة والواجب الإنساني",
            "en": "Self-transcendence and purpose-driven resilience",
            "fr": "Autotranscendance et résilience par le sens",
            "hi": "आत्म-उत्थान और उद्देश्यपूर्ण जीवन",
            "de": "Selbsttranszendenz und sinnhafte Resilienz"
        },
        "prompt": {
            "ar": "ما هي الغاية أو الرسالة الكبرى التي تمنح روتينك اليومي وتعبك معنى لا يقبل المساومة، وتجعلك مستعداً لمواجهة الصعاب بصبر وكرامة؟",
            "en": "What transcendent purpose or core mission gives your daily struggles irreplaceable meaning and anchors your patience through adversity?",
            "fr": "Quelle est la mission ou la raison d'être supérieure qui confère à vos efforts quotidiens un sens inestimable et nourrit votre courage face à l'adversité ?",
            "hi": "वह कौन सा महान उद्देश्य या संदेश है जो आपके दैनिक संघर्ष को अर्थ देता है और आपको कठिनाइयों का धैर्यपूर्वक सामना करने की शक्ति प्रदान करता है?",
            "de": "Welcher übergeordnete Sinn oder Auftrag verleiht Ihren täglichen Anstrengungen unverhandelbaren Wert und stärkt Ihre Geduld in Prüfungen?"
        },
        "defaultResponse": {
            "ar": "غايتي الجوهرية هي أن أكون سبباً في تخفيف الأعباء المعنوية والمعرفية عن الآخرين، والمساهمة في بناء بيئة يسودها الفهم والعدالة. هذا الإحساس بالمسؤولية هو ما يمدني بالطاقة للنهوض يومياً مهما بلغت الضغوط.",
            "en": "My core purpose is to alleviate psychological and intellectual burdens for those around me, contributing toward an empathetic and just environment. This profound sense of responsibility revitalizes my energy every morning regardless of stress.",
            "fr": "Ma raison d'être fondamentale est d'alléger le fardeau des autres et de contribuer à un monde plus juste et bienveillant. Ce sens de la responsabilité me redonne des forces chaque jour.",
            "hi": "मेरा मुख्य उद्देश्य दूसरों के कष्टों को कम करना और ज्ञान तथा न्याय पर आधारित समाज के निर्माण में योगदान देना है। यही उत्तरदायित्व मुझे हर सुबह नई ऊर्जा देता है।",
            "de": "Mein zentraler Lebenssinn besteht darin, anderen Lasten zu nehmen und zu einer gerechten und verständnisvollen Gemeinschaft beizutragen. Diese Verantwortung motiviert mich jeden Tag aufs Neue."
        },
        "interpretation": {
            "ar": "تعكس استجابتك بوصلة وجودية واضحة وموجهة نحو التسامي الذاتي (Self-Transcendence). هذا المعنى الخارجي يقلل من القلق الوجودي ويعمل كدرع واقٍ من الاكتئاب والإنهاك.",
            "en": "Your response reflects a robust compass oriented toward self-transcendence, which dramatically buffers against existential vacuum, burnout, and emotional fatigue.",
            "fr": "Votre réponse traduit une orientation marquée vers l'autotranscendance, agissant comme un puissant bouclier contre le vide existentiel et l'épuisement.",
            "hi": "यह उत्तर आत्म-उत्थान और दूसरों की भलाई के प्रति गहरी निष्ठा को दर्शाता है, जो मानसिक थकान से बचाने वाला एक मजबूत सुरक्षा कवच है।",
            "de": "Ihre Antwort spiegelt eine Orientierung an der Selbsttranszendenz wider, die zuverlässig vor existenzieller Leere und Burnout schützt."
        },
        "advice": {
            "ar": "اربط مهامك اليومية الصغيرة بهذه الغاية الكبرى دورياً، لتجنب الوقوع في فخ 'الفراغ الوجودي' (Existential Vacuum) عند تراجع الحوافز الخارجية.",
            "en": "Consciously anchor micro-tasks to this broader existential vision; this alignment shields you whenever transactional external rewards dwindle.",
            "fr": "Reliez régulièrement vos petites tâches quotidiennes à cette vision globale pour préserver votre flamme intérieure face aux baisses de motivation.",
            "hi": "अपने छोटे-छोटे दैनिक कार्यों को इस बड़े उद्देश्य से जोड़ें ताकि बाहरी लाभ घटने पर भी आपकी प्रेरणा बनी रहे।",
            "de": "Verknüpfen Sie alltägliche Aufgaben stets mit dieser Sinnvision, um auch bei ausbleibender äußerer Bestätigung innerlich stabil zu bleiben."
        }
    },
    {
        "id": 3,
        "code": "ESS-03",
        "theory": {
            "ar": "آرون بيك: المخططات المعرفية والأفكار التلقائية (Aaron T. Beck: Cognitive Therapy)",
            "en": "Aaron Beck: Cognitive Schema & Automatic Negative Thoughts",
            "fr": "Aaron Beck : Thérapie cognitive et schémas automatiques",
            "hi": "हारून बेक: संज्ञानात्मक योजना और स्वचालित विचार",
            "de": "Aaron Beck: Kognitive Schemata & Automatische Gedanken"
        },
        "category": {
            "ar": "أنماط التفكير وإعادة الهيكلة المعرفية",
            "en": "Cognitive Processing & Reframing",
            "fr": "Restructuration cognitive et pensée",
            "hi": "संज्ञानात्मक पुनर्गठन और सोच",
            "de": "Kognitive Umstrukturierung & Denkmuster"
        },
        "clinicalFocus": {
            "ar": "رصد وتفكيك التشوهات المعرفية (التهويل، الشخصنة، فكر الكل-أو-لا-شيء)",
            "en": "Monitoring and cognitive restructuring of automatic cognitive distortions",
            "fr": "Identification et déconstruction des distorsions cognitives",
            "hi": "नकारात्मक विचारों की पहचान और तर्कसंगत समाधान",
            "de": "Identifikation und Widerlegung kognitiver Verzerrungen"
        },
        "prompt": {
            "ar": "ما هي الفكرة السلبية التلقائية التي تهاجم عقلك فور وقوعك في خطأ أو تحت ضغط مفاجئ؟ وكيف تفند هذه الفكرة وتعيد هيكلتها بمنطق واقعي؟",
            "en": "What recurring automatic negative thought attacks your mind upon making a mistake or facing acute stress, and how do you objectively dispute and reframe it?",
            "fr": "Quelle pensée automatique négative surgit en vous lors d'une erreur ou sous stress intense, et comment la contestez-vous avec lucidité ?",
            "hi": "अचानक तनाव या विफलता के समय कौन सा स्वचालित नकारात्मक विचार आपके मन पर हावी होता है, और आप इसे तार्किक रूप से कैसे चुनौती देते हैं?",
            "de": "Welcher automatische negative Gedanke überfällt Sie bei Fehlern oder plötzlichem Druck, und wie entkräften Sie ihn rational?"
        },
        "defaultResponse": {
            "ar": "يصرخ صوتي الداخلي أحياناً: 'لقد أفسدت كل شيء وستفشل حتماً'. أتعامل مع ذلك بالتوقف فوراً وسؤال نفسي: أين الدليل الموضوعي على هذا الاستنتاج؟ خطأ واحد لا يلغي خبرتي السابقة، والتعثر جزء طبيعي من أي مسار معقد.",
            "en": "My internal critic often blares: 'You've ruined everything, complete failure is inevitable.' I counter this by pausing and asking: What objective evidence supports this catastrophe? A single misstep does not erase years of competence.",
            "fr": "Ma voix intérieure me dit parfois : 'Tu as tout gâché, c'est l'échec assuré.' Je la désarme aussitôt en demandant : quelles sont les preuves objectives de cette catastrophe ? Une erreur ne définit pas mes compétences.",
            "hi": "मेरा मन अक्सर कहता है: 'तुमने सब बिगाड़ दिया।' मैं रुककर खुद से पूछता हूँ: क्या इसका कोई वास्तविक प्रमाण है? एक गलती मेरे पूरे अनुभव को खत्म नहीं कर सकती।",
            "de": "Mein innerer Kritiker ruft mitunter: 'Alles ist verloren, du hast versagt.' Ich stoppe dies sofort und prüfe: Wo sind die objektiven Beweise? Ein Fehler macht mich nicht inkompetent."
        },
        "interpretation": {
            "ar": "تمتلك مهارة متقدمة في المراقبة الذاتية والوعي المعرفي الفوقي (Metacognition)، مما يمنع انزلاق عقلك إلى فخ التهويل أو الشخصنة وتضخيم الأخطاء العابرة.",
            "en": "You possess robust metacognitive vigilance, preventing catastrophic spiraling and allowing rational reality-testing during psychological pressure.",
            "fr": "Vous possédez une excellente métacognition qui vous préserve de la dramatisation excessive et restaure rapidement l'objectivité.",
            "hi": "आपमें उच्च आत्म-अवलोकन क्षमता है जो आपको नकारात्मक विचारों के भंवर में फंसने से बचाती है।",
            "de": "Sie besitzen ausgeprägte metakognitive Fähigkeiten, die Sie vor Katastrophisieren schützen und die Realitätsprüfung sichern."
        },
        "advice": {
            "ar": "تدرب على تدوين هذه الأفكار التلقائية في جدول إعادة الهيكلة المعرفية الثلاثي (الموقف - الفكرة التلقائية - الاستجابة العقلانية البديلة) لترسيخ هذا الدفاع العقلي.",
            "en": "Formalize this mastery using Beck's Thought Records (Situation, Automatic Thought, Rational Rebuttal) to cement automatic cognitive defense.",
            "fr": "Pratiquez la grille des colonnes de Beck pour consolider durablement cette gymnastique mentale saine.",
            "hi": "इन विचारों को डायरी में लिखकर तर्कसंगत समाधान खोजने का अभ्यास जारी रखें।",
            "de": "Festigen Sie diese Praxis durch kognitive Protokollierung (Situation - Gedanke - Rationale Erwiderung)."
        }
    },
    {
        "id": 4,
        "code": "ESS-04",
        "theory": {
            "ar": "جون بولبي وماري إينسورث: أنماط التعلق العاطفي (Attachment Theory)",
            "en": "John Bowlby & Mary Ainsworth: Attachment Theory & Internal Models",
            "fr": "John Bowlby et Mary Ainsworth : Théorie de l'attachement",
            "hi": "जॉन बॉल्बी: भावनात्मक लगाव और आंतरिक कार्य मॉडल",
            "de": "John Bowlby & Mary Ainsworth: Bindungstheorie & Innere Arbeitsmodelle"
        },
        "category": {
            "ar": "ديناميكية العلاقات والارتباط الوجداني",
            "en": "Relational Dynamics & Emotional Attachment",
            "fr": "Dynamique relationnelle et attachement",
            "hi": "पारस्परिक संबंध और लगाव",
            "de": "Beziehungsdynamik & Bindungssicherheit"
        },
        "clinicalFocus": {
            "ar": "الأمان النفسي والتعامل مع الخوف من الهجر أو الرغبة في الانسحاب الدفاعي",
            "en": "Security of attachment base and non-defensive relational coping",
            "fr": "Sécurité affective et gestion de la distance relationnelle",
            "hi": "सुरक्षित लगाव और अलगाव के भय का प्रबंधन",
            "de": "Bindungssicherheit und Überwindung von Trennungsängsten"
        },
        "prompt": {
            "ar": "عندما تشعر بأن شريكاً أو صديقاً مقرباً بدأ ينسحب عاطفياً أو يبتعد دون وضوح؛ ما هو ميلك العاطفي التلقائي (الملاحقة القلقة، الانسحاب الدفاعي، أم الحوار الآمن)؟",
            "en": "When an emotionally significant person starts pulling away or becomes distant, what is your involuntary visceral reaction (anxious pursuit, defensive avoidance, or grounded communication)?",
            "fr": "Lorsqu'un proche prend ses distances de manière floue, quelle est votre réaction émotionnelle immédiate (poursuite anxieuse, repli défensif ou dialogue serein) ?",
            "hi": "जब कोई करीबी व्यक्ति बिना स्पष्ट कारण के दूरी बनाने लगता है, तो आपकी सहज प्रतिक्रिया क्या होती है: बेचैनी में पीछे पड़ना, खुद को अलग कर लेना या शांत बातचीत?",
            "de": "Wenn sich eine nahestehende Person zurückzieht, was ist Ihre spontane Reaktion: ängstliches Nachhaken, defensiver Rückzug oder gelassener Dialog?"
        },
        "defaultResponse": {
            "ar": "أشعر بانقباض داخلي وتطفو مخاوف الرفض، وميلي الأولي هو محاولة الاستيضاح العاجل. لكنني أقاوم رغبة الإلحاح وأمنحه مساحته الخاصة، ثم أفتح حواراً هادئاً يجمع بين التعبير الصادق عن حاجتي للاهتمام واحترام خصوصيته.",
            "en": "I feel an internal pang of rejection and my first impulse is anxious urgency. However, I deliberately pause, grant them their emotional space, and then initiate an honest, non-accusatory conversation balancing my needs with their autonomy.",
            "fr": "Je ressens d'abord un pincement de rejet et une impulsion d'urgence. Cependant, je respire, respecte leur espace, puis engage un dialogue transparent sans accusation.",
            "hi": "मुझे शुरुआत में घबराहट महसूस होती है, लेकिन मैं जल्दबाजी से बचते हुए उन्हें उनका स्थान देता हूँ और फिर शांत मन से स्पष्ट बातचीत करता हूँ।",
            "de": "Ich spüre anfangs Verunsicherung, widerstehe aber dem Drang nach ständiger Kontrolle, respektiere den Freiraum und suche ein ehrliches, ruhiges Gespräch."
        },
        "interpretation": {
            "ar": "تُظهر استجابتك انتقالاً واعياً نحو نمط التعلق الآمن (Earned Security)، حيث تدرك محفزات القلق الخاصة بك دون أن تدعها تدمر الحدود الصحية بينك وبين الآخرين.",
            "en": "Your response demonstrates 'earned secure attachment,' recognizing implicit abandonment triggers without letting them hijack relational boundaries.",
            "fr": "Vous manifestez un attachement sécure acquis, capable d'accueillir la vulnérabilité sans détruire les limites saines.",
            "hi": "यह उत्तर एक परिपक्व और सुरक्षित भावनात्मक लगाव को दर्शाता है जो संबंधों में स्वतंत्रता और विश्वास का सम्मान करता है।",
            "de": "Ihre Antwort zeigt eine erworbene Bindungssicherheit, die Angstsignale reguliert und gesunde Beziehungsräume bewahrt."
        },
        "advice": {
            "ar": "تذكر دائماً أن صمت الطرف الآخر أو حاجته للعزلة لا تعني بالضرورة رفضاً لك، بل قد تكون انعكاساً لطريقته في معالجة إجهاده النفسي الخاص.",
            "en": "Remember that another person's emotional withdrawal is often an indicator of their own exhaustion or coping strategy, not a verdict on your relational worth.",
            "fr": "Gardez à l'esprit que le silence d'autrui traduit souvent sa propre fatigue émotionnelle et non un désamour à votre égard.",
            "hi": "याद रखें कि दूसरे व्यक्ति की खामोशी का मतलब हमेशा आपसे अलगाव नहीं, बल्कि उनकी अपनी मानसिक थकान हो सकती है।",
            "de": "Verinnerlichen Sie, dass der Rückzug des anderen meist Ausdruck eigener Belastung ist und keine Abwertung Ihrer Person bedeutet."
        }
    },
    {
        "id": 5,
        "code": "ESS-05",
        "theory": {
            "ar": "كارل روجرز: القبول الإيجابي غير المشروط للذات (Carl Rogers: Person-Centered Theory)",
            "en": "Carl Rogers: Unconditional Positive Self-Regard & Self-Congruence",
            "fr": "Carl Rogers : Regard positif inconditionnel et congruence",
            "hi": "कार्ल रोजर्स: आत्म-स्वीकृति और वास्तविक स्वरूप",
            "de": "Carl Rogers: Bedingungslose Selbstakzeptanz & Kongruenz"
        },
        "category": {
            "ar": "تقدير الذات ونزع شروط الجدارة",
            "en": "Self-Regard & Dismantling Conditions of Worth",
            "fr": "Estime de soi et libération des attentes",
            "hi": "आत्मसम्मान और आत्म-स्वीकृति",
            "de": "Selbstwertgefühl & Befreiung von Bedingungen"
        },
        "clinicalFocus": {
            "ar": "المصالحة بين الذات الواقعية والذات المثالية ونزع شروط القيمة الخارجية",
            "en": "Integrating real and ideal self while neutralizing internalized conditional worth",
            "fr": "Réconciliation entre soi réel et soi idéal",
            "hi": "वास्तविक और आदर्श स्वरूप में सामंजस्य",
            "de": "Integration von Real- und Idealselbst ohne überzogene Maßstäbe"
        },
        "prompt": {
            "ar": "ما هو الجانب الذي تجد صعوبة أكبر في قبوله في شخصيتك أو في تاريخك القديم، وكيف تحاول مسامحة نفسك واحتضان بشريتك؟",
            "en": "Which perceived imperfection in your personality or past do you find hardest to accept, and how do you practice genuine self-forgiveness and human grace?",
            "fr": "Quelle part de votre personnalité ou de votre passé avez-vous le plus de mal à accepter, et comment pratiquez-vous le pardon envers vous-même ?",
            "hi": "अपने व्यक्तित्व या अतीत का कौन सा पहलू स्वीकार करना आपको सबसे कठिन लगता है, और आप खुद को क्षमा करने का अभ्यास कैसे करते हैं?",
            "de": "Welchen Aspekt Ihrer Persönlichkeit oder Vergangenheit fällt es Ihnen am schwersten anzunehmen, und wie üben Sie aufrichtige Selbstverzeihung?"
        },
        "defaultResponse": {
            "ar": "أجد صعوبة في مسامحة نفسي على الفترات التي تنازلت فيها عن كرامتي النفسية أو وافقت على ما يؤذيني حرصاً على إرضاء الآخرين. أذكر نفسي الآن أنني تصرفت حينها بأقصى ما كان يتيحه وعيي وأدواتي وقتها، وأن ذلك الضعف كان معلّمي الأكبر.",
            "en": "I struggle to forgive myself for times when I compromised my dignity to appease others. Today, I reassure myself that I acted with the best awareness I had at the time, and that vulnerability was my most crucial teacher.",
            "fr": "Je regrette parfois d'avoir trop cédé pour plaire aux autres. Aujourd'hui, je me rappelle que j'ai fait de mon mieux avec les ressources d'alors, et que cette épreuve a forgé ma force actuelle.",
            "hi": "मुझे अतीत में दूसरों को खुश करने के लिए अपनी सीमाओं से समझौता करने का दुख होता था। लेकिन अब मैं समझता हूँ कि उस समय का मेरा अनुभव सीमित था और उसी से मुझे सीख मिली।",
            "de": "Ich hadere manchmal mit Phasen, in denen ich mich verbogen habe, um anderen zu gefallen. Heute begegne ich meinem früheren Selbst mit Mitgefühl und weiß, dass ich daraus gewachsen bin."
        },
        "interpretation": {
            "ar": "تعكس استجابتك نضجاً تعاطفياً رفيعاً يتجاوز فخ 'الكمالية العصابية' (Neurotic Perfectionism)، نحو اعتناق 'الذات الكاملة' بتناقضاتها ونقائصها.",
            "en": "Your answer indicates healthy movement away from neurotic perfectionism toward mature self-congruence, granting yourself unconditional human dignity.",
            "fr": "Votre réponse illustre une libération du perfectionnisme névrotique vers une acceptation sereine de votre humanité.",
            "hi": "यह उत्तर आत्म-दया और अपूर्णताओं को स्वीकार करने की गहरी समझ दिखाता है।",
            "de": "Ihre Antwort zeigt eine gesunde Befreiung von neurotischem Perfektionismus hin zu aufrichtiger Selbstannahme."
        },
        "advice": {
            "ar": "مارس تمرين مخاطبة ذاتك في سن أصغر، وعبّر لها عن الامتنان لأنها صمدت رغم قلة الحيلة حتى أوصلتك إلى وعيك الراهن.",
            "en": "Practice compassionate visualization toward your younger self, thanking them for surviving their limitations to bring you to today's wisdom.",
            "fr": "Visualisez votre moi plus jeune avec bienveillance et remerciez-le d'avoir persévéré malgré les manques.",
            "hi": "अपने पुराने स्वरूप को सहानुभूति से देखें और इस बात के लिए धन्यवाद दें कि उसने आपको आज की समझ तक पहुँचाया।",
            "de": "Schenken Sie Ihrem jüngeren Ich Mitgefühl und danken Sie ihm dafür, dass es trotz aller Hürden den Weg für Ihr heutiges Bewusstsein geebnet hat."
        }
    },
    {
        "id": 6,
        "code": "ESS-06",
        "theory": {
            "ar": "ريتشارد لازاروس وسوزان فولكمان: التقييم المعرفي واستراتيجيات التكيف (Transactional Model of Stress)",
            "en": "Lazarus & Folkman: Cognitive Appraisal & Coping Strategies",
            "fr": "Lazarus et Folkman : Modèle transactionnel du stress et du coping",
            "hi": "लाजारस और फोकमैन: तनाव और मुकाबला रणनीति",
            "de": "Lazarus & Folkman: Kognitives Stress- und Bewältigungsmodell"
        },
        "category": {
            "ar": "إدارة الأزمات والصلابة النفسية",
            "en": "Crisis Navigation & Coping Mechanisms",
            "fr": "Gestion de crise et résilience",
            "hi": "संकट प्रबंधन और मुकाबला",
            "de": "Krisenbewältigung & Belastbarkeit"
        },
        "clinicalFocus": {
            "ar": "التوازن بين التكيف الموجه نحو المشكلة والتكيف الموجه نحو الانفعال",
            "en": "Bifocal coping: Problem-focused vs. emotion-focused regulation",
            "fr": "Équilibre entre coping centré sur le problème et sur l'émotion",
            "hi": "समस्या-समाधान और भावना-नियंत्रण का संतुलन",
            "de": "Gleichgewicht zwischen problem- und emotionsorientierter Bewältigung"
        },
        "prompt": {
            "ar": "عند تعرضك لخيبة أمل حادة أو فقدان مفاجئ لفرصة ثمينة، كيف توزع طاقتك النفسية بين معالجة مشاعر الحزن والغضب وبين اتخاذ خطوات عملية مدروسة؟",
            "en": "When faced with acute disappointment or the loss of a major opportunity, how do you distribute your cognitive energy between processing sorrow and mobilizing deliberate practical steps?",
            "fr": "Face à une déception cuisante ou la perte d'une opportunité précieuse, comment répartissez-vous votre énergie entre l'accueil de la tristesse et l'action concrète ?",
            "hi": "जब कोई बड़ी योजना विफल हो जाती है, तो आप अपने दुःख को संभालने और व्यावहारिक कदम उठाने के बीच मानसिक ऊर्जा कैसे बांटते हैं?",
            "de": "Wie verteilen Sie bei schwerer Enttäuschung Ihre Kraft zwischen der Verarbeitung des Schmerzes und überlegten praktischen Handlungen?"
        },
        "defaultResponse": {
            "ar": "أمنح نفسي يوماً أو يومين لمعايشة مشاعر الخيبة دون مكابرة؛ فكبت المشاعر يولد التوتر. بعد أن يهدأ الغضب، أنتقل مباشرة للتقييم الموضوعي: أصنف ما حدث إلى ما هو خارج سيطرتي وأتقبله، وما يقع تحت يدي وأبدأ بالعمل عليه فوراً.",
            "en": "I give myself space to process grief without pretending to be bulletproof. Once emotional turbulence settles, I conduct a rational audit: separating uncontrollable factors to accept them, while aggressively mobilizing on controllable levers.",
            "fr": "Je m'accorde le temps de vivre la déception sans feindre l'invulnérabilité. Dès que l'orage passe, je trie ce qui échappe à mon contrôle pour l'accepter et j'agis fermement sur ce qui dépend de moi.",
            "hi": "मैं पहले दुःख को स्वीकार करता हूँ। जब भावनाएं शांत होती हैं, तो मैं स्थिति का तार्किक विश्लेषण करता हूँ और जो मेरे नियंत्रण में है उस पर ध्यान केंद्रित करता हूँ।",
            "de": "Ich gestehe mir Enttäuschung ein, ohne sie zu verdrängen. Sobald der Sturm abebbt, trenne ich Unabänderliches von Faktoren, die ich aktiv gestalten kann."
        },
        "interpretation": {
            "ar": "تتبع نموذج التكيف التكاملي المتزن؛ حيث تبدأ بالتنظيم الوجداني (Emotion-focused) يليه مباشرة التكيف الإجرائي الفعال (Problem-focused)، وهو الترياق الأكثر فاعلية ضد متلازمة الاحتراق.",
            "en": "You employ a sophisticated sequential coping cycle: healthy affective honoring followed by assertive problem-focused action, mitigating burnout risks.",
            "fr": "Vous appliquez un cycle de coping séquentiel exemplaire, conjuguant accueil émotionnel et résolution pragmatique.",
            "hi": "आप भावनाओं को दबाने के बजाय उन्हें संतुलित करके व्यावहारिक समाधान पर ध्यान केंद्रित करते हैं।",
            "de": "Sie nutzen eine sequenzielle Bewältigung: emotionale Akzeptanz gefolgt von lösungsorientiertem Handeln."
        },
        "advice": {
            "ar": "احرص على ألا تطول مرحلة المعالجة العاطفية فتتحول إلى اجترار سلبي (Rumination)، ولا تستعجل القفز إلى العمل قبل تفريغ الحزن الداخلي.",
            "en": "Ensure emotional honoring does not drift into circular rumination, nor should action be used prematurely as a defense against feeling pain.",
            "fr": "Veillez à ce que l'accueil des émotions ne devienne pas une rumination passive, sans pour autant précipiter l'action pour fuir la tristesse.",
            "hi": "ध्यान रखें कि दुःख को समझना नकारात्मक सोच में न बदल जाए, और बिना शांत हुए जल्दबाजी में निर्णय न लें।",
            "de": "Achten Sie darauf, dass Reflexion nicht in Grübeln abgleitet, ohne die Emotionen durch überstürzte Aktivität zu überspielen."
        }
    },
    {
        "id": 7,
        "code": "ESS-07",
        "theory": {
            "ar": "جون وجولي غوتمان: التناغم الانفعالي ومبادرات الإصلاح العلائقي (The Sound Relationship House)",
            "en": "John & Julie Gottman: Emotional Attunement & Relational Repair",
            "fr": "John et Julie Gottman : Accordage émotionnel et réparation relationnelle",
            "hi": "जॉन गॉटमैन: भावनात्मक तालमेल और संबंधों में सुधार",
            "de": "John & Julie Gottman: Emotionale Einstimmung & Beziehungsreparatur"
        },
        "category": {
            "ar": "النضج الانفعالي والتواصل الإنساني",
            "en": "Emotional Maturity & Interpersonal Attunement",
            "fr": "Maturité affective et communication bienveillante",
            "hi": "भावनात्मक परिपक्वता और संवाद",
            "de": "Emotionale Reife & Zwischenmenschliche Verbundenheit"
        },
        "clinicalFocus": {
            "ar": "تفكيك فرسان الهدم الأربعة (الازدراء، النقد، الدفاعية، الصمت العقابي) وتفعيل مبادرات الإصلاح",
            "en": "Neutralizing Gottman's Four Horsemen and mastering active repair bids",
            "fr": "Désamorçage des quatre cavaliers de l'apocalypse relationnelle",
            "hi": "आलोचना और तिरस्कार से बचकर संबंधों को मजबूत करना",
            "de": "Überwindung destruktiver Konfliktmuster & Aktive Beziehungsreparatur"
        },
        "prompt": {
            "ar": "في خضم خلاف حاد مع شخص تحبه، ما الذي يساعدك على التراجع خطوة إلى الوراء لإصلاح التواصل قبل أن يتحول الخلاف إلى جرح كرامة أو قطيعة؟",
            "en": "During a fiery conflict with someone you love, what internal anchor enables you to step back and initiate repair before defense turns into destructive rupture?",
            "fr": "Au cœur d'une dispute vive avec un être cher, quel ancrage intérieur vous permet de désamorcer l'escalade avant qu'elle ne blesse la relation ?",
            "hi": "अपनों से किसी तीखे विवाद के दौरान वह क्या है जो आपको शांत होकर रिश्ते को बिगड़ने से बचाने में मदद करता है?",
            "de": "Was ermöglicht es Ihnen im hitzigen Streit mit einer nahestehenden Person, innezuhalten und eine Versöhnung einzuleiten, bevor Kränkungen entstehen?"
        },
        "defaultResponse": {
            "ar": "أستحضر دائماً أن هذا الإنسان له رصيد كبير في قلبي، وأن كسب المعركة الكلامية مكسب تافه إذا كان الثمن كسر قلبه. أطلب استراحة قصيرة لخفض الأدرينالين، ثم أعود بنبرة هادئة تعترف بوجعه وأسأله كيف يمكننا حل الأمر معاً.",
            "en": "I remind myself of our shared history and that winning an argument is a hollow victory if it costs mutual trust. I request a physiological cooling pause, then return with soft vulnerability focused on collaborative resolution.",
            "fr": "Je me rappelle notre affection partagée et l'inutilité d'avoir 'raison' au détriment du lien. Je propose une courte pause pour apaiser les esprits, puis reviens avec écoute et douceur.",
            "hi": "मैं याद रखता हूँ कि रिश्ते में जीत से ज्यादा महत्वपूर्ण आपसी विश्वास है। मैं खुद को शांत करने के लिए थोड़ा समय लेता हूँ और फिर शांति से बातचीत शुरू करता हूँ।",
            "de": "Ich mache mir bewusst, dass Rechthaberei wertlos ist, wenn sie die Bindung beschädigt. Nach einer kurzen Pause zur Beruhigung suche ich das klärende Gespräch."
        },
        "interpretation": {
            "ar": "تتمتع بذكاء علائقي متقدم، حيث تنجح في تثبيط 'الازدراء والدفاعية' وتلتقط إشارات الإصلاح، وهي السمة الجوهرية لاستدامة الروابط الإنسانية العميقة.",
            "en": "You possess refined relational intelligence, dampening defensive reactivity and honoring emotional repair bids—the gold standard of lasting bonds.",
            "fr": "Vous faites preuve d'une intelligence relationnelle remarquable, désamorçant l'orgueil défensif au profit de la bienveillance mutuelle.",
            "hi": "आपमें संबंधों की गहरी समझ है जो अहंकार को दूर रखकर आपसी प्रेम को प्राथमिकता देती है।",
            "de": "Sie beweisen ausgeprägte Beziehungsintelligenz, indem Sie Abwehrreflexe dämpfen und das Band der Verbundenheit über das Ego stellen."
        },
        "advice": {
            "ar": "احرص دائماً على تطبيق قاعدة 'المحاورة بالاستماع الفضولي'؛ اسأل عما وراء غضب الطرف الآخر بدلاً من الرد على الكلمات السطحية.",
            "en": "Cultivate curious attunement: probe the underlying pain driving the other's anger instead of sparring with their surface-level words.",
            "fr": "Pratiquez l'écoute curieuse : cherchez la blessure cachée derrière la colère de l'autre plutôt que de vous focaliser sur ses mots.",
            "hi": "सामने वाले के गुस्से के पीछे के दर्द को समझने का प्रयास करें, बजाय शब्दों पर उलझने के।",
            "de": "Hören Sie mit Forschergeist zu: Suchen Sie nach dem verletzten Bedürfnis hinter den Vorwürfen des Partners."
        }
    },
    {
        "id": 8,
        "code": "ESS-08",
        "theory": {
            "ar": "دونالد سوبر وجون هولاند: النضج المهني وتوافق الذات مع العمل (Vocational Development)",
            "en": "Donald Super & John Holland: Career Maturation & Congruence",
            "fr": "Donald Super et John Holland : Maturité professionnelle et congruence",
            "hi": "डॉनल्ड सुपर: करियर विकास और व्यावसायिक अनुकूलता",
            "de": "Donald Super & John Holland: Berufliche Reife & Person-Umwelt-Kongruenz"
        },
        "category": {
            "ar": "الهوية والبيئة المهنية",
            "en": "Vocational Identity & Occupational Fit",
            "fr": "Identité professionnelle et épanouissement",
            "hi": "व्यावसायिक पहचान और करियर",
            "de": "Berufliche Identität & Passung"
        },
        "clinicalFocus": {
            "ar": "تحقيق الذات في المجال المهني وتفادي الاستلاب والاحتراق الروحي",
            "en": "Actualizing personal core values at work and preventing vocational alienation",
            "fr": "Réalisation de soi au travail et prévention de l'aliénation",
            "hi": "कार्यस्थल पर आत्म-संतुष्टि और तनाव से बचाव",
            "de": "Selbstverwirklichung im Beruf & Vermeidung beruflicher Entfremdung"
        },
        "prompt": {
            "ar": "ما هي الشروط النفسية والبيئية التي تجعلك تشعر بالازدهار والإلهام في عملك، وما الذي يدفعك إلى النفور والاختناق الوظيفي؟",
            "en": "What psychological and environmental conditions make you thrive authentically in your vocation, and what factors trigger professional suffocating alienation?",
            "fr": "Quelles conditions de travail vous inspirent et vous permettent de vous épanouir, et quelles pratiques vous étouffent ou vous vident de votre énergie ?",
            "hi": "कौन सा पेशेवर माहौल आपकी रचनात्मकता को बढ़ाता है, और कौन सी परिस्थितियाँ आपको मानसिक रूप से थका देती हैं?",
            "de": "Welche Arbeitsbedingungen bringen Ihr volles Potenzial zur Entfaltung, und was löst berufliche Entfremdung in Ihnen aus?"
        },
        "defaultResponse": {
            "ar": "أبدع وأتألق في بيئة تمنحني الاستقلالية الفكرية، وتضع أهدافاً طموحة وواضحة، وتقدر الإتقان والأثر الحقيقي. بالمقابل، تخنقني البيروقراطية البليدة، والرقابة المجهرية (Micromanagement)، وبيئات النفاق التي تقدم المظاهر على الكفاءة.",
            "en": "I flourish in settings granting autonomy, clear ambitious objectives, and genuine meritocracy. Conversely, micromanagement, rigid bureaucracy, and political hypocrisy drain my spirit entirely.",
            "fr": "Je m'épanouis dans un cadre offrant autonomie intellectuelle et méritocratie réelle. Le micro-management, l'hypocrisie corporative et la rigidité étouffent mon élan créatif.",
            "hi": "मैं स्वतंत्रता और स्पष्ट लक्ष्यों वाले माहौल में सबसे अच्छा काम करता हूँ। अत्यधिक नियंत्रण और दिखावे की राजनीति मेरी ऊर्जा सोख लेती है।",
            "de": "Ich blühe auf bei Autonomie, klaren Zielen und echter Anerkennung von Qualität. Mikromanagement und bürokratische Scheinheiligkeit ersticken meine Motivation."
        },
        "interpretation": {
            "ar": "لديك وعي حاد بهويتك المهنية وحاجتك للاستقلالية الذاتية (Autonomous Motivation)؛ طاقتك تتغذى على حرية المبادرة وتموت في بيئات التدجين الوظيفي.",
            "en": "You exhibit high vocational clarity; your inner fire demands autonomous self-direction, suffocating in command-and-control hierarchical rigidity.",
            "fr": "Votre identité professionnelle est guidée par le besoin d'autonomie et d'authenticité, réfractaire à la soumission passive.",
            "hi": "आपकी कार्यशैली आत्मनिर्भरता पर आधारित है; नियंत्रण के माहौल में आपकी रचनात्मकता बाधित होती है।",
            "de": "Sie besitzen eine klare berufliche Identität, die auf Eigenverantwortung gründet und durch starre Kontrolle verkümmert."
        },
        "advice": {
            "ar": "اجعل الاستقلالية المعنوية شرطاً أساسياً عند اختيار أي التزام مهني، واحرص على التفاوض حول مساحات حريتك الإبداعية بوضوح منذ البداية.",
            "en": "Make autonomy a non-negotiable criterion when evaluating career contracts; negotiate scope of ownership early and transparently.",
            "fr": "Faites de l'autonomie un critère central de vos choix de carrière et définissez clairement vos espaces d'initiative dès le départ.",
            "hi": "अपने करियर में स्वतंत्रता को प्राथमिकता दें और अपनी रचनात्मक सीमाओं को पहले ही स्पष्ट रखें।",
            "de": "Machen Sie Gestaltungsfreiheit zur Priorität bei beruflichen Weichenstellungen und verhandeln Sie Autonomie von Beginn an."
        }
    },
    {
        "id": 9,
        "code": "ESS-09",
        "theory": {
            "ar": "ألفريد أدلر: الشعور الجمعي والغاية التعويضية (Alfred Adler: Individual Psychology)",
            "en": "Alfred Adler: Social Interest & Community Feeling (Gemeinschaftsgefühl)",
            "fr": "Alfred Adler : Sentiment communautaire et intérêt social",
            "hi": "अल्फ्रेड एडलर: सामाजिक रुचि और समुदाय की भावना",
            "de": "Alfred Adler: Gemeinschaftsgefühl & Soziales Interesse"
        },
        "category": {
            "ar": "المساهمة الإنسانية والانتماء الاجتماعي",
            "en": "Social Contribution & Community Beloning",
            "fr": "Contribution humaine et appartenance sociale",
            "hi": "सामाजिक योगदान और जुड़ाव",
            "de": "Gesellschaftlicher Beitrag & Zugehörigkeit"
        },
        "clinicalFocus": {
            "ar": "توجيه الطموح الشخصي لخدمة الجماعة وتجاوز التمركز الأناني حول الذات",
            "en": "Channeling individual strive into communal uplift; transcending self-centered striving",
            "fr": "Orientation du dépassement de soi vers le bien commun",
            "hi": "व्यक्तिगत सफलता को सामाजिक कल्याण से जोड़ना",
            "de": "Kanalisierung individuellen Ehrgeizes zum Wohle der Gemeinschaft"
        },
        "prompt": {
            "ar": "كيف تترجم رغبتك في النجاح والتميز الفردي إلى أثر ملموس يخدم المجتمع ويسهم في رفاهية المحيطين بك والارتقاء بهم؟",
            "en": "How do you translate personal ambition and achievement into tangible societal contributions that elevate the well-being of those around you?",
            "fr": "Comment traduisez-vous votre désir de réussite personnelle en une contribution concrète au service de votre communauté et du bien commun ?",
            "hi": "आप अपनी व्यक्तिगत सफलता और प्रतिभा को समाज की भलाई और दूसरों के उत्थान के लिए कैसे उपयोग करते हैं?",
            "de": "Wie übersetzen Sie persönlichen Erfolg in konkreten Nutzen, der Ihre Mitmenschen stärkt und die Gemeinschaft voranbringt?"
        },
        "defaultResponse": {
            "ar": "النجاح الذي ينتهي عند حدود راحتي الشخصية أراه نجاحاً مبتوراً. أحاول دائماً فتح الأبواب لمن يبدأون طريقهم، ومشاركة معرفتي دون احتكار، واستثمار مهاراتي في مبادرات تطوعية تخفف المعاناة وتبني الأمل فيمن فقدوه.",
            "en": "Success that ends at personal luxury feels shallow. I actively open doors for emerging talents, freely share my insights, and invest my capabilities in projects that bring dignity and hope to vulnerable communities.",
            "fr": "Le succès qui ne profite qu'à soi me paraît stérile. Je m'efforce de mentorer les plus jeunes, de partager mes compétences sans réserve et de soutenir des causes porteuses d'espoir.",
            "hi": "केवल अपने लिए सफलता प्राप्त करना अधूरा लगता है। मैं दूसरों के लिए रास्ते बनाने, ज्ञान साझा करने और समाज की सेवा करने में विश्वास रखता हूँ।",
            "de": "Ein Erfolg, der nur mir nützt, bleibt unvollständig. Ich teile Wissen großzügig, fördere Nachwuchs und engagiere mich für Vorhaben, die Hoffnung und Erleichterung stiften."
        },
        "interpretation": {
            "ar": "يتجسد في استجابتك ما أسماه أدلر 'الشعور الجمعي العالي' (Gemeinschaftsgefühl)، وهو المعيار العيادي الذهبي لاكتمال الصحة النفسية وتجاوز نرجسية الأنا.",
            "en": "Your response embodies Adlerian 'Gemeinschaftsgefühl' (social interest), recognized clinically as the hallmark of true psychological health.",
            "fr": "Vous incarnez le sentiment communautaire d'Adler, signe clinique ultime de maturité psychologique et d'épanouissement.",
            "hi": "यह उत्तर एडलर की सामाजिक रुचि की अवधारणा को चरितार्थ करता है, जो उच्च मानसिक स्वास्थ्य का प्रमाण है।",
            "de": "Sie verkörpern Adlers 'Gemeinschaftsgefühl', das in der klinischen Psychologie als Kern wahrer Reife gilt."
        },
        "advice": {
            "ar": "احرص على أن تكون مساهمتك مؤسسية ومستدامة، وألا تفرط في العطاء لدرجة استنزاف مواردك الشخصية الأساسية.",
            "en": "Structure your altruism so it remains sustainable; do not overextend into martyrdom at the cost of your core physiological and emotional replenishment.",
            "fr": "Structurez votre engagement pour qu'il soit durable, sans vous oublier vous-même au point de vous épuiser.",
            "hi": "अपनी परोपकारी गतिविधियों को संतुलित रखें ताकि आपकी अपनी ऊर्जा और स्वास्थ्य प्रभावित न हो।",
            "de": "Gestalten Sie Ihr Engagement nachhaltig, ohne die eigene Regeneration durch aufopfernde Verausgabung zu gefährden."
        }
    },
    {
        "id": 10,
        "code": "ESS-10",
        "theory": {
            "ar": "كارل غوستاف يونغ: استدماج الظل النفسي والتفرّد (Jungian Individuation & The Shadow)",
            "en": "Carl Jung: Shadow Integration & Individuation Process",
            "fr": "Carl Gustav Jung : Intégration de l'ombre et individuation",
            "hi": "कार्ल जंग: छाया का एकीकरण और वैयक्तिकरण",
            "de": "Carl Gustav Jung: Schattenintegration & Individuation"
        },
        "category": {
            "ar": "التكامل النفسي واستيعاب الظل",
            "en": "Psychological Integration & Shadow Work",
            "fr": "Intégration psychologique et travail de l'ombre",
            "hi": "छाया पहलू और आंतरिक पूर्णता",
            "de": "Psychische Ganzwerdung & Schattenarbeit"
        },
        "clinicalFocus": {
            "ar": "إدراك الإسقاط النفسي، استيعاب الدوافع المكبوتة، والتصالح مع التناقضات الباطنية",
            "en": "Recognizing psychological projection and reclaiming disowned parts of the psyche",
            "fr": "Prise de conscience des projections et acceptation des parts refoulées",
            "hi": "प्रक्षेपण की पहचान और अस्वीकृत आंतरिक पहलुओं को अपनाना",
            "de": "Erkennen psychologischer Projektionen & Integration ungeliebter Anteile"
        },
        "prompt": {
            "ar": "ما السلوكيات أو الصفات التي تثير فيك غضباً مفرطاً لدى الآخرين، وكيف قد تمثل هذه الصفات جانباً تخشى مواجهته أو تكبته في ظلك النفسي؟",
            "en": "What specific behaviors in others trigger your most intense irritation, and how might they mirror disowned facets you fear confronting within your own unconscious shadow?",
            "fr": "Quels comportements chez les autres provoquent chez vous une vive exaspération, et en quoi pourraient-ils refléter une part d'ombre que vous refoulez ?",
            "hi": "दूसरों के कौन से व्यवहार आपको सबसे अधिक क्रोधित करते हैं, और यह आपके अपने आंतरिक भय या दबी हुई भावनाओं को कैसे दर्शा सकते हैं?",
            "de": "Welche Eigenschaften anderer lösen in Ihnen größte Reizung aus, und inwiefern könnten sie verdrängte Schattenanteile Ihrer eigenen Psyche spiegeln?"
        },
        "defaultResponse": {
            "ar": "يستفزني جداً الأشخاص المتفاخرون الذين يطلبون لفت الأنظار بأي وسيلة. بعد تأمل صادق، أدركت أن هذا الاستياء هو انعكاس لرغبة قديمة لدي في الحصول على التقدير والظهور، قمعتها طويلاً تحت قناع 'التواضع الزاهد'، فصرت أحقد على من يجرؤ على إظهارها.",
            "en": "I am triggered by self-promoting individuals demanding the spotlight. Honestly reflecting, this irritation mirrors my own suppressed desire for visibility, which I rigidly disowned behind a mask of 'stoic modesty.'",
            "fr": "L'arrogance et le besoin d'attirer l'attention m'irritent profondément. En vérité, cela reflète mon propre désir refoulé de reconnaissance, masqué derrière une fausse modestie.",
            "hi": "दिखावा करने वाले लोग मुझे बहुत परेशान करते हैं। गहराई से सोचने पर मुझे समझ आया कि यह मेरे भीतर की दबी हुई प्रशंसा पाने की इच्छा का ही एक रूप है जिसे मैंने विनम्रता के नाम पर दबा दिया था।",
            "de": "Mich irritieren Menschen, die sich schamlos in den Vordergrund drängen. Bei ehrlicher Reflexion erkannte ich darin meinen eigenen verdrängten Wunsch nach Anerkennung, den ich hinter scheinbarer Bescheidenheit versteckte."
        },
        "interpretation": {
            "ar": "تمتلك شجاعة سيكولوجية نادرة في تفكيك 'الإسقاط النفسي' (De-projection)؛ الاعتراف بما يحتويه الظل ينزع سلاحه ويحوله من عقدة مسمومة إلى طاقة وعي خلاقة.",
            "en": "You demonstrate rare psychological bravery in dismantling ego projections, reclaiming shadow energy to fuel integrated wholeness rather than moralistic splitting.",
            "fr": "Vous possédez le courage lucide de déconstruire vos projections, transformant l'ombre en carburant d'intégration personnelle.",
            "hi": "यह उत्तर आत्म-विश्लेषण की अद्भुत क्षमता दिखाता है जो दूसरों पर दोष मढ़ने के बजाय आंतरिक सत्य को स्वीकार करता है।",
            "de": "Sie beweisen den seltenen Mut, Projektionen zurückzunehmen und Schattenanteile für die persönliche Ganzwerdung nutzbar zu machen."
        },
        "advice": {
            "ar": "اسمح لنفسك بالاحتفال بإنجازاتك علناً دون شعور بالذنب؛ فالاعتراف الصحي بحاجتك للتقدير يحميك من كبتها وخروجها كعدوانية غير مباشرة.",
            "en": "Grant yourself healthy permission to celebrate your accomplishments openly; conscious visibility prevents the shadow from leaking as covert resentment.",
            "fr": "Autorisez-vous à savourer vos succès au grand jour sans culpabilité ; une visibilité saine évite que l'ombre ne ressurgisse en amertume.",
            "hi": "अपनी सफलताओं को खुले मन से स्वीकारें और उनका आनंद लें; इससे आपके भीतर कोई दबी हुई शिकायत नहीं रहेगी।",
            "de": "Erlauben Sie sich, Erfolge sichtbar zu feiern; ein gesunder Platz für das eigene Licht verhindert, dass der Schatten destruktiv wird."
        }
    },
    {
        "id": 11,
        "code": "ESS-11",
        "theory": {
            "ar": "ألبرت باندورا: نظرية الكفاءة الذاتية وتجارب الإتقان (Albert Bandura: Self-Efficacy)",
            "en": "Albert Bandura: Self-Efficacy & Mastery Experiences",
            "fr": "Albert Bandura : Efficacité personnelle et expériences de maîtrise",
            "hi": "अल्बर्ट बंडूरा: आत्म-प्रभावकारिता का सिद्धांत",
            "de": "Albert Bandura: Selbstwirksamkeit & Meisterungserfahrungen"
        },
        "category": {
            "ar": "الفاعلية والتمكين الذاتي",
            "en": "Self-Efficacy & Personal Agency",
            "fr": "Sentiment d'efficacité et pouvoir d'action",
            "hi": "आत्म-विश्वास और सक्षमता",
            "de": "Selbstwirksamkeit & Handlungskompetenz"
        },
        "clinicalFocus": {
            "ar": "بناء اليقين بالقدرة على الإنجاز عبر التدرج التراكمي وتفكيك العجز المكتسب",
            "en": "Deconstructing learned helplessness through incremental mastery cycles",
            "fr": "Dépassement de l'impuissance acquise par la maîtrise graduelle",
            "hi": "सीखी गई लाचारी को दूर करना और सफलता का निर्माण",
            "de": "Überwindung gelernter Hilflosigkeit durch schrittweise Erfolge"
        },
        "prompt": {
            "ar": "اذكر تحدياً خضته دون أي خبرة سابقة وبدا لك مستحيلاً في بدايته؛ ما المنهجية العقلية والعملية التي اتبعتها لتحويل تلك الرهبة إلى إتقان ملموس؟",
            "en": "Describe a challenge you tackled with zero prior experience that initially felt insurmountable; what cognitive framework and behavioral steps converted that anxiety into real mastery?",
            "fr": "Racontez un défi entamé sans expérience préalable qui vous semblait inaccessible ; quelle méthode a transformé cette appréhension en maîtrise concrète ?",
            "hi": "किसी ऐसी चुनौती का वर्णन करें जिसे आपने बिना किसी पूर्व अनुभव के शुरू किया और वह असंभव लगती थी; आपने उस डर को महारत में कैसे बदला?",
            "de": "Beschreiben Sie eine Aufgabe, die Ihnen anfangs unmöglich erschien; mit welcher mentalen und praktischen Vorgehensweise haben Sie die Furcht in Meisterschaft verwandelt?"
        },
        "defaultResponse": {
            "ar": "كُلفت بقيادة مشروع علمي يتطلب أدوات تحليلية لم أكن أفهمها. بدلاً من الاستسلام للذعر، تعاملت مع الموقف بعقلية المبتدئ الشغوف: فككت المهمة إلى خطوات يومية صغيرة جداً، وبنيت بيئة تجارب آمنة أسمح لنفسي فيها بالخطأ، ومع كل خطوة ناجحة كانت ثقتي تتعزز حتى أتممت المشروع بكفاءة.",
            "en": "I was assigned to lead an initiative requiring advanced skills I lacked. Refusing panic, I adopted a humble beginner's mindset: deconstructing the endeavor into micro-milestones and embracing safe iteration, which systematically transformed dread into grounded competence.",
            "fr": "Face à une responsabilité inconnue, j'ai refusé la panique en découpant le projet en micro-étapes quotidiennes, acceptant l'apprentissage par l'erreur jusqu'à la maîtrise complète.",
            "hi": "मैंने एक अज्ञात परियोजना को छोटे-छोटे चरणों में विभाजित किया, गलतियों से सीखा और धीरे-धीरे आत्मविश्वास हासिल करते हुए उसे सफलतापूर्वक पूरा किया।",
            "de": "Ich zerlegte eine scheinbar übermächtige Herausforderung in kleine tägliche Lernschritte. Das fehlerfreundliche Ausprobieren verwandelte die anfängliche Angst in handfeste Kompetenz."
        },
        "interpretation": {
            "ar": "تُظهر حس كفاءة ذاتية رفيعاً مبنياً على الواقعية والضبط الإجرائي؛ أنت لا تنتظر هبوط الإلهام السحري، بل تبني ثقتك من خلال تراكم إنجازات الإتقان المباشرة.",
            "en": "You demonstrate high perceived self-efficacy grounded in behavioral calibration; you build confidence upon real mastery feedback rather than illusory affirmations.",
            "fr": "Votre efficacité personnelle repose sur une démarche méthodique et pragmatique, ancrée dans la maîtrise progressive du réel.",
            "hi": "आपमें उच्च आत्म-प्रभावकारिता है जो काल्पनिक उम्मीदों के बजाय व्यावहारिक कदमों पर विश्वास करती है।",
            "de": "Sie besitzen eine ausgeprägte Selbstwirksamkeitserwartung, die auf methodischem Fortschritt und realen Meisterungserfahrungen gründet."
        },
        "advice": {
            "ar": "طبق استراتيجية 'الانتصارات المصغرة' (Micro-wins) في كل مشروع معقد جديد، واجعل قياس تقدمك مبنياً على الجهد اليومي لا على النتيجة النهائية فقط.",
            "en": "Institutionalize the 'micro-win' architecture across every future hurdle, tracking daily input metrics rather than obsessing solely over distal outputs.",
            "fr": "Appliquez la stratégie des micro-victoires pour apprivoiser la nouveauté sans vous laisser submerger par l'ampleur du but final.",
            "hi": "हर नए कार्य में छोटे-छोटे लक्ष्यों को पूरा करने पर ध्यान दें और अपनी दैनिक प्रगति का मूल्यांकन करें।",
            "de": "Nutzen Sie bei komplexen Aufgaben das Prinzip der Mikro-Erfolge und bewerten Sie den täglichen Einsatz statt nur das Endresultat."
        }
    },
    {
        "id": 12,
        "code": "ESS-12",
        "theory": {
            "ar": "إريك إريكسون: مرحلة الإنتاجية مقابل الركود (Erikson: Generativity vs. Stagnation)",
            "en": "Erik Erikson: Generativity vs. Stagnation (Psychosocial Stages)",
            "fr": "Erik Erikson : Générativité contre stagnation",
            "hi": "एरिक एरिक्सन: उत्पादकता बनाम ठहराव",
            "de": "Erik Erikson: Generativität vs. Stagnation"
        },
        "category": {
            "ar": "المسؤولية الأجيالية وترك الأثر",
            "en": "Generational Legacy & Mentorship",
            "fr": "Transmission et responsabilité intergénérationnelle",
            "hi": "भावी पीढ़ी के लिए मार्गदर्शन और योगदान",
            "de": "Generative Verantwortung & Lebensvermächtnis"
        },
        "clinicalFocus": {
            "ar": "تفعيل الرعاية والتوجيه للجيل التالي وتفادي التمحور الأناني أو الركود النفسي",
            "en": "Investing in future generations; transcending narcissistic stagnation through nurturance",
            "fr": "Investissement dans la transmission et refus du repli stérile",
            "hi": "नई पीढ़ी का मार्गदर्शन और आत्म-केन्द्रित सोच से मुक्ति",
            "de": "Förderung der nächsten Generation & Abwendung selbstbezogenen Stillstands"
        },
        "prompt": {
            "ar": "ما هي المعارف أو القيم العميقة التي صقلتها تجاربك وتشعر بمسؤولية ملحة لنقلها لمن هم أصغر سناً منك أو للأجيال القادمة؟",
            "en": "What profound insights or core principles forged in your life journey do you feel an imperative responsibility to mentor and transmit to rising generations?",
            "fr": "Quelles leçons de vie ou valeurs forgées par vos épreuves ressentez-vous le devoir impérieux de transmettre à la génération suivante ?",
            "hi": "अपने जीवन के अनुभवों से आपने कौन से गहरे सबक सीखे हैं जिन्हें आप युवा पीढ़ी या भविष्य के लिए साझा करना अपना कर्तव्य मानते हैं?",
            "de": "Welche durch Lebenserfahrung gereiften Werte und Einsichten empfinden Sie als dringende Pflicht, an Jüngere weiterzugeben?"
        },
        "defaultResponse": {
            "ar": "أود أن أنقل لهم حقيقة أن القيمة الذاتية لا تقاس بالسرعة أو كثرة الممتلكات، بل بصفاء الضمير والقدرة على الوقوف بعد الانكسار. أريد تعليمهم كيف يفكرون بنقدية حرة، وكيف يعاملون الضعيف برحمة حقيقية بعيداً عن النفاق الاجتماعي.",
            "en": "I wish to bequeath the truth that worth is not measured by relentless speed or possessions, but by clean conscience and resilience. I strive to teach them independent critical inquiry and authentic empathy for the vulnerable.",
            "fr": "Je veux transmettre que la réussite réside dans la fidélité à ses valeurs et la résilience, et non dans l'accumulation matérielle ou la vitesse frénétique.",
            "hi": "मैं यह सिखाना चाहता हूँ कि सफलता दौलत या गति से नहीं, बल्कि आत्मसम्मान, दयालुता और कठिनाइयों से उबरने की क्षमता से मापी जाती है।",
            "de": "Ich möchte vermitteln, dass der Wert eines Lebens nicht an Tempo oder Konsum gemessen wird, sondern an innerer Integrität, Resilienz und echter Fürsorge für Schwächere."
        },
        "interpretation": {
            "ar": "تتموضع استجابتك بامتياز في قطب 'الإنتاجية والتوليد' (Generativity)، حيث يتجاوز وعيك حماية المكاسب الفردية نحو بناء رصيد أخلاقي وبشري مستدام.",
            "en": "Your orientation firmly occupies Eriksonian generativity, prioritizing cultural and ethical continuity over self-absorbed stagnation.",
            "fr": "Vous vous situez pleinement dans la générativité, cherchant à féconder l'avenir plutôt qu'à préserver un confort égoïste.",
            "hi": "यह उत्तर उत्पादकता और समाज के प्रति दीर्घकालिक उत्तरदायित्व को दर्शाता है।",
            "de": "Ihre Haltung zeugt von gelebter Generativität: Sie streben nach bleibenden Werten statt egozentrischer Selbstbezogenheit."
        },
        "advice": {
            "ar": "خصص جزءاً من جدولك للتعليم والتوجيه (Mentoring)؛ فنقل الخبرة هو أفضل وسيلة للحفاظ على حيوية عقلك وإكساب تجاربك الماضية خلوداً معنوياً.",
            "en": "Formally weave mentoring into your current routine; transmitting wisdom is the supreme antidote to midlife existential stagnation.",
            "fr": "Intégrez le mentorat dans votre emploi du temps ; guider les autres donne un sens renouvelé à votre propre parcours.",
            "hi": "युवाओं का मार्गदर्शन करने के लिए समय निकालें; यह आपकी अपनी सोच को भी ताज़ा और सक्रिय रखेगा।",
            "de": "Schaffen Sie feste Gelegenheiten für Mentoring; das Weitergeben von Erfahrung schützt vor persönlicher Erstarrung."
        }
    },
    {
        "id": 13,
        "code": "ESS-13",
        "theory": {
            "ar": "مارتن سليغمان وكريستوفر بيترسون: الفضائل ونقاط القوة المميزة (VIA Character Strengths)",
            "en": "Seligman & Peterson: VIA Character Strengths & Moral Virtues",
            "fr": "Seligman et Peterson : Forces de caractère et vertus (VIA)",
            "hi": "मार्टिन सेलिगमैन: चरित्र की ताकत और मानवीय सद्गुण",
            "de": "Seligman & Peterson: Charakterstärken & Tugenden (VIA)"
        },
        "category": {
            "ar": "الفضائل والأخلاق التطبيقية",
            "en": "Character Virtues & Applied Ethics",
            "fr": "Vertus éthiques et forces appliquées",
            "hi": "नैतिक मूल्य और चरित्र की शक्ति",
            "de": "Charaktertugenden & Angewandte Ethik"
        },
        "clinicalFocus": {
            "ar": "تفعيل الفضيلة الجوهرية (النزاهة، الشجاعة، المنظور الحكيم) في مواجهة المعضلات الأخلاقية المعقدة",
            "en": "Mobilizing core signature strengths under systemic moral pressure",
            "fr": "Mobilisation des forces phares sous pression morale",
            "hi": "कठिन परिस्थितियों में नैतिक सिद्धांतों का पालन",
            "de": "Aktivierung zentraler Charakterstärken bei moralischen Zielkonflikten"
        },
        "prompt": {
            "ar": "ما هي فضيلتك الشخصية الأكثر رسوخاً (مثل الصدق، العدل، الشجاعة، الرحمة) التي وقفت إلى جانبها في موقف كلفك ثمناً باهظاً ولكنك غير نادم على حمايتها؟",
            "en": "What signature character virtue (e.g., integrity, fairness, courage, compassion) did you uphold during a dilemma that cost you dearly, yet you retain zero regret for honoring it?",
            "fr": "Quelle vertu cardinale (intégrité, justice, courage, compassion) avez-vous défendue au prix d'un lourd sacrifice personnel sans jamais le regretter ?",
            "hi": "वह कौन सा नैतिक सद्गुण (सच्चाई, न्याय, साहस, दया) है जिस पर आप किसी बड़ी व्यक्तिगत हानि के बावजूद अडिग रहे और आपको कोई पछतावा नहीं है?",
            "de": "Welche Ihrer Charakterstärken (z. B. Integrität, Gerechtigkeit, Mut) haben Sie trotz spürbarer persönlicher Nachteile kompromisslos verteidigt?"
        },
        "defaultResponse": {
            "ar": "فضيلة النزاهة والصدق. رفضت ذات مرة تزوير تقرير لصالح صفقة مربحة رغم الضغوط الشديدة والتهديد بإنهاء العمل. خسرت المنصب وقتها، لكنني نمت مرتاح البال، وأكسبني ذلك احتراماً لا يقدر بثمن مع نفسي ومع المخلصين.",
            "en": "The virtue of unflinching integrity. I once refused to falsify a compliance audit despite severe executive pressure and career threats. I lost the role, but preserved my self-respect and pristine conscience.",
            "fr": "L'intégrité sans compromis. J'ai refusé de maquiller un bilan malgré de lourdes menaces professionnelles. J'ai perdu ce poste, mais j'ai gardé mon honneur intact.",
            "hi": "सत्यनिष्ठा और ईमानदारी। मैंने अनुचित लाभ के लिए गलत रिपोर्ट बनाने से इनकार कर दिया, भले ही मुझे नौकरी छोड़नी पड़ी, लेकिन मेरा आत्मसम्मान सुरक्षित रहा।",
            "de": "Unbeugsame Integrität. Ich weigerte mich einst, wider besseres Wissen Tatsachen zu beschönigen. Ich verlor die Position, behielt aber meine Selbstachtung und einen ruhigen Schlaf."
        },
        "interpretation": {
            "ar": "تُظهر قوة أخلاقية صلبة و'نزاهة غير تفاوضية' (Non-negotiable Integrity). هذا الاتساق يمنحك مناعة وجدانية فريدة ضد القلق الأخلاقي والندم المتأخر.",
            "en": "You manifest uncompromised moral courage and character consistency, immunizing your psyche against retroactive shame and moral distress.",
            "fr": "Vous possédez une fermeté éthique exemplaire qui vous prémunit contre le remords et nourrit une saine fierté intérieure.",
            "hi": "यह उत्तर नैतिक साहस और सिद्धांतों के प्रति दृढ़ निष्ठा को दर्शाता है जो मानसिक शांति का आधार है।",
            "de": "Sie besitzen hohe moralische Festigkeit, die Ihr psychisches Gleichgewicht vor Beschämung und Selbstzweifeln schützt."
        },
        "advice": {
            "ar": "احرص على ألا تتحول النزاهة إلى صرامة قاسية تجاه ضعفاء النفوس؛ ادمج العدل بالرحمة ليكون حزمك ملهماً لا منفراً.",
            "en": "Ensure moral clarity does not morph into cold self-righteousness; temper justice with mercy so your strength inspires rather than intimidates.",
            "fr": "Associez la fermeté morale à la bienveillance afin que votre intégrité demeure une source d'inspiration et non de rejet d'autrui.",
            "hi": "ध्यान रखें कि आपकी सत्यनिष्ठा कठोरता में न बदले; न्याय के साथ दया का भाव हमेशा बनाए रखें।",
            "de": "Verbinden Sie Gerechtigkeit stets mit Mitgefühl, damit Ihre moralische Klarheit inspiriert statt unnahbar zu wirken."
        }
    },
    {
        "id": 14,
        "code": "ESS-14",
        "theory": {
            "ar": "جيفري يونغ: العلاج بالمخططات والمخططات اللاتكيفية المبكرة (Jeffrey Young: Schema Therapy)",
            "en": "Jeffrey Young: Early Maladaptive Schemas & Schema Modes",
            "fr": "Jeffrey Young : Thérapie des schémas et modes d'adaptation",
            "hi": "जेफरी यंग: प्रारंभिक अस्वास्थ्यकर स्कीमा",
            "de": "Jeffrey Young: Schematherapie & Frühe maladaptive Schemata"
        },
        "category": {
            "ar": "الشفاء النفسي والأنماط التكيفية",
            "en": "Schema Healing & Core Emotional Needs",
            "fr": "Guérison émotionnelle et modes d'adaptation",
            "hi": "मानसिक घाव और स्वस्थ समाधान",
            "de": "Emotionale Heilung & Modus-Regulation"
        },
        "clinicalFocus": {
            "ar": "رصد وتفكيك مخططات (الحرمان العاطفي، المعايير الصارمة، عدم الثقة) وتفعيل 'نمط البالغ السليم'",
            "en": "Identifying early emotional triggers and strengthening the 'Healthy Adult' mode",
            "fr": "Désactivation des schémas précoces et renforcement du mode adulte sain",
            "hi": "बचपन के नकारात्मक पैटर्न को पहचानना और स्वस्थ दृष्टिकोण अपनाना",
            "de": "Aufdeckung frühkindlicher Schemata & Stärkung des gesunden Erwachsenenmodus"
        },
        "prompt": {
            "ar": "ما هو الجرح النفسي القديم أو 'المخطط غير الواعي' الذي تلاحظ أنه ينشط تلقائياً في لحظات الضغط ليدفعك إما إلى الاستسلام، أو التعويض المفرط، أو الانعزال التام؟",
            "en": "What legacy emotional trigger or early maladaptive schema re-emerges under stress, pulling you toward surrender, overcompensation, or detached avoidance?",
            "fr": "Quel schéma ancien ou blessure émotionnelle ressurgit sous la pression, vous incitant à vous soumettre, à surcompenser ou à vous isoler ?",
            "hi": "वह कौन सा पुराना भावनात्मक घाव है जो तनाव में उभरकर आपको या तो आत्मसमर्पण, अत्यधिक क्रोध या अलगाव की ओर धकेलता है?",
            "de": "Welches frühe emotionale Schema wird unter Belastung in Ihnen wach und verleitet Sie zu Unterwerfung, Überkompensation oder Rückzug?"
        },
        "defaultResponse": {
            "ar": "مخطط 'المعايير الصارمة والكمال المرهق'. نشأت معتقداً أن قيمتي مرهونة بالخلو التام من الخطأ، مما جعلني أقع في فخ المراقبة المفرطة والإنهاك العصبي. أعمل حالياً على تفعيل صوت 'البالغ السليم' داخلي ليقول: 'أنت محبوب ومحترم حتى وأنت غير مكتمل'.",
            "en": "The 'Unrelenting Standards' schema. I internalized early that mistakes equal worthlessness. Under acute fatigue, I overcompensate with frantic perfectionism until my 'Healthy Adult' mode steps in to say: 'You are worthy without proving perfection.'",
            "fr": "Le schéma des 'exigences irréalistes'. J'ai longtemps cru que la moindre erreur annulait ma valeur. J'apprends aujourd'hui à rassurer mon enfant intérieur en lui disant qu'il est digne d'amour même imparfait.",
            "hi": "अत्यधिक कठोर मानकों का स्कीमा। मैं गलतियों को अपनी विफलता मान लेता था, लेकिन अब मैं खुद को याद दिलाता हूँ कि गलतियाँ सीखने का हिस्सा हैं और मेरा मूल्य बना हुआ है।",
            "de": "Das Schema der 'Unerbittlichen Ansprüche'. Ich dachte früh, ich müsse fehlerlos sein. Ich übe heute bewusst den 'Gesunden Erwachsenen', der mir erlaubt, unvollkommen und dennoch wertvoll zu sein."
        },
        "interpretation": {
            "ar": "تمتلك وعياً عيادياً رائعاً بمخططاتك القديمة وآليات التكيف غير الفعالة؛ قدرتك على التحدث بصوت 'البالغ السليم' هي المؤشر الأوضح على الشفاء النفسي التكاملي.",
            "en": "You exhibit profound clinical insight into your early schema modes, actively mediating distress through a conscious, nurturing Healthy Adult stance.",
            "fr": "Votre lucidité sur vos schémas précoces et votre capacité à faire dialoguer votre Adulte Sain avec vos blessures témoignent d'une guérison bien engagée.",
            "hi": "आप अपने पुराने मानसिक पैटर्न को भली-भांति समझते हैं और परिपक्वता से उनका समाधान निकालते हैं।",
            "de": "Sie verfügen über hervorragende schematherapeutische Selbstreflexion und nutzen den gesunden Erwachsenenmodus zur wirksamen Selbstfürsorge."
        },
        "advice": {
            "ar": "عندما تلاحظ اشتعال الرغبة في الكمال القهري، تنفس بعمق واسأل نفسك: 'هل هذا ما أحتاجه الآن كبالغ واعٍ، أم أنه صدى لخوف طفولي قديم؟'",
            "en": "When perfectionist compulsion spikes, pause and discern: 'Is this chosen excellence by my adult self, or an automatic reaction from a wounded inner child?'",
            "fr": "Dès que le perfectionnisme vous envahit, demandez-vous : 'Est-ce un choix éclairé de l'adulte que je suis, ou l'écho d'une peur d'enfant ?'",
            "hi": "जब भी आप पर पूर्णता का दबाव बने, रुककर सोचें: क्या यह वर्तमान की ज़रूरत है या अतीत का कोई अनजाना डर?",
            "de": "Fragen Sie sich bei akutem Perfektionsdruck: 'Ist das ein sinnvolles Ziel meines Erwachsenen-Ichs oder die alte Angst des verletzten Kindes?'"
        }
    },
    {
        "id": 15,
        "code": "ESS-15",
        "theory": {
            "ar": "إرفين يالوم: العلاج النفسي الوجودي ومسلمات الكينونة (Irvin Yalom: Existential Psychotherapy)",
            "en": "Irvin Yalom: Existential Givens (Isolation, Freedom, Death, Meaning)",
            "fr": "Irvin Yalom : Psychothérapie existentielle et données ultimes",
            "hi": "इरविन यालोम: अस्तित्ववादी मनोचिकित्सा",
            "de": "Irvin Yalom: Existenzielle Psychotherapie & Letzte Fragen"
        },
        "category": {
            "ar": "الوعي الوجودي ومسؤولية الحرية",
            "en": "Existential Solitude & Radical Freedom",
            "fr": "Solitude existentielle et liberté",
            "hi": "अस्तित्ववादी अकेलापन और उत्तरदायित्व",
            "de": "Existenzielles Alleinsein & Freiheit"
        },
        "clinicalFocus": {
            "ar": "مواجهة العزلة الوجودية المطلقة وتحمل المسؤولية الأخلاقية عن الاختيارات دون إسقاط",
            "en": "Confronting existential isolation and embracing authorial life responsibility",
            "fr": "Face-à-face avec l'isolement fondamental et pleine responsabilité de sa vie",
            "hi": "अस्तित्व के अकेलेपन को समझना और जीवन की पूर्ण जिम्मेदारी लेना",
            "de": "Umgang mit existenzieller Isolation & Vollständige Eigenverantwortung"
        },
        "prompt": {
            "ar": "حين تدرك في لحظات الصمت أنك في النهاية المسؤول الأوحد عن اختياراتك وأن أحداً لا يستطيع عيش حياتك بالنيابة عنك؛ هل يثير ذلك رعبك أم يمنحك حرية مسؤولة؟",
            "en": "When confronting the reality that you alone carry final responsibility for your choices and that no one can live your destiny for you; does this evoke dread or liberate your agency?",
            "fr": "Face au constat que nul ne peut vivre votre vie à votre place et que vous portez l'entière responsabilité de vos choix, ressentez-vous de l'angoisse ou un élan de liberté ?",
            "hi": "जब आपको यह अहसास होता है कि आपके निर्णयों के अंतिम जिम्मेदार केवल आप हैं, तो क्या यह आपको डराता है या स्वतंत्रता का अनुभव कराता है?",
            "de": "Wenn Ihnen bewusst wird, dass Sie die alleinige Verantwortung für Ihre Entscheidungen tragen; weckt dies Lähmung oder beflügelt es Ihre Freiheit?"
        },
        "defaultResponse": {
            "ar": "في بدايات شبابي كان هذا الوعي يملؤني بالذعر والبحث عن موجهين خارجيين يحملون عني عبء القرار. أما اليوم، أراه أعظم نعمة: كوني مؤلف كتاب حياتي يعني أنني لست مقيداً بأوهام الماضي، وأن لدي القوة لإعادة تشكيل واقعي كل يوم.",
            "en": "In earlier years, existential isolation terrified me, prompting me to look for external saviors. Now, I revere it as ultimate freedom: being the sole author of my narrative means I hold the pen to author truth and renewal.",
            "fr": "Autrefois, cette solitude me terrifiait et je cherchais des guides providentiels. Aujourd'hui, je la vois comme une délivrance : être l'auteur de ma vie me confère le pouvoir d'en changer le cours.",
            "hi": "पहले मैं दूसरों पर निर्भर रहने की कोशिश करता था। लेकिन अब मैं समझता हूँ कि अपने जीवन की बागडोर खुद संभालना ही वास्तविक स्वतंत्रता और संतुष्टि है।",
            "de": "Früher ängstigte mich diese fundamentale Einsamkeit. Heute begreife ich sie als Geschenk: Der Autor des eigenen Lebens zu sein, verleiht die Macht zum steten Neuanfang."
        },
        "interpretation": {
            "ar": "تُظهر نضجاً وجودياً رفيعاً يتجاوز وهم 'المنقذ المطلق' (The Ultimate Rescuer) ويعانق 'الحرية المسؤولة'؛ هذا الموقف يجعلك محصناً ضد الاتكالية النفسية واللوم العقيم.",
            "en": "You have moved past the fantasy of the 'ultimate rescuer,' achieving authentic existential courage that thrives on responsible autonomy rather than bitter helplessness.",
            "fr": "Vous avez dépassé le mythe du sauveur extérieur pour embrasser une liberté lucide et responsable.",
            "hi": "यह उत्तर किसी चमत्कार की प्रतीक्षा करने के बजाय अपनी नियति खुद गढ़ने की परिपक्व सोच को दर्शाता है।",
            "de": "Sie haben die Illusion eines äußeren Retters abgelegt und eine reife existenzielle Freiheit entwickelt, die das Schicksal selbst gestaltet."
        },
        "advice": {
            "ar": "وظف هذه الحرية في بناء علاقات قائمة على اللقاء الصادق بين ذاتين مستقلتين، وليس على التبعية أو محاولة التملك.",
            "en": "Channel this existential clarity to build relationships based on two whole sovereign beings meeting, rather than symbiotic dependency.",
            "fr": "Utilisez cette liberté pour bâtir des relations entre personnes entières et souveraines, sans dépendance affective.",
            "hi": "इस स्वतंत्रता का उपयोग ऐसे संबंध बनाने में करें जो निर्भरता पर नहीं, बल्कि आपसी सम्मान पर टिके हों।",
            "de": "Nutzen Sie diese Klarheit für Begegnungen auf Augenhöhe zwischen zwei eigenständigen Persönlichkeiten ohne symbiotische Verflechtung."
        }
    },
    {
        "id": 16,
        "code": "ESS-16",
        "theory": {
            "ar": "دانيال غولمان وبيتر سالوفي: الوعي الجسدي والتنظيم الانفعالي (Somatic Marker & EI)",
            "en": "Goleman & Damasio: Somatic Markers & Emotional Self-Regulation",
            "fr": "Daniel Goleman et Antonio Damasio : Marqueurs somatiques et intelligence émotionnelle",
            "hi": "डेनियल गोलमैन: शारीरिक संकेत और भावनात्मक नियंत्रण",
            "de": "Daniel Goleman & Antonio Damasio: Somatische Marker & Emotionale Selbstregulation"
        },
        "category": {
            "ar": "الذكاء العاطفي والوعي الجسدي",
            "en": "Emotional Intelligence & Somatic Regulation",
            "fr": "Intelligence émotionnelle et conscience corporelle",
            "hi": "भावनात्मक बुद्धिमत्ता और शारीरिक संवेदनाएं",
            "de": "Emotionale Intelligenz & Körperwahrnehmung"
        },
        "clinicalFocus": {
            "ar": "قراءة إشارات الجسد الحشوية (Interoception) وتنظيم الجهاز العصبي الذاتي لمنع اختطاف اللوزة الدماغية",
            "en": "Interoceptive awareness and autonomic nervous system regulation during stress",
            "fr": "Conscience intéroceptive et régulation du système nerveux",
            "hi": "तनाव में शारीरिक प्रतिक्रियाओं को समझना और शांत करना",
            "de": "Interozeptive Wahrnehmung & Beruhigung des vegetativen Nervensystems"
        },
        "prompt": {
            "ar": "كيف يُترجم جسدك القلق أو الغضب قبل أن يصيغه لسانك، وما هي طقوسك الجسدية لتهدئة جهازك العصبي وإيقاف فوران التوتر في اللحظة الحرجة؟",
            "en": "How does your somatic physiology communicate anxiety or anger before verbal thought, and what bodily practices do you employ to regulate your nervous system in real-time?",
            "fr": "Comment votre corps manifeste-t-il la colère ou l'angoisse avant même que votre esprit ne la formule, et quelles pratiques corporelles utilisez-vous pour apaiser votre système nerveux ?",
            "hi": "तनाव या क्रोध की स्थिति में आपका शरीर पहले क्या संकेत देता है, और अपने तंत्रिका तंत्र को शांत करने के लिए आप कौन सी शारीरिक विधियां अपनाते हैं?",
            "de": "Wie signalisiert Ihr Körper Anspannung oder Wut, bevor der Verstand reagiert, und mit welchen körperlichen Techniken beruhigen Sie Ihr Nervensystem im Akutfall?"
        },
        "defaultResponse": {
            "ar": "أشعر بانقباض مفاجئ في الحجاب الحاجز وتشنج في الفك وتسارع في النبض. حين ألاحظ ذلك، أعلم أن اللوزة الدماغية تستعد للاختطاف؛ فأتوقف فوراً عن الكلام، وأطبق تنفس الزفير الممتد (Physiological Sigh)، وأضع قدمي بحزم على الأرض لتأريض جسدي.",
            "en": "My diaphragm constricts, my jaw tightens, and my heart accelerates. Recognizing impending amygdala hijacking, I immediately fall silent, engage the 'physiological sigh' (double inhale, long exhale), and plant my feet firmly on the ground to ground myself somatically.",
            "fr": "Mon diaphragme se noue et ma mâchoire se crispe. Pour désamorcer ce réflexe d'alerte, je me tais, pratique le soupir physiologique et ancre mes pieds au sol pour retrouver mon calme.",
            "hi": "मेरी सांसें तेज़ हो जाती हैं और जबड़े में तनाव आ जाता है। ऐसे में मैं शांत हो जाता हूँ, गहरी सांस लेता हूँ और अपने पैरों को जमीन पर टिकाकर खुद को स्थिर करता हूँ।",
            "de": "Mein Zwerchfell verkrampft sich und der Kiefer spannt sich an. Ich stoppe sofort, atme verlängert aus (physiologischer Seufzer) und spüre festen Boden unter meinen Füßen zur Erdung."
        },
        "interpretation": {
            "ar": "تتمتع بذكاء حس-جسدي متقدم (Somatic Competence)؛ قدرتك على قراءة واستباق الاستجابات الفسيولوجية تمنع تراكم الصدمات العصبية وتحميك من الانفلات الانفعالي.",
            "en": "You possess superior somatic literacy, harnessing interoceptive signals to proactively modulate autonomic arousal before executive cognition is hijacked.",
            "fr": "Vous démontrez une remarquable écoute somatique, désamorçant les alertes physiologiques avant qu'elles ne submergent votre discernement.",
            "hi": "आप अपने शारीरिक संकेतों को बहुत अच्छे से पहचानते हैं और क्रोध को समय रहते शांत करने में सक्षम हैं।",
            "de": "Sie besitzen eine ausgeprägte somatische Intelligenz, die körperliche Warnsignale nutzt, um vegetative Überreaktionen rechtzeitig abzufangen."
        },
        "advice": {
            "ar": "اجعل تمرين فحص الجسد اليومي (Daily Body Scan) روتيناً مسائياً لتفريغ أي توتر عضلي تراكم دون وعي أثناء ساعات العمل.",
            "en": "Adopt a 5-minute evening 'body scan' meditation to discharge subthreshold muscular tension accrued subliminally through daily demands.",
            "fr": "Intégrez un rapide balayage corporel en fin de journée pour relâcher les tensions musculaires accumulées à votre insu.",
            "hi": "दिन के अंत में 5 मिनट के लिए अपने शरीर की मांसपेशियों को ढीला छोड़ने और शांत करने का अभ्यास करें।",
            "de": "Führen Sie abends einen kurzen Körperscan durch, um unbewusst aufgestaute Muskelanspannungen des Tages bewusst abzubauen."
        }
    },
    {
        "id": 17,
        "code": "ESS-17",
        "theory": {
            "ar": "بول غيلبرت: العلاج المرتكز على التعاطف ونظام التهدئة (Paul Gilbert: CFT)",
            "en": "Paul Gilbert: Compassion-Focused Therapy & The Soothing System",
            "fr": "Paul Gilbert : Thérapie fondée sur la compassion et système d'apaisement",
            "hi": "पॉल गिल्बर्ट: करुणा-केंद्रित चिकित्सा और शांत प्रणाली",
            "de": "Paul Gilbert: Mitgefühlsfokussierte Therapie & Das Beruhigungssystem"
        },
        "category": {
            "ar": "التعاطف الذاتي ونظام التهدئة",
            "en": "Self-Compassion & Affiliation System",
            "fr": "Autocompassion et système d'apaisement",
            "hi": "आत्म-करुणा और मानसिक शांति",
            "de": "Selbstmitgefühl & Beruhigungssystem"
        },
        "clinicalFocus": {
            "ar": "تفعيل نظام الأمان والتهدئة الداخلي في مواجهة النقد الذاتي القاسي ونظام التهديد",
            "en": "Activating the soothing/oxytocinergic system against punitive self-criticism",
            "fr": "Activation du système d'apaisement face à l'autocritique féroce",
            "hi": "कठोर आत्म-आलोचना को दयालु आंतरिक संवाद से बदलना",
            "de": "Aktivierung des inneren Beruhigungssystems gegen destruktive Selbstkritik"
        },
        "prompt": {
            "ar": "عندما ترتكب خطأً محرجاً وتجد نفسك غارقاً في لوم الذات، ما الكلمات الدافئة التي تستطيع قولها لنفسك كما لو كنت تعزي صديقاً حميماً مخلصاً؟",
            "en": "When you commit an embarrassing blunder and fall into punitive self-blame, what warm, compassionate words can you offer yourself as you would to a beloved friend?",
            "fr": "Face à une erreur embarrassante qui réveille la culpabilité, quelles paroles chaleureuses pouvez-vous vous adresser, comme à un ami très cher ?",
            "hi": "जब आपसे कोई असहज गलती हो जाती है और आप आत्म-ग्लानि में डूबने लगते हैं, तो आप खुद को सांत्वना देने के लिए क्या कहते हैं?",
            "de": "Welche tröstenden und verständnisvollen Worte finden Sie für sich selbst nach einem peinlichen Fehler, so wie Sie einem geschätzten Freund beistehen würden?"
        },
        "defaultResponse": {
            "ar": "أضع يدي على صدري برفق وأقول لنفسي: 'أعلم أنك تتألم الآن وتشعر بالحرج الشديد، لكن هذا جزء من بشريتك. أنت لست كائناً معصوماً، وقيمتك لا تنقص بهفوة عابرة. لقد تعلمت درساً قيماً، وسنعالج التبعات بهدوء خطوة بخطوة'.",
            "en": "Placing a gentle hand on my chest, I say: 'I know you feel acute embarrassment right now, but this is your humanity. You are not infallible, and one mistake does not erode your dignity. We will repair this calmly, step by step.'",
            "fr": "En posant une main sur mon cœur, je me dis : 'Je sais combien cela fait mal, mais tu as le droit à l'erreur. Cela ne change rien à ta valeur. Nous allons réparer cela ensemble, sereinement.'",
            "hi": "मैं खुद से कहता हूँ: 'मैं समझता हूँ कि तुम्हें दुख हो रहा है, लेकिन इंसान गलतियों से ही सीखता है। यह गलती तुम्हारा मूल्य कम नहीं करती। हम इसे शांति से सुधार लेंगे।'",
            "de": "Ich lege die Hand aufs Herz und sage mir: 'Ich weiß, wie weh das tut, aber Irren ist menschlich. Dein Wert steht nicht in Frage. Wir bereinigen das besonnen Schritt für Schritt.'"
        },
        "interpretation": {
            "ar": "تتقن استدعاء 'نظام التهدئة والتعاطف الذاتي' (The Soothing System)، محيداً هرمونات التهديد؛ هذا النمط هو المصل السريري الأقوى ضد الاكتئاب والشلل الناتج عن جلد الذات.",
            "en": "You successfully recruit the neurobiological soothing system, neutralizing cortisol surges with internal warmth—the gold standard of clinical emotional resilience.",
            "fr": "Vous activez avec succès votre système d'apaisement neurobiologique, coupant court à la spirale toxique de la culpabilité punitive.",
            "hi": "आप स्वयं के प्रति करुणा और धैर्य का भाव रखते हैं, जो मानसिक अवसाद से बचाने वाली एक अत्यंत मूल्यवान क्षमता है।",
            "de": "Sie aktivieren gezielt das Beruhigungssystem, neutralisieren Stresshormone und schützen sich vor lähmender Selbstzerknirschung."
        },
        "advice": {
            "ar": "اعتبر صوت التعاطف الداخلي حليفك الأكبر للإنجاز وليس دلالاً أو تساهلاً؛ فالأبحاث تثبت أن التعاطف مع الذات يولد مثابرة أقوى من الجلد القاسي.",
            "en": "Treat self-compassion as the bedrock of high performance rather than soft indulgence; empirical science confirms compassionate self-talk drives far higher grit.",
            "fr": "Considérez la bienveillance envers vous-même comme le moteur de votre courage et non comme une faiblesse complaisante.",
            "hi": "आत्म-करुणा को अपनी सबसे बड़ी ताकत मानें; कठोर डांट की तुलना में प्रेमपूर्ण समझ अधिक लंबे समय तक प्रेरित रखती है।",
            "de": "Begreifen Sie Selbstmitgefühl als Treibstoff für echte Ausdauer, nicht als Schwäche; Studien beweisen seine überlegene Wirkung gegenüber Härte."
        }
    },
    {
        "id": 18,
        "code": "ESS-18",
        "theory": {
            "ar": "ميهالي تشيكسينتميهالي: التدفق والتجربة المثلى (Mihaly Csikszentmihalyi: Flow)",
            "en": "Mihaly Csikszentmihalyi: Flow & The Autotelic Self",
            "fr": "Mihaly Csikszentmihalyi : L'état de flow et l'expérience optimale",
            "hi": "मिहाली सिक्सेंटमिहाली: प्रवाह और सर्वोत्तम अनुभव",
            "de": "Mihaly Csikszentmihalyi: Flow & Das autotelische Selbst"
        },
        "category": {
            "ar": "الإبداع والاندماج الذهني",
            "en": "Creative Immersion & Optimal Experience",
            "fr": "Créativité et immersion optimale",
            "hi": "रचनात्मक एकाग्रता और प्रवाह",
            "de": "Kreative Vertiefung & Optimales Erleben"
        },
        "clinicalFocus": {
            "ar": "تحقيق حالة التدفق الذهني، توازن التحدي والمهارة، وفقدان الوعي المشوش بالأنا",
            "en": "Cultivating autotelic flow; balancing challenge and skill while dissolving ego concerns",
            "fr": "Accès à l'état de flux et dissolution de l'ego dans l'action",
            "hi": "कठिनाई और कौशल के बीच संतुलन तथा पूर्ण तल्लीनता",
            "de": "Erreichen des Flow-Zustands bei ausgewogenem Verhältnis von Können und Herausforderung"
        },
        "prompt": {
            "ar": "ما هو العمل أو الممارسة التي تجعلك تندمج تماماً حتى ينمحي شعورك بالوقت وتتلاشى همومك الذاتية، ولماذا في رأيك تملك تلك الممارسة هذا السحر؟",
            "en": "In what practice or activity do you experience complete flow—where temporal awareness dissolves and ego concerns vanish—and what makes it so transcendent?",
            "fr": "Quelle activité vous plonge dans un état d'immersion si total que la notion du temps et vos soucis personnels s'évaporent, et pourquoi ?",
            "hi": "वह कौन सा कार्य है जिसे करते समय आप समय का ध्यान भूल जाते हैं और अपनी सारी चिंताएं खो देते हैं, और ऐसा क्यों होता है?",
            "de": "Bei welcher Tätigkeit versinken Sie so vollkommen, dass Zeitgefühl und Alltagssorgen verschwinden, und worin liegt ihr Geheimnis?"
        },
        "defaultResponse": {
            "ar": "عندما أكتب بحثاً أو أحلل مسألة معقدة ذات هدف نبيل. في تلك الساعات يتلاشى الخوف من أحكام الناس وتنسجم طاقتي الذهنية مع التحدي. سحرها يكمن في أنها تطابق بين مهاراتي وشغفي، وتجعلني أختبر نقاء الوجود دون تشويش الأنا.",
            "en": "Deep analytical synthesis or creative writing in service of an inspiring cause. In those hours, external judgment evaporates, challenge perfectly matches skill, and I experience the sublime beauty of purposeful action devoid of ego clutter.",
            "fr": "L'analyse approfondie ou l'écriture dédiée à une cause noble. Durant ces heures, toute peur du jugement disparaît, défi et compétence s'harmonisent, et je vis l'action pure sans bruit mental.",
            "hi": "जब मैं किसी जटिल समस्या के समाधान या रचनात्मक लेखन में लीन होता हूँ। उस समय दूसरों की राय का डर खत्म हो जाता है और मेरा ध्यान पूरी तरह केंद्रित रहता है।",
            "de": "Beim tiefen analytischen Schreiben oder der Lösung komplexer Fragen im Dienste eines Ziels. Äußere Urteile verblassen, Können und Herausforderung verschmelzen zu reiner Präsenz."
        },
        "interpretation": {
            "ar": "تختبر حالات 'التدفق الأوتوتيليكي' (Autotelic Flow)، وهي أعلى حالات الرفاه النفسي والفاعلية العقلية، وتشير إلى بنية معرفية قادرة على التركيز العميق.",
            "en": "You possess an 'autotelic' personality capable of high psychological flow, reflecting deep cognitive integration and intrinsic motivational maturity.",
            "fr": "Vous possédez une personnalité autotélique capable d'expériences optimales profondes, signe d'une remarquable santé psychologique.",
            "hi": "आपमें गहन एकाग्रता और आंतरिक प्रेरणा से कार्य करने की असाधारण क्षमता है।",
            "de": "Sie besitzen eine autotelische Persönlichkeitsstruktur, die durch tiefe Versenkung und intrinsische Freude höchste Zufriedenheit generiert."
        },
        "advice": {
            "ar": "احمِ أوقات التدفق هذه في جدولك الأسبوعي من المقاطعات الرقمية، واعتبرها مساحة مقدسة لإعادة شحن روحك الإبداعية.",
            "en": "Rigidly defend these deep-work sanctuaries from digital noise; they are your psychological sanctuary for renewal and creative genius.",
            "fr": "Protégez jalousement ces plages d'immersion contre les distractions numériques : elles sont la source vive de votre vitalité.",
            "hi": "अपने जीवन में ऐसे एकाग्रता के पलों को डिजिटल विकर्षणों से बचाकर रखें; यह आपकी रचनात्मक ऊर्जा को ताज़ा करते हैं।",
            "de": "Schirmen Sie diese Flow-Phasen im Alltag gegen digitale Ablenkungen ab; sie sind Ihr persönlicher Kraftquell für Exzellenz."
        }
    },
    {
        "id": 19,
        "code": "ESS-19",
        "theory": {
            "ar": "ليون فستنجر: التنافر المعرفي والنزاهة الداخلية (Leon Festinger: Cognitive Dissonance)",
            "en": "Leon Festinger: Cognitive Dissonance & Value Realignment",
            "fr": "Leon Festinger : Dissonance cognitive et réalignement des valeurs",
            "hi": "लियोन फेस्टिंगर: संज्ञानात्मक असंगति और नैतिक सामंजस्य",
            "de": "Leon Festinger: Kognitive Dissonanz & Wertausrichtung"
        },
        "category": {
            "ar": "الاتساق القيمي والسلام الداخلي",
            "en": "Value Congruence & Inner Integrity",
            "fr": "Cohérence éthique et paix intérieure",
            "hi": "नैतिक स्थिरता और आंतरिक शांति",
            "de": "Werteintegrität & Innerer Frieden"
        },
        "clinicalFocus": {
            "ar": "إدارة الصراع الحاد بين المنفعة اللحظية والقيم الجوهرية واستعادة النزاهة الذاتية",
            "en": "Resolving cognitive tension between opportunistic urges and internalized core values",
            "fr": "Résolution des conflits entre opportunisme immédiat et principes éthiques",
            "hi": "तात्कालिक लाभ और नैतिक सिद्धांतों के बीच संघर्ष का समाधान",
            "de": "Auflösung innerer Widersprüche zwischen Bequemlichkeit und ethischen Werten"
        },
        "prompt": {
            "ar": "صف موقفاً شعرت فيه بتمزق داخلي لأن مصلحتك اللحظية تعارضت مع قيمة مبدئية لديك؛ كيف حسمت هذا الصراع لصالح نزاهتك وراحة ضميرك؟",
            "en": "Recall an occasion where your immediate self-interest clashed acutely with a core ethical conviction; how did you resolve this dissonance to preserve self-respect?",
            "fr": "Décrivez une situation où votre intérêt immédiat s'est heurté à vos valeurs fondamentales ; comment avez-vous tranché pour préserver votre conscience ?",
            "hi": "किसी ऐसे अवसर का उल्लेख करें जहाँ आपके स्वार्थ और आपके सिद्धांतों में टकराव हुआ; आपने अपने आत्मसम्मान को बचाने के लिए क्या निर्णय लिया?",
            "de": "Beschreiben Sie eine Situation, in der Ihr kurzfristiger Vorteil mit Ihren Grundwerten kollidierte; wie haben Sie diesen Konflikt für Ihr Gewissen gelöst?"
        },
        "defaultResponse": {
            "ar": "عُرضت عليّ فرصة لتحقيق مكسب مادي سريع من خلال استغلال ثغرة قانونية تضر بطرف ضعيف. الصراع كان مؤلماً لأنني كنت بحاجة للمال، لكنني اخترت راحة ضميري؛ المال يذهب ويأتي، لكن النظرة الصادقة لنفسي في المرآة لا تقدر بثمن.",
            "en": "I was offered a swift financial gain by exploiting a legal loophole that subtly harmed a vulnerable party. Despite needing the money, I rejected the transaction: profits dissipate, but the purity of meeting one's own gaze in the mirror is priceless.",
            "fr": "On m'a proposé un gain rapide en exploitant une faille au détriment d'autrui. Malgré le besoin financier, j'ai refusé : l'argent passe, mais l'estime de soi ne se négocie pas.",
            "hi": "मुझे एक ऐसा अवसर मिला जहाँ दूसरों को नुकसान पहुँचाकर तुरंत लाभ हो सकता था। पैसों की ज़रूरत के बावजूद मैंने मना कर दिया; क्योंकि धन आता-जाता है, पर आत्मसम्मान नहीं खरीदा जा सकता।",
            "de": "Mir bot sich einst ein schneller Profit durch eine Gesetzeslücke zulasten Schwächerer. Trotz Geldbedarfs lehnte ich ab: Geld vergeht, aber ein reines Gewissen ist unbezahlbar."
        },
        "interpretation": {
            "ar": "تمتلك حساسية عالية تجاه 'التنافر الأخلاقي' (Moral Dissonance) وترفض التبرير الذاتي الخادع؛ هذا الانضباط الأخلاقي هو الحصن المنيع لسلامك الداخلي.",
            "en": "You demonstrate high aversion to moral dissonance, refusing cheap self-rationalization; this structural ethical alignment anchors profound inner serenity.",
            "fr": "Votre refus des compromis moraux faciles vous confère une cohérence psychique solide et une paix d'esprit inaltérable.",
            "hi": "यह उत्तर नैतिक सिद्धांतों के प्रति अटूट निष्ठा और आत्म-सम्मान की प्राथमिकता को दर्शाता है।",
            "de": "Sie ertragen keine moralische Doppelbödigkeit und verweigern faule Ausreden; diese Integrität schenkt tiefen seelischen Frieden."
        },
        "advice": {
            "ar": "استمر في اعتبار راحتك الضميرية هي المعيار الأول قبل توقيع أي عقد أو الشروع في أي شراكة؛ فالنزاهة هي الاستثمار الوحيد الذي لا يخسر أبداً.",
            "en": "Keep conscience clearance your premier litmus test before signing agreements; authentic integrity remains the one psychological asset that never depreciates.",
            "fr": "Faites toujours de la clarté de votre conscience le critère ultime de vos engagements : l'intégrité est le seul trésor qui ne se déprécie jamais.",
            "hi": "हमेशा अपने विवेक को हर निर्णय का अंतिम आधार बनाए रखें; ईमानदारी ही सच्चा और स्थायी लाभ देती है।",
            "de": "Machen Sie das Einvernehmen mit Ihrem Gewissen zum obersten Kriterium jeder Vereinbarung; Integrität ist die krisensicherste Währung."
        }
    },
    {
        "id": 20,
        "code": "ESS-20",
        "theory": {
            "ar": "كارين هورني: الحلول العصابية والديناميات البين-شخصية (Karen Horney: Interpersonal Dynamics)",
            "en": "Karen Horney: Interpersonal Trends (Moving Toward, Against, Away)",
            "fr": "Karen Horney : Dynamiques relationnelles (Vers, Contre, Loin)",
            "hi": "करेन हॉर्नी: पारस्परिक रक्षात्मक प्रवृत्तियाँ",
            "de": "Karen Horney: Zwischenmenschliche Tendenzen (Hin zu, Gegen, Weg von)"
        },
        "category": {
            "ar": "الدفاعات النفسية والتوازن العلائقي",
            "en": "Interpersonal Defenses & Relational Equilibrium",
            "fr": "Défenses psychologiques et équilibre relationnel",
            "hi": "पारस्परिक रक्षा तंत्र और संतुलन",
            "de": "Zwischenmenschliche Abwehrmechanismen & Balance"
        },
        "clinicalFocus": {
            "ar": "الوعي بالاستجابات الدفاعية التلقائية عند القلق (الاسترضاء، العدوانية، العزلة) وتجاوزها للمرونة الواعية",
            "en": "Transcending reflexive neurotic coping: compliance, aggression, or detachment",
            "fr": "Dépassement des réactions défensives de soumission, d'agression ou de fuite",
            "hi": "तनाव में अत्यधिक समर्पण, आक्रामकता या दूरी बनाने की आदत को नियंत्रित करना",
            "de": "Überwindung neurotischer Schutzmuster: Unterwerfung, Angriff oder Entfremdung"
        },
        "prompt": {
            "ar": "عندما تواجه بيئة اجتماعية متوترة أو عدائية؛ هل تميل تلقائياً للمهادنة والاسترضاء، أم للهجوم والمواجهة، أم للانعزال وبرود المشاعر؟ وكيف ترتقي بردك إلى الحزم الهادئ؟",
            "en": "In a hostile or tense environment, is your baseline reflex to appease (move toward), attack (move against), or detach (move away)? How do you transcend this into calm assertiveness?",
            "fr": "Dans un climat hostile ou tendu, votre réflexe spontané est-il de plaire (vers), d'attaquer (contre) ou de fuir (loin) ? Comment parvenez-vous à une affirmation sereine ?",
            "hi": "किसी तनावपूर्ण या असहज माहौल में आपकी पहली आदत क्या होती है: दूसरों को मनाना, आक्रामक होना या पूरी तरह चुप हो जाना? आप इसे शांत दृढ़ता में कैसे बदलते हैं?",
            "de": "Neigen Sie in feindseligen Umgebungen reflexartig zu Nachgiebigkeit (Hin zu), Angriff (Gegen) oder Rückzug (Weg von)? Wie finden Sie zu gelassener Klarheit?"
        },
        "defaultResponse": {
            "ar": "كان ميلي القديم هو الانسحاب والانعزال وراء أسوار الصمت. مع النضج، أدركت أن الصمت قد يُفسر ضعفاً والهجوم يفاقم النار. أصبحت أتدرب على 'الحزم اللطيف': أقف بثبات، أتحدث بنبرة هادئة غير هجومية، وأضع خطوطاً حمراء واضحة لا يمكن تجاوزها.",
            "en": "My historical defense was cold detachment behind silent walls. Maturing, I realized detachment breeds misunderstanding while counter-attacking escalates toxicity. I now practice calm assertiveness: standing firm, communicating softly, and setting unyielding boundaries.",
            "fr": "J'avais tendance à m'enfermer dans un silence distant. J'ai compris que la fuite ne règle rien ; je pratique désormais une affirmation posée qui pose des limites nettes sans agressivité.",
            "hi": "पहले मैं चुप्पी साधकर खुद को अलग कर लेता था। अब मैं समझता हूँ कि बिना गुस्सा किए शांत आवाज़ में अपनी सीमाएं स्पष्ट करना ही सबसे प्रभावी उपाय है।",
            "de": "Mein alter Reflex war kühle Distanzierung hinter Schweigemauern. Heute wähle ich ruhige Selbstbehauptung: Ich bleibe standhaft, spreche besonnen und ziehe klare Grenzen."
        },
        "interpretation": {
            "ar": "تُظهر قدرة ممتازة على التحرر من 'الدفاعات العصابية التلقائية' لصالح 'الاستجابة الواعية المرنة'؛ هذا الانتقال يحميك من التلاعب دون استنزاف طاقتك في معارك عبثية.",
            "en": "You demonstrate conscious regulation over primal interpersonal defenses, evolving toward integrated assertiveness that protects dignity without toxic combat.",
            "fr": "Vous quittez avec succès les schémas défensifs automatiques pour une affirmation de soi mature et respectueuse de vos limites.",
            "hi": "आप रक्षात्मक प्रतिक्रियाओं के बजाय समझदारी और शांत दृढ़ता से स्थिति को नियंत्रित करते हैं।",
            "de": "Sie überwinden automatische Schutzreflexe zugunsten souveräner Klarheit, die Grenzen wahrt, ohne Aggressionen zu schüren."
        },
        "advice": {
            "ar": "راقب تنفسك حين تشعر برغبة في الانعزال المفاجئ، وعبر عن موقفك بجملة واحدة هادئة بدلاً من ترك الطرف الآخر يخمن سبب صمتك.",
            "en": "Monitor your breath when the urge to detach strikes; voice your stance in one grounded sentence rather than abandoning the field to toxic ambiguity.",
            "fr": "Respirez dès que l'envie de vous isoler surgit, et exprimez votre limite en une phrase claire plutôt que de laisser planer un silence pesant.",
            "hi": "जब भी आपका मन पूरी तरह अलग होने का करे, तो एक शांत वाक्य में अपनी बात कहकर स्थिति स्पष्ट करें।",
            "de": "Achten Sie auf Ihren Atem bei aufsteigendem Rückzugsimpuls und formulieren Sie Ihren Standpunkt in einem klaren, ruhigen Satz."
        }
    },
    {
        "id": 21,
        "code": "ESS-21",
        "theory": {
            "ar": "جوليان روتر: مركز الضبط الداخلي مقابل الخارجي (Julian Rotter: Locus of Control)",
            "en": "Julian Rotter: Internal vs. External Locus of Control",
            "fr": "Julian Rotter : Lieu de contrôle interne contre externe",
            "hi": "जूलियन रोटर: आंतरिक बनाम बाहरी नियंत्रण केंद्र",
            "de": "Julian Rotter: Internale vs. Externale Kontrollüberzeugung"
        },
        "category": {
            "ar": "الفاعلية وإدارة المصير",
            "en": "Agency & Authorship of Life",
            "fr": "Maîtrise de son destin et responsabilité",
            "hi": "आत्म-निर्भरता और नियंत्रण",
            "de": "Selbstbestimmung & Lebensgestaltung"
        },
        "clinicalFocus": {
            "ar": "ترسيخ الفاعلية الذاتية والسيادة على القرارات مع الاعتراف العقلاني بالمحددات البيئية",
            "en": "Balancing internal agency with realistic acceptance of external systemic constraints",
            "fr": "Responsabilité personnelle éclairée face aux aléas extérieurs",
            "hi": "परिस्थितियों को स्वीकार करते हुए अपने निर्णयों की जिम्मेदारी लेना",
            "de": "Ausgewogene Selbstverantwortung bei realistischer Anerkennung äußerer Rahmenbedingungen"
        },
        "prompt": {
            "ar": "ما النسبة التي تعطيها لدورك واختياراتك في تشكيل مسار حياتك الحالي مقارنة بالظروف والعوامل البيئية القاهرة، وكيف تمارس سيادتك على ما تبقى؟",
            "en": "What ratio do you assign to your deliberate choices versus external constraints in shaping your destiny, and how do you exercise sovereignty over your domain?",
            "fr": "Quelle part accordez-vous à vos choix délibérés par rapport aux contraintes extérieures dans votre parcours, et comment exercez-vous votre liberté ?",
            "hi": "अपनी वर्तमान स्थिति में आप अपनी मेहनत और फैसलों को कितना श्रेय देते हैं और परिस्थितियों को कितना, और आप अपने निर्णयों पर कैसे टिके रहते हैं?",
            "de": "Welchen Anteil schreiben Sie Ihren Entscheidungen im Vergleich zu äußeren Faktoren an Ihrem Lebensweg zu, und wie nutzen Sie Ihren Handlungsspielraum?"
        },
        "defaultResponse": {
            "ar": "الظروف توزع الأوراق، لكنني أنا من يدير اللعبة. أعطي للظروف 30% من واقع البدايات، وأعطي لخياراتي واستجابتي النفسية والعملية 70%. حتى حين تكون العواصف خارج سيطرتي، فإن طريقة استقبالي لها ومعناها هي قراري الكامل الذي لا ينتزعه أحد.",
            "en": "Circumstances deal the cards, but I play the hand. I allocate 30% to environmental factors and 70% to my conscious response and discipline. Even when storms rage beyond my control, my interpretation and posture remain entirely mine.",
            "fr": "Le destin distribue les cartes, mais je décide de la manière de jouer. Même face aux tempêtes incontrôlables, le sens que je leur donne et ma réaction m'appartiennent entièrement.",
            "hi": "हालात केवल शुरुआत तय करते हैं, लेकिन 70% मेरी अपनी मेहनत और दृष्टिकोण पर निर्भर करता है। परिस्थितियाँ कैसी भी हों, मेरी प्रतिक्रिया मेरा अपना चुनाव है।",
            "de": "Die Umstände mischen die Karten, aber ich spiele das Spiel. Ich messe den Gegebenheiten 30 % bei, meiner Haltung und Tatkraft 70 %. Wie ich reagiere, bleibt meine freie Wahl."
        },
        "interpretation": {
            "ar": "لديك مركز ضبط داخلي ناضج ومرن (Realistic Internal Locus)؛ ترفض دور الضحية دون الوقوع في وهم السيطرة المطلقة على كل شيء.",
            "en": "You possess a mature, reality-tested internal locus of control, eschewing victimhood while avoiding omnipotence fantasies.",
            "fr": "Vous faites preuve d'un lieu de contrôle interne équilibré, évitant à la fois la victimisation passive et l'illusion de toute-puissance.",
            "hi": "आप अपनी विफलताओं के लिए परिस्थितियों को दोष देने के बजाय अपनी जिम्मेदारियों को समझते हैं।",
            "de": "Sie besitzen eine reife, realistische internale Kontrollüberzeugung, frei von Opfermentalität und Allmachtsphantasien."
        },
        "advice": {
            "ar": "تجنب جلد نفسك حين تعاكسك الظروف؛ فالتركيز على مساحة تأثيرك المباشرة هو مفتاح الصلابة دون استنزاف الطاقة في محاربة ما لا يتغير.",
            "en": "Spare yourself harsh self-reproach when macroscopic systems fail you; focus solely on your immediate sphere of influence to maintain peak vitality.",
            "fr": "Ne vous culpabilisez pas quand des forces extérieures s'opposent à vous ; concentrez-vous sur votre zone d'influence directe.",
            "hi": "अपरिवर्तनीय चीजों पर समय बर्बाद करने के बजाय उन बातों पर ध्यान दें जिन्हें आप बदल सकते हैं।",
            "de": "Hüten Sie sich vor Selbstvorwürfen bei widrigen Umständen; konzentrieren Sie Ihre Kraft ganz auf Ihren unmittelbaren Einflussbereich."
        }
    },
    {
        "id": 22,
        "code": "ESS-22",
        "theory": {
            "ar": "ستيفن هايز: القبول والالتزام وفك الاندماج المعرفي (Steven C. Hayes: ACT)",
            "en": "Steven Hayes: Acceptance and Commitment Therapy (Cognitive Defusion)",
            "fr": "Steven Hayes : Thérapie d'acceptation et d'engagement (Défusion cognitive)",
            "hi": "स्टीवन हेस: स्वीकृति और प्रतिबद्धता चिकित्सा (संज्ञानात्मक पृथक्करण)",
            "de": "Steven Hayes: Akzeptanz- und Commitment-Therapie (Kognitive Defusion)"
        },
        "category": {
            "ar": "المرونة النفسية واليقظة الذهنية",
            "en": "Psychological Flexibility & Mindfulness",
            "fr": "Flexibilité psychologique et pleine conscience",
            "hi": "मानसिक लचीलापन और सचेतनता",
            "de": "Psychologische Flexibilität & Achtsamkeit"
        },
        "clinicalFocus": {
            "ar": "ممارسة فك الاندماج المعرفي (Cognitive Defusion) وتقبل الخبرات الباطنية دون تماهٍ",
            "en": "Practicing cognitive defusion: experiencing thoughts as mental events rather than mandates",
            "fr": "Défusion cognitive et accueil des événements mentaux sans identification",
            "hi": "विचारों को केवल मानसिक घटना मानना और उनसे प्रभावित न होना",
            "de": "Kognitive Defusion: Gedanken als mentale Phänomene statt Wahrheiten begreifen"
        },
        "prompt": {
            "ar": "كيف تتدرب على مراقبة أفكارك المقلقة كغيوم عابرة دون أن تصدق أنها حقائق مطلقة أو تسمح لها بأن تعطل خطواتك الحياتية؟",
            "en": "How do you practice cognitive defusion—observing troubling mental narratives as transient weather rather than unquestionable truths paralyzing your actions?",
            "fr": "Comment vous entraînez-vous à observer vos pensées anxieuses comme de simples nuages passagers sans les prendre pour des vérités absolues ?",
            "hi": "आप अपने चिंताजनक विचारों को बादलों की तरह गुजरते हुए देखने का अभ्यास कैसे करते हैं ताकि वे आपके कार्यों में बाधा न बनें?",
            "de": "Wie gelingt es Ihnen, beunruhigende Gedanken als vorüberziehende Wolken zu beobachten, statt sie als absolute Wahrheiten Ihr Handeln lähmen zu lassen?"
        },
        "defaultResponse": {
            "ar": "أصبحت أنظر للأفكار كحركة السحب في السماء؛ عقلي هو السماء الواسعة، والأفكار مجرد طقس عابر. حين تأتيني فكرة مثل 'أنت لست كافياً'، أقول لنفسي: 'ألاحظ أن عقلي يروي لي الآن قصة عدم الكفاية'، مما يحررني من الاستجابة لها كحقيقة ملزمة.",
            "en": "I envision my consciousness as the vast sky and anxious thoughts as passing clouds. When the narrative 'you are not enough' erupts, I label it: 'I notice my mind is producing the not-enough story again,' decoupling my action from its dictates.",
            "fr": "Je vois mon esprit comme un ciel vaste et mes angoisses comme des nuages. Quand l'idée d'insuffisance surgit, je me dis : 'J'observe que mon cerveau me raconte une histoire', ce qui m'évite d'y croire aveuglément.",
            "hi": "मैं अपने मन को एक विशाल आकाश और विचारों को आते-जाते बादलों की तरह देखता हूँ। जब भी मन में कोई नकारात्मक विचार आता है, मैं उसे केवल एक विचार मानकर छोड़ देता हूँ।",
            "de": "Ich betrachte mein Bewusstsein als weiten Himmel und Gedanken als flüchtiges Wetter. Kommt der Gedanke 'Du bist ungenügend', sage ich: 'Ich bemerke diese Geschichte', und handle nach meinen Werten weiter."
        },
        "interpretation": {
            "ar": "تتقن مهارة 'فك الاندماج المعرفي' (Cognitive Defusion)، وهي جوهر المرونة النفسية الحديثة؛ قدرتك على فصل هويتك عن محتوى أفكارك تحررك من قيود الوساوس والقلق.",
            "en": "You master cognitive defusion—the cornerstone of modern psychological flexibility—severing the automatic link between transient distress and paralyzing behavioral arrest.",
            "fr": "Vous maîtrisez la défusion cognitive, clé de voûte de la flexibilité psychologique, évitant d'être l'esclave de vos productions mentales.",
            "hi": "आप विचारों से अलग होकर सोचना जानते हैं, जो मानसिक स्वतंत्रता और शांति का बहुत बड़ा आधार है।",
            "de": "Sie beherrschen kognitive Defusion meisterhaft: Die Entkopplung von Selbst und Gedanke ist das Herzstück seelischer Flexibilität."
        },
        "advice": {
            "ar": "واصل ممارسة تمرين 'الذات كسياق' (Self-as-Context)؛ فرؤيتك لنفسك كوعاء للمشاعر لا كالمشاعر ذاتها هي أعظم هدية لسلامك الداخلي.",
            "en": "Strengthen the 'Self-as-Context' stance; knowing you are the observer of the storm rather than the storm itself secures unbreakable serenity.",
            "fr": "Cultivez le 'Soi comme contexte' : vous êtes le contenant de vos ressentis et non leur contenu éphémère.",
            "hi": "हमेशा याद रखें कि आप विचारों के देखने वाले हैं, विचार खुद आप नहीं हैं।",
            "de": "Vertiefen Sie das Erleben des 'Selbst-als-Kontext': Sie sind der Raum, in dem Gedanken geschehen, nicht der Gedanke selbst."
        }
    },
    {
        "id": 23,
        "code": "ESS-23",
        "theory": {
            "ar": "هاينز كوهوت: علم نفس الذات والتقدير الصحي (Heinz Kohut: Self Psychology)",
            "en": "Heinz Kohut: Self Psychology & Healthy Narcissism",
            "fr": "Heinz Kohut : Psychologie du soi et narcissisme sain",
            "hi": "हाइन्ज़ कोहुत: आत्म-मनोविज्ञान और स्वस्थ आत्मसम्मान",
            "de": "Heinz Kohut: Selbstpsychologie & Gesunder Narzissmus"
        },
        "category": {
            "ar": "النضج الوجداني وتقدير الذات",
            "en": "Emotional Cohesion & Self-Worth",
            "fr": "Cohésion du soi et estime personnelle",
            "hi": "भावनात्मक संतुलन और आत्मसम्मान",
            "de": "Seelische Kohäsion & Stabiler Selbstwert"
        },
        "clinicalFocus": {
            "ar": "التحول من الاحتياج المرضي لثناء الآخرين (Mirroring Needs) إلى تقدير ذاتي مستقر ومتماسك",
            "en": "Internalizing external mirroring needs into an autonomous cohesive self-structure",
            "fr": "Transformation du besoin de validation externe en estime de soi autonome",
            "hi": "बाहरी प्रशंसा की निर्भरता से मुक्त होकर आंतरिक आत्मसम्मान पाना",
            "de": "Entwicklung eines stabilen, von äußerem Beifall unabhängigen Selbstwerts"
        },
        "prompt": {
            "ar": "كيف تتعامل مع لحظات النقد القاسي أو تجاهل الآخرين لإنجازاتك دون أن ينهار تقديرك لقيمتك أو تنزلق للغضب الانتقامي؟",
            "en": "How do you navigate harsh criticism or indifferent invalidation of your efforts without your self-esteem collapsing or turning into retaliatory rage?",
            "fr": "Comment traversez-vous les critiques acerbes ou l'indifférence à l'égard de vos efforts sans que votre estime de vous ne s'effondre ?",
            "hi": "जब आपकी मेहनत की अनदेखी की जाती है या कटु आलोचना होती है, तो आप अपने आत्मसम्मान को टूटने या क्रोध में बदलने से कैसे बचाते हैं?",
            "de": "Wie gehen Sie mit harter Kritik oder Ignoranz um, ohne dass Ihr Selbstwert zusammenbricht oder in verbitterte Wut umschlägt?"
        },
        "defaultResponse": {
            "ar": "كان التجاهل في الماضي يشعرني بعدم الجدوى. اليوم، أصبحت أدرك أن قيمتي لا تتحدد بإعجاب عابر من المحيطين؛ أستمع للنقد لألتقط ما ينفعني لتطوير عملي، وأترك ما عداه جانباً، مستنداً إلى يقيني الداخلي بنزاهتي وبذلي لأقصى ما أستطيع.",
            "en": "Previously, indifference shattered me. Today, my worth is decoupled from applause; I filter criticism to extract constructive data for skill growth while discarding subjective malice, anchored in my intrinsic commitment to excellence.",
            "fr": "Autrefois, le manque de reconnaissance me blessait. Aujourd'hui, je filtre la critique pour n'en retenir que l'utile, tout en maintenant mon estime ancrée dans ma probité.",
            "hi": "पहले उपेक्षा से मुझे दुख होता था। अब मैं आलोचना में से केवल उपयोगी सीख लेता हूँ और समझता हूँ कि मेरा मूल्य दूसरों की राय का मोहताज नहीं है।",
            "de": "Früher verunsicherte mich Gleichgültigkeit. Heute filtere ich Kritik nach nützlichen Hinweisen und lasse Gehässigkeiten abprallen, verwurzelt in meiner inneren Aufrichtigkeit."
        },
        "interpretation": {
            "ar": "تُظهر تماسكاً في بنية الذات (Cohesive Self)؛ لقد استدمجت الاحتياجات النرجسية الأولية لتصبح مصدراً ذاتياً للأمان لا يتأرجح برياح النقد أو الثناء.",
            "en": "You exhibit a robust, cohesive self-structure; you have transmuted archaic mirroring needs into internally sustained self-dignity.",
            "fr": "Vous avez développé un soi cohésif et solide, indépendant des fluctuations de l'approbation extérieure.",
            "hi": "यह उत्तर आत्मसम्मान की स्थिरता को दर्शाता है जो प्रशंसा या आलोचना से विचलित नहीं होता।",
            "de": "Sie besitzen eine gefestigte Selbststruktur; Ihr Selbstwert gründet auf innerer Stabilität statt auf flüchtigem Beifall."
        },
        "advice": {
            "ar": "افصل دائماً بين تقييم منتجك الخارجي (وهو قابل للتحسين والنقد) وبين كرامتك الإنسانية الجوهرية (وهي مطلقة وغير قابلة للمساس).",
            "en": "Differentiate sharply between your work outputs (which are open to iterative refinement) and your core personhood (which remains unconditionally inviolable).",
            "fr": "Distinguez toujours vos résultats professionnels, qui peuvent être perfectibles, de votre valeur humaine, qui reste absolue.",
            "hi": "अपने काम की समीक्षा और अपने मानवीय मूल्य में अंतर रखें; काम में सुधार हो सकता है लेकिन आपका मूल्य कम नहीं होता।",
            "de": "Trennen Sie strikt zwischen Arbeitsergebnissen (die kritisierbar sind) und Ihrer Menschenwürde (die unantastbar bleibt)."
        }
    },
    {
        "id": 24,
        "code": "ESS-24",
        "theory": {
            "ar": "مارشا لينهان: القبول الجذري والديالكتيك السلوكي (Marsha Linehan: DBT)",
            "en": "Marsha Linehan: Dialectical Behavior Therapy (Radical Acceptance)",
            "fr": "Marsha Linehan : Thérapie comportementale dialectique (Acceptation radicale)",
            "hi": "मार्शा लिनेहन: पूर्ण स्वीकृति और व्यवहार चिकित्सा",
            "de": "Marsha Linehan: Dialektisch-Behaviorale Therapie (Radikale Akzeptanz)"
        },
        "category": {
            "ar": "تحمل الكرب والصلابة النفسية",
            "en": "Distress Tolerance & Reality Acceptance",
            "fr": "Tolérance à la détresse et acceptation de la réalité",
            "hi": "कष्ट सहने की क्षमता और यथार्थ की स्वीकृति",
            "de": "Stresstoleranz & Radikale Realitätsakzeptanz"
        },
        "clinicalFocus": {
            "ar": "ممارسة القبول الجذري للأقدار والخسارات الحتمية لتفادي تحويل الألم إلى عذاب مستمر",
            "en": "Applying radical acceptance toward irreversible tragedy to prevent pain from compounding into suffering",
            "fr": "Pratique de l'acceptation radicale pour éviter que la douleur inévitable ne devienne souffrance chronique",
            "hi": "अपरिवर्तनीय दुःखों को पूर्ण रूप से स्वीकार करना ताकि अनावश्यक पीड़ा से बचा जा सके",
            "de": "Anwendung radikaler Akzeptanz bei unveränderbarem Leid zur Vermeidung chronischer Verbitterung"
        },
        "prompt": {
            "ar": "حين تقع خسارة مؤلمة لا يمكن الرجوع فيها، كيف تمارس القبول الجذري للواقع دون أن تستسلم للمرارة أو تلعن الأقدار؟",
            "en": "When an irrevocable loss strikes, how do you practice radical acceptance of reality without sinking into cynicism or bitter resignation?",
            "fr": "Lors d'une perte douloureuse et irréversible, comment pratiquez-vous l'acceptation radicale sans sombrer dans l'amertume ?",
            "hi": "जब कोई ऐसी अपूरणीय क्षति होती है जिसे बदला नहीं जा सकता, तो आप कड़वाहट में डूबे बिना यथार्थ को कैसे स्वीकार करते हैं?",
            "de": "Wie gelingt Ihnen nach einem unwiderruflichen Verlust die radikale Annahme der Realität, ohne in Zynismus oder Bitterkeit zu verfallen?"
        },
        "defaultResponse": {
            "ar": "أردد في داخلي: 'هذا هو الواقع الآن، ولن يتغير إذا مزقت نفسي غضباً'. القبول لا يعني الرضا عن الألم، بل يعني الكف عن مقاتلة ما مضى، وحفظ طاقتي النفسية لمواجهة الحاضر كما هو ورعاية ما تبقى من حياتي بحب ومسؤولية.",
            "en": "I anchor myself in the realization: 'This is reality now; tearing myself apart in rage will not reverse it.' Acceptance is not approval; it is laying down weapons against the past to preserve strength for rebuilding the present.",
            "fr": "Je me répète : 'C'est ainsi désormais, la fureur ne changera rien.' Accepter n'est pas approuver, c'est cesser de lutter contre l'irréversible pour consacrer son énergie à vivre.",
            "hi": "मैं खुद से कहता हूँ: 'यही वर्तमान सत्य है।' स्वीकार करने का अर्थ दर्द से खुश होना नहीं, बल्कि बीते हुए कल से लड़ना बंद करके आज को संभालना है।",
            "de": "Ich verinnerliche: 'So ist die Realität jetzt; Wut ändert nichts daran.' Akzeptanz bedeutet nicht Gutheißung, sondern das Beenden des sinnlosen Kampfes gegen das Vergangene."
        },
        "interpretation": {
            "ar": "تطبق بدقة قاعدة لينهان الشهيرة: 'الألم حتمي والمعاناة اختيارية' (Pain is inevitable, suffering is optional)؛ هذا القبول الجذري يمنع تحجر القلب بالمرارة.",
            "en": "You live Linehan's clinical maxim: 'Pain is inevitable; suffering is optional.' Radical acceptance dismantles prolonged existential suffering and frees life energy.",
            "fr": "Vous appliquez le principe fondamental : 'La douleur est inévitable, la souffrance est un choix', préservant votre cœur de l'aigreur.",
            "hi": "आप दर्द और पीड़ा के अंतर को समझते हैं; वास्तविकता को स्वीकार कर आप जीवन में आगे बढ़ते हैं।",
            "de": "Sie leben den Grundsatz: 'Schmerz ist unvermeidlich, Leiden ist eine Wahl.' Radikale Akzeptanz befreit die Lebenskraft aus der Umklammerung des Haderns."
        },
        "advice": {
            "ar": "مارس تمرين 'الأيدي المنبسطة' (Willing Hands) جسدياً حين تشعر باعتراض داخلي؛ فبسط كفيك يرسل إشارة بيولوجية لمخك بإنهاء حالة الحرب مع الواقع.",
            "en": "Adopt the 'willing hands' posture (palms open on thighs) during resistance; physical openness signals autonomic safety to release chronic tension.",
            "fr": "Pratiquez la posture des mains ouvertes sur vos genoux face à la détresse : elle envoie un signal corporel d'apaisement à votre cerveau.",
            "hi": "कठिन समय में अपनी हथेलियों को खुला रखकर शांत बैठने का अभ्यास करें; यह मन को शांत करने का एक सहज शारीरिक संकेत है।",
            "de": "Nutzen Sie die Haltung der geöffneten Hände bei innerem Widerstand; diese Geste signalisiert dem Nervensystem das Ende des Kampfes."
        }
    },
    {
        "id": 25,
        "code": "ESS-25",
        "theory": {
            "ar": "شالوم شوارتز: نظرية القيم الإنسانية الجوهرية (Shalom Schwartz: Human Values)",
            "en": "Shalom Schwartz: Theory of Basic Human Values",
            "fr": "Shalom Schwartz : Théorie des valeurs humaines fondamentales",
            "hi": "शालोम श्वार्ट्ज: बुनियादी मानवीय मूल्यों का सिद्धांत",
            "de": "Shalom Schwartz: Theorie grundlegender menschlicher Werte"
        },
        "category": {
            "ar": "البوصلة الأخلاقية والقرارات المصيرية",
            "en": "Moral Axiology & Life Trajectories",
            "fr": "Boussole morale et arbitrages fondamentaux",
            "hi": "नैतिक मूल्य और जीवन के निर्णय",
            "de": "Wertekompass & Lebensentscheidungen"
        },
        "clinicalFocus": {
            "ar": "إدارة التنافس القيمي بين الأمان والاستقرار مقابل التجاوز الذاتي والانفتاح على التغيير",
            "en": "Navigating value trade-offs between conservation/security and self-transcendence",
            "fr": "Arbitrage entre sécurité protectrice et dépassement de soi",
            "hi": "सुरक्षा और आत्म-विकास के बीच संतुलन",
            "de": "Austarierung zwischen Sicherheitsbedürfnis und Selbsttranszendenz"
        },
        "prompt": {
            "ar": "إذا تعارض خياران كلاهما ذو قيمة عالية بالنسبة لك (مثل الاستقرار المالي الآمن مقابل شغف فكري محفوف بالمخاطر)، وفق أي معيار تتخذ قرارك؟",
            "en": "When forced to adjudicate between two competing core values (e.g., guaranteed economic security vs. a high-risk calling), what foundational principle guides your verdict?",
            "fr": "Face à un dilemme entre deux valeurs majeures (sécurité matérielle garantie ou vocation passionnée mais risquée), quel principe ultime guide votre choix ?",
            "hi": "जब आपके सामने दो महत्वपूर्ण मूल्यों (जैसे आर्थिक सुरक्षा बनाम जोखिम भरा सपना) में से एक को चुनने की चुनौती हो, तो आपका अंतिम आधार क्या होता है?",
            "de": "Wenn zwei zentrale Werte kollidieren (z. B. sichere materielle Stabilität vs. risikoreiche Berufung), nach welchem Grundsatz entscheiden Sie?"
        },
        "defaultResponse": {
            "ar": "أفاضل بينهما بوزن الأثر طويل المدى والمعنى الوجودي. أحسب الحد الأدنى من الأمان الذي يضمن كرامتي وعائلتي، ثم أختار المسار الذي يمنح حياتي معنى أعمق وأثراً أنفع؛ فالأمان التام بدون روح مقبرة مريحة، والتوازن الذكي هو مفتاحي.",
            "en": "I evaluate through the lens of long-term existential meaning. I establish a calculated baseline for dignity and safety, then tilt courageously toward the path maximizing service, growth, and purposeful legacy.",
            "fr": "Je tranche selon le sens existentiel à long terme. Je sécurise un socle minimal vital, puis choisis la voie qui offre la plus haute contribution et le plus grand épanouissement.",
            "hi": "मैं दीर्घकालिक अर्थ और उद्देश्य को प्राथमिकता देता हूँ। एक न्यूनतम सुरक्षा सुनिश्चित करने के बाद, मैं उस राह को चुनता हूँ जो मेरे जीवन को अधिक सार्थक बनाती है।",
            "de": "Ich entscheide nach der langfristigen Sinnhaftigkeit. Nach Absicherung eines soliden Grundbedarfs wähle ich den Weg, der inneres Wachstum und gesellschaftlichen Nutzen stiftet."
        },
        "interpretation": {
            "ar": "تمتلك مصفوفة قيمية ناضجة ترجح 'التسامي بالذات' (Self-Transcendence) على مجرد الحفاظ الأناني، مع واقعية تمنع الاندفاع غير المحسوب.",
            "en": "You possess a sophisticated axiological hierarchy, balancing self-transcendence with calculated prudence rather than reckless naivety.",
            "fr": "Votre hiérarchie de valeurs privilégie le dépassement de soi et l'élévation, tout en conservant le pragmatisme nécessaire.",
            "hi": "यह उत्तर जीवन में सुरक्षा और विकास के बीच संतुलित और परिपक्व निर्णय लेने की समझ को दर्शाता है।",
            "de": "Sie besitzen eine gereifte Wertehierarchie, die Sinnorientierung und existenzielle Klugheit harmonisch miteinander verbindet."
        },
        "advice": {
            "ar": "ارسم مصفوفة شوارتز للقيم سنوياً لمراجعة أولوياتك؛ فوضوح بوصلتك القيمية هو ما يمنع ترددك في اللحظات المصيرية.",
            "en": "Map your personal value hierarchy annually; absolute clarity on your core non-negotiables eliminates paralyzing ambivalence during major crossroads.",
            "fr": "Évaluez régulièrement vos priorités éthiques : la clarté de votre boussole est le meilleur remède contre l'hésitation face aux grands choix.",
            "hi": "वर्ष में एक बार अपने प्राथमिक मूल्यों की समीक्षा करें ताकि महत्वपूर्ण निर्णयों में असमंजस न हो।",
            "de": "Überprüfen Sie regelmäßig Ihren Wertekompass; Klarheit über unverhandelbare Prioritäten schützt vor lähmender Entscheidungsangst."
        }
    },
    {
        "id": 26,
        "code": "ESS-26",
        "theory": {
            "ar": "ميلاني كلاين: العلاقات الموضوعية وتجاوز الانشطار (Melanie Klein: Object Relations)",
            "en": "Melanie Klein: Overcoming Splitting & The Depressive Position",
            "fr": "Melanie Klein : Dépassement du clivage et position dépressive",
            "hi": "मेलानी क्लेन: विभाजन से मुक्ति और संपूर्ण दृष्टिकोण",
            "de": "Melanie Klein: Überwindung der Spaltung & Die depressive Position"
        },
        "category": {
            "ar": "العمق العلائقي والتسامح النفسي",
            "en": "Relational Ambivalence & Integrated Perception",
            "fr": "Profondeur relationnelle et intégration de l'ambivalence",
            "hi": "संबंधों की गहराई और मानवीय स्वीकार्यता",
            "de": "Beziehungstiefe & Integration von Ambivalenzen"
        },
        "clinicalFocus": {
            "ar": "تجاوز الانشطار (Splitting) واحتواء التناقض البشري برؤية متكاملة تجمع المحاسن والعيوب",
            "en": "Overcoming black-and-white splitting; holding ambivalent emotional reality in whole relationships",
            "fr": "Dépassement de la pensée binaire pour accueillir la complexité des êtres",
            "hi": "सफेद-काले की सोच छोड़कर अपनों की खूबियों और कमियों को एक साथ स्वीकारना",
            "de": "Überwindung von Schwarz-Weiß-Denken & Akzeptanz menschlicher Ambivalenz"
        },
        "prompt": {
            "ar": "كيف تحافظ على مودتك واحترامك لشخص تحبه حين يرتكب هفوة تضايقك بشدة، دون أن تشطبه بالكامل من حياتك أو تنكر فضله السابق؟",
            "en": "How do you preserve respect and affection for a loved one when they commit a painful lapse, resisting the urge to split them into 'all-bad' or discard them entirely?",
            "fr": "Comment préservez-vous votre attachement envers un proche qui vous déçoit profondément, sans le rayer de votre vie ni oublier ses bienfaits passés ?",
            "hi": "जब कोई प्रिय व्यक्ति आपको निराश करता है, तो आप उसके पुराने उपकारों को भूले बिना अपने रिश्ते में सम्मान और प्रेम कैसे बनाए रखते हैं?",
            "de": "Wie bewahren Sie Zuneigung zu einem geliebten Menschen, der Sie schwer enttäuscht hat, ohne ihn innerlich abzuwerten oder zu verstoßen?"
        },
        "defaultResponse": {
            "ar": "أدرك أن البشر ليسوا ملائكة ولا شياطين، بل هم كائنات هشة تخطئ وتصيب. أرفض شطب تاريخ طويل من المودة بسبب لحظة ضعف، وأفصل بين سلوكه المزعج الذي يجب مناقشته وتقويمه، وبين مكانته الإنسانية الثابتة في قلبي.",
            "en": "I recognize people are neither purely angelic nor villainous, but flawed beings under immense pressure. I refuse to cancel years of love over a moment of weakness, separating their painful behavior that requires firm boundaries from their sacred worth.",
            "fr": "Je refuse de réduire une personne à son erreur. Je sépare l'acte répréhensible, qui doit être confronté fermement, de la personne et de son histoire avec moi.",
            "hi": "मैं समझता हूँ कि कोई भी व्यक्ति पूरी तरह सही या गलत नहीं होता। मैं एक गलती के लिए वर्षों के प्यार को खत्म करने के बजाय शांति से अपनी सीमाएं तय करता हूँ।",
            "de": "Ich begreife, dass Menschen weder rein gut noch böse sind. Ich trenne den verletzenden Fehler, der klare Worte verlangt, von der Person und unserer gemeinsamen Geschichte."
        },
        "interpretation": {
            "ar": "بلغت مرحلة 'الموقف الاكتئابي التكاملي' (Depressive Position)؛ قدرتك على احتمال التناقض دون انشطار عصابي هي الضمان الأكيد لعلاقات ناضجة ومستقرة.",
            "en": "You have achieved Klein's 'depressive position'—the capacity to integrate flawed whole objects without defensive black-and-white splitting.",
            "fr": "Vous avez atteint la maturité de la position dépressive intégrative, capable d'aimer dans l'ambivalence sans clivage défensif.",
            "hi": "आप अपनों को उनकी अच्छाइयों और कमजोरियों के साथ संपूर्ण रूप में स्वीकार करने की परिपक्व समझ रखते हैं।",
            "de": "Sie haben die reife integrative Position erreicht: Sie halten Widersprüche aus und schützen Beziehungen vor zerstörerischem Schwarz-Weiß-Denken."
        },
        "advice": {
            "ar": "استمر في ممارسة ثنائية 'الحدود الحازمة مع القلب المفتوح'؛ عاتب السلوك بوضوح ولكن لا تجرد الإنسان من كرامته.",
            "en": "Maintain the dual practice of 'firm boundaries with an open heart': confront dysfunctional behavior assertively without attacking personhood.",
            "fr": "Conservez cette alliance d'exigence ferme sur les actes et de bienveillance fondamentale pour la personne.",
            "hi": "गलत व्यवहार की स्पष्ट आलोचना करें, लेकिन सामने वाले के मान-सम्मान को कभी ठेस न पहुँचाएं।",
            "de": "Pflegen Sie klare Grenzen bei offenem Herzen: Kritisieren Sie destruktives Verhalten deutlich, ohne die Würde des anderen anzutasten."
        }
    },
    {
        "id": 27,
        "code": "ESS-27",
        "theory": {
            "ar": "روبرت ستيرنبرغ: نظرية مثلث الحب والالتزام المستدام (Robert Sternberg: Love Triangle)",
            "en": "Robert Sternberg: Triangular Theory of Love & Consummate Commitment",
            "fr": "Robert Sternberg : Théorie triangulaire de l'amour et de l'engagement",
            "hi": "रॉबर्ट स्टर्नबर्ग: प्रेम का त्रिकोणीय सिद्धांत और प्रतिबद्धता",
            "de": "Robert Sternberg: Dreieckstheorie der Liebe & Reife Bindung"
        },
        "category": {
            "ar": "الارتباط الإنساني والاستقرار العاطفي",
            "en": "Enduring Commitment & Relational Devotion",
            "fr": "Engagement durable et amour mature",
            "hi": "सच्चा प्रेम और दीर्घकालिक निष्ठा",
            "de": "Langfristiges Commitment & Beziehungsreife"
        },
        "clinicalFocus": {
            "ar": "تغليب الالتزام الإرادي والألفة العميقة حين تخبو شعلة الحماس والافتتان الأولي",
            "en": "Nurturing deliberate commitment and companionate intimacy when romantic euphoria ebbs",
            "fr": "Maintien de l'engagement volontaire au-delà de l'euphorie passionnelle",
            "hi": "शुरुआती उत्साह कम होने पर भी रिश्ते में वफादारी और आत्मीयता बनाए रखना",
            "de": "Tragfähige Bindung und gelebte Fürsorge jenseits flüchtiger Verliebtheitsgefühle"
        },
        "prompt": {
            "ar": "حين تخبو شرارة الحماس الأولي وتتحول العلاقة إلى روتين ومسؤوليات وتحديات متكررة، ما الذي يحفظ إخلاصك ودفء تعاملك مع شريكك؟",
            "en": "When initial infatuation fades into routine responsibilities and mundane friction, what sustains your devotion and daily warmth toward your partner?",
            "fr": "Lorsque la passion initiale laisse place à la routine et aux défis du quotidien, qu'est-ce qui nourrit votre dévouement et votre tendresse ?",
            "hi": "जब शुरुआती आकर्षण कम हो जाता है और दैनिक जिम्मेदारियां बढ़ जाती हैं, तो रिश्ते में आपका समर्पण और अपनापन कैसे बना रहता है?",
            "de": "Was bewahrt Ihre Loyalität und liebevolle Wärme, wenn die erste Verliebtheit im Alltag und wiederkehrenden Aufgaben verblasst?"
        },
        "defaultResponse": {
            "ar": "الحب في نظري ليس مجرد مشاعر متوهجة مؤقتة، بل هو قرار واعٍ وميثاق أخلاقي. حين يهدأ الحماس، يحل محله الوفاء والتقدير للرحلة المشتركة، وأجدد المودة بالأفعال الصغيرة والاهتمام اليومي غير المشروط.",
            "en": "Love is an intentional ethical commitment, not merely emotional weather. When infatuation quietens, it is superseded by enduring devotion, shared purpose, and deliberate acts of everyday kindness.",
            "fr": "L'amour est un engagement conscient et non une émotion passagère. Quand la passion s'apaise, elle s'épanouit dans la tendresse quotidienne et la gratitude partagée.",
            "hi": "प्रेम केवल एक भावना नहीं बल्कि एक जागरूक निर्णय है। उत्साह शांत होने पर उसकी जगह वफादारी और एक-दूसरे के प्रति आदर ले लेता है।",
            "de": "Liebe ist eine bewusste Entscheidung und ein ethisches Bündnis. Wenn Euphorie weicht, treten Loyalität, Dankbarkeit und tägliche Zuwendung an ihre Stelle."
        },
        "interpretation": {
            "ar": "تستوعب جوهر 'الحب المتكامل والالتزام الناضج' (Consummate Love)؛ إدراكك أن الالتزام قرار إرادي هو صمام الأمان لمتانة واستقرار روابطك.",
            "en": "You embody 'consummate love,' recognizing that decision-commitment constitutes the unshakeable foundation of lasting human partnerships.",
            "fr": "Vous comprenez l'amour accompli, ancré dans un choix résolu et une fidélité qui transcendent les fluctuations d'humeur.",
            "hi": "आप प्रेम के वास्तविक स्वरूप को समझते हैं जो भावनाओं के उतार-चढ़ाव से परे एक ठोस प्रतिबद्धता है।",
            "de": "Sie leben die reife Liebe: Die Erkenntnis, dass Bindung ein Willensakt ist, bildet das feste Fundament Ihrer Partnerschaft."
        },
        "advice": {
            "ar": "خصص موعداً أسبوعياً مقدساً لتجديد الحوار الحميم مع شريكك؛ فالاهتمام بالتفاصيل الصغيرة هو ما يمنع الرابطة من التكلس.",
            "en": "Schedule weekly non-negotiable rituals of intimate attunement with your partner; intentional shared joy prevents relational atrophy.",
            "fr": "Instaurez un rituel régulier de dialogue intime : ce sont les petites attentions qui entretiennent la vitalité du couple.",
            "hi": "अपने साथी के साथ खुलकर बात करने के लिए नियमित समय निकालें; छोटी-छोटी बातें ही बड़े रिश्तों को मजबूत रखती हैं।",
            "de": "Reservieren Sie feste Zeiten für ungestörten Austausch; bewusste Zuwendung im Kleinen bewahrt die Lebendigkeit Ihrer Beziehung."
        }
    },
    {
        "id": 28,
        "code": "ESS-28",
        "theory": {
            "ar": "إدوارد ديسي وريتشارد رايان: نظرية التحديد الذاتي والدافعية الباطنية (Deci & Ryan: SDT)",
            "en": "Deci & Ryan: Self-Determination Theory (Autonomy & Intrinsic Motivation)",
            "fr": "Deci et Ryan : Théorie de l'autodétermination et motivation intrinsèque",
            "hi": "डेसी और रयान: आत्म-निर्णय का सिद्धांत",
            "de": "Deci & Ryan: Selbstbestimmungstheorie & Intrinsische Motivation"
        },
        "category": {
            "ar": "الاستقلالية والدافعية الذاتية",
            "en": "Autonomy & Intrinsic Vitality",
            "fr": "Autonomie et vitalité intrinsèque",
            "hi": "स्वायत्तता और आंतरिक प्रेरणा",
            "de": "Autonomie & Intrinsische Tatkraft"
        },
        "clinicalFocus": {
            "ar": "تأصيل الاستقلالية النفسية (Autonomy) وتلبية الاحتياجات الأساسية بعيداً عن الرقابة الخارجية الزائفة",
            "en": "Cultivating autonomous self-regulation versus introjected or external compliance",
            "fr": "Développement de la motivation autonome face aux pressions conformistes",
            "hi": "बाहरी दबावों से मुक्त होकर अपने सिद्धांतों के अनुसार जीना",
            "de": "Stärkung autonomer Selbstregulation gegenüber äußerem Konformitätsdruck"
        },
        "prompt": {
            "ar": "ما هو القرار المصيري الذي اتخذته انطلاقاً من صوتك الداخلي المستقل، رغم اعتراض بيئتك ومحاولة من حولك لثنيك عنه؟",
            "en": "What major life trajectory did you author out of pure internal autonomy, defying social pressures or peer disapproval?",
            "fr": "Quelle décision capitale avez-vous prise en suivant votre voix intérieure, malgré les réticences ou l'incompréhension de votre entourage ?",
            "hi": "आपने अपने जीवन का कौन सा बड़ा फैसला अपनी अंतरात्मा की आवाज़ पर लिया, भले ही आसपास के लोगों ने उसका विरोध किया हो?",
            "de": "Welche grundlegende Lebensentscheidung haben Sie aus innerer Autonomie getroffen, ungeachtet äußerer Zweifel oder Bedenken?"
        },
        "defaultResponse": {
            "ar": "اختيار مجالي المهني وطريقة حياتي؛ كان الجميع ينتظر مني مساراً تقليدياً مألوفاً، لكنني شعرت بالاختناق فيه. اتخذت قراري بالاستقلال وخوض طريقي الخاص، وتحملت ضريبة البدايات الصعبة حتى أثبتت لنفسي صحة اختياري.",
            "en": "Choosing my non-traditional vocation and lifestyle. Family expected a conventional secure career path, which felt like spiritual suffocation. I chose autonomy, weathered grueling initial hardships, and built a fulfilling authentic reality.",
            "fr": "Le choix de ma voie professionnelle atypique. Mon entourage souhaitait une carrière conventionnelle, mais j'ai choisi l'authenticité et assumé les débuts difficiles.",
            "hi": "अपने करियर और जीवनशैली का चुनाव। लोग चाहते थे कि मैं पारंपरिक रास्ता अपनाऊं, लेकिन मैंने अपनी आंतरिक संतुष्टि को चुना और संघर्षों को पार किया।",
            "de": "Die Wahl meines unkonventionellen Lebens- und Berufswegs. Man erwartete Sicherheit, doch ich wählte Autonomie, trug die Härten des Anfangs und fand Erfüllung."
        },
        "interpretation": {
            "ar": "تتمتع بمستوى عالٍ من 'الدافعية الباطنية المستقلة' (Autonomous Motivation)؛ أنت تقود سفينتك ببوصلتك الخاصة وتتحمل مسؤولية اختياراتك بشجاعة.",
            "en": "You operate from high autonomous motivation, answering to an internalized compass rather than external rewards or fear of punishment.",
            "fr": "Vous agissez selon une motivation intrinsèque élevée, pilotant votre vie avec authenticité et courage.",
            "hi": "आपमें उच्च स्वायत्तता है जो दिखावे के बजाय वास्तविक संतुष्टि और सिद्धांतों पर आधारित है।",
            "de": "Sie handeln aus starker intrinsischer Motivation und lassen sich von inneren Werten statt von äußerem Druck leiten."
        },
        "advice": {
            "ar": "راجع أهدافك بانتظام للتأكد من أنها لا تزال تعبر عن ذاتك الحقيقية، وليست مجرد استجابات لردود فعل أو رغبة في العناد.",
            "en": "Periodically audit your goals to ensure they remain expressions of your true essence, rather than reactive stubbornness against others.",
            "fr": "Examinez régulièrement vos projets pour vérifier qu'ils reflètent votre être profond et non une simple réaction d'opposition.",
            "hi": "समय-समय पर अपने लक्ष्यों की समीक्षा करें ताकि वे आपकी सच्ची इच्छाओं को दर्शाते रहें न कि केवल विरोध को।",
            "de": "Prüfen Sie regelmäßig, ob Ihre Ziele Ihrem wahren Wesen entsprechen oder unbewusstem Trotz entspringen."
        }
    },
    {
        "id": 29,
        "code": "ESS-29",
        "theory": {
            "ar": "أنجيلا داكوورث: العزم والمثابرة والشغف طويل المدى (Angela Duckworth: Grit)",
            "en": "Angela Duckworth: Grit (Passion & Long-Term Perseverance)",
            "fr": "Angela Duckworth : La ténacité (Grit, passion et persévérance)",
            "hi": "एंजेला डकवर्थ: दृढ़ता और दीर्घकालिक लगन (ग्रिट)",
            "de": "Angela Duckworth: Grit (Beharrlichkeit & Langzeit-Leidenschaft)"
        },
        "category": {
            "ar": "الصلابة العقلية والاستمرارية",
            "en": "Mental Tenacity & Gritty Endurance",
            "fr": "Ténacité mentale et endurance",
            "hi": "मानसिक दृढ़ता और निरंतरता",
            "de": "Mentale Zähigkeit & Langzeit-Ausdauer"
        },
        "clinicalFocus": {
            "ar": "المثابرة المنضبطة في مواجهة هضاب التعلم والفتور الطويل دون فقدان الشغف الجوهري",
            "en": "Sustaining deliberate effort and deep interest through multi-year plateaus and setbacks",
            "fr": "Maintien de l'effort persévérant à travers les plateaux et les échecs répétés",
            "hi": "धीमी प्रगति और कठिनाइयों के बावजूद वर्षों तक लक्ष्य पर टिके रहना",
            "de": "Disziplinierte Ausdauer über Jahre hinweg trotz zäher Durststrecken"
        },
        "prompt": {
            "ar": "صف مشروعاً أو مهارة استمررت في بنائها لسنوات رغم انعدام البريق والشعور بالرتابة وبطء النتائج؛ ما الذي حفظ وقودك الداخلي للاستمرار؟",
            "en": "Describe a pursuit or mastery craft you sustained over years despite mundane plateaus and delayed rewards; what kept your internal fire burning?",
            "fr": "Décrivez un projet ou une compétence que vous avez développée pendant des années malgré la monotonie et l'absence de résultats rapides ; qu'est-ce qui a nourri votre persévérance ?",
            "hi": "किसी ऐसे कार्य या हुनर का वर्णन करें जिसमें आप वर्षों तक बिना किसी त्वरित परिणाम के लगे रहे; आपकी लगन को क्या बनाए रखता है?",
            "de": "Beschreiben Sie ein Vorhaben, an dem Sie über Jahre trotz Durststrecken und zäher Routine festgehalten haben; was hielt Ihr inneres Feuer wach?"
        },
        "defaultResponse": {
            "ar": "تعلمي لمجال معرفي مركب؛ لشهور طويلة كنت أشعر بالعجز والجمود، وكان الإحباط يغريني بالانسحاب. حافظت على وقودي بفضل الإيمان بقانون التراكم: التزمت بساعة واحدة يومياً من العمل الجاد دون النظر للنتائج الفورية، حتى انفتحت الأبواب فجأة بعد طول عناء.",
            "en": "Mastering a complex technical discipline. For months progress was stagnant. I survived the plateau through ruthless process orientation: committing to one rigorous daily hour, trusting cumulative compounding until breakthrough arrived.",
            "fr": "La maîtrise d'un domaine complexe. Malgré de longs mois sans progrès visibles, j'ai fait confiance à la discipline quotidienne jusqu'au déclic.",
            "hi": "एक कठिन विषय में महारत हासिल करना। जब कोई प्रगति नहीं दिखती थी, तब भी मैंने रोज़ एक घंटा अभ्यास जारी रखा और अंततः सफलता मिली।",
            "de": "Das Erlernen einer komplexen Fachdisziplin. Monatelang stagnierte der Fortschritt. Ich hielt durch disziplinierte tägliche Praxis durch, bis der Durchbruch gelang."
        },
        "interpretation": {
            "ar": "تمتلك مؤشر 'عزم صلب' (High Grit Index)؛ أنت تدرك أن التميز الحقيقي لا يصنع بومضات الحماس المؤقتة، بل بالانضباط الصبور في كواليس الرتابة اليومية.",
            "en": "You possess a high Grit Index, recognizing that world-class excellence is forged in the unglamorous crucible of daily disciplined practice.",
            "fr": "Vous possédez une ténacité remarquable, sachant que la véritable maîtrise s'édifie dans la patience et l'effort invisible.",
            "hi": "आपमें असाधारण धैर्य और लगन है जो तात्कालिक परिणामों से परे दीर्घकालिक सफलता सुनिश्चित करती है।",
            "de": "Sie verfügen über einen hohen Grit-Index: Sie wissen, dass echte Meisterschaft im stillen, täglichen Durchhalten geschmiedet wird."
        },
        "advice": {
            "ar": "تذكر دائماً أن هضاب التعلم هي الفلتر الطبيعي الذي يفرز الصادقين من الهواة؛ حين تشعر بالملل، اعلم أنك على بعد خطوات من قفزة نوعية.",
            "en": "View plateaus as natural filters separating true masters from casual dabblers; when routine feels dull, know that a cognitive leap is consolidating.",
            "fr": "Considérez les périodes de stagnation comme une étape normale : c'est là que se consolident les acquis avant le prochain bond en avant.",
            "hi": "याद रखें कि ठहराव का समय ही यह तय करता है कि कौन आगे बढ़ेगा; धैर्य ही आपकी सबसे बड़ी शक्ति है।",
            "de": "Betrachten Sie Durststrecken als Reifeprozess: Wenn Routine zäh wird, kündigt sich oft der nächste Entwicklungssprung an."
        }
    },
    {
        "id": 30,
        "code": "ESS-30",
        "theory": {
            "ar": "أبراهام ماسلو: تجارب الذروة والتسامي بالذات (Abraham Maslow: Peak Experiences)",
            "en": "Abraham Maslow: Peak Experiences & Self-Transcendence",
            "fr": "Abraham Maslow : Expériences paroxystiques et dépassement de soi",
            "hi": "अब्राहम मास्लो: चरम अनुभव और आत्म-उत्थान",
            "de": "Abraham Maslow: Gipfelerlebnisse & Selbsttranszendenz"
        },
        "category": {
            "ar": "السمو الروحي والدهشة الوجودية",
            "en": "Transpersonal Wonder & Cosmic Awe",
            "fr": "Émerveillement existentiel et transcendance",
            "hi": "आध्यात्मिक अनुभव और विस्मय",
            "de": "Transpersonale Ehrfurcht & Kosmische Verbundenheit"
        },
        "clinicalFocus": {
            "ar": "تجارب الذروة الوجدانية والمعرفية، الشعور بالدهشة والاتصال بالكون وتجاوز الأنا الفردية",
            "en": "Peak experiences, oceanic feeling of unity, and dissolving petty ego concerns into cosmic awe",
            "fr": "Expériences de plénitude, sentiment d'unité cosmique et dépassement de l'ego",
            "hi": "अहंकार से मुक्ति और ब्रह्मांड के साथ एकाकार होने का अनुभव",
            "de": "Gipfelerlebnisse, Auflösung des kleinen Egos in ehrfürchtiger Verbundenheit"
        },
        "prompt": {
            "ar": "صف تجربة ذروة عشتها في الطبيعة أو أثناء تأمل أو إنجاز إنساني، شعرت فيها بدهشة عارمة وتلاشت حدودك الفردية لتشعر بأنك جزء من كلٍ أعظم؟",
            "en": "Recount a transcendent peak experience—in nature, deep meditation, or human communion—where personal boundaries dissolved into overwhelming awe and unity?",
            "fr": "Décrivez une expérience paroxystique (dans la nature, l'art ou la contemplation) où vous avez ressenti une paix immense et l'impression de faire partie d'un tout ?",
            "hi": "किसी ऐसे चरम अनुभव का वर्णन करें जब प्रकृति में या गहरे ध्यान में आपको एक असीम शांति और ब्रह्मांड से जुड़े होने का अहसास हुआ?",
            "de": "Schildern Sie ein Gipfelerlebnis – in der Natur, Meditation oder tiefen Begegnung –, bei dem alle engen Grenzen in ehrfürchtiger Verbundenheit aufgingen?"
        },
        "defaultResponse": {
            "ar": "كنت أقف على قمة جبل وقت الغروب وسط صمت مهيب. في تلك اللحظة سكن عقلي تماماً، وذاب الإحساس بأي قلق أو ذاتية ضيقة، وشعرت برهبة وامتنان غامر لوجودي في هذا الكون البديع كذرة واعية متصلة بكل شيء حولها.",
            "en": "Standing atop a mountain ridge at dusk in majestic silence. My analytical mind fell entirely quiet; trivial ego fears evaporated, replaced by boundless gratitude for the sacred privilege of conscious existence connected to the whole cosmos.",
            "fr": "Au sommet d'une montagne au crépuscule, dans un silence total. Le bruit mental s'est tu, et j'ai ressenti une gratitude infinie d'être une conscience vivante reliée à l'univers.",
            "hi": "पहाड़ की चोटी पर सूर्यास्त के समय पूर्ण शांति में खड़ा था। उस क्षण मन के सारे विचार शांत हो गए और पूरे ब्रह्मांड के साथ एक गहरे जुड़ाव और कृतज्ञता का अहसास हुआ।",
            "de": "Auf einem Berggipfel in der Abenddämmerung. Mein Verstand verstummte vollkommen; alle Sorgen lösten sich auf in tiefer Dankbarkeit für das Geschenk bewussten Seins im Kosmos."
        },
        "interpretation": {
            "ar": "تختبر ما أسماه ماسلو 'تجارب الذروة' (Peak Experiences)؛ هذه اللحظات هي أعلى مراتب الصحة النفسية والتسامي بالذات، وتعمل كمنبع دائم للسلام والسكينة.",
            "en": "You access Maslowian peak experiences—the zenith of self-actualization and self-transcendence—anchoring lifelong existential serenity and humility.",
            "fr": "Vous touchez aux expériences paroxystiques de Maslow, sommet de la réalisation de soi qui irrigue l'âme d'une paix inaltérable.",
            "hi": "यह उत्तर आत्म-साक्षात्कार के सर्वोच्च स्तर को दर्शाता है जो आंतरिक शांति और ब्रह्मांडीय कृतज्ञता से भरा है।",
            "de": "Sie erleben Gipfelerlebnisse nach Maslow: den Höhepunkt menschlicher Reife, der die Seele mit unverbrüchlichem Urvertrauen nährt."
        },
        "advice": {
            "ar": "اجعل لنفسك خلوات منتظمة في الطبيعة بعيداً عن صخب التكنولوجيا؛ فاستحضار الدهشة الوجودية هو الترياق الأقوى ضد التفاهة وضغوط الحياة اليومية.",
            "en": "Schedule regular solitary pilgrimages into untamed nature; rekindling transcendent awe is the ultimate antidote to everyday triviality.",
            "fr": "Accordez-vous des retraites régulières dans la nature : l'émerveillement est le meilleur antidote à l'agitation du quotidien.",
            "hi": "समय-समय पर प्रकृति के सान्निध्य में समय बिताएं; यह विस्मय और शांति आपके मानसिक स्वास्थ्य की सबसे बड़ी संजीवनी है।",
            "de": "Suchen Sie regelmäßig die Stille der Natur; die Erfahrung existenzieller Ehrfurcht ist die beste Arznei gegen die Oberflächlichkeit des Alltags."
        }
    }
];

// Expose directly to window
window.ESSAY_QUESTIONS_LIST = ESSAY_QUESTIONS;

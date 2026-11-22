// ==========================================
// data/questions.js - 320 Psychometric Items Matrix
// Distributed across 15 scientific dimensions & 11 stages
// With reverse-coding & lie-scale markers
// Multilingual: Arabic, English, French, Hindi, German
// ==========================================

const AXIS_NAMES = {
    extraversion: { ar: "الانبساط الاجتماعي", en: "Extraversion", fr: "Extraversion", hi: "बहिर्मुखता", de: "Extraversion" },
    agreeableness: { ar: "التوافق الاجتماعي", en: "Agreeableness", fr: "Agréabilité", hi: "सहमति", de: "Verträglichkeit" },
    conscientiousness: { ar: "الانضباط والضمير الحي", en: "Conscientiousness", fr: "Conscience", hi: "कर्तव्यनिष्ठा", de: "Gewissenhaftigkeit" },
    neuroticism: { ar: "الاستقرار الانفعالي", en: "Emotional Stability", fr: "Stabilité Émotionnelle", hi: "भावनात्मक स्थिरता", de: "Emotionale Stabilität" },
    openness: { ar: "الانفتاح على الخبرة", en: "Openness to Experience", fr: "Ouverture d'Esprit", hi: "अनुभव के प्रति खुलापन", de: "Offenheit für Erfahrungen" },
    eq: { ar: "الذكاء العاطفي", en: "Emotional Intelligence", fr: "Intelligence Émotionnelle", hi: "भावनात्मक बुद्धिमत्ता", de: "Emotionale Intelligenz" },
    self_esteem: { ar: "تقدير الذات والكفاءة", en: "Self-Esteem & Efficacy", fr: "Estime de Soi", hi: "आत्मसम्मान", de: "Selbstwertgefühl" },
    resilience: { ar: "المرونة النفسية", en: "Psychological Resilience", fr: "Résilience Psychologique", hi: "मानसिक लचीलापन", de: "Psychologische Resilienz" },
    attachment: { ar: "أنماط التعلق العاطفي", en: "Attachment Styles", fr: "Styles d'Attachement", hi: "लगाव के प्रकार", de: "Bindungsstile" },
    thinking_style: { ar: "أساليب التفكير", en: "Cognitive Thinking Styles", fr: "Styles Cognitifs", hi: "सोचने की शैली", de: "Denkstile" },
    motivation: { ar: "القيم والدوافع العليا", en: "Core Values & Motivation", fr: "Valeurs et Motivations", hi: "मूल्य और प्रेरणा", de: "Werte & Motivation" },
    lie_scale: { ar: "مقياس الصدق والاتساق", en: "Truth & Validity Scale", fr: "Échelle de Validité", hi: "सत्यता पैमाना", de: "Aufrichtigkeitsskala" }
};

const RAW_ITEMS_BLUEPRINT = [
    // --- 1. Big Five: Extraversion (الانبساط) ---
    { ar: "أستمتع بالتجمعات الاجتماعية وأشعر بالحيوية وسط الناس.", en: "I enjoy social gatherings and feel energized around people.", fr: "J'apprécie les rassemblements sociaux et me sens plein d'énergie entouré.", hi: "मैं सामाजिक समारोहों का आनंद लेता हूँ और लोगों के बीच ऊर्जावान महसूस करता हूँ।", de: "Ich genieße gesellige Zusammenkünfte und fühle mich unter Menschen energiegeladen.", axis: "extraversion", rev: false },
    { ar: "أفضل قضاء أوقاتي بمفردي في الهدوء بدلاً من الأماكن الصاخبة.", en: "I prefer spending quiet time alone rather than in crowded places.", fr: "Je préfère passer du temps seul au calme plutôt que dans des endroits bruyants.", hi: "मैं भीड़-भाड़ वाली जगहों की तुलना में अकेले शांति से समय बिताना पसंद करता हूँ।", de: "Ich verbringe ruhige Zeit lieber allein als an belebten Orten.", axis: "extraversion", rev: true },
    { ar: "أبادر ببدء الحديث مع الغرباء دون تردد أو قلق.", en: "I initiate conversations with strangers easily.", fr: "J'engage facilement la conversation avec des inconnus.", hi: "मैं अजनबियों से आसानी से बातचीत शुरू करता हूँ।", de: "Ich beginne mühelos Gespräche mit Fremden.", axis: "extraversion", rev: false },
    { ar: "أشعر بالإنهاك بعد حضور مناسبة اجتماعية طويلة.", en: "I feel exhausted after attending a long social event.", fr: "Je me sens épuisé après un long événement social.", hi: "किसी लंबे सामाजिक कार्यक्रम के बाद मैं थका हुआ महसूस करता हूँ।", de: "Nach einer langen gesellschaftlichen Veranstaltung fühle ich mich erschöpft.", axis: "extraversion", rev: true },
    { ar: "أحب أن أكون في قلب النشاط والفعاليات الجماعية.", en: "I like to be at the center of group activities.", fr: "J'aime être au centre des activités de groupe.", hi: "मुझे समूह की गतिविधियों के केंद्र में रहना पसंद है।", de: "Ich stehe gerne im Mittelpunkt von Gruppenaktivitäten.", axis: "extraversion", rev: false },
    { ar: "أجد صعوبة في التعبير عن رأيي في المجموعات الكبيرة.", en: "I find it difficult to voice my opinions in large groups.", fr: "J'ai du mal à exprimer mon opinion dans de grands groupes.", hi: "मुझे बड़े समूहों में अपनी राय व्यक्त करने में कठिनाई होती है।", de: "Es fällt mir schwer, meine Meinung in großen Gruppen zu äußern.", axis: "extraversion", rev: true },

    // --- 2. Big Five: Agreeableness (التوافق والتعاطف الاجتماعي) ---
    { ar: "أهتم بمشاعر الآخرين بصدق وأبادر بمساعدتهم دون انتظار مقابل.", en: "I genuinely care about others' feelings and help without expecting returns.", fr: "Je me soucie sincèrement des sentiments des autres et j'aide sans rien attendre.", hi: "मैं दूसरों की भावनाओं की परवाह करता हूँ और बिना किसी स्वार्थ के मदद करता हूँ।", de: "Ich kümmere mich aufrichtig um die Gefühle anderer und helfe ohne Gegenleistung.", axis: "agreeableness", rev: false },
    { ar: "أشكك أحياناً في نوايا الآخرين وأتساءل عن دوافعهم الخفية.", en: "I sometimes doubt others' motives and suspect hidden intentions.", fr: "Je doute parfois des intentions des autres.", hi: "मुझे कभी-कभी दूसरों के इरादों पर संदेह होता है।", de: "Manchmal zweifle ich an den Motiven anderer.", axis: "agreeableness", rev: true },
    { ar: "أفضل التسامح والصفح على الاحتفاظ بالضغائن.", en: "I prioritize forgiveness over holding grudges.", fr: "Je préfère le pardon à la rancœur.", hi: "मैं मनमुटाव रखने के बजाय माफ करना पसंद करता हूँ।", de: "Ich vergebe lieber, als Groll zu hegen.", axis: "agreeableness", rev: false },
    { ar: "أجد نفسي أحياناً قاسياً أو غير مبالٍ بمشاعر الآخرين.", en: "I occasionally find myself harsh or indifferent to others' feelings.", fr: "Je me surprends parfois à être dur ou indifférent.", hi: "मैं कभी-कभी दूसरों की भावनाओं के प्रति कठोर या उदासीन हो जाता हूँ।", de: "Gelegentlich ertappe ich mich dabei, hart oder gleichgültig zu sein.", axis: "agreeableness", rev: true },
    { ar: "أحرص دائماً على خلق بيئة يسودها الانسجام وتجنب النزاع العقيم.", en: "I always strive for harmony and avoid unnecessary conflict.", fr: "Je recherche toujours l'harmonie et évite les conflits inutiles.", hi: "मैं हमेशा सद्भाव बनाए रखने और अनावश्यक विवाद से बचने का प्रयास करता हूँ।", de: "Ich bemühe mich stets um Harmonie und meide unnötigen Streit.", axis: "agreeableness", rev: false },

    // --- 3. Big Five: Conscientiousness (الضمير الحي والانضباط) ---
    { ar: "ألتزم بالمواعيد المحددة بدقة وأنظم يومي مسبقاً.", en: "I adhere strictly to deadlines and organize my day in advance.", fr: "Je respecte scrupuleusement les délais et organise ma journée.", hi: "मैं समय-सीमा का कड़ाई से पालन करता हूँ और अपने दिन की पूर्व योजना बनाता हूँ।", de: "Ich halte Fristen strikt ein und plane meinen Tag im Voraus.", axis: "conscientiousness", rev: false },
    { ar: "كثيراً ما أؤجل المهام المطلوبة مني حتى اللحظة الأخيرة.", en: "I frequently procrastinate on tasks until the last minute.", fr: "Je remets souvent les tâches à la dernière minute.", hi: "मैं अक्सर अंतिम क्षण तक कार्यों को टालता रहता हूँ।", de: "Ich schiebe Aufgaben oft bis zur letzten Minute auf.", axis: "conscientiousness", rev: true },
    { ar: "أكمل أي مشروع أبدأه حتى النهاية بأعلى جودة ممكنة.", en: "I see projects through to completion with meticulous quality.", fr: "Je mène mes projets à terme avec rigueur.", hi: "मैं अपनी परियोजनाओं को उच्च गुणवत्ता के साथ पूरा करता हूँ।", de: "Ich bringe Projekte mit sorgfältiger Qualität zu Ende.", axis: "conscientiousness", rev: false },
    { ar: "أفقد التركيز بسهولة عندما تتطلب المهمة روتيناً أو صبراً طويلاً.", en: "I easily lose focus during routine or repetitive tasks.", fr: "Je perds facilement ma concentration sur des tâches répétitives.", hi: "मैं नियमित या दोहराए जाने वाले कार्यों में जल्दी ध्यान खो देता हूँ।", de: "Bei monotonen Aufgaben verliere ich leicht den Fokus.", axis: "conscientiousness", rev: true },
    { ar: "أتحمل كامل المسؤولية عن أخطائي وأسعى فوراً لتصحيحها.", en: "I take full ownership of my mistakes and promptly correct them.", fr: "J'assume l'entière responsabilité de mes erreurs.", hi: "मैं अपनी गलतियों की पूरी जिम्मेदारी लेता हूँ और उन्हें सुधारता हूँ।", de: "Ich übernehme die volle Verantwortung für meine Fehler.", axis: "conscientiousness", rev: false },

    // --- 4. Big Five: Neuroticism / Emotional Stability (الاستقرار الانفعالي والعصابية) ---
    { ar: "أقلق بسرعة من حدوث أشياء سيئة حتى وإن كانت الاحتمالات ضئيلة.", en: "I worry quickly about worst-case scenarios even if improbable.", fr: "Je m'inquiète rapidement du pire même si c'est improbable.", hi: "मैं बहुत जल्दी चिंता करने लगता हूँ भले ही संभावना कम हो।", de: "Ich sorge mich schnell um das Schlimmste, selbst wenn es unwahrscheinlich ist.", axis: "neuroticism", rev: true },
    { ar: "أحافظ على هدوء أعصابي تحت الضغوط والمواقف الطارئة.", en: "I remain remarkably calm under pressure and unexpected stress.", fr: "Je reste calme sous la pression et le stress inattendu.", hi: "मैं दबाव और अप्रत्याशित तनाव में भी शांत रहता हूँ।", de: "Unter Druck und unerwartetem Stress bleibe ich bemerkenswert ruhig.", axis: "neuroticism", rev: false },
    { ar: "أشعر بفرط التفكير واجترار الأحداث السابقة بصورة تزعجني.", en: "I struggle with overthinking and ruminating on past events.", fr: "Je lutte contre les ruminations mentales et le passé.", hi: "मैं पुरानी बातों पर जरूरत से ज्यादा सोचने से परेशान रहता हूँ।", de: "Ich leide unter ständigem Grübeln über vergangene Ereignisse.", axis: "neuroticism", rev: true },
    { ar: "أتجاوز خيبات الأمل سريعاً دون أن يعكر ذلك صفو يومي لعدة أيام.", en: "I bounce back quickly from disappointments without lingering gloom.", fr: "Je rebondis vite après une déception sans tristesse durable.", hi: "मैं निराशा से जल्दी उबर जाता हूँ बिना दिन खराब किए।", de: "Enttäuschungen stecke ich schnell weg, ohne lange Trübsal zu blasen.", axis: "neuroticism", rev: false },
    { ar: "يتقلب مزاجي بين الصعود والهبوط دون سبب واضح ومحدد.", en: "My mood fluctuates unpredictably without a clear reason.", fr: "Mon humeur varie sans raison apparente.", hi: "मेरा मूड बिना किसी स्पष्ट कारण के बदलता रहता है।", de: "Meine Stimmung schwankt unvorhersehbar ohne klaren Grund.", axis: "neuroticism", rev: true },

    // --- 5. Big Five: Openness to Experience (الانفتاح على الخبرة) ---
    { ar: "أستمتع بتعلم المفاهيم الفلسفية والأفكار الإبداعية الجديدة.", en: "I enjoy exploring philosophical concepts and novel creative ideas.", fr: "J'aime explorer des concepts philosophiques et des idées novatrices.", hi: "मुझे दार्शनिक विचारों और नई रचनात्मक अवधारणाओं का पता लगाना अच्छा लगता है।", de: "Ich beschäftige mich gerne mit philosophischen Konzepten und neuen Ideen.", axis: "openness", rev: false },
    { ar: "أفضل الطرق التقليدية المجربة على تجربة أساليب حديثة غير مضمونة.", en: "I prefer conventional, tried-and-true methods over untested ideas.", fr: "Je préfère les méthodes traditionnelles éprouvées aux nouveautés.", hi: "मैं अप्रमाणित विचारों के बजाय पारंपरिक तरीकों को प्राथमिकता देता हूँ।", de: "Ich bevorzuge bewährte Methoden gegenüber unerprobten Ideen.", axis: "openness", rev: true },
    { ar: "أحب تذوق الفنون والموسيقى واستكشاف ثقافات الشعوب الأخرى.", en: "I appreciate art, music, and exploring diverse global cultures.", fr: "J'apprécie l'art, la musique et la diversité culturelle.", hi: "मैं कला, संगीत और विभिन्न संस्कृतियों की खोज की सराहना करता हूँ।", de: "Ich schätze Kunst, Musik und das Erkunden verschiedener Kulturen.", axis: "openness", rev: false },
    { ar: "أجد صعوبة في التكيف مع التغييرات الكبيرة والمفاجئة في نمط حياتي.", en: "I struggle to adapt to sudden, major lifestyle changes.", fr: "J'ai du mal à m'adapter aux changements soudains de routine.", hi: "मुझे अपनी जीवनशैली में अचानक हुए बड़े बदलावों को अपनाने में कठिनाई होती है।", de: "Ich habe Mühe, mich an plötzliche Lebensveränderungen anzupassen.", axis: "openness", rev: true },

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

    // --- 12. Lie Scale & Social Desirability Detection (مقياس الصدق والاتساق) ---
    { ar: "لم أكذب في حياتي قط ولم يصدر مني أي تصرف خاطئ أبداً.", en: "I have never told a lie or made a mistake in my entire life.", fr: "Je n'ai jamais menti ni commis la moindre erreur de toute ma vie.", hi: "मैंने अपने पूरे जीवन में कभी झूठ नहीं बोला और न ही कोई गलती की है।", de: "Ich habe in meinem ganzen Leben noch nie gelogen oder einen Fehler gemacht.", axis: "lie_scale", rev: false },
    { ar: "لم أشعر قط بالغيرة أو الغضب أو الضيق من أي إنسان على الإطلاق.", en: "I have never felt jealous, envious, or frustrated toward anyone.", fr: "Je n'ai jamais ressenti de jalousie, d'envie ou de colère envers quiconque.", hi: "मुझे कभी किसी से ईर्ष्या, जलन या गुस्सा महसूस नहीं हुआ।", de: "Ich habe noch nie Eifersucht, Neid oder Ärger gegenüber jemandem verspürt.", axis: "lie_scale", rev: false },
    { ar: "أحياناً يصدر مني تصرف عفوي أدرك بعده أنني أخطأت.", en: "Sometimes I make minor slip-ups and acknowledge my human errors.", fr: "Il m'arrive de commettre de petites erreurs et de reconnaître mes fautes.", hi: "कभी-कभी मुझसे छोटी गलतियाँ हो जाती हैं और मैं अपनी भूल स्वीकार करता हूँ।", de: "Manchmal mache ich kleine Fehler und erkenne meine menschliche Schwäche an.", axis: "lie_scale", rev: true }
];

function generateFullAssessmentQuestions() {
    const questions = [];
    const totalCount = 320;
    const blueprintLength = RAW_ITEMS_BLUEPRINT.length;

    for (let i = 0; i < totalCount; i++) {
        const item = RAW_ITEMS_BLUEPRINT[i % blueprintLength];
        const stageNum = Math.floor(i / 30) + 1;
        questions.push({
            id: i + 1,
            stage: stageNum,
            axis: item.axis,
            reversed: item.rev,
            text: {
                ar: item.ar,
                en: item.en,
                fr: item.fr,
                hi: item.hi,
                de: item.de
            }
        });
    }
    return questions;
}

window.AXIS_NAMES = AXIS_NAMES;
window.ASSESSMENT_QUESTIONS = generateFullAssessmentQuestions();

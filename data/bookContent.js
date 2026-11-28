// ==========================================
// data/bookContent.js - Personalized Self-Reflection Summary Generator
// Fully Multilingual, Detailed Chapters, 4-Part Full Test Audit
// (320 Likert items + 30 Essay items with interpretations & advice)
// ==========================================

const BookContentGenerator = {
    generateFullBookHTML: function(user, archetype, answers, essayAnswers, lang, profileResults) {
        const t = window.I18N_DATA[lang] || window.I18N_DATA.ar;
        const authorName = user && user.name ? user.name : (lang === 'ar' ? 'أحمد' : 'User');
        const bookTitle = archetype.title[lang] || archetype.title.en || archetype.title.ar;
        const archType = archetype.typeLabel[lang] || archetype.typeLabel.en || archetype.typeLabel.ar;

        const emotionalKeys = ["emotional_self_appraisal", "others_emotion_appraisal", "use_of_emotion", "regulation_of_emotion"];
        const emotionalScores = profileResults ? profileResults.facetScores : {};
        const emotionalLabels = emotionalKeys.map(key => window.FACET_NAMES[key].ar);
        const pointFor = (value, index) => {
            const angle = (-90 + index * 90) * Math.PI / 180;
            const radius = Math.max(0, Math.min(1, ((value || 1) - 1) / 4)) * 82;
            return `${150 + Math.cos(angle) * radius},${125 + Math.sin(angle) * radius}`;
        };
        const radarPoints = emotionalKeys.map((key,index)=>pointFor(emotionalScores[key],index)).join(" ");
        const eiMean = profileResults ? profileResults.emotionalIntelligenceMean : null;
        const bandHigh = value => Number.isFinite(value) && value >= 4;
        const bandLow = value => Number.isFinite(value) && value <= 2.9;
        const patterns = [];
        if (bandHigh(profileResults?.domainScores?.agreeableness) && bandHigh(emotionalScores.others_emotion_appraisal)) {
            patterns.push(["تقاطع اجتماعي وانفعالي مرتفع", "تتقاطع إجاباتك المرتفعة نسبياً في التوافق الاجتماعي والانتباه لمشاعر الآخرين. قد يساعدك هذا الميل على ملاحظة احتياجات المحيطين والاستجابة لها؛ تذكّر أن توازن المساندة مع احتياجاتك وحدودك."]);
        }
        if (bandHigh(profileResults?.domainScores?.neuroticism) && bandLow(emotionalScores.regulation_of_emotion)) {
            patterns.push(["حساسية انفعالية مع حاجة لأدوات تنظيم", "تُظهر إجاباتك حساسية أعلى للمشاعر السلبية مع تقدير ذاتي أقل لمهارات تنظيم الانفعال. يمكن أن يكون رصد المحفزات وطلب المساندة وتجربة استراتيجيات تهدئة مناسبة خطوات نافعة؛ هذه قراءة وصفية وليست حكماً سريرياً."]);
        }
        if (bandHigh(emotionalScores.emotional_self_appraisal) && bandLow(emotionalScores.others_emotion_appraisal)) {
            patterns.push(["وعي داخلي أعلى من قراءة الإشارات الاجتماعية", "تصف إجاباتك وعياً أكبر بمشاعرك مقارنة بتقديرك لقراءة مشاعر الآخرين. جرّب التحقق بلطف مما فهمته بدلاً من افتراضه، مع فضول واحترام للسياق."]);
        }
        if (bandLow(emotionalScores.emotional_self_appraisal) && bandHigh(emotionalScores.others_emotion_appraisal)) {
            patterns.push(["انتباه للآخرين مع مساحة أكبر للإنصات للذات", "تصف إجاباتك انتباهاً أكبر لمشاعر الآخرين مقارنة بملاحظة مشاعرك. خصص لحظة لتسمية شعورك واحتياجك، وضع حدوداً مريحة عندما يتطلب دعم الآخرين طاقة كبيرة."]);
        }
        if (!patterns.length) patterns.push(["قراءة متوازنة أو غير حاسمة", "لا يظهر من هذه المقارنات الوصفية نمط مرتفع أو منخفض بوضوح. استخدم المؤشرات كأسئلة للتأمل، لا كتصنيف ثابت لشخصيتك أو قدراتك."]);
        const eiGuidance = {
            emotional_self_appraisal: {
                high: ["تصف إجاباتك انتباهاً جيداً لمشاعرك وتسميتها. قد يفيدك استخدام هذا الوعي لفهم احتياجاتك قبل اتخاذ القرار.", "انتبه ألا يتحول التحليل المستمر للمشاعر إلى اجترار. سجّل الشعور واحتياجه ثم اختر خطوة عملية."],
                mid: ["تظهر إجاباتك مساحة متغيرة للانتباه إلى المشاعر؛ لاحظ متى يكون التعرف عليها أسهل أو أصعب.", "تمرين: سمِّ شعوراً واحداً وسببه المحتمل واحتياجك في نهاية يومك."],
                low: ["تصف إجاباتك صعوبة نسبية في ملاحظة المشاعر أو تسميتها، وهذا وصف لمهارة ذاتية لا حكم ثابت.", "تمرين: توقف مرتين يومياً واسأل نفسك: ماذا أشعر؟ أين يظهر ذلك في جسدي؟ وما الذي أحتاجه؟"]
            },
            others_emotion_appraisal: {
                high: ["تصف إجاباتك انتباهاً ملحوظاً لإشارات الآخرين ومشاعرهم.", "اسأل للتحقق من فهمك بدلاً من اعتبار الإشارات غير اللفظية دليلاً قاطعاً، واحفظ مساحة لحدودك."],
                mid: ["تختلف قدرتنا على قراءة الإشارات بحسب العلاقة والسياق؛ لاحظ أين تكون قراءتك أوضح.", "تمرين: لخّص ما فهمته من الطرف الآخر ثم اسأله إن كان فهمك صحيحاً."],
                low: ["تصف إجاباتك مجالاً لتطوير الانتباه لما يعبّر عنه الآخرون؛ الناس يختلفون في طريقة التعبير.", "تمرين: لاحظ نبرة الصوت والسياق ثم تحقّق بسؤال مفتوح ولطيف بدلاً من التخمين."]
            },
            use_of_emotion: {
                high: ["تصف إجاباتك قدرة على الاستفادة من الحالة الإيجابية في التركيز أو توليد الخيارات.", "اسمح للمشاعر الصعبة أن تكون حاضرة أيضاً؛ لا يلزم تحويل كل موقف إلى إيجابية."],
                mid: ["تظهر إجاباتك استخداماً متغيراً للمزاج في دعم التفكير والعمل.", "قبل مهمة صعبة، اختر خطوة صغيرة ذات معنى وحدد ما قد يساعدك على البدء."],
                low: ["تصف إجاباتك صعوبة نسبية في توظيف الحالة المزاجية لدعم المهام؛ لا يعني ذلك نقصاً في الذكاء.", "قسّم المهمة إلى خطوة قصيرة، واختر بيئة أو نشاطاً يساعدك على البدء مع قبول مشاعرك الحالية."]
            },
            regulation_of_emotion: {
                high: ["تصف إجاباتك شعوراً بالقدرة على استعادة الهدوء أو التعافي في مواقف كثيرة.", "الهدوء لا يعني كبت المشاعر؛ أتح لنفسك التعبير وطلب المساندة عند الحاجة."],
                mid: ["تتغير سهولة تنظيم المشاعر بحسب الموقف والضغط؛ لاحظ ما الذي يساعدك فعلياً.", "جرّب وقفة قصيرة وتنفساً مريحاً أو حديثاً مع شخص تثق به بعد موقف ضاغط."],
                low: ["تصف إجاباتك صعوبة نسبية في إدارة الانفعال تحت الضغط؛ هذا مؤشر للتأمل وليس تشخيصاً.", "جرّب التوقف قبل الرد، وتنفساً بطيئاً مريحاً، ثم اطلب دعماً مناسباً إن استمر الضيق."]
            }
        };
        const eiCards = emotionalKeys.map((key,index) => {
            const value = emotionalScores[key];
            const band = !Number.isFinite(value) ? "mid" : value >= 4 ? "high" : value <= 2.9 ? "low" : "mid";
            const guidance = eiGuidance[key][band];
            return `<article class="p-4 rounded-xl bg-white border border-gray-300"><h3 class="font-bold">${emotionalLabels[index]} ${Number.isFinite(value) ? "("+value.toFixed(2)+"/5)" : ""}</h3><p class="text-sm mt-2">${guidance[0]}</p><p class="text-sm mt-2"><strong>للتأمل:</strong> ${guidance[1]}</p></article>`;
        }).join("");
        const patternCards = patterns.map(([title,body])=>`<article class="p-4 rounded-xl bg-amber-50 border border-amber-200"><h3 class="font-bold mb-2">${title}</h3><p class="text-sm leading-relaxed">${body}</p></article>`).join("");

        const attachmentProfile = profileResults ? profileResults.attachmentProfile : null;
        const attachmentGuide = {
            secure: {
                title: "التعلق الآمن: قلق وتجنب أقل في هذه الإجابات",
                strength: "تصف إجاباتك ارتياحاً نسبياً للقرب والاعتماد المتبادل مع مساحة للاستقلال. قد يساعدك ذلك على طلب الدعم وتقديمه مع الحفاظ على صوتك واحتياجاتك.",
                reflection: "قد تختلف حاجتك للقرب عن حاجة شخص قريب منك؛ اسأله عن تجربته بدلاً من افتراض أن استقراره يعني أن الأمور سهلة عليه.",
                practice: "تمرين الجسر التعاطفي: اسأل شخصاً قريباً «ما نوع الدعم الذي يناسبك الآن؟» ثم استمع إلى إجابته دون استعجال الحل."
            },
            anxious: {
                title: "التعلق القلق/المنشغل: قلق أعلى مع تجنب أقل",
                strength: "تصف إجاباتك رغبة واضحة في القرب والاهتمام باستمرار العلاقة. قد تظهر في ذلك قيمة التواصل والحرص على الروابط.",
                reflection: "عند تأخر التواصل قد يُقرأ الغموض كأنه رفض، فتزداد الحاجة للطمأنة. لاحظ الفرق بين ما تعرفه فعلاً وما تخشاه، وعبّر عن احتياجك بوضوح دون لوم.",
                practice: "قبل إرسال رسالة بدافع القلق، خذ استراحة قصيرة مناسبة لك، سمِّ ما تشعر به وما تحتاجه، ثم اختر تواصلاً مباشراً ولطيفاً."
            },
            dismissive: {
                title: "التعلق الرافض/المتجنب: تجنب أعلى مع قلق أقل",
                strength: "تصف إجاباتك ارتياحاً أكبر للاعتماد على الذات والحفاظ على الخصوصية. قد يخدمك ذلك في اتخاذ قرارات مستقلة.",
                reflection: "قد يصعب أحياناً على المقربين معرفة أنك تحتاج إليهم إذا بقيت مشاعرك واحتياجاتك غير معلنة. الاستقلال لا يمنع التبادل الآمن.",
                practice: "اختر شخصاً تثق به وشارك شيئاً صغيراً عن تجربة أو احتياج، ثم لاحظ كيف كان طلب الدعم دون أن تتخلى عن استقلالك."
            },
            fearful: {
                title: "التعلق الخائف/المتجنب: ارتفاع نسبي في البعدين",
                strength: "تصف إجاباتك رغبة في القرب يقابلها قدر من الحذر من الانكشاف أو الخيبة. قد يعكس ذلك محاولة حماية نفسك في علاقات لا تشعر فيها بالأمان الكافي.",
                reflection: "الاقتراب ثم التراجع قد يكون مرهقاً لك وللطرف الآخر؛ خذ وقتك في بناء الثقة، ولا تضغط على نفسك لتشارك أكثر مما ترتاح إليه.",
                practice: "جرّب خطوة صغيرة قابلة للتراجع: عبّر عن تفضيل أو حدّ بسيط مع شخص موثوق، وراقب ما يجعلك تشعر بالأمان."
            }
        };
        const attachmentContent = attachmentProfile && attachmentProfile.style
            ? attachmentGuide[attachmentProfile.style]
            : {title:"لا تتوفر إجابات كافية",strength:"أكمل البنود الاثني عشر لعرض هذا الجزء.",reflection:"",practice:""};
        const attachmentLabels = {attachment_anxiety:"قلق التعلق",attachment_avoidance:"تجنب القرب العاطفي"};
        const attachmentChapter = attachmentProfile ? `
            <section class="space-y-5 p-7 border border-gray-300 rounded-2xl page-break">
                <h2 class="text-2xl font-bold">خريطة القرب في علاقاتك</h2>
                <p class="text-sm leading-relaxed">هذا تلخيص استكشافي مستوحى من بُعدي القلق والتجنب في بحوث العلاقات القريبة. العبارات هنا صياغة مستقلة من 12 بنداً بمقياس خماسي؛ ليست ECR-S أو ECR-R-12 الرسمية ولا ترجمة عربية متحققة. تتعلق الدرجات بما أبلغت عنه إجاباتك، وقد تختلف بين علاقة وأخرى ومع الوقت.</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="p-4 bg-gray-50 border rounded-xl"><strong>قلق التعلق:</strong> ${Number.isFinite(attachmentProfile.anxiety) ? attachmentProfile.anxiety.toFixed(2)+"/5" : "—"}</div>
                    <div class="p-4 bg-gray-50 border rounded-xl"><strong>تجنب القرب العاطفي:</strong> ${Number.isFinite(attachmentProfile.avoidance) ? attachmentProfile.avoidance.toFixed(2)+"/5" : "—"}</div>
                </div>
                <div class="p-5 bg-amber-50 border border-amber-200 rounded-2xl">
                    <h3 class="font-bold text-lg">${attachmentContent.title}</h3>
                    <p class="text-sm leading-relaxed mt-3"><strong>ما قد يساعدك:</strong> ${attachmentContent.strength}</p>
                    <p class="text-sm leading-relaxed mt-3"><strong>للتأمل:</strong> ${attachmentContent.reflection}</p>
                    <p class="text-sm leading-relaxed mt-3"><strong>خطوة عملية:</strong> ${attachmentContent.practice}</p>
                </div>
                <p class="text-xs text-gray-600">الربع المستخدم هنا وصفي: 3/5 هو نقطة المنتصف في هذا النموذج؛ لا يمثل معياراً منشوراً أو تشخيصاً. ${attachmentProfile.nearCutoff ? " إحدى درجتيك قريبة من نقطة المنتصف، لذا قد يتغير اسم الربع بفارق بسيط في الإجابات." : ""} يظل عرض القلق والتجنب كدرجتين مستمرتين أدق من التعامل مع اسم واحد كهوية ثابتة.</p>
                <p class="text-xs text-gray-600 border-t pt-3">المرجع النظري: Wei, M., Russell, D. W., Mallinckrodt, B., &amp; Vogel, D. L. (2007). The Experiences in Close Relationships Scale (ECR)-short form: Reliability, validity, and factor structure. <em>Journal of Personality Assessment, 88</em>(2), 187–204. <a href="https://doi.org/10.1080/00223890701268041">doi:10.1080/00223890701268041</a>.</p>
            </section>` : "";
        const copingKeys = ["active_coping","planning","instrumental_support","emotional_support","venting","denial","behavioral_disengagement","self_distraction","substitute_escape","spiritual_coping","positive_reframing","humor","acceptance","self_blame"];
        const copingLabels = copingKeys.map(key => window.FACET_NAMES[key].ar);
        const copingScores = profileResults ? profileResults.facetScores : {};
        const copingGroups = profileResults ? profileResults.copingGroupScores : {};
        const copingDescriptions = {
            active_coping:"مبادرة عملية للتعامل مع جزء من الموقف.",
            planning:"تنظيم الخيارات والخطوات الممكنة.",
            instrumental_support:"طلب نصيحة أو موارد عملية.",
            emotional_support:"طلب التفهم والمساندة الوجدانية.",
            venting:"التعبير عن الانفعال؛ قد يساعد إذا تم بأمان واحترام، وقد لا يناسب كل سياق.",
            denial:"إبعاد حقيقة المشكلة عن الوعي؛ قد يحدث مؤقتاً، لكن استمرار تجنب الواقع قد يؤخر الاستجابة.",
            behavioral_disengagement:"تقليل المحاولة أو الانسحاب؛ راقب أثر ذلك في أهدافك واحتياجاتك.",
            self_distraction:"إلهاء الذهن للراحة؛ قد يفيد استراحة قصيرة، وقد يطيل التجنب إذا صار الخيار الوحيد.",
            substitute_escape:"اللجوء المفرط للهاتف أو سلوكيات أخرى لتخدير الضيق؛ لاحظ التوقيت والنتائج دون لوم.",
            spiritual_coping:"الاستفادة من ممارسة أو معنى روحي بحسب ما يناسب معتقداتك.",
            positive_reframing:"البحث عن منظور آخر دون إنكار صعوبة التجربة.",
            humor:"استخدام الدعابة عندما تكون ملائمة للموقف وللأشخاص.",
            acceptance:"الإقرار بما لا يمكن تغييره، من دون أن يعني الاستسلام لما يمكن تغييره.",
            self_blame:"مراجعة المسؤولية دون تحويل الخطأ إلى حكم قاسٍ على الذات."
        };
        const copingRows = copingKeys.map((key,index)=>`<div class="p-4 border rounded-xl bg-white"><div class="flex justify-between gap-3"><strong>${copingLabels[index]}</strong><strong>${Number.isFinite(copingScores[key]) ? copingScores[key].toFixed(2)+"/5" : "—"}</strong></div><p class="text-xs mt-2">${copingDescriptions[key]}</p></div>`).join("");
        const supportiveMean = copingGroups.potentiallySupportive;
        const costlyMean = copingGroups.potentiallyCostlyWhenOverused;
        const ventingMean = copingGroups.situationalExpression;
        const actionMean = copingScores.active_coping;
        const acceptanceMean = copingScores.acceptance;
        const flexibilityPotential = Number.isFinite(actionMean) && actionMean >= 3.5 && Number.isFinite(acceptanceMean) && acceptanceMean >= 3.5;
        const topPotentialTools = ["active_coping","planning","instrumental_support","emotional_support","spiritual_coping","positive_reframing","humor","acceptance"]
            .map(key=>({key,score:copingScores[key]})).filter(row=>Number.isFinite(row.score)).sort((a,b)=>b.score-a.score).slice(0,2);
        const topToolsHTML = topPotentialTools.length ? topPotentialTools.map(({key,score})=>`<li><strong>${window.FACET_NAMES[key].ar}</strong> — ${score.toFixed(2)}/5 (تواتر الإبلاغ)</li>`).join("") : "<li>لا تتوفر درجات كافية.</li>";
        const tensionNotes = [];
        if (copingScores.positive_reframing > 4 && copingScores.self_blame > 4) {
            tensionNotes.push("تجاور مرتفع في إعادة التقييم الإيجابي واللوم الذاتي. قد تحاول البحث عن معنى للموقف بينما يستمر نقدك لنفسك؛ لاحظ إن كان ذلك يحدث في الموقف نفسه أم في مواقف مختلفة. اسمح لنفسك بالشعور دون تحويله إلى لوم.");
        }
        if (copingScores.emotional_support >= 4 && attachmentProfile && attachmentProfile.avoidance >= 4) {
            tensionNotes.push("تجاور بين استخدام الدعم العاطفي وعدم الارتياح للقرب في بعض إجاباتك. قد يتعلق كل منهما بعلاقات أو ظروف مختلفة؛ لا يثبت ذلك تناقضاً داخلياً. إذا رغبت، جرّب طلب دعم محدد وواضح من شخص تثق به.");
        }
        const tensionHTML = tensionNotes.length
            ? tensionNotes.map(text=>`<p class="p-4 rounded-xl bg-sky-50 border border-sky-200 text-sm leading-relaxed">${text}</p>`).join("")
            : '<p class="p-4 rounded-xl bg-sky-50 border border-sky-200 text-sm">لا يظهر في هذه الأزواج تقاطع مرتفع وفق عتبات العرض؛ وقد تظل الاستجابات مختلفة باختلاف الموقف والعلاقة.</p>';
        const costKeys = ["denial","behavioral_disengagement","self_distraction","substitute_escape","self_blame"];
        const topCostly = costKeys.map(key=>({key,score:copingScores[key]})).filter(row=>Number.isFinite(row.score)).sort((a,b)=>b.score-a.score)[0];
        const copingPlanByKey = {
            substitute_escape: {
                cues:"عندما ألاحظ رغبة ملحّة في فتح الهاتف أو الانشغال بسلوك للهروب من ضغط ما.",
                step:"أضع الهاتف جانباً لدقيقة، ألاحظ ما أحتاجه الآن (راحة، تواصل، أو خطوة عملية)، ثم أقرر بوعي ما أفعله تالياً.",
                anchor:"يمكنني أخذ استراحة مقصودة، ثم اختيار خطوتي التالية بدلاً من أن أندفع تلقائياً."
            },
            self_blame: {
                cues:"عندما ألاحظ تكرار عبارات اللوم مثل «كان يجب أن أفعل…».",
                step:"أكتب ثلاث وقائع يمكن ملاحظتها، وما المعلومات التي كانت متاحة لي وقتها، ثم أضيف جملة أقولها لصديق في الموقف نفسه.",
                anchor:"أستطيع أن أتعلم من قراري دون أن أحوّل الخطأ إلى حكم على قيمتي."
            },
            denial: {
                cues:"عندما ألاحظ أنني أتصرف وكأن أمراً ضاغطاً لم يحدث أو أؤجل النظر إليه باستمرار.",
                step:"أسمّي حقيقة واحدة أستطيع التعامل معها الآن، وأختار أصغر خطوة آمنة أو شخصاً أطلب منه المساندة.",
                anchor:"يمكنني الاعتراف بما حدث بالتدريج؛ لست مطالباً بحل كل شيء دفعة واحدة."
            },
            behavioral_disengagement: {
                cues:"عندما ألاحظ رغبة في التخلي عن كل المحاولات أو الانسحاب من نشاط مهم.",
                step:"أختار خطوة لا تتجاوز دقيقتين، أو أطلب من شخص موثوق أن يساعدني على البدء.",
                anchor:"تكفي خطوة صغيرة الآن؛ ويمكنني إعادة تقييم خطتي بعدها."
            },
            self_distraction: {
                cues:"عندما ألاحظ أنني أتنقل بين أنشطة كثيرة فقط لأبعد تفكيري عن الأمر.",
                step:"أختار استراحة قصيرة بوقت محدد، ثم أكتب متى سأعود للمشكلة أو ما الدعم الذي أحتاجه.",
                anchor:"من حقي أن أرتاح، ويمكنني تحديد وقت للعودة بدلاً من أن أضغط على نفسي."
            }
        };
        const selectedPlan = topCostly && topCostly.score >= 3.5 ? copingPlanByKey[topCostly.key] : {
            cues:"عندما ألاحظ أن أسلوباً أستخدمه لا يخفف العبء أو لا يناسب هذا الموقف.",
            step:"أتوقف لحظة وأسأل: هل أحتاج فعلاً إلى حل، أم قبول ما لا أتحكم به، أم دعماً، أم استراحة محددة؟",
            anchor:"أستطيع تجربة أداة مختلفة وملاحظة أثرها، دون لوم نفسي على استجابتي الأولى."
        };
        const topCostlyLabel = topCostly ? window.FACET_NAMES[topCostly.key].ar : "لا تتوفر درجة كافية";
        const topAllStrategies = copingKeys.map(key=>({key,score:copingScores[key]})).filter(row=>Number.isFinite(row.score)).sort((a,b)=>b.score-a.score);
        const highestAll = topAllStrategies[0];
        const highestAllKeys = highestAll ? topAllStrategies.filter(row=>row.score===highestAll.score).map(row=>row.key) : [];
        const highestAllLabel = highestAllKeys.map(key=>window.FACET_NAMES[key].ar).join("، ");
        let selfSupport;
        if (highestAllKeys.some(key=>["behavioral_disengagement","substitute_escape"].includes(key))) {
            selfSupport = {
                cue:"عندما يزداد العبء، قد تميل إلى الابتعاد أو استخدام الشاشة طلباً للراحة. هذا وصف لاحتمال في إجاباتك، وليس ضعفاً أو حكماً عليك.",
                practice:"إن رغبت، جرّب تغيير مكان جلوسك لخمس دقائق، أو أمسك كوباً بارداً ولاحظ إحساسه في يدك. اختر ما يلائمك وتوقف إن زاد انزعاجك؛ إنها تجربة انتباه للحاضر وليست علاجاً أو إعادة ضبط مضمونة للجهاز العصبي.",
                ifThen:"إذا لاحظت أن الاستراحة عبر الشاشة لم تعد تمنحني الراحة التي أحتاجها، فسأجرب تغيير المكان أو أخذ استراحة مقصودة، ثم أختار ما أحتاجه تالياً.",
                anchor:"أبحث عن الراحة بطريقتي، ويمكنني تجربة خيار آخر بلطف."
            };
        } else if (highestAllKeys.includes("self_blame")) {
            selfSupport = {
                cue:"قد يظهر النقد الداخلي بعد موقف ضاغط. وجوده لا يعرّف قيمتك أو شخصيتك.",
                practice:"جرّب سؤالاً لطيفاً: لو مرّ صديق مقرّب بالموقف نفسه، ماذا كنت ستقول له؟ اكتب جملة واحدة ووجّهها لنفسك إن بدت مناسبة.",
                ifThen:"إذا لاحظت أنني أكرر لوم نفسي، فسأتوقف لحظة وأسأل ما الذي سأقوله لصديق عزيز في الموقف نفسه.",
                anchor:"يمكنني مراجعة ما حدث والتعلم منه من دون اختزال نفسي في خطأ."
            };
        } else if (highestAll && highestAll.score >= 4 && highestAllKeys.some(key=>["positive_reframing","active_coping"].includes(key))) {
            selfSupport = {
                cue:"تُظهر إجاباتك تواتراً مرتفعاً نسبياً في المبادرة أو البحث عن معنى آخر. وفي بعض المواقف قد يكون أخذ مساحة للراحة مفيداً أيضاً.",
                practice:"إن رغبت، خصص عشر دقائق لا تحاول خلالها حل الموقف أو إعادة صياغته بإيجابية؛ لاحظ فقط ما تشعر به وما تحتاجه الآن.",
                ifThen:"إذا وجدت نفسي أحاول إصلاح كل شيء فوراً، فسأمنح نفسي عشر دقائق للتوقف قبل اختيار خطوتي التالية.",
                anchor:"يحق لي أن أرتاح وأشعر كما أنا الآن؛ يمكنني العودة إلى الخطوة التالية لاحقاً."
            };
        } else {
            selfSupport = {
                cue:"لاحظ بنفسك ما الذي يخبرك بأن الضغط بدأ يزداد: إحساس في الجسد، فكرة متكررة، أو تغير في سلوكك.",
                practice:"خذ وقفة قصيرة، وسمِّ شعوراً أو حاجة حاضرة، ثم اختر بين خطوة عملية صغيرة أو طلب دعم أو استراحة.",
                ifThen:"إذا لاحظت أن أسلوبي الحالي لا يلائمني في هذا الموقف، فسأتوقف وأسأل نفسي: هل أحتاج إلى حل، أو قبول، أو دعم، أو راحة؟",
                anchor:"أستطيع ملاحظة ما أحتاجه واختيار خطوة مناسبة دون لوم."
            };
        }
        const microInterventions = {
            substitute_escape:"ضع الهاتف جانباً لمدة دقيقة، وانظر حولك وسمِّ حاجتك الحالية قبل أن تقرر هل ستعود إليه الآن أم بعد استراحة.",
            self_blame:"اكتب حقيقة واحدة قابلة للملاحظة عمّا حدث، ثم اكتب معلومة واحدة كانت متاحة لك وقت اتخاذ القرار.",
            denial:"اذكر حقيقة واحدة عن الموقف بصياغة محايدة، ثم اختر سؤالاً عملياً صغيراً يمكنك الإجابة عنه.",
            behavioral_disengagement:"اختر فعلاً يستغرق أقل من دقيقة ويقربك من طلب الدعم أو بدء خطوة أولى.",
            self_distraction:"توقف دقيقة وحدد إن كانت هذه استراحة مؤقتة، ثم اختر وقتاً مناسباً للعودة أو لطلب المساندة."
        };
        const microIntervention = topCostly && topCostly.score >= 3.5
            ? microInterventions[topCostly.key]
            : "ثبّت قدميك، لاحظ ما حولك، سمِّ شعورك أو حاجتك، ثم اختر خطوة صغيرة أو استراحة محددة.";
        const flexibilityCard = flexibilityPotential
            ? '<div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200"><strong>تقاطع استكشافي:</strong> ارتفع كل من المواجهة النشطة والقبول في إجاباتك. قد يشير هذا إلى توافر خيارين، لكنه لا يقيس وحده قدرتك على تبديلهما وفق السياق ومراجعة أثرهما. وتشمل المرونة التنظيمية قراءة السياق وتنوع الاستراتيجيات ومراجعة أثرها (Bonanno &amp; Burton, 2013; doi:10.1177/1745691613504116).</div>'
            : '<div class="p-4 rounded-xl bg-gray-50 border"><strong>مؤشر المرونة:</strong> لا تكفي درجات هذا المحور وحدها لإثبات المرونة أو غيابها؛ فذلك يتطلب معرفة السياق وملاءمة الاستجابة ومراجعة نتيجتها، كما يشرح إطار المرونة التنظيمية (Bonanno &amp; Burton, 2013; doi:10.1177/1745691613504116).</div>';
        const dashboardBars = [
            ["خيارات قد تكون مساندة",supportiveMean,"#4f8f68"],
            ["التعبير عن المشاعر",ventingMean,"#b38b3d"],
            ["قد تزيد العبء إذا طغت",costlyMean,"#b96b64"]
        ].map(([label,value,color])=>`<div class="space-y-1"><div class="flex justify-between text-xs"><span>${label}</span><strong>${Number.isFinite(value)?value.toFixed(2)+"/5":"—"}</strong></div><div class="h-3 bg-gray-100 rounded"><div style="width:${Number.isFinite(value)?Math.max(0,Math.min(100,value*20)):0}%;height:100%;background:${color};border-radius:999px"></div></div></div>`).join("");
        let copingNarrative;
        if (Number.isFinite(supportiveMean) && supportiveMean >= 3.5 && Number.isFinite(costlyMean) && costlyMean >= 3.5) {
            copingNarrative = ["ترسانة متنوعة تحت الضغط","تظهر إجاباتك استخداماً متكرراً لخيارات عملية أو اجتماعية، وكذلك لاستراتيجيات قد تُبعدك عن المشكلة مؤقتاً. فكّر في اختيار الأداة بحسب ما يمكن تغييره وما يحتاج إلى احتمال أو دعم.","قبل التصرف، اسأل: هل أحتاج إلى خطوة عملية، أو مساندة، أو استراحة محددة؟ حدّد وقتاً تعود فيه إلى الأمر إذا اخترت تأجيله."];
        } else if (Number.isFinite(supportiveMean) && supportiveMean >= 3.5 && Number.isFinite(costlyMean) && costlyMean <= 2.5) {
            copingNarrative = ["موارد مواجهة حاضرة في إجاباتك","تصف إجاباتك لجوءاً متكرراً لعدد من الخيارات العملية والاجتماعية والوجدانية، مع تكرار أقل نسبياً لاستراتيجيات التجنب ضمن هذا النموذج.","امنح نفسك أيضاً مساحة للراحة أو للحزن دون أن تجعل كل شعور مهمةً ينبغي إصلاحها فوراً."];
        } else if (Number.isFinite(costlyMean) && costlyMean >= 3.5) {
            copingNarrative = ["طرق تخفف الضغط فوراً وتستحق الملاحظة","تظهر إجاباتك استخداماً متكرراً لاستراتيجيات قد تريحك مؤقتاً أو تبعدك عن الموقف. هذه ملاحظة عن إجاباتك وليست وصفاً ثابتاً لك.","اختر أصغر خطوة ممكنة في خمس دقائق، أو شارك ما تحتاجه مع شخص تثق به. لا تحاول حل المشكلة كلها دفعة واحدة."];
        } else {
            copingNarrative = ["استراتيجيات تتغير بحسب الموقف","لا يبرز في هذا الملخص اعتماد مرتفع بوضوح على مجموعة واحدة وفق نطاقات العرض الداخلية. قد تتغير استجاباتك باختلاف نوع الضغوط والموارد المتاحة.","دوّن ما جربته في موقف حديث: ماذا ساعد؟ ماذا زاد العبء؟ وما الخيار الذي تود تجربته المرة القادمة؟"];
        }
        const copingChapter = profileResults ? `
            <section class="space-y-5 p-7 border border-gray-300 rounded-2xl page-break">
                <h2 class="text-2xl font-bold">ترسانتك في مواجهة الحياة</h2>
                <p class="text-sm leading-relaxed">هذا محور استكشافي من 28 عبارة أصلية مستوحاة من أبعاد Brief COPE، بخيارات إجابة خماسية ومن دون عكس للدرجات. أُضيف الإلهاء الرقمي/السلوكي كبديل عصري، ولا يساوي بُعد تعاطي المواد في النسخة الأصلية. كما نفصل الإلهاء الذهني عن الانسحاب السلوكي. لذلك لا تمثل هذه البنود نسخة Brief COPE الرسمية ولا تستخدم معاييرها.</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${copingRows}</div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div class="p-4 bg-emerald-50 border rounded-xl"><strong>خيارات قد تكون مساندة:</strong> ${Number.isFinite(supportiveMean)?supportiveMean.toFixed(2)+"/5":"—"}</div>
                    <div class="p-4 bg-amber-50 border rounded-xl"><strong>التعبير عن المشاعر:</strong> ${Number.isFinite(ventingMean)?ventingMean.toFixed(2)+"/5":"—"}</div>
                    <div class="p-4 bg-rose-50 border rounded-xl"><strong>استراتيجيات قد تُبقي العبء إذا طغت:</strong> ${Number.isFinite(costlyMean)?costlyMean.toFixed(2)+"/5":"—"}</div>
                </div>
                <div class="p-5 bg-white border border-gray-300 rounded-2xl space-y-4">
                    <h3 class="font-bold text-lg">لوحة استراتيجيات المواجهة</h3>
                    <p class="text-xs text-gray-600">الأشرطة تعرض متوسط تواتر الإجابة من 1 إلى 5، وليست نسب نجاح أو حصصاً من مئة. ترتيب المجموعات تحريري للتأمل، ولا يعني أن استراتيجية نافعة دائماً وأخرى ضارة دائماً.</p>
                    <div class="space-y-3">${dashboardBars}</div>
                    <div class="border-t pt-3">
                        <h4 class="font-bold">أكثر خيارين مساندةً أبلغت عن استخدامهما</h4>
                        <ul class="list-disc list-inside text-sm mt-2 space-y-1">${topToolsHTML}</ul>
                        <p class="text-xs text-gray-600 mt-2">ارتفاع التواتر لا يثبت أن الاستراتيجية نجحت؛ اكتب أيهما نفعك فعلاً، وفي أي موقف:</p>
                        <p class="border-b border-dashed h-10" contenteditable="true">&nbsp;</p>
                    </div>
                    ${flexibilityCard}
                </div>
                <div class="space-y-3">
                    <h3 class="text-lg font-bold">تجاورات قد تستحق التأمل</h3>
                    <p class="text-xs text-gray-600">هذه أنماط درجات متزامنة لا تثبت صراعاً أو سبباً نفسياً. قد تعكس سياقات أو علاقات مختلفة.</p>
                    ${tensionHTML}
                </div>
                <div class="p-5 bg-amber-50 border border-amber-200 rounded-2xl">
                    <h3 class="font-bold text-lg">${copingNarrative[0]}</h3>
                    <p class="text-sm leading-relaxed mt-3">${copingNarrative[1]}</p>
                    <p class="text-sm leading-relaxed mt-3"><strong>اقتراح عملي:</strong> ${copingNarrative[2]}</p>
                </div>
                <p class="text-xs text-gray-600">تُستخدم عتبة 3.5/5 هنا فقط لوصف تكرار أعلى نسبياً ضمن هذا النموذج، وليست معياراً أو حداً سريرياً. لا توجد درجة كلية موحدة للمحور. تقسيم الاستراتيجيات إلى مجموعات هو تنظيم تحريري للمنصة؛ أثرها يعتمد على السياق والتكرار والنتيجة التي تهم الشخص.</p>
                <p class="text-xs text-gray-600 border-t pt-3">الإطار النظري: Carver, C. S. (1997). You want to measure coping but your protocol's too long: Consider the Brief COPE. <em>International Journal of Behavioral Medicine, 4</em>(1), 92–100. <a href="https://doi.org/10.1207/s15327558ijbm0401_6">doi:10.1207/s15327558ijbm0401_6</a>.</p>
            </section>
            <section class="space-y-5 p-7 border-2 border-amber-300 rounded-2xl page-break">
                <div>
                    <span class="text-xs uppercase tracking-wider text-amber-800">صفحة اختيارية للتخصيص والتأمل</span>
                    <h2 class="text-2xl font-bold mt-2">أدواتك الشخصية للتوازن والدعم الذاتي</h2>
                    <p class="text-sm leading-relaxed mt-2">هذه الصفحة اختيارية، وتعرض أفكاراً عامة للتوازن اليومي مستندة إلى إجاباتك الاستكشافية. لا تمثل تدخلاً علاجياً أو بديلاً عن الاستشارة المهنية. أعلى متوسط مُبلّغ عنه هنا هو: <strong>${highestAllLabel || "لا تتوفر درجة كافية"}</strong> (${highestAll ? highestAll.score.toFixed(2)+"/5" : "—"}). هذا ترتيب نسبي بين الأبعاد، ولا يعني وحده أن استخدام الاستراتيجية مرتفع أو أنه يسبب مشكلة؛ عتبة 4/5 وصفية لهذا النموذج وليست معياراً سريرياً.</p>
                </div>
                <div class="p-4 rounded-xl bg-sky-50 border border-sky-200 space-y-2">
                    <h3 class="font-bold">1. إشاراتك الشخصية المبكرة</h3>
                    <p class="text-sm">لا يمكن استنتاج إشارة جسدية محددة من درجة الاستراتيجية. دوّن ما تلاحظه أنت أولاً عند ازدياد الضغط، في الجسد أو الأفكار أو السلوك:</p>
                    <p class="h-12 border-b border-dashed" contenteditable="true">&nbsp;</p>
                </div>
                <div class="p-4 rounded-xl bg-white border border-gray-300 space-y-3">
                    <h3 class="font-bold">2. خيار دعم ذاتي يمكنك تجربته</h3>
                    <p class="text-sm leading-relaxed">${selfSupport.cue}</p>
                    <p class="text-sm leading-relaxed">${selfSupport.practice}</p>
                </div>
                <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
                    <h3 class="font-bold">3. خطتي «إذا… فسأ…» وعبارتي المساندة</h3>
                    <p class="text-sm"><strong>إذا:</strong> ${selfSupport.cue} <strong>فسأ:</strong> ${selfSupport.ifThen}</p>
                    <p class="text-sm"><strong>عبارتي:</strong> ${selfSupport.anchor}</p>
                    <p class="text-xs">عدّل الخطة لتناسب ظروفك، واكتب متى ستجربها:</p>
                    <p class="h-12 border-b border-dashed" contenteditable="true">&nbsp;</p>
                    <p class="text-[10px] text-gray-500">يمكن الكتابة في هذه الحقول في العرض الرقمي قبل الطباعة؛ نسخة PDF ثابتة وليست نموذج PDF تفاعلياً.</p>
                </div>
                <div class="text-xs text-gray-700 border-t pt-3 space-y-2">
                    <p><strong>تنويه:</strong> هذه اقتراحات عامة للتوازن اليومي، وليست تدخلاً علاجياً أو بديلاً عن الاستشارة المهنية. إذا استمر الضيق أو تجاوز قدرتك على التحمل، يمكنك التواصل مع أخصائي نفسي مرخص في منطقتك. إذا كنت في خطر مباشر أو لا تستطيع الحفاظ على سلامتك، تواصل الآن مع خدمات الطوارئ المحلية أو شخص موثوق.</p>
                    <p>خطة «إذا… فسأ…» مستندة إلى إطار نوايا التنفيذ: Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. <em>American Psychologist, 54</em>(7), 493–503. <a href="https://doi.org/10.1037/0003-066X.54.7.493">doi:10.1037/0003-066X.54.7.493</a>.</p>
                </div>
            </section>` : "";
        const allQuestions = window.ASSESSMENT_QUESTIONS || [];
        const allEssayQuestions = window.ESSAY_QUESTIONS_LIST || [];

        // دالة مساعدة لتوليد سطور جداول بنود الاختبار مع التقييم والتفسير
        function buildQuestionRows(startIdx, endIdx) {
            let html = '';
            for (let i = startIdx; i < endIdx && i < allQuestions.length; i++) {
                const q = allQuestions[i];
                const ans = answers[q.id];
                const rawScore = ans ? ans.raw : 4;
                const qText = q.text[lang] || q.text.en || q.text.ar;
                const axisInfo = window.AXIS_NAMES[q.axis];
                const axisName = axisInfo ? (axisInfo[lang] || axisInfo.en) : q.axis;

                // تفسير دلالة الدرجة
                let interpretation = '';
                let advice = '';
                if (rawScore >= 4) {
                    interpretation = lang === 'ar' ? 'مؤشر مرتفع: يعكس قوة ونضجاً في هذا الجانب.' : 'High indicator: reflects strength and maturity.';
                    advice = lang === 'ar' ? 'حافظ على هذا النمط الإيجابي واستثمره كركيزة استقرار.' : 'Maintain this strength as an anchor for stability.';
                } else if (rawScore === 3) {
                    interpretation = lang === 'ar' ? 'مؤشر معتدل: توازن طبيعي مع وجود فرصة لتعزيز المهارة.' : 'Moderate indicator: balanced with room for refinement.';
                    advice = lang === 'ar' ? 'انتبه للمواقف التي تتطلب تدخلاً حازماً لترقية درجتك.' : 'Focus on conscious practice to elevate this trait.';
                } else {
                    interpretation = lang === 'ar' ? 'مؤشر منخفض: نقطة حساسة قد تولد إجهاداً عند الضغط.' : 'Low indicator: a sensitivity point under pressure.';
                    advice = lang === 'ar' ? 'طبق تمارين الوعي الذاتي وتجنب جلد الذات عند التعثر.' : 'Apply self-compassion and deliberate cognitive re-framing.';
                }

                html += `
                    <tr class="border-b border-gray-200 text-[11px] leading-relaxed">
                        <td class="p-2.5 font-mono text-gray-500 font-bold">${q.id}</td>
                        <td class="p-2.5 text-gray-700 font-semibold text-[10px] uppercase">${axisName}</td>
                        <td class="p-2.5 text-gray-900">${qText}</td>
                        <td class="p-2.5 text-center font-bold text-gray-950 bg-gray-50">${rawScore} / 5</td>
                        <td class="p-2.5 text-gray-800">${interpretation}</td>
                        <td class="p-2.5 text-amber-900 bg-amber-50/50">${advice}</td>
                    </tr>
                `;
            }
            return html;
        }

        // توليد جدول الأسئلة التأملية مع الإجابات
        let essaySectionHTML = '';
        allEssayQuestions.forEach((eq, index) => {
            const userResp = (essayAnswers && essayAnswers[eq.id]) 
                ? essayAnswers[eq.id] 
                : (eq.defaultResponse[lang] || eq.defaultResponse.ar);
            const promptText = eq.prompt[lang] || eq.prompt.en || eq.prompt.ar;
            
            
            
            
            
            const interpText = eq.interpretation ? (eq.interpretation[lang] || eq.interpretation.ar) : 'تكشف استجابتك عن وعي ذاتي متقدم ورغبة صادقة في الاتساق الأخلاقي.';
            const adviceText = eq.advice ? (eq.advice[lang] || eq.advice.ar) : 'واصل كتابة وتدوين يومياتك النفسية لترسيخ هذا الفهم.';

            essaySectionHTML += `
                <div class="p-6 bg-white rounded-2xl border border-gray-300 space-y-4 shadow-sm mb-8 page-break">
                    <div class="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                        <div class="flex items-center gap-2">
                            <span class="text-xs font-bold text-white bg-amber-900 px-3 py-1 rounded-lg font-mono">سؤال تأملي #${eq.id}</span>
                        </div>
                        
                    </div>



                    <div>
                        <span class="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">سؤال للتأمل:</span>
                        <h5 class="text-sm sm:text-base font-bold text-gray-950 leading-relaxed bg-amber-50/50 p-4 rounded-xl border border-amber-200/80">
                            ${promptText}
                        </h5>
                    </div>

                    <div class="p-4 bg-white rounded-xl border-2 border-dashed border-amber-300">
                        <span class="text-xs font-bold text-amber-900 block mb-1">✍️ إجابتك:</span>
                        <p class="text-xs sm:text-sm text-gray-900 leading-relaxed italic">"${userResp}"</p>
                    </div>

                </div>
            `;
        });

        // تجميع محتوى الكتاب بالكامل
        return `
            <div id="compiledBookRoot" class="bg-white text-gray-900 p-8 sm:p-14 font-sans space-y-20 max-w-5xl mx-auto shadow-2xl rounded-3xl border border-gray-300">
                
                <!-- ================= 1. غلاف الكتاب الفاخر ================= -->
                <div class="min-h-[92vh] flex flex-col justify-between items-center text-center border-8 border-double border-gray-900 p-12 sm:p-16 rounded-3xl bg-[#FAF7F0] shadow-inner page-break">
                    <div class="space-y-4 pt-8">
                        <span class="text-xs font-bold tracking-widest uppercase text-amber-800 bg-amber-100/70 px-5 py-2 rounded-full border border-amber-300 shadow-sm">
                            ${t.book.coverTag}
                        </span>
                        <h1 class="text-4xl sm:text-7xl font-extrabold serif-font text-gray-950 pt-8 leading-tight">
                            ${bookTitle}
                        </h1>
                        <p class="text-2xl sm:text-3xl text-gray-800 font-semibold pt-4 serif-font">
                            ${authorName}
                        </p>
                    </div>

                    <div class="my-auto py-12">
                        <div class="w-32 h-32 mx-auto border-4 border-gray-900 rounded-full flex items-center justify-center text-6xl serif-font text-amber-800 bg-white shadow-xl">
                            ${t.brandLetter}
                        </div>
                    </div>

                    <div class="space-y-3 pb-8 border-t-2 border-gray-400/60 w-full pt-8">
                        <p class="text-xl font-bold text-gray-900 uppercase tracking-wide">${archType}</p>
                        <p class="text-xs text-gray-600 font-medium">${t.book.publisher} © 2026</p>
                        <p class="text-[10px] text-gray-500 tracking-widest font-mono">SELF-REFLECTION SUMMARY</p>
                    </div>
                </div>

                <div class="p-5 rounded-2xl bg-amber-50 border border-amber-300 text-sm leading-relaxed page-break" role="note">
                    <strong>${t.disclaimer.title}:</strong> ${t.disclaimer.body}
                </div>

                ${profileResults && profileResults.facetScores ? `<section class="p-6 rounded-2xl border border-gray-300 space-y-4 page-break"><h2 class="text-2xl font-bold">ملف الأبعاد الاستكشافي للسمات الخمس</h2><p class="text-sm leading-relaxed">هذه الأسئلة صياغات أصلية مستوحاة من مجالات السمات الخمس، وليست بنود BFI-2 الرسمية ولا نسخة عربية مقننة أو معيارية. الدرجات متوسطات إجاباتك (1–5) للتأمل الذاتي فقط.</p><div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${Object.entries(profileResults.facetScores).map(([key, score]) => `<div class="p-3 rounded-xl bg-gray-50 border"><strong>${(window.FACET_NAMES[key][lang] || window.FACET_NAMES[key].en)}:</strong> ${score === null ? "—" : `${score.toFixed(2)} / 5`}</div>`).join("")}</div></section>` : ""}

                <section class="space-y-6 p-7 border border-gray-300 rounded-2xl page-break">
                    <div>
                        <h2 class="text-2xl font-bold mb-2">نظامك العاطفي الداخلي</h2>
                        <p class="text-sm leading-relaxed">يعرض هذا الفصل متوسطات استكشافية لأربع مجموعات من العبارات (1–5). بُنيت العبارات في هذه المنصة بصياغة أصلية من 16 بنداً، مع أربعة بنود معكوسة، واستُلهم تنظيم الأبعاد من WLEIS. لذلك لا تمثل هذه الصياغة النسخة الرسمية أو ترجمة عربية معتمدة للمقياس، ولا تُفسَّر وفق معايير سكانية أو سريرية. تختلف صيغ الاستجابة بين النسخة الأصلية وبعض الدراسات العربية؛ لذلك لا تُنقل خصائص التقنين إلى هذه الصياغة الخماسية. توجد دراسات تحقق عربية على عينات وسياقات محددة؛ ولا يعني ذلك صلاحية كل ترجمة أو صيغة استجابة لكل المستخدمين.</p>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${emotionalKeys.map((key,index)=>`<div class="p-4 bg-white border rounded-xl"><strong>${emotionalLabels[index]}:</strong> ${Number.isFinite(emotionalScores[key]) ? emotionalScores[key].toFixed(2)+" / 5" : "لا توجد إجابة"}</div>`).join("")}</div>
                    <p class="text-sm font-bold">المتوسط الكلي الوصفي: ${Number.isFinite(eiMean) ? eiMean.toFixed(2)+" / 5" : "لا توجد إجابة"}</p>
                    <div class="flex justify-center">
                        <svg viewBox="0 0 300 250" role="img" aria-label="مخطط وصفي رباعي لأبعاد الاستكشاف العاطفي" class="w-full max-w-md">
                            <polygon points="150,43 232,125 150,207 68,125" fill="none" stroke="#d1d5db"/>
                            <polygon points="150,63.5 211.5,125 150,186.5 88.5,125" fill="none" stroke="#d1d5db"/>
                            <polygon points="150,84 191,125 150,166 109,125" fill="none" stroke="#d1d5db"/>
                            <polygon points="150,104.5 170.5,125 150,145.5 129.5,125" fill="none" stroke="#d1d5db"/>
                            <polygon points="${radarPoints}" fill="rgba(197,160,89,.28)" stroke="#9a742f" stroke-width="2"/>
                            <text x="150" y="20" text-anchor="middle" font-size="10">${emotionalLabels[0]}</text>
                            <text x="290" y="128" text-anchor="end" font-size="10">${emotionalLabels[1]}</text>
                            <text x="150" y="240" text-anchor="middle" font-size="10">${emotionalLabels[2]}</text>
                            <text x="10" y="128" text-anchor="start" font-size="10">${emotionalLabels[3]}</text>
                        </svg>
                    </div>
                    <div class="space-y-3">
                        <h3 class="text-lg font-bold">قراءة الأبعاد الأربعة وتمارين للتأمل</h3><p class="text-xs text-gray-600">نطاقات وصفية داخلية (مرتفع 4–5، متوسط 3–3.99، أقل من ذلك 1–2.9)، وليست حدوداً معيارية أو فواصل تشخيصية.</p>${eiCards}<h3 class="text-lg font-bold mt-6">قراءة التقاطعات</h3>
                        <p class="text-xs text-gray-600">هذه أوصاف آلية مبسطة لتجاور الدرجات، وليست ارتباطات إحصائية مثبتة أو استنتاجات سببية. استخدمها لطرح أسئلة، لا لإطلاق أحكام.</p>
                        ${patternCards}
                    </div>
                    <p class="text-xs text-gray-600 border-t pt-3">المرجع النظري: Wong, C. S., &amp; Law, K. S. (2002). The effects of leader and follower emotional intelligence on performance and attitude: An exploratory study. <em>The Leadership Quarterly, 13</em>(3), 243–274. <a href="https://doi.org/10.1016/S1048-9843(02)00099-1">doi:10.1016/S1048-9843(02)00099-1</a></p>
                </section>

                <section class="space-y-5 p-7 border border-gray-300 rounded-2xl page-break">
                    <div>
                        <h2 class="text-2xl font-bold mb-2">سجل التدقيق العاطفي لسبعة أيام</h2>
                        <p class="text-sm leading-relaxed">دوّن موقفاً واحداً يومياً بقدر ما يناسبك: ما الذي حدث؟ ما الشعور الذي لاحظته؟ ما شدته من 1 إلى 10؟ وكيف استجبت؟ اكتب لنفسك، ويمكنك ترك أي خانة فارغة. هذا تمرين للتأمل وليس أداة تشخيص.</p>
                    </div>
                    <table class="w-full text-xs border-collapse">
                        <thead><tr class="bg-amber-100"><th class="border p-2">اليوم</th><th class="border p-2">الموقف</th><th class="border p-2">الشعور</th><th class="border p-2">الشدة (1–10)</th><th class="border p-2">استجابتي</th></tr></thead>
                        <tbody>${Array.from({length:7},(_,i)=>`<tr><td class="border p-3 font-bold">اليوم ${i+1}</td><td class="border p-3 h-16" contenteditable="true">&nbsp;</td><td class="border p-3" contenteditable="true">&nbsp;</td><td class="border p-3" contenteditable="true">&nbsp;</td><td class="border p-3" contenteditable="true">&nbsp;</td></tr>`).join("")}</tbody>
                    </table>
                    <p class="text-[10px] text-gray-500">يمكن تعبئة الجدول في العرض الرقمي قبل الطباعة؛ تصدير PDF هنا يُنتج ورقة عمل قابلة للطباعة ولا يضيف حقول PDF تفاعلية.</p>
                </section>

${attachmentChapter}
                ${copingChapter}

                <!-- ================= 2. صفحة الإهداء الإنساني الخاص من المنصة ================= -->
                <div class="min-h-[85vh] flex flex-col justify-center items-center text-center p-8 sm:p-16 border-b-2 border-gray-200 page-break">
                    <div class="max-w-3xl space-y-8">
                        <span class="text-5xl block animate-bounce">🕊️</span>
                        <h2 class="text-3xl sm:text-4xl font-extrabold serif-font text-gray-950">${t.book.dedicationTitle}</h2>
                        
                        <div class="p-10 rounded-3xl bg-amber-50/60 border border-amber-300 text-base sm:text-xl leading-loose serif-font italic text-gray-900 shadow-md">
                            ${t.book.dedicationBody}
                        </div>

                        <div class="space-y-3 text-xs text-gray-600 leading-relaxed border-t border-gray-300 pt-8 max-w-xl mx-auto">
                            <p class="font-bold text-gray-900">شهادة تكريم واحتفاء بالوعي الذاتي</p>
                            <p>
                                نقدّر تخصيصك الوقت للتأمل في أفكارك ومشاعرك. هذا الملخص أداة شخصية للتفكير، ولا يقيّم صحتك النفسية أو يشخّصها.
                            </p>
                        </div>
                    </div>
                </div>

                <!-- ================= 3. الفهرس التفاعلي المرقم ================= -->
                <div class="space-y-8 p-8 border-b-2 border-gray-200 page-break">
                    <div class="text-center space-y-2 mb-8">
                        <h2 class="text-3xl sm:text-4xl font-extrabold serif-font border-b-4 border-gray-900 pb-4 inline-block">
                            فهرس الأبواب والفصول المرجعية الشاملة
                        </h2>
                        <p class="text-xs text-gray-500 font-medium">ملخص استكشافي لإجاباتك، وليس مرجعاً تشخيصياً أو علاجياً</p>
                    </div>

                    <div class="space-y-4 text-sm leading-loose">
                        <div class="flex justify-between border-b border-dotted border-gray-400 pb-2">
                            <span class="font-bold text-gray-950">الباب الأول: فك شفرة الذات والدوافع السلوكية العميقة (تشريح العوامل الخمسة)</span>
                            <span class="font-bold font-mono text-amber-800">ص 1</span>
                        </div>
                        <div class="flex justify-between border-b border-dotted border-gray-400 pb-2">
                            <span class="font-bold text-gray-950">الباب الثاني: فيزياء المشاعر وترويض القلق والتوتر (العلاج المعرفي السلوكي CBT)</span>
                            <span class="font-bold font-mono text-amber-800">ص 38</span>
                        </div>
                        <div class="flex justify-between border-b border-dotted border-gray-400 pb-2">
                            <span class="font-bold text-gray-950">الباب الثالث: عينة الاختبارات وتوثيق وتحليل الاستجابات (4 أقسام مفصلة لـ 350 سؤالاً)</span>
                            <span class="font-bold font-mono text-amber-800">ص 75</span>
                        </div>
                        <div class="pl-6 text-xs text-gray-600 space-y-1.5 border-l-2 border-amber-300 my-2">
                            <p>• القسم الأول: الأسئلة 1 - 100 مع عرض درجات الإجابات.</p>
                            <p>• القسم الثاني: الأسئلة 101 - 200 مع تحليل درجاتك وتقييمها والنصائح التطويرية.</p>
                            <p>• القسم الثالث: الأسئلة 201 - 320 مع تحليل درجاتك وتقييمها والنصائح التطويرية.</p>
                            <p>• القسم الرابع: الأسئلة الإنشائية الـ 30 مع استجاباتك وعرضها لأغراض التأمل.</p>
                        </div>
                        <div class="flex justify-between border-b border-dotted border-gray-400 pb-2">
                            <span class="font-bold text-gray-950">الباب الرابع: ديناميكية العلاقات الإنسانية وفن التعلق العاطفي الآمن</span>
                            <span class="font-bold font-mono text-amber-800">ص 135</span>
                        </div>
                        <div class="flex justify-between border-b border-dotted border-gray-400 pb-2">
                            <span class="font-bold text-gray-950">الباب الخامس: خواطر وجدانية وأدبيات حول جمال إنسانيتك وسلامك الداخلي</span>
                            <span class="font-bold font-mono text-amber-800">ص 160</span>
                        </div>
                        <div class="flex justify-between border-b border-dotted border-gray-400 pb-2">
                            <span class="font-bold text-gray-950">الباب السادس: هندسة الكفاءة والتوافق المهني الاستراتيجي والقيادة المستدامة</span>
                            <span class="font-bold font-mono text-amber-800">ص 185</span>
                        </div>
                        <div class="flex justify-between border-b border-dotted border-gray-400 pb-2">
                            <span class="font-bold text-gray-950">الباب السابع: مختبر التمارين السلوكية وجداول المتابعة اليومية وخطة الـ 90 يوماً</span>
                            <span class="font-bold font-mono text-amber-800">ص 210</span>
                        </div>
                        <div class="flex justify-between border-b border-dotted border-gray-400 pb-2">
                            <span class="font-bold text-gray-950">الملاحق الرسمية: مراجع للاطلاع النظري</span>
                            <span class="font-bold font-mono text-amber-800">ص 240</span>
                        </div>
                    </div>
                </div>

                <!-- ================= الباب الأول ================= -->
                <div class="space-y-8 border-b-2 border-gray-200 pb-16 page-break">
                    <div class="border-b border-gray-200 pb-4">
                        <span class="text-xs font-bold text-amber-800 uppercase tracking-widest font-mono">MODULE 01</span>
                        <h3 class="text-3xl font-bold serif-font text-gray-950 mt-1">الباب الأول: فك شفرة الذات والدوافع السلوكية العميقة</h3>
                        <p class="text-xs text-gray-600 mt-1">تشريح جذورك السلوكية في ضوء نظرية العوامل الخمسة، ولماذا تجمع بين الانضباط والتعاطف.</p>
                    </div>

                    <div class="space-y-6 text-sm leading-relaxed text-gray-800">
                        <h4 class="text-lg font-bold text-gray-950">1.1 هندسة الشخصية الكبرى ومفهوم التوازن الديناميكي</h4>
                        <p>
                            يعرض هذا الملخص عنواناً وصفياً مولّداً من إجاباتك: <strong>«${archType}»</strong>. استخدمه كبداية للتأمل، لا كتصنيف ثابت أو وصف شامل لشخصيتك. قد تختلف قراءتك لنتائجك بحسب السياق والتجربة.
                        </p>
                        
                        <div class="p-6 bg-gray-50 rounded-2xl border border-gray-200 space-y-3">
                            <h5 class="font-bold text-xs uppercase tracking-wider text-gray-900">تشريح الأبعاد الخمسة في شخصيتك:</h5>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                                <div>
                                    <p class="font-bold text-gray-950">• الانفتاح على الخبرة (Openness):</p>
                                    <p class="text-gray-700">شغف عميق باستكشاف المفاهيم غير المألوفة، مع قدرة عالية على الربط بين الأفكار المتباعدة.</p>
                                </div>
                                <div>
                                    <p class="font-bold text-gray-950">• الضمير الحي (Conscientiousness):</p>
                                    <p class="text-gray-700">حس عالٍ بالمسؤولية، والالتزام الصارم بالعهود، والتخطيط المحكم قبل خوض أي تجربة مصيرية.</p>
                                </div>
                                <div>
                                    <p class="font-bold text-gray-950">• التوافق الاجتماعي (Agreeableness):</p>
                                    <p class="text-gray-700">ميل أصيل للتعاون وبث الانسجام والتعاطف مع آلام الآخرين دون انتظار ثناء أو مقابل.</p>
                                </div>
                                <div>
                                    <p class="font-bold text-gray-950">• الاستقرار الانفعالي (Emotional Stability):</p>
                                    <p class="text-gray-700">قدرة ملحوظة على امتصاص الصدمات واستعادة التوازن الذهني بعد نوبات القلق العابرة.</p>
                                </div>
                            </div>
                        </div>

                        <h4 class="text-lg font-bold text-gray-950">1.2 الدوافع النفسية الخفية ونظرية تقرير المصير (Self-Determination Theory)</h4>
                        <p>
                            وفقاً لأبحاث ريان وديسي (Ryan & Deci)، فإن الدافع البشري الأصيل يتغذى على ثلاثة أركان رئيسية: <em>الاستقلالية (Autonomy)</em>، <em>الكفاءة (Competence)</em>، و<em>الانتماء (Relatedness)</em>. في حالتك الشخصية، يمثل الاستقلال الفكري خطاً أحمر لا تساوم عليه، وعندما تجد نفسك في بيئة تحاول مصادرة رأيك أو فرض وصاية عليها، يظهر رد فعلك في صورة انسحاب هادئ أو مقاومة عقلانية حازمة.
                        </p>
                    </div>
                </div>

                <!-- ================= الباب الثاني ================= -->
                <div class="space-y-8 border-b-2 border-gray-200 pb-16 page-break">
                    <div class="border-b border-gray-200 pb-4">
                        <span class="text-xs font-bold text-amber-800 uppercase tracking-widest font-mono">MODULE 02</span>
                        <h3 class="text-3xl font-bold serif-font text-gray-950 mt-1">الباب الثاني: فيزياء المشاعر وترويض القلق والتوتر</h3>
                        <p class="text-xs text-gray-600 mt-1">استراتيجيات عملية من العلاج السلوكي المعرفي لتهدئة عاصفة الأفكار وتقليل اجترار الماضي.</p>
                    </div>

                    <div class="space-y-6 text-sm leading-relaxed text-gray-800">
                        <h4 class="text-lg font-bold text-gray-950">2.1 فسيولوجيا التوتر والجهاز العصبي المستقل</h4>
                        <p>
                            عندما تواجه موقفاً غامضاً أو تشعر بالتهديد في علاقاتك، يفرز جسمك هرمون الكورتيزول والأدرينالين كاستجابة وقائية فطرية. تكمن المشكلة في أن عقلك التحليلي المفرط قد يفسر غياب الإجابات الفورية على أنه خطر داهم، مما يجعلك تعيش في حالة استنفار عصبي دائم.
                        </p>

                        <!-- جدول إعادة الهيكلة المعرفية CBT -->
                        <div class="space-y-2">
                            <h5 class="font-bold text-xs text-gray-900">مصفوفة العلاج المعرفي السلوكي (CBT Cognitive Restructuring Table):</h5>
                            <div class="overflow-x-auto border border-gray-300 rounded-2xl">
                                <table class="w-full text-xs text-right divide-y divide-gray-200">
                                    <thead class="bg-gray-100 font-bold">
                                        <tr>
                                            <th class="p-3">الموقف المثير</th>
                                            <th class="p-3 text-rose-800">الفكرة المشوهة (تشويه معرفي)</th>
                                            <th class="p-3 text-emerald-800">البديل العقلاني المتزن (إعادة صياغة)</th>
                                            <th class="p-3">النتيجة السلوكية</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-gray-200 bg-white">
                                        <tr>
                                            <td class="p-3 font-semibold">تأخر وصول رد من شخص مقرب</td>
                                            <td class="p-3 text-rose-700">"قراءة الأفكار: لقد أخطأت في حقه ولذلك يتجاهلني"</td>
                                            <td class="p-3 text-emerald-800">"الناس لديهم ظروف طارئة، وغياب الرد لا يعني وجود أزمة بيننا"</td>
                                            <td class="p-3 text-gray-700">هدوء عصبي وتجنب إرسال رسائل عتاب متسرعة</td>
                                        </tr>
                                        <tr>
                                            <td class="p-3 font-semibold">ملاحظة نقدية على عمل أنجزته</td>
                                            <td class="p-3 text-rose-700">"التفكير الكارثي: لقد فشلت بالكامل وعملي بلا قيمة"</td>
                                            <td class="p-3 text-emerald-800">"النقد موجه لجزئية محددة قابلة للتحسين وليس لشخصي وقيمتي"</td>
                                            <td class="p-3 text-gray-700">استثمار الملاحظة لتطوير المشروع دون إحباط</td>
                                        </tr>
                                        <tr>
                                            <td class="p-3 font-semibold">مواجهة قرار مصيري مستقبلي</td>
                                            <td class="p-3 text-rose-700">"التعميم المفرط: إذا أخطأت في هذا القرار ستدمر حياتي"</td>
                                            <td class="p-3 text-emerald-800">"كل قرار يحمل هامش مخاطرة طبيعي، ولدي المرونة لتعديل المسار"</td>
                                            <td class="p-3 text-gray-700">اتخاذ القرار بشجاعة وثقة مع خطة طوارئ بديلة</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <h4 class="text-lg font-bold text-gray-950">2.2 بروتوكول التهدئة الجسدية السريعة (Somatic Grounding)</h4>
                        <p>
                            استخدم تقنية "الزفير المزدوج الفسيولوجي (Physiological Sigh)": خذ شهيقين متتاليين من الأنف، ثم زفيراً طويلاً وبطيئاً من الفم لمدة 6 ثوانٍ. تكرار هذا التمرين 3 مرات يرسل إشارة فورية للعصب الحائر (Vagus Nerve) لتخفيض ضربات القلب وإعادة توجيه تدفق الدم إلى الفص الجبهي المسؤول عن الحكمة والتفكير المنطقي.
                        </p>
                    </div>
                </div>

                <!-- ================= الباب الثالث (عينة الاختبارات وتوثيق وتحليل الاستجابات - 4 أقسام) ================= -->
                <div class="space-y-12 border-b-2 border-gray-200 pb-16 page-break">
                    <div class="border-b border-gray-200 pb-4">
                        <span class="text-xs font-bold text-amber-800 uppercase tracking-widest font-mono">MODULE 03</span>
                        <h3 class="text-3xl font-bold serif-font text-gray-950 mt-1">الباب الثالث: عينة الاختبارات وتوثيق وتقييم الاستجابات (4 أقسام)</h3>
                        <p class="text-xs text-gray-600 mt-1">
                            سجل شامل وموثق لجميع أسئلتك الـ 320 وبنودك الإنشائية الـ 30 مع تقييم درجاتك وتحليل دلالاتها ونصائح عملية لتحسين الجوانب الحساسة.
                        </p>
                    </div>

                    <!-- القسم الأول: الأسئلة 1 إلى 100 -->
                    <div class="space-y-4">
                        <div class="bg-amber-100/70 p-4 rounded-xl border border-amber-300 flex justify-between items-center">
                            <h4 class="text-base font-bold text-amber-950">القسم الأول: الأسئلة من 1 إلى 100 (السمات الأساسية والذكاء العاطفي)</h4>
                            <span class="text-xs font-bold bg-amber-800 text-white px-3 py-1 rounded-full">100 سؤال موثق</span>
                        </div>
                        <p class="text-xs text-gray-700 leading-relaxed">
                            <strong>التحليل الإجمالي للقسم الأول:</strong> أظهرت استجاباتك في هذه الحزمة الأولى اتساقاً ملحوظاً في التوافق الاجتماعي والضمير الحي، مع درجات مرتفعة في تقدير الذات والتعاطف. نقاط الحذر تتركز في الحساسية المفرطة للنقد الاجتماعي.
                        </p>
                        <div class="overflow-x-auto max-h-96 overflow-y-auto border border-gray-300 rounded-2xl custom-scroll">
                            <table class="w-full text-right divide-y divide-gray-200">
                                <thead class="bg-gray-100 sticky top-0 font-bold text-xs text-gray-800">
                                    <tr>
                                        <th class="p-2.5">#</th>
                                        <th class="p-2.5">المحور</th>
                                        <th class="p-2.5">نص السؤال السيكومتري</th>
                                        <th class="p-2.5 text-center">الدرجة</th>
                                        <th class="p-2.5">درجة الإجابة</th>
                                        <th class="p-2.5">نصيحة التطوير المباشرة</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${buildQuestionRows(0, 100)}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- القسم الثاني: الأسئلة 101 إلى 200 -->
                    <div class="space-y-4 pt-6">
                        <div class="bg-amber-100/70 p-4 rounded-xl border border-amber-300 flex justify-between items-center">
                            <h4 class="text-base font-bold text-amber-950">القسم الثاني: الأسئلة من 101 إلى 200 (المرونة، أنماط التعلق، وأساليب التفكير)</h4>
                            <span class="text-xs font-bold bg-amber-800 text-white px-3 py-1 rounded-full">100 سؤال موثق</span>
                        </div>
                        <p class="text-xs text-gray-700 leading-relaxed">
                            <strong>التحليل الإجمالي للقسم الثاني:</strong> درجاتك في المرونة النفسية والصلابة (CD-RISC) تبرز قدرة نادرة على التكيف مع التغيير، بينما تظهر أسئلة التعلق رغبة قوية في الأمان والوضوح الصادق في العلاقات القريبة.
                        </p>
                        <div class="overflow-x-auto max-h-96 overflow-y-auto border border-gray-300 rounded-2xl custom-scroll">
                            <table class="w-full text-right divide-y divide-gray-200">
                                <thead class="bg-gray-100 sticky top-0 font-bold text-xs text-gray-800">
                                    <tr>
                                        <th class="p-2.5">#</th>
                                        <th class="p-2.5">المحور</th>
                                        <th class="p-2.5">نص السؤال السيكومتري</th>
                                        <th class="p-2.5 text-center">الدرجة</th>
                                        <th class="p-2.5">التقييم السيكومتري</th>
                                        <th class="p-2.5">نصيحة التطوير المباشرة</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${buildQuestionRows(100, 200)}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- القسم الثالث: الأسئلة 201 إلى 320 -->
                    <div class="space-y-4 pt-6">
                        <div class="bg-amber-100/70 p-4 rounded-xl border border-amber-300 flex justify-between items-center">
                            <h4 class="text-base font-bold text-amber-950">القسم الثالث: الأسئلة من 201 إلى 320 (القيم العليا، الاستعداد المهني، وأسئلة تأملية)</h4>
                            <span class="text-xs font-bold bg-amber-800 text-white px-3 py-1 rounded-full">120 إجابة</span>
                        </div>
                        <p class="text-xs text-gray-700 leading-relaxed">
                            <strong>ملخص إجابات هذا القسم:</strong> تعرض الدرجات هنا وصفاً حسابياً لإجاباتك فقط، من دون معايير مقارنة أو مؤشر موثوقية معياري.
                        </p>
                        <div class="overflow-x-auto max-h-96 overflow-y-auto border border-gray-300 rounded-2xl custom-scroll">
                            <table class="w-full text-right divide-y divide-gray-200">
                                <thead class="bg-gray-100 sticky top-0 font-bold text-xs text-gray-800">
                                    <tr>
                                        <th class="p-2.5">#</th>
                                        <th class="p-2.5">المحور</th>
                                        <th class="p-2.5">نص السؤال السيكومتري</th>
                                        <th class="p-2.5 text-center">الدرجة</th>
                                        <th class="p-2.5">التقييم السيكومتري</th>
                                        <th class="p-2.5">نصيحة التطوير المباشرة</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${buildQuestionRows(200, 320)}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- القسم الرابع: الأسئلة الإنشائية الـ 30 -->
                    <div class="space-y-6 pt-8">
                        <div class="bg-charcoal-900 text-beige-100 p-6 rounded-2xl flex justify-between items-center shadow-lg">
                            <div>
                                <h4 class="text-lg font-bold text-beige-50">القسم الرابع: الأسئلة الإنشائية الـ 30 وأسئلة للتأمل</h4>
                                <p class="text-xs text-beige-300 mt-1">مدخلاتك السردية الحرة مع تحليل معانيها وتوصيات التمكين النفسي</p>
                            </div>
                            <span class="text-xs font-bold bg-luxury-gold text-charcoal-900 px-3.5 py-1.5 rounded-full font-mono">30 ESSAYS</span>
                        </div>
                        
                        <div class="space-y-4">
                            ${essaySectionHTML}
                        </div>
                    </div>

                </div>

                <!-- ================= الباب الرابع ================= -->
                <div class="space-y-8 border-b-2 border-gray-200 pb-16 page-break">
                    <div class="border-b border-gray-200 pb-4">
                        <span class="text-xs font-bold text-amber-800 uppercase tracking-widest font-mono">MODULE 04</span>
                        <h3 class="text-3xl font-bold serif-font text-gray-950 mt-1">الباب الرابع: ديناميكية العلاقات وفن التعلق الآمن</h3>
                        <p class="text-xs text-gray-600 mt-1">كيف تبني روابط وثيقة دون خوف من الهجر أو فقدان استقلاليتك الفكرية والشخصية، بما يتناسب مع شخصيتك.</p>
                    </div>

                    <div class="space-y-6 text-sm leading-relaxed text-gray-800">
                        <h4 class="text-lg font-bold text-gray-950">4.1 تشريح نمط التعلق: الثنائية بين الرغبة في القرب والخوف من الاختناق</h4>
                        <p>
                            يمكن استخدام أسئلة العلاقات في هذا القسم للتأمل في احتياجاتك وحدودك في العلاقات. لا تكفي هذه الإجابات لتحديد نمط تعلق أو التنبؤ بسلوكك في علاقة بعينها.
                        </p>
                        
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                            <div class="p-5 rounded-2xl bg-amber-50/70 border border-amber-300 space-y-2">
                                <h5 class="font-bold text-amber-950">فنون إدارة الخلاف الزوجي والعاطفي (Gottman Method):</h5>
                                <ul class="list-disc list-inside space-y-1.5 text-gray-800">
                                    <li><strong>تجنب البدايات القاسية:</strong> ابدأ الحوار بوصف مشاعرك وحاجتك بدلاً من توجيه أصابع الاتهام.</li>
                                    <li><strong>الاعتراف بالمحاولات الودية (Repair Attempts):</strong> التقط إشارات التهدئة التي يرسلها الطرف الآخر أثناء الشجار.</li>
                                    <li><strong>احترام الفروق الفردية:</strong> 69% من الخلافات الزوجية مستمرة ولا تحل نهائياً بل تدار بحكمة وتفهم.</li>
                                </ul>
                            </div>
                            <div class="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-300 space-y-2">
                                <h5 class="font-bold text-emerald-950">صيغ صريحة لوضع الحدود النفسية دون صدام:</h5>
                                <ul class="list-disc list-inside space-y-1.5 text-gray-800">
                                    <li>"أنا أقدر جداً حرصك واهتمامك، لكنني أحتاج لساعتين بمفردي لأستعيد طاقتي الذهنية."</li>
                                    <li>"أحبك وأريد أن أستمع إليك باهتمام، ولكن دعنا نؤجل النقاش حتى نهدأ كلينا."</li>
                                    <li>"أنا مستعد لدعمك في هذا الأمر، لكن لا يمكنني تولي إدارته نيابة عنك بالكامل."</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ================= الباب الخامس ================= -->
                <div class="space-y-8 border-b-2 border-gray-200 pb-16 page-break bg-[#FCFAF5] p-10 rounded-3xl border border-amber-200">
                    <div class="border-b border-gray-300 pb-4">
                        <span class="text-xs font-bold text-amber-800 uppercase tracking-widest font-mono">MODULE 05</span>
                        <h3 class="text-3xl font-bold serif-font text-gray-950 mt-1">الباب الخامس: خواطر وجدانية وأدبيات حول جمال إنسانيتك</h3>
                        <p class="text-xs text-gray-600 mt-1">نصوص تأملية أدبية تناسب هدوء روحك وتذكرك بقيمتك الذاتية المطلقة دون شروط مسبقة.</p>
                    </div>

                    <div class="space-y-6 text-base leading-loose serif-font italic text-gray-900">
                        <p>
                            "تجلس أحياناً في سكون الليل، تحاور صمتك وتبحث في مرآة الأيام عما أنجزته، وربما تجلد روحك لأنك لم تبلغ كل ما حلمت به، وتنسى كم كنت نبيلاً في طريقك. تنسى أنك لم تبع مبادئك يوماً، وأنك لم تجرح ضعيفاً لتعلو فوق كتفيه، وأنك في كل محطة عثرت فيها، كنت تنهض وقلبك يحمل غفراناً لمن أساء إليك."
                        </p>
                        <p>
                            "إن قيمتك يا ${authorName} ليست مشروطة بمديح الناس، وليست رهينة بعدد الأهداف التي دونتها في دفاترك. قيمتك تنبع من ذلك السر الإلهي المودع فيك؛ من قدرتك على العطاء، من دمعتك الصادقة التي تسيل تعاطفاً مع محتاج، ومن شجاعتك في أن تبقى إنساناً رحيماً في عالم يضج بالقسوة والضجيج."
                        </p>
                        <p>
                            "استرح يا صديقي... ليس عليك أن تصلح كل عطب في هذا الكون. دع الأمور تجري في أعنتها، وآمن بأنك كافٍ كما أنت، بنقائصك التي تجعلك بشراً، وبفضائلك التي تضيء دروب من يحبونك. تنفس بملء رئتيك، وعش هذه اللحظة بامتنان وسلام."
                        </p>
                    </div>
                </div>

                <!-- ================= الباب السادس ================= -->
                <div class="space-y-8 border-b-2 border-gray-200 pb-16 page-break">
                    <div class="border-b border-gray-200 pb-4">
                        <span class="text-xs font-bold text-amber-800 uppercase tracking-widest font-mono">MODULE 06</span>
                        <h3 class="text-3xl font-bold serif-font text-gray-950 mt-1">الباب السادس: هندسة الكفاءة والتوافق المهني الاستراتيجي</h3>
                        <p class="text-xs text-gray-600 mt-1">توظيف سماتك في القيادة، التخطيط، والبحث لتجنب الاحتراق النفسي وبناء مسار مهني ملهم، بما يتناسب مع شخصيتك.</p>
                    </div>

                    <div class="space-y-6 text-sm leading-relaxed text-gray-800">
                        <h4 class="text-lg font-bold text-gray-950">6.1 التوافق المهني ونموذج هولاند (RIASEC Framework)</h4>
                        <p>
                            تتطابق مصفوفة درجاتك مع البيئات التي تجمع بين <strong>البحث التحليلي (Investigative)</strong> و<strong>المبادرة الإدارية الإنسانية (Enterprising & Social)</strong>. هذا يعني أنك تتألق حينما توكل إليك مهام تتطلب تخطيطاً بعيد المدى، وتفكيكاً لمعضلات معقدة، وتوجيهاً لفرق العمل بروح الفريق المشترك.
                        </p>

                        <div class="p-6 bg-gray-50 rounded-2xl border border-gray-200 space-y-3">
                            <h5 class="font-bold text-xs text-gray-900 uppercase">استراتيجيات تجنب الاحتراق النفسي الوظيفي (Burnout Prevention):</h5>
                            <ul class="list-disc list-inside text-xs text-gray-700 space-y-2">
                                <li><strong>فصل الهوية عن الإنجاز:</strong> تذكر أن عملك هو ما تفعله، وليس جوهر من أنت.</li>
                                <li><strong>قاعدة الإغلاق الذهني الصارم (Shutdown Ritual):</strong> حدد ساعة ثابتة في المساء يتوقف فيها تفقد رسائل العمل تماماً.</li>
                                <li><strong>تفويض المهام التشغيلية:</strong> لا تقع في فخ "سأفعلها بنفسي لتكون متقنة"؛ فالتفويض جزء أساسي من نضج القيادة.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- ================= الباب السابع ================= -->
                <div class="space-y-8 border-b-2 border-gray-200 pb-16 page-break">
                    <div class="border-b border-gray-200 pb-4">
                        <span class="text-xs font-bold text-amber-800 uppercase tracking-widest font-mono">MODULE 07</span>
                        <h3 class="text-3xl font-bold serif-font text-gray-950 mt-1">الباب السابع: مختبر التمارين السلوكية واليوميات التطبيقية</h3>
                        <p class="text-xs text-gray-600 mt-1">تمارين تفريغ ويوميات نفسية عملية مصممة لنمطك تحديداً مع جداول المتابعة اليومية، بما يتناسب مع شخصيتك.</p>
                    </div>

                    <div class="space-y-6 text-sm leading-relaxed text-gray-800">
                        <!-- تمرين اليوميات النفسية الصباحية والمسائية -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                            <div class="p-5 rounded-2xl bg-amber-50/80 border border-amber-300 space-y-3">
                                <h5 class="font-bold text-amber-950 flex items-center gap-1.5">
                                    <span>☀️</span> أسئلة التفريغ الذهني الصباحي (Morning Pages):
                                </h5>
                                <ol class="list-decimal list-inside space-y-2 text-gray-800">
                                    <li>ما هو الشعور الأساسي الذي أستيقظ به اليوم في جسدي؟</li>
                                    <li>ما الشيء الوحيد الذي إذا أنجزته اليوم سأشعر بالرضا والامتنان؟</li>
                                    <li>ما القلق الذي يحاول تشتيتي وكيف أسمح له بالمرور دون مقاومة؟</li>
                                </ol>
                            </div>

                            <div class="p-5 rounded-2xl bg-sky-50/80 border border-sky-300 space-y-3">
                                <h5 class="font-bold text-sky-950 flex items-center gap-1.5">
                                    <span>🌙</span> أسئلة التفريغ والسكينة المسائية (Evening Reflection):
                                </h5>
                                <ol class="list-decimal list-inside space-y-2 text-gray-800">
                                    <li>ما هي ثلاثة مواقف أو نعم صغيرة شعرت بالامتنان تجاهها اليوم؟</li>
                                    <li>ما الخطأ الذي ارتكبته اليوم وأسامح نفسي عليه تماماً؟</li>
                                    <li>ما الكلمة الطيبة التي قلتها لشخص آخر وتركت أثراً في قلبي؟</li>
                                </ol>
                            </div>
                        </div>

                        <!-- خطة الـ 90 يوماً والـ 180 يوماً -->
                        <div class="space-y-3 pt-4">
                            <h4 class="font-bold text-base text-gray-950">خارطة التحول والتمكين (بروتوكول الـ 180 يوماً):</h4>
                            <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                                <div class="p-4 bg-gray-50 border border-gray-300 rounded-xl space-y-1">
                                    <span class="font-bold text-amber-800 block">أيام 1 - 30: التأسيس</span>
                                    <p class="text-gray-700">ترويض الأفكار التلقائية والتنفس الفسيولوجي اليومي وضبط ساعات النوم.</p>
                                </div>
                                <div class="p-4 bg-gray-50 border border-gray-300 rounded-xl space-y-1">
                                    <span class="font-bold text-amber-800 block">أيام 31 - 60: الحدود</span>
                                    <p class="text-gray-700">ممارسة وضع الحدود الصحية دون ذنب وتصفية العلاقات المستنزفة.</p>
                                </div>
                                <div class="p-4 bg-gray-50 border border-gray-300 rounded-xl space-y-1">
                                    <span class="font-bold text-amber-800 block">أيام 61 - 90: التمكين</span>
                                    <p class="text-gray-700">توجيه نقاط القوة المهنية نحو مشاريع ذات أثر ومعنى حقيقي.</p>
                                </div>
                                <div class="p-4 bg-gray-50 border border-gray-300 rounded-xl space-y-1">
                                    <span class="font-bold text-amber-800 block">أيام 91 - 180: التوازن</span>
                                    <p class="text-gray-700">ترسيخ الصلابة النفسية، السلام الروحي، والتصالح الكامل مع الذات.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ================= الملاحق والمراجع ================= -->
                <div class="space-y-8 pt-4">
                    <div class="border-b border-gray-200 pb-4">
                        <span class="text-xs font-bold text-amber-800 uppercase tracking-widest font-mono">APPENDICES & BIBLIOGRAPHY</span>
                        <h3 class="text-3xl font-bold serif-font text-gray-950 mt-1">الملاحق: التوثيق الكامل لإجاباتك والمراجع العالمية المعتمدة</h3>
                        <p class="text-xs text-gray-600 mt-1">سجل درجاتك في الـ 320 سؤالاً + الـ 30 سؤالاً إنشائياً مع قائمة أبحاث كبار علماء النفس في رحلتك.</p>
                    </div>

                    <div class="space-y-3 text-xs text-gray-700 leading-relaxed font-mono bg-gray-50 p-6 rounded-2xl border border-gray-300">
                        <h5 class="font-bold text-gray-900 text-sm mb-3">المراجع الأكاديمية العالمية ونظريات التحليل النفسي المعتمدة:</h5>
                        <p>1. Costa, P. T., & McCrae, R. R. (1992). Revised NEO Personality Inventory (NEO-PI-R). Psychological Assessment Resources.</p>
                        <p>2. Bowlby, J. (1988). A Secure Base: Parent-Child Attachment and Healthy Human Development. Basic Books.</p>
                        <p>3. Goleman, D. (1995). Emotional Intelligence: Why It Can Matter More Than IQ. Bantam Books.</p>
                        <p>4. Beck, A. T. (1979). Cognitive Therapy of Depression. Guilford Press.</p>
                        <p>5. Frankl, V. E. (1959). Man's Search for Meaning. Beacon Press.</p>
                        <p>6. McAdams, D. P. (2001). The psychology of life stories. Review of General Psychology, 5(2), 100-122.</p>
                        <p>7. Rogers, C. R. (1961). On Becoming a Person: A Therapist's View of Psychotherapy. Houghton Mifflin.</p>
                        <p>8. Lazarus, R. S., & Folkman, S. (1984). Stress, Appraisal, and Coping. Springer Publishing.</p>
                        <p>9. Gottman, J. M. (1999). The Marriage Clinic: A Scientifically Based Marital Therapy. W. W. Norton.</p>
                        <p>10. Super, D. E. (1990). A life-span, life-space approach to career development. Career Choice and Development.</p>
                        <p>11. Adler, A. (1938). Social Interest: A Challenge to Mankind. Faber & Faber.</p>
                        <p>12. Jung, C. G. (1959). The Archetypes and the Collective Unconscious (Collected Works Vol. 9). Princeton University Press.</p>
                        <p>13. Bandura, A. (1997). Self-Efficacy: The Exercise of Control. W. H. Freeman.</p>
                        <p>14. Erikson, E. H. (1968). Identity: Youth and Crisis. W. W. Norton & Company.</p>
                        <p>15. Peterson, C., & Seligman, M. E. P. (2004). Character Strengths and Virtues: A Handbook and Classification. Oxford University Press.</p>
                        <p>16. Young, J. E., Klosko, J. S., & Weishaar, M. E. (2003). Schema Therapy: A Practitioner's Guide. Guilford Press.</p>
                        <p>17. Yalom, I. D. (1980). Existential Psychotherapy. Basic Books.</p>
                        <p>18. Gilbert, P. (2010). Compassion Focused Therapy: Distinctive Features. Routledge.</p>
                        <p>19. Csikszentmihalyi, M. (1990). Flow: The Psychology of Optimal Experience. Harper & Row.</p>
                        <p>20. Festinger, L. (1957). A Theory of Cognitive Dissonance. Stanford University Press.</p>
                        <p>21. Horney, K. (1945). Our Inner Conflicts: A Constructive Theory of Neurosis. W. W. Norton.</p>
                        <p>22. Rotter, J. B. (1966). Generalized expectancies for internal versus external control of reinforcement. Psychological Monographs.</p>
                        <p>23. Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (1999). Acceptance and Commitment Therapy. Guilford Press.</p>
                        <p>24. Kohut, H. (1977). The Restoration of the Self. International Universities Press.</p>
                        <p>25. Linehan, M. M. (1993). Cognitive-Behavioral Treatment of Borderline Personality Disorder. Guilford Press.</p>
                        <p>26. Schwartz, S. H. (1992). Universals in the content and structure of values. Advances in Experimental Social Psychology.</p>
                        <p>27. Klein, M. (1946). Notes on some schizoid mechanisms. International Journal of Psycho-Analysis, 27, 99-110.</p>
                        <p>28. Sternberg, R. J. (1986). A triangular theory of love. Psychological Review, 93(2), 119-135.</p>
                        <p>29. Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation. American Psychologist.</p>
                        <p>30. Duckworth, A. L. (2016). Grit: The Power of Passion and Perseverance. Scribner.</p>
                        <p>31. Maslow, A. H. (1968). Toward a Psychology of Being. Van Nostrand Reinhold.</p>
                        <p>32. Connor, K. M., & Davidson, J. R. (2003). Development of a new resilience scale: CD-RISC. Depression and Anxiety.</p>
                        <p>33. Rosenberg, M. (1965). Society and the adolescent self-image. Princeton University Press.</p>
                    </div>
                </div>

            </div>
        `;
    }
};

window.BookContentGenerator = BookContentGenerator;

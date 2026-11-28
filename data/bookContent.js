// ==========================================
// data/bookContent.js - Personalized Self-Reflection Summary Generator
// Fully Multilingual, Detailed Chapters, 4-Part Full Test Audit
// (136 exploratory Likert items across five core axes)
// ==========================================

const BookContentGenerator = {
    generateFullBookHTML: function(user, archetype, answers, lang, profileResults) {
        if (lang === "en") return this.generateEnglishBookHTML(user, archetype, answers, lang, profileResults);
        const t = window.I18N_DATA[lang] || window.I18N_DATA.ar;
        const authorName = user && user.name ? user.name : (lang === 'ar' ? 'أحمد' : 'User');
        const archType = archetype.typeLabel[lang] || archetype.typeLabel.en || archetype.typeLabel.ar;
        const titleTraitLabels = {extraversion:"حضورك الاجتماعي",agreeableness:"توازنك مع الآخرين",conscientiousness:"طريقتك في الإنجاز",neuroticism:"حساسيتك الانفعالية",openness:"فضولك وانفتاحك"};
        const rankedTraits = Object.entries(profileResults?.domainScores || {}).filter(([,score])=>Number.isFinite(score)).sort((a,b)=>b[1]-a[1]);
        const leadTraitKey = rankedTraits[0]?.[0] || "openness";
        const leadValueKey = profileResults?.valuesProfile?.top?.[0]?.key;
        const titleValueLabels = {self_direction:"الاستقلال",stimulation:"التجديد",hedonism:"الاستمتاع",achievement_values:"الإنجاز",power:"التأثير",security:"الأمان",conformity:"الانسجام",tradition:"التقاليد",benevolence:"الإحسان",universalism:"الشمولية"};
        const leadValueName = titleValueLabels[leadValueKey] || "قيمك الأساسية";
        const personalBookTitle = `ذاتي وأنا: ${titleTraitLabels[leadTraitKey] || "ملامحك"} وبوصلة ${leadValueName}`;
        const bookTitle = personalBookTitle || archetype.title[lang] || archetype.title.en || archetype.title.ar;
        const issueDate = new Intl.DateTimeFormat(lang, {year:"numeric",month:"long",day:"numeric"}).format(new Date());
        const coverReflection = `يمكنك أن تضع ${leadValueName} نصب تأملك، وتختبر بخبرتك ما يلائم ظروفك.`;

        const personalityGuides = {"sociability":["الارتياح لبدء التفاعل والاستمتاع بصحبة الآخرين.","قد يساعدك الميل الاجتماعي على بناء الروابط وطلب المشاركة.","احفظ مساحة للهدوء والخصوصية عندما تحتاج إلى استعادة طاقتك.","في موقف اجتماعي قريب، لاحظ متى ترغب في الاقتراب ومتى يناسبك الانسحاب الهادئ."],"assertiveness":["المبادرة في التعبير عن الرأي وتحمل دور توجيهي.","قد يدعم التعبير الواضح عن الرأي سرعة اتخاذ القرار.","وازن الحزم بإتاحة مساحة للآخرين وتقبل اختلاف الرأي.","جرّب أن تعرض رأيك بجملة واضحة ثم تسأل شخصاً آخر عن وجهة نظره."],"energy":["النشاط والحيوية والاستعداد للانخراط في المهام.","قد يساعدك النشاط على البدء والمشاركة في أكثر من مجال.","تذكر أن الإيقاع المتواصل قد يحتاج إلى فترات راحة مقصودة.","قسّم يوماً مزدحماً إلى فترات عمل قصيرة تتخللها استراحة تختارها."],"compassion":["الانتباه إلى مشاعر الآخرين والاهتمام باحتياجاتهم.","قد تدعم العناية بالآخرين علاقات متفهمة ومساندة.","المساندة لا تعني أن تتحمل كل المسؤوليات وحدك.","قبل تقديم المساعدة، اسأل: ما الذي أستطيع تقديمه دون إهمال احتياجاتي؟"],"respect":["التعامل بلباقة واحترام كرامة الآخرين.","قد يساعد الاحترام المتبادل على بناء حوار آمن وتعاون مستمر.","لا يتطلب الاحترام إخفاء رأيك أو قبول ما يتجاوز حدودك.","تدرّب على صياغة اختلافك باحترام وبعبارة مباشرة."],"trust":["الاستعداد لمنح الآخرين قدراً من الثقة.","قد يسهّل الانفتاح المناسب بناء تعاون وعلاقات متبادلة.","من الحكمة أن تتدرج الثقة وفق السلوك والسياق، لا أن تكون مطلقة أو معدومة.","دوّن ما السلوك الذي يجعلك تثق بشخص في موقف محدد."],"organization":["ترتيب المهام والأغراض وتحديد الخطوات.","قد يساعد التنظيم على وضوح الأولويات وتقليل النسيان.","اترك مساحة للتغيير عندما تتبدل الظروف أو تظهر معلومات جديدة.","اختر مهمة واحدة لهذا الأسبوع وحدد لها وقتاً وخطوة بداية واضحة."],"productiveness":["التركيز على إنجاز المهمات ومواصلة العمل نحوها.","قد يدعم التركيز تقسيم الهدف إلى خطوات قابلة للإنجاز.","قد يحجب ضغط الإنتاجية الحاجة إلى الراحة أو إعادة ترتيب الأولويات.","اكتب ما الذي يكفي لإنجاز المهمة اليوم، بدلاً من محاولة إنهاء كل شيء."],"responsibility":["الوفاء بالالتزامات وتحمل نتائج القرارات.","قد يساعد الالتزام على بناء الثقة والاعتمادية المتبادلة.","لا يعني تحمل المسؤولية أن تتحمل ما يقع ضمن مسؤولية الآخرين.","عند التزام جديد، حدد ما تستطيع القيام به وما يحتاج إلى تفاوض أو دعم."],"anxiety":["الانتباه إلى احتمالات الخطر أو الأمور التي قد تسوء.","قد يدفع الانتباه المبكر إلى الاستعداد وطلب معلومات مفيدة.","إذا استمر القلق، فقد يستهلك الوقت والطاقة حتى مع محدودية التحكم بالموقف.","قسّم ما يقلقك إلى: ما أتحكم به، ما يمكنني الاستفسار عنه، وما أتركه الآن."],"depression":["تكرار مشاعر الحزن أو انخفاض المزاج في بعض الظروف.","ملاحظة الحزن قد تساعدك على التعرف إلى احتياجك للراحة أو المساندة.","هذه الإجابات لا تشخّص الاكتئاب ولا تقيس شدته؛ اطلب دعماً مهنياً إذا استمر الضيق.","دوّن ما يخفف العبء قليلاً، ومن يمكن أن تتحدث معه إن رغبت."],"volatility":["سرعة تغير الانفعال أو شدة التأثر في بعض المواقف.","الانتباه للتغير الانفعالي قد يساعد على ملاحظة احتياجاتك ومثيراتك.","التغير السريع قد يجعل الرد الفوري أصعب في بعض الظروف.","عندما تلاحظ انفعالاً قوياً، خذ وقفة قصيرة قبل اختيار ردك."],"curiosity":["الرغبة في التعلم وطرح الأسئلة واكتشاف الأفكار.","قد يساعد الفضول على التعلم واستكشاف وجهات نظر جديدة.","تعدد الاهتمامات قد يشتت التركيز إذا لم تحدد ما تريد متابعته الآن.","اختر سؤالاً واحداً يهمك وابحث عن إجابة موثوقة له هذا الأسبوع."],"aesthetics":["الانتباه للجمال والفن والتفاصيل الحسية في البيئة.","قد يضيف تقدير الجمال معنى ومتعة إلى الخبرات اليومية.","تختلف الأذواق؛ لا يلزم أن تتحول التجربة الجمالية إلى معيار للحكم على الآخرين.","خصص وقتاً قصيراً لنشاط فني أو طبيعي تستمتع به."],"imagination":["تصور الاحتمالات وتوليد الأفكار والصور الذهنية.","قد يساعد الخيال على توليد بدائل وحلول مبتكرة.","قد تحتاج الفكرة إلى خطوة عملية صغيرة لاختبارها في الواقع.","اكتب فكرة واحدة ثم حدد تجربة آمنة وبسيطة لاختبارها."]};
        const personalityFacetKeys = ["sociability","assertiveness","energy","compassion","respect","trust","organization","productiveness","responsibility","anxiety","depression","volatility","curiosity","aesthetics","imagination"];
        const personalityFacetsHTML = personalityFacetKeys.map(key=>{
            const score=profileResults?.facetScores?.[key];
            const [definition,resource,balance,practice]=personalityGuides[key];
            const label=window.FACET_NAMES[key]?.ar || key;
            const width=Number.isFinite(score)?Math.max(0,Math.min(100,((score-1)/4)*100)):0;
            return `<article class="p-4 rounded-xl bg-white border border-gray-300 space-y-2">
                <div class="flex justify-between gap-2"><strong>${label}</strong><strong>${Number.isFinite(score)?score.toFixed(2)+"/5":"—"}</strong></div>
                <div class="h-2 rounded bg-gray-100"><div role="img" aria-label="مؤشر إجابة ${label}" style="width:${width}%;height:100%;background:#9a742f;border-radius:999px"></div></div>
                <p class="text-xs"><strong>ما يتناوله البعد:</strong> ${definition}</p>
                <p class="text-xs"><strong>قد يكون مورداً عندما:</strong> ${resource}</p>
                <p class="text-xs"><strong>سؤال للتوازن:</strong> ${balance}</p>
                <p class="text-xs"><strong>تجربة صغيرة:</strong> ${practice}</p>
            </article>`;
        }).join("");
        const personalityDomainsHTML = Object.entries(profileResults?.domainScores || {}).map(([key,score])=>{
            const label=window.AXIS_NAMES[key]?.ar || key;
            const width=Number.isFinite(score)?Math.max(0,Math.min(100,((score-1)/4)*100)):0;
            return `<div class="p-3 rounded-lg bg-gray-50 border"><div class="flex justify-between text-sm"><span>${label}</span><strong>${Number.isFinite(score)?score.toFixed(2)+"/5":"—"}</strong></div><div class="mt-2 h-2 bg-gray-200 rounded"><div style="width:${width}%;height:100%;background:#9a742f;border-radius:999px"></div></div></div>`;
        }).join("");
        const personalityChapter = profileResults ? `
            <section id="chapter-1" class="p-6 sm:p-8 rounded-2xl border border-gray-300 space-y-5 page-break">
                <h2 class="text-2xl font-bold">الفصل الأول: بصمة شخصيتك كما تصفها إجاباتك</h2><p class="text-xs italic text-amber-900">عبارة للتأمل (صياغة أصلية): السمات وصف لتفضيلاتك كما تظهر الآن، وليست حدوداً لما تستطيع أن تتعلمه.</p>
                <p class="text-sm leading-relaxed">هذا مقياس أصلي استكشافي من 60 عبارة مستوحى من مجالات العوامل الخمسة، وليس BFI-2 الرسمي أو نسخة عربية مقننة. كل درجة متوسط إجابات ذاتية (1–5)، ولا تقارن بمعايير سكانية. توضح الأشرطة الإجابات بصرياً فقط؛ لا تمثل نسبة مئوية للصفة أو حكماً على جودتها.</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${personalityDomainsHTML}</div>
                <h3 class="text-lg font-bold">الأبعاد الفرعية الخمسة عشر</h3>
                <p class="text-xs text-gray-600">كل بطاقة تصف مجالاً واحداً وتقترح سؤالاً أو تجربة. موارد التوازن والتحديات المحتملة ليست نتائج تشخيصية، وقد يتغير ظهورها باختلاف الموقف.</p>
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">${personalityFacetsHTML}</div>
                <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-3">
                    <h3 class="font-bold">كيف قد يتغير ظهور السمة بين العمل والمنزل؟</h3>
                    <p class="text-sm">لا تستنتج إجابات هذا المحور وحدها كيف تتصرف في بيئتين مختلفتين. اكتب مثالاً من واقعك لكل منهما:</p>
                    <div class="grid sm:grid-cols-2 gap-3"><div><strong class="text-xs">في العمل أو الدراسة</strong><p class="min-h-16 p-2 border border-dashed rounded" contenteditable="true">&nbsp;</p></div><div><strong class="text-xs">في المنزل أو مع المقربين</strong><p class="min-h-16 p-2 border border-dashed rounded" contenteditable="true">&nbsp;</p></div></div>
                </div>
                <p class="text-xs text-gray-600 border-t pt-3">الإطار النظري: Soto &amp; John (2017), BFI-2. هذه البنود مستقلة الصياغة؛ لا تُنسب إليها خصائص الثبات أو الصدق المنشورة للمقياس الأصلي.</p>
            </section>` : "";
        const snapshotValueName = leadValueName;
        const snapshotDomains = personalityDomainsHTML;
        const eiTopFacet = Object.entries(emotionalScores || {}).filter(([,score])=>Number.isFinite(score)).sort((a,b)=>b[1]-a[1])[0];
        const copingSnapshot = Object.entries(profileResults?.facetScores || {}).filter(([key,score])=>["active_coping","planning","instrumental_support","emotional_support","venting","denial","behavioral_disengagement","self_distraction","substitute_escape","spiritual_coping","positive_reframing","humor","acceptance","self_blame"].includes(key)&&Number.isFinite(score)).sort((a,b)=>b[1]-a[1]).slice(0,2);
        const snapshotChapter = profileResults ? `
            <section id="persona-snapshot" class="p-6 sm:p-8 rounded-2xl border-2 border-amber-300 bg-[#fffdf8] space-y-4 page-break">
                <h2 class="text-2xl font-bold">ملخصك التنفيذي: خمس نوافذ للاستكشاف</h2>
                <p class="text-sm">لا تجمع هذه المحاور في درجة واحدة؛ فهي تقيس موضوعات وصيغ إجابة مختلفة. هذا الملخص يعرض أبرز ما أبلغت عنه، لا حكماً على هويتك.</p>
                <div class="p-4 rounded-xl border bg-white"><h3 class="font-bold">1. الشخصية — متوسطات المجالات الخمسة</h3><div class="grid sm:grid-cols-2 gap-2 mt-2">${snapshotDomains}</div></div>
                <div class="grid md:grid-cols-2 gap-3">
                    <div class="p-4 rounded-xl border bg-white"><h3 class="font-bold">2. الاستكشاف العاطفي</h3><p class="text-sm mt-2">${eiTopFacet ? `أعلى متوسط بين أبعاده: ${window.FACET_NAMES[eiTopFacet[0]]?.ar || eiTopFacet[0]} (${eiTopFacet[1].toFixed(2)}/5).` : "لا تتوفر إجابات كافية."}</p></div>
                    <div class="p-4 rounded-xl border bg-white"><h3 class="font-bold">3. القرب في العلاقات</h3><p class="text-sm mt-2">قلق التعلق: ${Number.isFinite(attachmentProfile?.anxiety)?attachmentProfile.anxiety.toFixed(2)+"/5":"—"} · تجنب القرب: ${Number.isFinite(attachmentProfile?.avoidance)?attachmentProfile.avoidance.toFixed(2)+"/5":"—"}</p></div>
                    <div class="p-4 rounded-xl border bg-white"><h3 class="font-bold">4. استراتيجيات المواجهة</h3><p class="text-sm mt-2">${copingSnapshot.map(([key,score])=>`${window.FACET_NAMES[key]?.ar || key} (${score.toFixed(2)}/5)`).join(" · ") || "لا تتوفر إجابات كافية."}</p><p class="text-xs mt-1">الأكثر تكراراً في إجاباتك لا يعني بالضرورة الأكثر فاعلية.</p></div>
                    <div class="p-4 rounded-xl border bg-white"><h3 class="font-bold">5. القيم</h3><p class="text-sm mt-2">القيمة الأعلى ترتيباً في هذا التقرير: ${snapshotValueName}. راجع صفحة القيم للتفاصيل والتعادلات.</p></div>
                </div>
                <p class="text-xs text-gray-600">كل مؤشر مرتبط ببنوده وسلمه الخاص؛ لا تقارن الدرجة بين المحاور ولا تفسرها وفق معايير سريرية.</p>
            </section>` : "";
        const guideChapter = `
            <section id="intro-guide" class="p-6 rounded-2xl border border-sky-200 bg-sky-50 space-y-3 page-break">
                <h2 class="text-xl font-bold">دليل استخدام هذا الكتاب</h2>
                <p class="text-sm">اقرأ كل نتيجة بوصفها انعكاساً لإجاباتك في هذه اللحظة. اسأل نفسك: هل تصف تجربتي؟ في أي سياق؟ وما الذي أريد اختباره؟ يمكنك تجاهل أي تمرين لا يناسبك.</p>
                <p class="text-sm"><strong>حدود الاستخدام:</strong> صُمم للاستكشاف والتثقيف الذاتي، ولا يشخّص اضطرابات ولا يحدد ملاءمة مهنية أو علاجاً. البنود صيغت للمنصة ومستوحاة من أطر نظرية؛ لم تُقنن أو تُتحقق صلاحيتها على عينة، ولذلك لا تُنقل خصائص المقاييس الأصلية إليها.</p>
                <p class="text-sm">هذا المحتوى مولد آلياً من إجاباتك، وليس تقريراً كتبه أخصائي أو بديلاً عن تقييم مهني. عند استمرار الضيق أو الحاجة إلى رعاية، تواصل مع مختص نفسي مرخص في منطقتك؛ وفي الخطر المباشر تواصل مع خدمات الطوارئ المحلية.</p>
            </section>`;
        const integrationFacetKeys = ["sociability","assertiveness","energy","compassion","respect","trust","organization","productiveness","responsibility","anxiety","depression","volatility","curiosity","aesthetics","imagination"];
        const sortedPersonalityFacets = integrationFacetKeys.map(key=>({key,score:profileResults?.facetScores?.[key]})).filter(row=>Number.isFinite(row.score)).sort((a,b)=>b.score-a.score);
        const topReportedFacet = sortedPersonalityFacets[0];
        const growthFacet = sortedPersonalityFacets[sortedPersonalityFacets.length-1];
        const topValuesKeys = profileResults?.valuesProfile?.top || [];
        const topValueLabel = topValuesKeys[0] ? (window.FACET_NAMES[topValuesKeys[0].key]?.ar || "قيمة بارزة") : "قيمة تختارها";
        const integrationInsights = [];
        if (profileResults?.facetScores?.positive_reframing >= 4 && profileResults?.facetScores?.self_blame >= 4) integrationInsights.push("تجاورت إجابتان مرتفعتان نسبياً في إعادة التقييم الإيجابي واللوم الذاتي. قد تحاول إيجاد منظور مساعد بينما يستمر النقد؛ تحقق هل حدث ذلك في الموقف نفسه، ولا تجعل البحث عن معنى شرطاً لإعطاء نفسك حق الشعور.");
        if (profileResults?.facetScores?.emotional_support >= 4 && attachmentProfile?.avoidance >= 4) integrationInsights.push("تجاور في إجاباتك بين طلب الدعم وعدم الارتياح للقرب. قد يرتبط كل منهما بعلاقات أو ظروف مختلفة؛ لا يثبت تناقضاً. جرّب طلب دعم محدد من شخص تثق به ولاحظ ما يناسبك.");
        if (Number.isFinite(profileResults?.facetScores?.active_coping) && profileResults.facetScores.active_coping >= 3.5 && Number.isFinite(profileResults?.facetScores?.acceptance) && profileResults.facetScores.acceptance >= 3.5) integrationInsights.push("أشرت إلى استخدام المبادرة والقبول معاً. قد يكون ذلك مورداً حين تميّز بين ما يمكن تغييره وما يحتاج إلى التعايش؛ هذه الدرجات لا تقيس وحدها مرونتك في تبديل الاستراتيجيات.");
        if (topValuesKeys.some(row=>row.key==="self_direction") && profileResults?.facetScores?.active_coping >= 3.5) integrationInsights.push("اجتماع أولوية الاستقلال مع إجابة متكررة عن المبادرة قد يجعل مساحة القرار مهمة لك. اختبر ذلك في بيئة واقعية ولاحظ هل تساعدك الاستقلالية فعلاً على التقدم.");
        const insightCards = integrationInsights.length ? integrationInsights.map((text,index)=>`<article class="p-4 rounded-xl border bg-sky-50"><strong>تقاطع استكشافي ${index+1}</strong><p class="text-sm mt-2">${text}</p></article>`).join("") : '<p class="text-sm">لا يظهر تقاطع مختار وفق قواعد العرض الحالية. هذا لا يعني غياب العلاقات بين خبراتك؛ استخدم الأسئلة في صفحات المحاور.</p>';
        const integrationChapter = profileResults ? `
            <section id="chapter-6" class="space-y-5 p-6 sm:p-8 border border-gray-300 rounded-2xl page-break">
                <h2 class="text-2xl font-bold">الفصل السادس: ربط الملامح بخطة نمو تختارها</h2>
                <p class="text-sm">هذه خريطة أسئلة من تزامن إجابات ذاتية، وليست تحليلاً نفسياً سريرياً أو ارتباطاً إحصائياً. لا تقارن المقاييس المختلفة مباشرة، واعتبر كل تقاطع فرضية تفحصها في تجربتك.</p>
                <p class="text-sm italic text-amber-900">${quoteLine}</p>
                <div class="grid md:grid-cols-2 gap-3">
                    <article class="p-4 rounded-xl bg-emerald-50 border"><h3 class="font-bold">موارد أبلغت عنها</h3><p class="text-sm mt-2">${topReportedFacet ? `أعلى متوسط بين أبعاد الشخصية هنا: ${window.FACET_NAMES[topReportedFacet.key]?.ar} (${topReportedFacet.score.toFixed(2)}/5). اسأل نفسك أين يساعدك هذا الميل.` : "أكمل بنود الشخصية لعرض المتوسطات."}</p></article>
                    <article class="p-4 rounded-xl bg-amber-50 border"><h3 class="font-bold">مساحة تختار استكشافها</h3><p class="text-sm mt-2">${growthFacet ? `كان متوسط ${window.FACET_NAMES[growthFacet.key]?.ar} الأقل ضمن أبعاد الشخصية في إجاباتك (${growthFacet.score.toFixed(2)}/5). انخفاضه لا يثبت نقصاً؛ اختره فقط إذا كان مهماً لك.` : "لا تتوفر بيانات كافية."}</p></article>
                    <article class="p-4 rounded-xl bg-sky-50 border"><h3 class="font-bold">بيئة تستحق التجربة</h3><p class="text-sm mt-2">${topValueLabel} ضمن القيم الأعلى ترتيباً. جرّب اختيار مهمة أو نشاط يسمح بالتعبير عن هذه القيمة، ثم قيّم أثره عليك.</p></article>
                    <article class="p-4 rounded-xl bg-violet-50 border"><h3 class="font-bold">مواقف تستحق عناية</h3><p class="text-sm mt-2">${Number.isFinite(attachmentProfile?.anxiety)&&attachmentProfile.anxiety>=4 ? "كانت إجابات قلق التعلق أعلى نسبياً؛ إذا لاحظت أن القلق يضغط على علاقة مهمة، جرّب التواصل الواضح أو اطلب مساندة مناسبة." : "لاحظ ظروف الضغط التي تجعل بعض الاستجابات أصعب، ودوّن ما يساعدك على طلب الراحة أو المساندة."}</p></article>
                </div>
                <h3 class="text-lg font-bold">خطة 90 يوماً — مسودة قابلة للتعديل</h3>
                <p class="text-xs text-gray-600">اختر أهدافاً واقعية تناسبك. الاقتراحات التالية ليست وصفة علاجية، ويمكنك تغييرها أو تركها.</p>
                <div class="grid md:grid-cols-3 gap-3">
                    <article class="p-4 border rounded-xl space-y-2"><h4 class="font-bold">الأيام 1–30 · ملاحظة</h4><p class="text-sm">سجّل ${eiTopFacet ? window.FACET_NAMES[eiTopFacet[0]]?.ar : "شعوراً أو حاجة"} في ثلاث مواقف أسبوعياً، مع ملاحظة ما الذي ساعدك.</p><p class="text-xs">قياسي الشخصي: <span contenteditable="true" class="border-b border-dashed" data-workbook-field="goal-metric-1">عدد المواقف التي دوّنتها</span></p><p class="text-xs">ملاحظاتي: <span contenteditable="true" class="border-b border-dashed" data-workbook-field="goal-note-1">&nbsp;</span></p></article>
                    <article class="p-4 border rounded-xl space-y-2"><h4 class="font-bold">الأيام 31–60 · تجربة</h4><p class="text-sm">اختر استراتيجية مواجهة أبلغت عن استخدامها، وجرّبها مرة أسبوعياً في موقف مناسب، ثم سجل أثرها كما عشته.</p><p class="text-xs">الاستراتيجية/القياس: <span contenteditable="true" class="border-b border-dashed" data-workbook-field="goal-metric-2">اكتب الاستراتيجية ومؤشر الأثر</span></p><p class="text-xs">ملاحظاتي: <span contenteditable="true" class="border-b border-dashed" data-workbook-field="goal-note-2">&nbsp;</span></p></article>
                    <article class="p-4 border rounded-xl space-y-2"><h4 class="font-bold">الأيام 61–90 · تثبيت أو تعديل</h4><p class="text-sm">خصص نشاطاً أسبوعياً يعبّر عن ${topValueLabel}، ثم قرر إن كنت ترغب في الاستمرار أو التعديل.</p><p class="text-xs">النشاط/القياس: <span contenteditable="true" class="border-b border-dashed" data-workbook-field="goal-metric-3">نشاط واحد أسبوعياً</span></p><p class="text-xs">ملاحظاتي: <span contenteditable="true" class="border-b border-dashed" data-workbook-field="goal-note-3">&nbsp;</span></p></article>
                </div>
                <p class="text-xs text-gray-600">راجع الخطة كل أسبوعين. إذا زاد الضغط أو لم تناسبك إحدى التجارب، أوقفها واختر بديلاً داعماً أو استشر مختصاً.</p>
            </section>` : "";
        const glossaryAndSupport = `
            <section id="appendix" class="p-6 sm:p-8 border border-gray-300 rounded-2xl space-y-5 page-break">
                <h2 class="text-2xl font-bold">الملاحق: مصطلحات ومراجع وحدود القراءة</h2>
                <div class="grid md:grid-cols-2 gap-3 text-sm">
                    <p><strong>السمة:</strong> نمط وصفي عام قد يظهر بدرجات مختلفة عبر المواقف، وليس هوية ثابتة.</p>
                    <p><strong>البعد الفرعي:</strong> جانب أكثر تحديداً ضمن مجال أوسع مثل التنظيم ضمن الضمير.</p>
                    <p><strong>القيم:</strong> أولويات يراها الشخص مهمة، وقد تتبدل أهميتها حسب السياق.</p>
                    <p><strong>استراتيجية المواجهة:</strong> طريقة يحاول بها الشخص التعامل مع ضغط أو مطلب؛ ملاءمتها مرتبطة بالسياق.</p>
                    <p><strong>قلق التعلق/تجنب القرب:</strong> بُعدان وصفيان لإجابات عن علاقات قريبة، لا تصنيف سريري.</p>
                    <p><strong>معايير سكانية:</strong> نتائج عينة مرجعية مقارنة بها درجات اختبار مقنن؛ لا تستخدم هذه المنصة مثل تلك المعايير.</p>
                </div>
                <div class="p-4 rounded-xl bg-sky-50 border border-sky-200 space-y-2">
                    <h3 class="font-bold">الدعم المهني</h3>
                    <p class="text-sm">لا يوفر هذا الملخص خدمة علاجية أو دليلاً محلياً موثقاً لمقدمي الرعاية. إذا رغبت بدعم متخصص، ابحث عن أخصائي نفسي مرخص في منطقتك أو تواصل مع جهة صحية موثوقة. عند الخطر المباشر، اتصل بخدمات الطوارئ المحلية أو بشخص موثوق.</p>
                </div>
                <div class="space-y-2 text-xs text-gray-700 leading-relaxed border-t pt-4">
                    <h3 class="font-bold text-sm">المراجع العلمية للأطر النظرية</h3>
                    <p>Soto, C. J., &amp; John, O. P. (2017). The next Big Five Inventory (BFI-2). <em>Journal of Personality and Social Psychology, 113</em>(1), 117–143. <a href="https://doi.org/10.1037/pspp0000096">doi:10.1037/pspp0000096</a>.</p>
                    <p>Wong, C. S., &amp; Law, K. S. (2002). The effects of leader and follower emotional intelligence on performance and attitude. <em>The Leadership Quarterly, 13</em>(3), 243–274. <a href="https://doi.org/10.1016/S1048-9843(02)00099-1">doi:10.1016/S1048-9843(02)00099-1</a>.</p>
                    <p>Wei, M., Russell, D. W., Mallinckrodt, B., &amp; Vogel, D. L. (2007). The Experiences in Close Relationships Scale (ECR)-short form: Reliability, validity, and factor structure. <em>Journal of Personality Assessment, 88</em>(2), 187–204. <a href="https://doi.org/10.1080/00223890701268041">doi:10.1080/00223890701268041</a>.</p>
                    <p>Carver, C. S. (1997). You want to measure coping but your protocol's too long: Consider the Brief COPE. <em>International Journal of Behavioral Medicine, 4</em>(1), 92–100. <a href="https://doi.org/10.1207/s15327558ijbm0401_6">doi:10.1207/s15327558ijbm0401_6</a>.</p>
                    <p>Schwartz, S. H. (2012). An Overview of the Schwartz Theory of Basic Values. <em>Online Readings in Psychology and Culture, 2</em>(1). <a href="https://doi.org/10.9707/2307-0919.1116">doi:10.9707/2307-0919.1116</a>.</p>
                    <p>Bonanno, G. A., &amp; Burton, C. L. (2013). Regulatory flexibility: An individual differences perspective on coping and emotion regulation. <em>Perspectives on Psychological Science, 8</em>(6), 591–612. <a href="https://doi.org/10.1177/1745691613504116">doi:10.1177/1745691613504116</a>.</p>
                    <p>Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. <em>American Psychologist, 54</em>(7), 493–503. <a href="https://doi.org/10.1037/0003-066X.54.7.493">doi:10.1037/0003-066X.54.7.493</a>.</p>
                </div>
            </section>`;
        const journalPages = [
            ["مراجعة أسبوعي","ما الذي شغل انتباهي هذا الأسبوع؟ ما الذي ساعدني؟"],
            ["قيمي في الممارسة",`كيف عبّرت عن ${topValueLabel} بخطوة واقعية هذا الأسبوع؟`],
            ["بين العمل والمنزل","ما الذي أحتاج إلى تعديله بحسب البيئة أو العلاقة؟"],
            ["علاقاتي واحتياجاتي","ما الحاجة التي تمكنت من التعبير عنها بوضوح؟"],
            ["مراجعة خطتي","ما الهدف الذي أريد الاستمرار فيه أو تعديله خلال الأسبوع القادم؟"]
        ];
        const journalPagesHTML = journalPages.map(([title,prompt],index)=>`
            <section id="journal-page-${index+1}" class="p-7 sm:p-10 border border-gray-300 rounded-2xl page-break space-y-4">
                <p class="text-xs tracking-wide text-amber-800">مساحة كتابة اختيارية · ${index+1} من ${journalPages.length}</p>
                <h2 class="text-2xl font-bold">${title}</h2>
                <p class="text-sm">${prompt}</p>
                <p class="text-xs text-gray-500">اكتب ما ترغب بمراجعته لاحقاً. يمكنك ترك الصفحة فارغة أو حذف ما دونته من التخزين المحلي.</p>
                <div class="min-h-[60vh] p-4 rounded-xl border border-dashed border-gray-400 bg-[#fffefa]" contenteditable="true" data-workbook-field="journal-${index+1}">&nbsp;</div>
            </section>`).join("");
        const quoteLine = `عبارة للتأمل، صيغت لهذا الملخص وليست اقتباساً منسوباً إلى مؤلف: «${coverReflection}».`;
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
        const attachmentPlotX = Number.isFinite(attachmentProfile?.avoidance) ? 50+((attachmentProfile.avoidance-1)/4)*200 : 150;
        const attachmentPlotY = Number.isFinite(attachmentProfile?.anxiety) ? 215-((attachmentProfile.anxiety-1)/4)*180 : 125;
        const attachmentChart = `<svg viewBox="0 0 300 260" role="img" aria-label="موضع وصفي لإجابتي قلق التعلق وتجنب القرب" class="w-full max-w-md mx-auto">
            <rect x="50" y="35" width="200" height="180" fill="#fff" stroke="#d1d5db"/>
            <line x1="150" y1="35" x2="150" y2="215" stroke="#d1d5db" stroke-dasharray="4 4"/>
            <line x1="50" y1="125" x2="250" y2="125" stroke="#d1d5db" stroke-dasharray="4 4"/>
            <circle cx="${attachmentPlotX}" cy="${attachmentPlotY}" r="7" fill="#9a742f" stroke="#fff" stroke-width="2"/>
            <text x="150" y="18" text-anchor="middle" font-size="10">قلق أعلى</text><text x="150" y="236" text-anchor="middle" font-size="10">قلق أقل</text>
            <text x="48" y="250" text-anchor="start" font-size="10">تجنب أقل</text><text x="252" y="250" text-anchor="end" font-size="10">تجنب أعلى</text>
        </svg>`;
        const attachmentCommunication = {
            secure:"«أريد أن أفهم وجهة نظرك، ويمكننا البحث عن طريقة تناسب احتياجاتنا معاً.»",
            anxious:"«عندما يتأخر التواصل، ألاحظ قلقي. هل يمكن أن نتفق على طريقة أو وقت تواصل يناسبنا؟»",
            dismissive:"«أحتاج بعض الوقت لترتيب أفكاري، وسأعود إلى الحديث في وقت نتفق عليه.»",
            fearful:"«أرغب في القرب، وأحتاج أن نتقدم في هذا الحديث بالتدريج وبما يشعرنا بالارتياح.»"
        }[attachmentProfile?.style] || "«أشعر بـ… عندما يحدث… وأحتاج إلى… هل يمكن أن نتحدث عن ذلك؟»";
        const attachmentChapter = attachmentProfile ? `
            <section id="chapter-3" class="space-y-5 p-7 border border-gray-300 rounded-2xl page-break">
                <h2 class="text-2xl font-bold">الفصل الثالث: خريطة القرب في علاقاتك</h2><p class="text-xs italic text-amber-900">عبارة للتأمل (صياغة أصلية): القرب والحدود يمكن أن يتعايشا في علاقة تحترم الطرفين.</p>
                <p class="text-sm leading-relaxed">هذا تلخيص استكشافي مستوحى من بُعدي القلق والتجنب في بحوث العلاقات القريبة. العبارات هنا صياغة مستقلة من 12 بنداً بمقياس خماسي؛ ليست ECR-S أو ECR-R-12 الرسمية ولا ترجمة عربية متحققة. تتعلق الدرجات بما أبلغت عنه إجاباتك، وقد تختلف بين علاقة وأخرى ومع الوقت.</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="p-4 bg-gray-50 border rounded-xl"><strong>قلق التعلق:</strong> ${Number.isFinite(attachmentProfile.anxiety) ? attachmentProfile.anxiety.toFixed(2)+"/5" : "—"}</div>
                    <div class="p-4 bg-gray-50 border rounded-xl"><strong>تجنب القرب العاطفي:</strong> ${Number.isFinite(attachmentProfile.avoidance) ? attachmentProfile.avoidance.toFixed(2)+"/5" : "—"}</div>
                </div>
                <div class="p-4 bg-gray-50 border rounded-xl space-y-2">${attachmentChart}<p class="text-xs text-gray-600">يعرض الشكل درجتين مستمرتين. نقطة المنتصف في هذا النموذج ليست معياراً منشوراً، وتصنيف الربع الوصفي لا يثبت نمطاً ثابتاً.</p></div>
                <div class="p-5 bg-amber-50 border border-amber-200 rounded-2xl">
                    <h3 class="font-bold text-lg">${attachmentContent.title}</h3>
                    <p class="text-sm leading-relaxed mt-3"><strong>ما قد يساعدك:</strong> ${attachmentContent.strength}</p>
                    <p class="text-sm leading-relaxed mt-3"><strong>للتأمل:</strong> ${attachmentContent.reflection}</p>
                    <p class="text-sm leading-relaxed mt-3"><strong>خطوة عملية:</strong> ${attachmentContent.practice}</p>
                </div>
                <p class="text-xs text-gray-600">الربع المستخدم هنا وصفي: 3/5 هو نقطة المنتصف في هذا النموذج؛ لا يمثل معياراً منشوراً أو تشخيصاً. ${attachmentProfile.nearCutoff ? " إحدى درجتيك قريبة من نقطة المنتصف، لذا قد يتغير اسم الربع بفارق بسيط في الإجابات." : ""} يظل عرض القلق والتجنب كدرجتين مستمرتين أدق من التعامل مع اسم واحد كهوية ثابتة.</p>
                <div class="p-4 rounded-xl bg-sky-50 border space-y-2">
                    <h3 class="font-bold">جملة تواصل قابلة للتعديل</h3>
                    <p class="text-sm">${attachmentCommunication}</p>
                    <p class="text-xs text-gray-600">هذه صيغة للتدريب على الوضوح، لا نصيحة علاجية. قد تختلف احتياجاتك في العلاقات العاطفية والصداقات والعمل؛ اكتب مثالاً واحداً لكل سياق قبل تعميم أي استنتاج.</p>
                    <div class="grid sm:grid-cols-3 gap-2"><p class="p-2 border border-dashed rounded text-xs" contenteditable="true">&nbsp;في علاقة قريبة…</p><p class="p-2 border border-dashed rounded text-xs" contenteditable="true">&nbsp;مع صديق…</p><p class="p-2 border border-dashed rounded text-xs" contenteditable="true">&nbsp;في العمل…</p></div>
                </div>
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
            <section id="chapter-4" class="space-y-5 p-7 border border-gray-300 rounded-2xl page-break">
                <h2 class="text-2xl font-bold">الفصل الرابع: خياراتك للمواجهة والتوازن</h2><p class="text-xs italic text-amber-900">عبارة للتأمل (صياغة أصلية): اختيار الأداة بحسب الموقف قد يكون أنفع من تكرار استجابة واحدة.</p>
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
        const valueKeys = ["self_direction","stimulation","hedonism","achievement_values","power","security","conformity","tradition","benevolence","universalism"];
        const valueGuides = {"self_direction":{"motive":"الاستقلال في التفكير والاختيار","setting":"مساحة لاتخاذ القرار وابتكار أساليب العمل","prompt":"أين تحتاج مساحة قرار أكبر، وأين يفيدك التنسيق مع الآخرين؟"},"stimulation":{"motive":"التجديد والتحدي","setting":"تنوع المهام وفرص التجربة المحسوبة","prompt":"كيف توازن بين التجديد وما يحتاجه هدفك من استمرارية؟"},"hedonism":{"motive":"الاستمتاع والراحة وجودة الحياة","setting":"إيقاع عمل يحترم الراحة ويتيح لحظات إنجاز ممتعة","prompt":"ما متعة صغيرة يمكنك الحفاظ عليها دون أن تزاحم التزاماتك المهمة؟"},"achievement_values":{"motive":"الكفاءة وتحقيق أهداف ذات معنى","setting":"أهداف واضحة وتغذية راجعة وفرص لتطوير المهارات","prompt":"كيف تعرّف النجاح بمعاييرك، لا بالتقدير الخارجي وحده؟"},"power":{"motive":"التأثير والمكانة والقدرة على توجيه الموارد","setting":"مسؤولية واضحة وصوت في القرارات وحساب مسؤول للأثر","prompt":"كيف تستخدم نفوذك أو مواردك بطريقة تتفق مع قيمك وعلاقاتك؟"},"security":{"motive":"الاستقرار والحماية وتقليل المخاطر","setting":"وضوح التوقعات واستقرار مناسب وخطة للتعامل مع المخاطر","prompt":"ما مقدار الأمان الذي تحتاجه لتجربة خطوة جديدة محسوبة؟"},"conformity":{"motive":"الانسجام واحترام القواعد المتفق عليها","setting":"توقعات وإجراءات واضحة وعلاقات تعاونية","prompt":"متى تخدمك القاعدة، ومتى تحتاج إلى طرح سؤال أو اقتراح تعديل؟"},"tradition":{"motive":"صلة بالعادات أو المعتقدات والممارسات الموروثة","setting":"احترام السياق الثقافي وإتاحة مساحة لممارسة ما يحمل معنى لك","prompt":"ما الذي تريد الحفاظ عليه من إرثك، وما الذي ترغب في اختياره بوعي؟"},"benevolence":{"motive":"رعاية الأشخاص القريبين ودعم رفاههم","setting":"عمل تعاوني يتيح المساندة مع حدود ومسؤوليات واضحة","prompt":"كيف تساند المقربين مع الحفاظ على وقتك واحتياجاتك؟"},"universalism":{"motive":"العدل والاهتمام برفاه الناس والطبيعة","setting":"فرصة للمساهمة في أثر اجتماعي أو بيئي منصف","prompt":"ما مساهمة صغيرة ومستدامة يمكنك تقديمها لقضية تهمك؟"}};
        const valueScores = profileResults ? profileResults.valuesProfile?.scores || {} : {};
        const valueRows = valueKeys.map(key=>({key,score:valueScores[key]})).filter(row=>Number.isFinite(row.score)).sort((a,b)=>b.score-a.score);
        const topValues = valueRows.slice(0,3);
        const topBoundary = topValues.length ? topValues[topValues.length-1].score : null;
        const topValuesWithTies = topBoundary === null ? [] : valueRows.filter(row=>row.score >= topBoundary);
        const lowerValues = valueRows.slice(-2).sort((a,b)=>a.score-b.score);
        const valueLabel = key => window.FACET_NAMES[key]?.ar || key;
        const topValuesHTML = topValuesWithTies.map(row=>`<li><strong>${valueLabel(row.key)}</strong> — ${row.score.toFixed(2)}/5</li>`).join("");
        const lowerValuesHTML = lowerValues.map(row=>`<li><strong>${valueLabel(row.key)}</strong> — ${row.score.toFixed(2)}/5</li>`).join("");
        const leadValues = valueRows.slice(0,2);
        const pairedValues = leadValues.length===2 ? leadValues : [];
        const valuesPairTitle = pairedValues.length ? `بوصلتك: ${valueLabel(pairedValues[0].key)} + ${valueLabel(pairedValues[1].key)}` : "ملامح أولية لبوصلة القيم";
        const valuesPairInsight = pairedValues.length
            ? `في إجاباتك الحالية، برزت ${valueGuides[pairedValues[0].key].motive} و${valueGuides[pairedValues[1].key].motive} كأولويتين نسبيتين. قد يكون من المفيد استكشاف أدوار تتيح ${valueGuides[pairedValues[0].key].setting}، إلى جانب ${valueGuides[pairedValues[1].key].setting}. هذه فرضية للتأمل وليست توصية مهنية أو تنبؤاً بالملاءمة.`
            : "أكمل بنود القيم لعرض هذا الجزء.";
        const valuesReflection = pairedValues.length
            ? [valueGuides[pairedValues[0].key].prompt,valueGuides[pairedValues[1].key].prompt]
            : [];
        const valuesChapter = profileResults ? `
            <section id="chapter-5" class="space-y-5 p-7 border border-gray-300 rounded-2xl page-break">
                <h2 class="text-2xl font-bold">الفصل الخامس: بوصلتك الحياتية والمهنية</h2><p class="text-xs italic text-amber-900">عبارة للتأمل (صياغة أصلية): القيم اتجاهات للتفكير، وليست أوامر تحدد مسارك.</p>
                <p class="text-sm leading-relaxed">هذا محور من 20 عبارة أصلية، بعبارتين لكل واحدة من القيم العشر في إطار شوارتز. هو أداة استكشافية غير مقننة، وليس النسخة الرسمية أو ترجمة PVQ-21 أو اختباراً تشخيصياً. استخدم النتائج لطرح أسئلة عن أولوياتك الحالية؛ لا تثبت وحدها دوافعك أو تختار لك مهنة.</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="p-4 rounded-xl bg-amber-50 border border-amber-200">
                        <h3 class="font-bold">أعلى المتوسطات في إجاباتك</h3>
                        <ol class="list-decimal list-inside text-sm mt-2 space-y-1">${topValuesHTML || "<li>لا تتوفر إجابات كافية بعد.</li>"}</ol>
                        <p class="text-xs text-gray-600 mt-3">تُعرض القيم المتعادلة عند حد القائمة أيضاً. ومع بندين لكل قيمة، قد تعكس الفروق الصغيرة تبايناً عابراً؛ راجعها في ضوء سياقك.</p>
                    </div>
                    <div class="p-4 rounded-xl bg-sky-50 border border-sky-200">
                        <h3 class="font-bold">قيم أقل أولوية في هذه الإجابات</h3>
                        <ol class="list-decimal list-inside text-sm mt-2 space-y-1">${lowerValuesHTML || "<li>لا تتوفر إجابات كافية بعد.</li>"}</ol>
                        <p class="text-xs text-gray-600 mt-3">انخفاض الترتيب لا يعني نقصاً أو عيباً أو «نقطة عمى»؛ قد تتغير الأولويات باختلاف المرحلة والموقف.</p>
                    </div>
                </div>
                <div class="p-5 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-3">
                    <h3 class="font-bold text-lg">${valuesPairTitle}</h3>
                    <p class="text-sm leading-relaxed">${valuesPairInsight}</p>
                    ${valuesReflection.map((item,index)=>`<p class="text-sm"><strong>للتأمل ${index+1}:</strong> ${item}</p>`).join("")}
                    <p class="text-sm"><strong>خطوة عملية:</strong> اختر موقفاً حديثاً شعرت فيه بالرضا أو عدم الارتياح. أي قيمة من القيم التي برزت كانت حاضرة؟ وما تغيير صغير في بيئتك أو طريقة عملك تود اختباره؟</p>
                </div>
                <p class="text-xs text-gray-600">الدرجات متوسطات ذاتية من 1 إلى 5، بلا معايير سكانية أو حدود مرتفعة/منخفضة. الترتيب وصفي داخل إجاباتك فقط؛ لا يُستخدم لتصنيف شخصيتك أو تحديد بيئة «مثالية» لك.</p>
                <p class="text-xs text-gray-600 border-t pt-3">الإطار النظري: Schwartz, S. H. (2012). An Overview of the Schwartz Theory of Basic Values. <em>Online Readings in Psychology and Culture, 2</em>(1). <a href="https://doi.org/10.9707/2307-0919.1116">doi:10.9707/2307-0919.1116</a>.</p>
            </section>` : "";
        const allQuestions = window.ASSESSMENT_QUESTIONS || [];

        // سجل إجابات البنود الاستكشافية دون تحويلها إلى تشخيصات أو أحكام معيارية.
        function buildQuestionRows() {
            return allQuestions.map(q => {
                const ans = answers[q.id];
                const qText = q.text[lang] || q.text.en || q.text.ar;
                const axisInfo = window.AXIS_NAMES[q.axis];
                const axisName = axisInfo ? (axisInfo[lang] || axisInfo.en) : q.axis;
                const facetInfo = q.facet && window.FACET_NAMES[q.facet];
                const facetName = facetInfo ? (facetInfo[lang] || facetInfo.en) : "";
                return `<tr class="border-b border-gray-200 text-[11px] leading-relaxed">
                    <td class="p-2.5 font-mono text-gray-500 font-bold">${q.id}</td>
                    <td class="p-2.5 text-gray-700 font-semibold">${axisName}${facetName ? " — "+facetName : ""}</td>
                    <td class="p-2.5 text-gray-900">${qText}</td>
                    <td class="p-2.5 text-center font-bold bg-gray-50">${ans ? ans.raw : "—"} / 5</td>
                </tr>`;
            }).join("");
        }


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
                        <p class="text-base sm:text-lg text-gray-700 font-medium pt-4 serif-font">
                            ${authorName}
                        </p>
                        <p class="text-sm text-gray-700 mt-2">${coverReflection}</p>
                    </div>

                    <div class="my-auto py-12">
                        <div class="w-32 h-32 mx-auto border-4 border-gray-900 rounded-full flex items-center justify-center text-6xl serif-font text-amber-800 bg-white shadow-xl">
                            ${t.brandLetter}
                        </div>
                    </div>

                    <div class="space-y-3 pb-8 border-t-2 border-gray-400/60 w-full pt-8">
                        <p class="text-xl font-bold text-gray-900 uppercase tracking-wide">ملخص استكشافي مخصص</p>
                        <p class="text-xs text-gray-600 font-medium">تاريخ الإصدار: ${issueDate}</p>
                        <p class="text-[10px] text-gray-500 tracking-widest font-mono">SELF-REFLECTION SUMMARY</p>
                    </div>
                </div>

                <div class="p-5 rounded-2xl bg-amber-50 border border-amber-300 text-sm leading-relaxed page-break" role="note">
                    <strong>${t.disclaimer.title}:</strong> ${t.disclaimer.body}
                </div>

                ${guideChapter}
                ${snapshotChapter}
                ${personalityChapter}

                <section id="chapter-2" class="space-y-6 p-7 border border-gray-300 rounded-2xl page-break">
                    <div>
                        <h2 class="text-2xl font-bold mb-2">الفصل الثاني: نظامك العاطفي الداخلي</h2><p class="text-xs italic text-amber-900">عبارة للتأمل (صياغة أصلية): تسمية الشعور قد تمنحك لحظة لاختيار استجابتك.</p>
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
                ${valuesChapter}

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

                <!-- ================= فهرس المحتويات ================= -->
                <nav class="space-y-5 p-8 border-b-2 border-gray-200 page-break" aria-label="فهرس الكتاب">
                    <h2 class="text-3xl font-bold serif-font">خريطة الكتاب</h2>
                    <p class="text-sm text-gray-600">تختلف الصفحات المطبوعة بحسب الجهاز وحجم الخط؛ لذلك لا نضع أرقام صفحات ثابتة أو نضيف صفحات لمجرد بلوغ عدد محدد.</p>
                    <ol class="grid sm:grid-cols-2 gap-3 text-sm">
                        <li><a class="text-amber-900 underline" href="#intro-guide">دليل الاستخدام والتنويه</a></li>
                        <li><a class="text-amber-900 underline" href="#persona-snapshot">الملخص التنفيذي</a></li>
                        <li><a class="text-amber-900 underline" href="#chapter-1">الفصل الأول: الشخصية</a></li>
                        <li><a class="text-amber-900 underline" href="#chapter-2">الفصل الثاني: الاستكشاف العاطفي</a></li>
                        <li><a class="text-amber-900 underline" href="#emotion-diary">سجل التدقيق العاطفي</a></li>
                        <li><a class="text-amber-900 underline" href="#chapter-3">الفصل الثالث: العلاقات والقرب</a></li>
                        <li><a class="text-amber-900 underline" href="#chapter-4">الفصل الرابع: المواجهة والتوازن</a></li>
                        <li><a class="text-amber-900 underline" href="#chapter-5">الفصل الخامس: القيم والدوافع</a></li>
                        <li><a class="text-amber-900 underline" href="#chapter-6">الفصل السادس: التكامل وخطة 90 يوماً</a></li>
                        <li><a class="text-amber-900 underline" href="#appendix">المصطلحات والمراجع والدعم</a></li>
                        <li><a class="text-amber-900 underline" href="#journal-page-1">صفحات اليوميات الخمس</a></li>
                    </ol>
                </nav>

                ${integrationChapter}
                ${glossaryAndSupport}
                ${journalPagesHTML}

            </div>
        `;
    },

    generateEnglishBookHTML: function(user, archetype, answers, lang, profileResults) {
        const p = profileResults || {};
        const domains = p.domainScores || {};
        const facets = p.facetScores || {};
        const vals = p.valuesProfile || {top:[],lower:[],scores:{}};
        const date = new Intl.DateTimeFormat("en", {year:"numeric",month:"long",day:"numeric"}).format(new Date());
        const safe = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[ch]));
        const scoreText = value => Number.isFinite(value) ? value.toFixed(2) + " / 5" : "Not available";
        const bar = (value,label) => {
            const width = Number.isFinite(value) ? Math.max(0,Math.min(100,((value-1)/4)*100)) : 0;
            return `<div class="space-y-1"><div class="flex justify-between gap-3 text-sm"><span>${safe(label)}</span><strong>${scoreText(value)}</strong></div><div role="img" aria-label="${safe(label)}: ${scoreText(value)}; visual indicator only, no population norms" class="h-2 rounded bg-stone-200"><div class="h-2 rounded bg-amber-700" style="width:${width}%"></div></div></div>`;
        };
        const field = (label,placeholder="Write your reflection here…") => `<div class="space-y-2"><label class="text-sm font-semibold">${safe(label)}</label><div contenteditable="true" data-workbook-field="${safe(label.toLowerCase().replace(/[^a-z0-9]+/g,"-"))}" class="min-h-20 border border-stone-300 rounded-xl p-3 text-sm bg-white" data-placeholder="${safe(placeholder)}"></div></div>`;
        const domainNames = {extraversion:"Extraversion",agreeableness:"Agreeableness",conscientiousness:"Conscientiousness",neuroticism:"Negative emotionality",openness:"Open-mindedness"};
        const traitThemes={extraversion:"social energy",agreeableness:"consideration",conscientiousness:"follow-through",neuroticism:"emotional sensitivity",openness:"curiosity"};
        const facetNames={sociability:"Sociability",assertiveness:"Assertiveness",energy:"Energy",compassion:"Compassion",respect:"Respectfulness",trust:"Trust",organization:"Organization",productiveness:"Productiveness",responsibility:"Responsibility",anxiety:"Worry",depression:"Low mood",volatility:"Emotional variability",curiosity:"Intellectual curiosity",aesthetics:"Aesthetic appreciation",imagination:"Imagination",emotional_self_appraisal:"Awareness of your own emotions",others_emotion_appraisal:"Awareness of others’ emotions",use_of_emotion:"Using emotion to support thinking",regulation_of_emotion:"Emotion regulation",attachment_anxiety:"Attachment anxiety",attachment_avoidance:"Discomfort with closeness",active_coping:"Active coping",planning:"Planning",instrumental_support:"Practical support",emotional_support:"Emotional support",venting:"Expressing feelings",denial:"Denial",behavioral_disengagement:"Behavioral disengagement",self_distraction:"Mental distraction",substitute_escape:"Substitute escape",spiritual_coping:"Spiritual coping",positive_reframing:"Positive reframing",humor:"Humor",acceptance:"Acceptance",self_blame:"Self-blame",self_direction:"Self-direction",stimulation:"Stimulation",hedonism:"Hedonism",achievement_values:"Achievement",power:"Power and influence",security:"Security",conformity:"Conformity",tradition:"Tradition",benevolence:"Benevolence",universalism:"Universalism"};
        const domainDescriptions={
            extraversion:"Describes reported preferences for social engagement, speaking up, and activity. It does not prescribe how sociable you should be.",
            agreeableness:"Describes reported tendencies in empathy, respectful disagreement, and trust. These can vary by relationship and setting.",
            conscientiousness:"Describes reported approaches to organization, persistence, and commitments. A lower score is not a measure of worth or ability.",
            neuroticism:"Here called negative emotionality, this reflects reported experiences of worry, low mood, and emotional variability. It is not a diagnosis.",
            openness:"Here called open-mindedness, this reflects reported curiosity, aesthetic interest, and imagination."
        };
        const facetGuides={
            sociability:["Notice which settings leave you connected and which call for quiet recovery.","Try choosing one social activity that feels worthwhile, then plan recovery time if you need it."],
            assertiveness:["Your responses suggest how readily you speak up or take the lead in some settings.","Practice stating one preference clearly while leaving room for other people’s input."],
            energy:["Activity preferences differ and are shaped by health, context, and workload.","Track when your energy is strongest and schedule demanding tasks accordingly."],
            compassion:["Attending to others can support connection while still leaving room for your own needs.","Before helping, ask what support is wanted and what you can realistically offer."],
            respect:["Respectful disagreement can protect both honesty and relationships.","Try describing the issue and its impact without judging the other person."],
            trust:["Trust is influenced by experience and context; caution is not inherently a flaw.","Notice what evidence supports trust or caution in a particular relationship."],
            organization:["This facet concerns preferences for order and structure, not overall competence.","Choose one small structure that reduces friction without making your routine rigid."],
            productiveness:["Reported persistence can shift with task design, resources, and stress.","Break a task into a first step small enough to begin within ten minutes."],
            responsibility:["Commitments work best when they are realistic and clearly tracked.","Use one reliable reminder system for obligations that matter to you."],
            anxiety:["Worry can signal uncertainty or perceived risk, but it can also become tiring.","Separate what is known from what is feared, then choose one useful next step."],
            depression:["These items ask about self-reported low mood; they cannot assess depression clinically.","Notice duration and impact. If low mood persists or disrupts daily life, consider speaking with a qualified professional."],
            volatility:["Emotional shifts can depend on stress, sleep, relationships, and circumstances.","Pause to name the feeling and the situation before deciding how to respond."],
            curiosity:["Curiosity may help you learn, while focused expertise also has value.","Follow one question that matters to you and choose a manageable way to explore it."],
            aesthetics:["Aesthetic interests vary and need not involve formal artistic skill.","Make space for one experience of art, music, or nature that feels restorative."],
            imagination:["Imagination can open options; practical constraints can help turn ideas into action.","Generate several possibilities first, then select one to test on a small scale."]
        };
        const traitFacetKeys={extraversion:["sociability","assertiveness","energy"],agreeableness:["compassion","respect","trust"],conscientiousness:["organization","productiveness","responsibility"],neuroticism:["anxiety","depression","volatility"],openness:["curiosity","aesthetics","imagination"]};
        const traitCards=Object.entries(domainNames).map(([key,label])=>{
            const score=domains[key];
            const sub=traitFacetKeys[key].map(f=>`<div class="p-3 bg-white rounded-lg border border-stone-200">${bar(facets[f],facetNames[f])}<p class="text-xs mt-2">${safe((facetGuides[f]||["",""])[0])}</p><p class="text-xs mt-2"><strong>Try:</strong> ${safe((facetGuides[f]||["",""])[1])}</p></div>`).join("");
            return `<article class="space-y-4 border border-stone-300 rounded-2xl p-5 page-break"><h3 class="text-xl font-bold">${label}</h3><p class="text-sm">${domainDescriptions[key]}</p>${bar(score,label)}<div class="grid md:grid-cols-2 gap-3">${sub}</div><p class="text-xs text-stone-600">Scores are averages of your answers on a 1–5 response scale. They are descriptive indicators, not percentiles, norms, or fixed traits.</p></article>`;
        }).join("");
        const snapshot=Object.entries(domainNames).map(([k,v])=>bar(domains[k],v)).join("");
        const eqKeys=["emotional_self_appraisal","others_emotion_appraisal","use_of_emotion","regulation_of_emotion"];
        const eqNames={emotional_self_appraisal:"Awareness of your own emotions",others_emotion_appraisal:"Awareness of others’ emotions",use_of_emotion:"Using emotion to support thinking",regulation_of_emotion:"Emotion regulation"};
        const eqCards=eqKeys.map(k=>`<article class="p-4 border rounded-xl bg-white">${bar(facets[k],eqNames[k])}<p class="text-sm mt-3">Use this as a prompt to notice how the skill changes across situations. Self-report cannot establish emotional ability or predict performance.</p></article>`).join("");
        const attachment=p.attachmentProfile||{};
        const ap=Number.isFinite(attachment.anxiety)?30+((attachment.avoidance-1)/4)*240:150;
        const ay=Number.isFinite(attachment.anxiety)?30+((5-attachment.anxiety)/4)*160:110;
        const attachmentPlot=Number.isFinite(attachment.anxiety)&&Number.isFinite(attachment.avoidance)?`<svg viewBox="0 0 300 230" role="img" aria-label="Descriptive plot of self-reported attachment anxiety and avoidance" class="w-full max-w-lg mx-auto"><rect x="35" y="30" width="120" height="80" fill="#faf7f0" stroke="#c8bca9"/><rect x="155" y="30" width="120" height="80" fill="#f5eadf" stroke="#c8bca9"/><rect x="35" y="110" width="120" height="80" fill="#f3f1e9" stroke="#c8bca9"/><rect x="155" y="110" width="120" height="80" fill="#efe7dc" stroke="#c8bca9"/><circle cx="${ap}" cy="${ay}" r="7" fill="#9a742f"/><text x="150" y="215" text-anchor="middle" font-size="11">Avoidance: lower ← → higher</text><text x="12" y="112" text-anchor="middle" font-size="11" transform="rotate(-90 12 112)">Anxiety: higher ↑</text></svg>`:"";
        const copingKeys=["active_coping","planning","instrumental_support","emotional_support","venting","denial","behavioral_disengagement","self_distraction","substitute_escape","spiritual_coping","positive_reframing","humor","acceptance","self_blame"];
        const copingLabels=copingKeys.map(k=>facetNames[k]);
        const copingCards=copingKeys.map(k=>`<div class="p-3 border rounded-xl bg-white">${bar(facets[k],facetNames[k])}<p class="text-xs mt-2">How often you reported using this response in difficult situations. Its usefulness depends on context, timing, and whether it is one option among several.</p></div>`).join("");
        const supportive=["active_coping","planning","instrumental_support","emotional_support","spiritual_coping","positive_reframing","humor","acceptance"].map(k=>({k,v:facets[k]})).filter(x=>Number.isFinite(x.v)).sort((a,b)=>b.v-a.v).slice(0,2);
        const costly=["denial","behavioral_disengagement","self_distraction","substitute_escape","self_blame"].map(k=>({k,v:facets[k]})).filter(x=>Number.isFinite(x.v)).sort((a,b)=>b.v-a.v)[0];
        const valueMap={self_direction:"Self-direction",stimulation:"Stimulation",hedonism:"Hedonism",achievement_values:"Achievement",power:"Power and influence",security:"Security",conformity:"Conformity",tradition:"Tradition",benevolence:"Benevolence",universalism:"Universalism"};
        const valueRows=Object.keys(valueMap).map(k=>({k,v:facets[k]})).filter(x=>Number.isFinite(x.v)).sort((a,b)=>b.v-a.v);
        const topValues=valueRows.slice(0,3), lowerValues=valueRows.slice(-2).reverse();
        const valuePrompts={self_direction:"Room to make choices and shape how work is done",stimulation:"Variety and manageable novelty",hedonism:"Sustainable enjoyment and comfort",achievement_values:"Clear goals and meaningful feedback",power:"Responsibility and influence, where appropriate",security:"Predictability and stability",conformity:"Clear shared expectations",tradition:"Respect for meaningful customs and practices",benevolence:"Opportunities to support people close to you",universalism:"Fairness and contribution to wider communities"};
        const valuesRows=valueRows.map(x=>`<div class="p-3 border rounded-xl bg-white">${bar(x.v,valueMap[x.k])}</div>`).join("");
        const domainSorted=Object.entries(domainNames).filter(([k])=>Number.isFinite(domains[k])).sort((a,b)=>domains[b[0]]-domains[a[0]]);
        const topDomain=domainSorted[0]?.[1]||"your responses";
        const topValue=topValues[0]?valueMap[topValues[0].k]:"your selected priorities";
        const title=`Your Self-Reflection Map: ${topDomain} &amp; ${topValue}`;
        const combinationNotes=[];
        if(domains.agreeableness>=4&&facets.others_emotion_appraisal>=4) combinationNotes.push("Your responses are relatively high on both consideration for others and reported attention to their emotional cues. Consider how to balance responsiveness with your own boundaries.");
        if(domains.neuroticism>=4&&facets.regulation_of_emotion<=2.9) combinationNotes.push("Higher reported emotional sensitivity coincides here with lower confidence in managing emotions under pressure. This is a descriptive prompt, not evidence of a clinical problem or causal relationship.");
        if(facets.positive_reframing>=4&&facets.self_blame>=4) combinationNotes.push("You report both looking for a constructive perspective and being hard on yourself. You might allow space for disappointment without turning it into a judgment about your worth.");
        if(facets.emotional_support>=4&&attachment.avoidance>=3.5) combinationNotes.push("You report seeking emotional support while also reporting discomfort with closeness. It may help to try a specific, low-pressure request with someone you trust.");
        if(!combinationNotes.length) combinationNotes.push("No predefined combination clearly stands out in these answers. Your responses may still shift across relationships and circumstances.");
        const journal=Array.from({length:5},(_,i)=>`<section id="journal-page-${i+1}" class="page-break p-6 border rounded-2xl space-y-4"><h2 class="text-xl font-bold">Reflection journal ${i+1}</h2><p class="text-sm">What did I notice? What mattered to me? What small next step, if any, would be useful?</p>${field("Journal entry "+(i+1))}${field("A phrase I want to remember")}</section>`).join("");
        const refs=`<ul class="list-disc pl-5 space-y-2 text-sm"><li>Soto, C. J., &amp; John, O. P. (2017). The next Big Five Inventory (BFI-2). <em>Journal of Personality and Social Psychology, 113</em>(1), 117–143. <a href="https://doi.org/10.1037/pspp0000096">doi:10.1037/pspp0000096</a>.</li><li>Wong, C. S., &amp; Law, K. S. (2002). The effects of leader and follower emotional intelligence on performance and attitude. <em>The Leadership Quarterly, 13</em>(3), 243–274. <a href="https://doi.org/10.1016/S1048-9843(02)00099-1">doi:10.1016/S1048-9843(02)00099-1</a>.</li><li>Wei, M., Russell, D. W., Mallinckrodt, B., &amp; Vogel, D. L. (2007). The Experiences in Close Relationships Scale (ECR)-short form. <em>Journal of Personality Assessment, 88</em>(2), 187–204. <a href="https://doi.org/10.1080/00223890701268041">doi:10.1080/00223890701268041</a>.</li><li>Carver, C. S. (1997). You want to measure coping but your protocol’s too long: Consider the Brief COPE. <em>International Journal of Behavioral Medicine, 4</em>, 92–100. <a href="https://doi.org/10.1207/s15327558ijbm0401_6">doi:10.1207/s15327558ijbm0401_6</a>.</li><li>Schwartz, S. H. (2012). An overview of the Schwartz theory of basic values. <em>Online Readings in Psychology and Culture, 2</em>(1). <a href="https://doi.org/10.9707/2307-0919.1116">doi:10.9707/2307-0919.1116</a>.</li><li>Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. <em>American Psychologist, 54</em>(7), 493–503. <a href="https://doi.org/10.1037/0003-066X.54.7.493">doi:10.1037/0003-066X.54.7.493</a>.</li></ul>`;
        const knownAnswerCount=Array.isArray(answers)?answers.filter(Boolean).length:Object.keys(answers||{}).length;
        return `
        <article class="space-y-8 text-stone-900 leading-relaxed">
        <header class="page-break min-h-[80vh] flex flex-col justify-center text-center p-10 border-4 border-amber-700 rounded-3xl">
            <p class="uppercase tracking-[.25em] text-sm">A personal self-exploration workbook</p><h1 class="text-4xl font-bold mt-8">${title}</h1><p class="text-xl mt-4">${safe(user?.name||"Reader")}</p><p class="mt-3">${date}</p><p class="mt-8 italic">An invitation to understand your patterns with curiosity and care.</p>
        </header>
        <section class="page-break space-y-4 p-6"><h2 class="text-2xl font-bold">How to use this workbook</h2><p>This is an educational self-reflection tool built from original prompts informed by broad theoretical frameworks. It is not the BFI-2, WLEIS, ECR-R, Brief COPE, or PVQ, and it has not been standardized or validated as a psychological test. Scores have no population norms and should not be used to diagnose, screen, select, or predict a person.</p><p>It was generated automatically from ${knownAnswerCount} recorded responses and has not been written or reviewed by a clinician. Scores are summaries of self-report, not facts about your identity. Skip any prompt that feels uncomfortable.</p><div class="p-4 border-l-4 border-amber-700 bg-amber-50 text-sm"><strong>Important:</strong> This workbook does not replace assessment or care from a licensed mental health professional. If you are in immediate danger or crisis, contact local emergency services or a crisis service available in your location.</div></section>
        <section id="persona-snapshot" class="page-break space-y-5 p-6 border rounded-2xl"><h2 class="text-2xl font-bold">Your response snapshot</h2><p class="text-sm">The five domains below are separate topics and are not combined into one psychological score. Indicators show only the range of your answers (1–5); they are not percentiles or comparisons with other people.</p><div class="grid md:grid-cols-2 gap-5">${snapshot}</div><p class="text-sm">A theme appearing relatively strongly in your answers is ${safe(topDomain.toLowerCase())}. This is a starting point for reflection, not a label.</p></section>
        <section class="space-y-6 p-6"><h2 class="text-2xl font-bold">Chapter 1 · Personality patterns</h2><p class="text-sm">Inspired by broad Big Five theory. The 15 facets below are original prompts organized for this site; they are not the BFI-2 facets or an authorized adaptation. Facet scores average four responses each.</p>${traitCards}<div class="page-break space-y-4">${field("How I show up at work")}${field("How I show up at home or with people close to me")}${field("What changes across settings?")}</div></section>
        <section id="chapter-2" class="page-break space-y-5 p-6 border rounded-2xl"><h2 class="text-2xl font-bold">Chapter 2 · Your emotional self-reflection</h2><p class="text-sm">These four groups of prompts concern noticing your own feelings, attending to others’ cues, using emotions to support tasks, and responding to emotional strain. They are not the WLEIS and do not measure emotional intelligence as an established ability.</p><div class="grid md:grid-cols-2 gap-4">${eqCards}</div><h3 class="text-lg font-bold">A seven-day noticing log</h3><p class="text-sm">Record a situation, the feeling you noticed, its intensity (1–10), and what you did next. This is a reflection exercise, not clinical monitoring.</p><div class="grid grid-cols-1 gap-3">${Array.from({length:7},(_,i)=>field("Day "+(i+1)+": situation · feeling · intensity · response")).join("")}</div>${field("What patterns, if any, did I notice?")}</section>
        <section id="chapter-3" class="page-break space-y-5 p-6 border rounded-2xl"><h2 class="text-2xl font-bold">Chapter 3 · Closeness and relationships</h2><p class="text-sm">Two continuous response averages are shown below. The four-quadrant labels sometimes used in popular explanations are rough descriptions, not established categories or diagnoses. Responses may differ across relationships and over time.</p><div class="grid md:grid-cols-2 gap-3">${bar(attachment.anxiety,"Attachment anxiety")}${bar(attachment.avoidance,"Discomfort with closeness")}</div>${attachmentPlot}<p class="text-sm">The midpoint of 3 is used only to draw visual quadrants in this site; it is not a validated cutoff.</p>${field("A clear, respectful way I could express a need")}${field("What helps me feel safe enough to connect?")}</section>
        <section id="chapter-4" class="page-break space-y-5 p-6 border rounded-2xl"><h2 class="text-2xl font-bold">Chapter 4 · Coping responses in context</h2><p class="text-sm">Coping is context-sensitive. No response is universally adaptive or maladaptive; usefulness can depend on control, timing, duration, and available support. The groupings are descriptive site summaries, not validated composite scores.</p><div class="grid md:grid-cols-2 gap-3">${copingCards}</div><h3 class="font-bold">A flexible coping prompt</h3><p class="text-sm">Higher answers on both active coping and acceptance may suggest a reported willingness to try action and acknowledge limits. This is only a prompt for reflection, not a validated flexibility index.</p><p class="text-sm">Two responses you report using relatively often: ${supportive.map(x=>safe(facetNames[x.k])).join(" and ")||"not available"}.</p><p class="text-sm">The highest response in the potentially costly-when-overused group is ${costly?safe(facetNames[costly.k]):"not available"}. This does not mean the response is always harmful.</p><aside class="p-4 bg-sky-50 border rounded-xl"><h3 class="font-bold">Optional self-support ideas</h3><p class="text-sm mt-2">If you often use ${costly?safe(facetNames[costly.k]).toLowerCase():"a response that no longer feels helpful"}, you could try one gentle alternative: change your surroundings briefly, ask someone safe for specific support, or write down what is within your control. Choose what fits; stop if it increases distress. These are general wellbeing ideas, not treatment.</p><p class="text-sm mt-2">If strain is persistent or difficult to manage, consider reaching out to a licensed professional or trusted local health service.</p></aside>${field("Which coping response helped in a recent situation?")}${field("What might I try next time, if useful?")}</section>
        <section id="chapter-5" class="page-break space-y-5 p-6 border rounded-2xl"><h2 class="text-2xl font-bold">Chapter 5 · Values and priorities</h2><p class="text-sm">Inspired by Schwartz’s theory of basic values. These original prompts are not the PVQ or a validated adaptation. Rankings show which topics received higher ratings in this set of responses, not moral worth or enduring priorities.</p><div class="grid md:grid-cols-2 gap-3">${valuesRows}</div><h3 class="font-bold">Three relatively high priorities in these answers</h3><ol class="list-decimal pl-6">${topValues.map(x=>`<li><strong>${safe(valueMap[x.k])}</strong> (${scoreText(x.v)}): ${safe(valuePrompts[x.k])}</li>`).join("")}</ol><h3 class="font-bold">Two relatively lower-rated priorities</h3><p class="text-sm">${lowerValues.map(x=>safe(valueMap[x.k])).join(", ")||"Not available"}. Lower ratings here are relative rankings, not deficits or points to fix.</p><p class="text-sm">Use these themes to explore work settings, team cultures, and responsibilities that may fit your preferences. They cannot identify an ideal occupation.</p>${field("Where do my priorities fit well in my current life?")}${field("Where might I want a different balance?")}</section>
        <section id="chapter-6" class="page-break space-y-5 p-6 border rounded-2xl"><h2 class="text-2xl font-bold">Chapter 6 · Connecting themes and choosing next steps</h2><p class="text-sm">These combinations are descriptive coincidences in one set of self-reports. They are not clinical interpretations, statistical interactions, or evidence of cause and effect.</p><ul class="list-disc pl-6 space-y-3 text-sm">${combinationNotes.map(x=>`<li>${safe(x)}</li>`).join("")}</ul><h3 class="font-bold">A 90-day plan you control</h3><p class="text-sm">Choose small, observable actions. Adjust or stop them if circumstances change. The plan is a workbook prompt, not a prescribed intervention.</p><div class="grid md:grid-cols-3 gap-4">${[["Days 1–30","Notice and choose"],["Days 31–60","Practice one small action"],["Days 61–90","Review and adjust"]].map(([period,label])=>`<div class="p-4 bg-white border rounded-xl"><h4 class="font-bold">${period} · ${label}</h4>${field("Goal, cue, small action, and review · "+period)}</div>`).join("")}</div>${field("Who or what could support my plan?")}</section>
        <section id="appendix" class="page-break space-y-5 p-6 border rounded-2xl"><h2 class="text-2xl font-bold">References and scope</h2><p class="text-sm">The sources below describe theoretical frameworks or original measures. They do not validate this website’s original questions, translations, scoring rules, or interpretations.</p>${refs}<p class="text-sm"><strong>Support:</strong> This site does not provide clinician contact details or direct care. If you want professional support, consult a licensed practitioner or trusted health service in your jurisdiction. For immediate danger, use local emergency resources.</p></section>
        ${journal}
        </article>`;
    }

};

window.BookContentGenerator = BookContentGenerator;

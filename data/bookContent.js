// Public preview only; the complete book is not part of this site.
const BookContentGenerator = {
    getChapterTeasers(lang = "ar") {
        const chapters = [
            {ar:["بصمة الشخصية","قراءة استكشافية لخمسة مجالات و15 جانباً فرعياً، مع أسئلة للتأمل في اختلاف السياقات."],en:["Personality patterns","An exploratory look at five domains and 15 facets, with prompts for noticing context and change."]},
            {ar:["نظامك العاطفي الداخلي","أربعة مجالات للتأمل في ملاحظة المشاعر وفهمها والاستجابة لها."],en:["Emotional self-reflection","Four areas for reflecting on noticing, understanding, and responding to emotions."]},
            {ar:["القرب والعلاقات","استكشاف بعدي القلق والتجنب مع تمارين للتعبير عن الاحتياجات والحدود."],en:["Closeness and relationships","Explore anxiety and avoidance dimensions, with prompts for expressing needs and boundaries."]},
            {ar:["المواجهة والتوازن","نظرة سياقية إلى استراتيجيات التعامل مع الضغوط وأفكار دعم ذاتي اختيارية."],en:["Coping in context","A context-aware overview of coping responses and optional self-support ideas."]},
            {ar:["القيم والأولويات","ترتيب استكشافي للقيم وأسئلة عن علاقتها ببيئات العمل والحياة."],en:["Values and priorities","An exploratory ranking of values and prompts about their fit with work and life settings."]},
            {ar:["التكامل وخطة 90 يوماً","روابط وصفية بين الإجابات وخطة صغيرة قابلة للتعديل، دون ادعاء علاقة سببية."],en:["Integration and a 90-day plan","Descriptive links across responses and a small, adjustable plan, without causal claims."]},
            {ar:["الملاحق وصفحات التأمل","مصادر الأطر النظرية، ومسرد مبسط، وصفحات للتدوين والتأمل."],en:["Appendix and reflection pages","Framework references, a plain-language glossary, and pages for journaling."]}
        ];
        return chapters.map(ch => ({title:ch[lang] ? ch[lang][0] : ch.en[0], teaser:ch[lang] ? ch[lang][1] : ch.en[1]}));
    },
    generateBookTeaserHTML(user, profile, lang = "ar") {
        const isEn = lang === "en";
        const safe = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
        const domains = profile?.domainScores || {};
        const values = profile?.valuesProfile?.top || [];
        const domainLabels = isEn
            ? {extraversion:"Extraversion",agreeableness:"Agreeableness",conscientiousness:"Conscientiousness",neuroticism:"Negative emotionality",openness:"Open-mindedness"}
            : {extraversion:"الانبساط",agreeableness:"التوافق",conscientiousness:"الضمير الحي",neuroticism:"الانفعالية السلبية",openness:"الانفتاح على الخبرة"};
        const valueLabels = isEn
            ? {self_direction:"Self-direction",stimulation:"Stimulation",hedonism:"Hedonism",achievement_values:"Achievement",power:"Power and influence",security:"Security",conformity:"Conformity",tradition:"Tradition",benevolence:"Benevolence",universalism:"Universalism"}
            : {self_direction:"الاستقلال",stimulation:"التجديد",hedonism:"الاستمتاع",achievement_values:"الإنجاز",power:"التأثير",security:"الأمان",conformity:"الانسجام",tradition:"التقاليد",benevolence:"الإحسان",universalism:"الشمولية"};
        const topDomain = Object.entries(domains).filter(([,v])=>Number.isFinite(v)).sort((a,b)=>b[1]-a[1])[0]?.[0];
        const topValue = values[0]?.key;
        const title = isEn
            ? `Your Self-Reflection Workbook: ${domainLabels[topDomain] || "Personal insights"} &amp; ${valueLabels[topValue] || "your priorities"}`
            : `ذاتي وأنا: ${domainLabels[topDomain] || "ملامحك"} وبوصلة ${valueLabels[topValue] || "قيمك"}`;
        const chapters = this.getChapterTeasers(lang);
        const name = safe(user?.name || (isEn ? "Reader" : "القارئ"));
        const date = new Intl.DateTimeFormat(isEn ? "en" : "ar", {year:"numeric",month:"long",day:"numeric"}).format(new Date());
        const chapterCards = chapters.map((c,i)=>`<article class="p-4 border border-stone-200 bg-white rounded-xl"><h3 class="font-bold">${i+1}. ${safe(c.title)}</h3><p class="text-sm mt-2">${safe(c.teaser)}</p></article>`).join("");
        return `<article class="space-y-8 text-stone-900 leading-relaxed">
            <header class="p-8 sm:p-12 border-4 border-amber-700 rounded-3xl text-center page-break">
                <p class="uppercase tracking-[.2em] text-xs">${isEn ? "A preview of your personalized workbook" : "معاينة من كتابك الاستكشافي المخصص"}</p>
                <h1 class="text-3xl sm:text-4xl font-bold mt-6">${title}</h1>
                <p class="mt-4">${name}</p><p class="text-sm mt-2">${safe(date)}</p>
            </header>
            <section class="space-y-4 p-6 border rounded-2xl">
                <h2 class="text-2xl font-bold">${isEn ? "A thoughtful guide to your responses" : "دليل تأملي لفهم إجاباتك"}</h2>
                <p>${isEn
                    ? "The full workbook brings together five self-exploration areas: personality, emotional self-reflection, relationships, coping, and values. It includes descriptive charts, reflection exercises, a flexible 90-day plan, references, and journaling pages."
                    : "يجمع الكتاب الكامل خمسة مجالات للاستكشاف الذاتي: الشخصية، والتأمل العاطفي، والعلاقات، والمواجهة، والقيم. ويتضمن مؤشرات وصفية وتمارين للتأمل وخطة مرنة لـ90 يوماً ومراجع وصفحات تدوين."}</p>
                <p class="text-sm">${isEn
                    ? "This preview shows the chapter themes and a short sample. This preview does not display the full personalized book or provide a download."
                    : "تعرض هذه المعاينة موضوعات الفصول ونبذة قصيرة فقط. لا تعرض هذه المعاينة الكتاب الشخصي الكامل ولا تتيح تنزيله."}</p>
            </section>
            <section class="space-y-3 p-6 border rounded-2xl">
                <h2 class="text-2xl font-bold">${isEn ? "Inside the full workbook" : "ماذا يتضمن الكتاب الكامل؟"}</h2>
                <div class="grid md:grid-cols-2 gap-3">${chapterCards}</div>
            </section>
            <section class="p-6 bg-amber-50 border border-amber-200 rounded-2xl space-y-3">
                <h2 class="text-xl font-bold">${isEn ? "A short sample" : "مقتطف قصير"}</h2>
                <blockquote class="border-l-4 border-amber-700 pl-4 italic">${isEn
                    ? "“A score is a snapshot of your answers in this exercise—not a complete definition of you. Use it to ask a better question about what helps you thrive in different settings.”"
                    : "«الدرجة لقطة لإجاباتك في هذا التمرين، وليست تعريفاً كاملاً بك. استخدمها لتطرح سؤالاً أفضل عمّا يساعدك على الازدهار في مواقف مختلفة»."}</blockquote>
                <p class="text-xs">${isEn ? "Illustrative sample text; not a clinical interpretation." : "صياغة توضيحية للتأمل، وليست تفسيراً سريرياً."}</p>
            </section>
            <section class="p-6 rounded-2xl border border-amber-300 bg-amber-50 space-y-3">
                <h2 class="text-xl font-bold">${isEn ? "Request the full book" : "طلب النسخة الكاملة"}</h2>
                <p>${isEn ? "The complete personalized book costs USD 10. Contact us by WhatsApp or email to arrange payment using an available method. Payment is reviewed and approved manually; the supervisor then sends the full book by WhatsApp or email after confirmation." : "سعر النسخة الكاملة من الكتاب الشخصي 10 دولارات أمريكية. تواصل عبر واتساب أو البريد لترتيب الدفع بالطريقة المناسبة. تتم مراجعة الدفع والموافقة يدوياً، ثم ترسل المشرفة النسخة الكاملة عبر واتساب أو البريد بعد التأكيد."}</p>
                <div class="flex flex-wrap gap-3">
                    <a href="https://wa.me/962770795947" target="_blank" rel="noopener noreferrer" class="px-4 py-3 rounded-xl bg-emerald-700 text-white font-bold">${isEn ? "WhatsApp: +962 77 079 5947" : "واتساب: +962 77 079 5947"}</a>
                    <a href="mailto:one497303@gmail.com?subject=Full%20book%20request" class="px-4 py-3 rounded-xl border font-bold">${isEn ? "Email: one497303@gmail.com" : "البريد: one497303@gmail.com"}</a>
                </div>
                <p class="text-xs">${isEn ? "Payments and delivery are arranged manually; this site does not process payments or provide an automatic download." : "يتم تنسيق الدفع والتسليم يدوياً؛ لا يعالج الموقع المدفوعات ولا يوفر تنزيلاً تلقائياً."}</p>
            </section>
            <section class="p-6 border border-stone-300 rounded-2xl space-y-3">
                <h2 class="text-xl font-bold">${isEn ? "Preview only" : "معاينة فقط"}</h2>
                <p>${isEn
                    ? "This preview does not include the full personalized book or a download. The full book is not available through this GitHub Pages site."
                    : "هذه المعاينة لا تتضمن الكتاب الشخصي الكامل ولا تتيح تنزيله. النسخة الكاملة غير متاحة عبر موقع GitHub Pages هذا."}</p>
            </section>
        </article>`;
    },

    generateFullBookHTML(user, profile, lang = "ar", answers = {}) {
        const en = lang === "en";
        const safe = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
        const f = profile?.facetScores || {};
        const d = profile?.domainScores || {};
        const valueEntries = Object.entries(profile?.valuesProfile?.scores || {}).map(([key,score])=>({key,score})).sort((a,b)=>b.score-a.score);
        const topValues = valueEntries.slice(0,3);
        const label = (ar,enText) => en ? enText : ar;
        const scoreText = value => Number.isFinite(value) ? `${Number(value).toFixed(2)} / 5` : label("غير متاح","Not available");
        const bandText = value => !Number.isFinite(value) ? label("لا توجد إجابة كافية لهذا البعد.","There is not enough response data for this area.")
            : value >= 4 ? label("كانت إجاباتك في هذا التمرين أعلى نسبياً على هذا البعد. قد يكون هذا مورداً لك في بعض السياقات، ويستحق ملاحظة متى يفيدك ومتى يحتاج إلى مرونة.","Your responses were relatively higher on this area in this exercise. It may be useful in some contexts; notice when it helps and when flexibility is useful.")
            : value <= 2.5 ? label("كانت إجاباتك في هذا التمرين أقل نسبياً على هذا البعد. هذا لا يعني نقصاً أو مشكلة؛ استكشف ما إذا كان هذا الجانب مهماً لك في سياقات معينة.","Your responses were relatively lower on this area in this exercise. This is not a deficit; consider whether this area matters to you in particular contexts.")
            : label("تقع إجاباتك في المجال المتوسط لهذا التمرين. قد يتغير هذا الجانب مع اختلاف السياق والمرحلة.","Your responses fall in the middle range for this exercise. This area may vary with context and life stage.");
        const domainNames = {extraversion:label("الانبساط","Extraversion"),agreeableness:label("التوافق","Agreeableness"),conscientiousness:label("التنظيم والمسؤولية","Organization and responsibility"),neuroticism:label("الانفعالية السلبية","Negative emotionality"),openness:label("الانفتاح على الخبرة","Open-mindedness")};
        const facetInfo = [
          ["sociability","الاجتماعية","Sociability","مدى ارتياحك للمبادرة بالتفاعل وقضاء الوقت مع الآخرين.","How readily you engage socially and enjoy time with others.","التواصل مع شخص ترتاح إليه أو المشاركة في مجموعة مناسبة لك.","Connecting with someone you trust or joining a group that suits you."],
          ["assertiveness","الحزم","Assertiveness","الميل إلى التعبير عن الرأي أو تولي المبادرة في المواقف.","Your tendency to express a view or take initiative.","التعبير الواضح عن رأيك مع ترك مساحة للآخرين.","Expressing your view clearly while making room for others."],
          ["energy","النشاط","Energy","مستوى النشاط والحيوية الذي تفضله عادةً.","Your usual preference for activity and pace.","ملاحظة التوازن بين الحركة والراحة.","Noticing the balance between activity and rest."],
          ["compassion","التعاطف","Compassion","الانتباه لاحتياجات الآخرين والاستجابة لها.","Attending to and responding to others’ needs.","مساندة الآخرين مع الانتباه إلى حدود وقتك وطاقتك.","Supporting others while noticing your time and energy limits."],
          ["respect","الاحترام","Respectfulness","طريقة تعاملك مع الاختلاف والكرامة في العلاقات.","How you approach disagreement and dignity in relationships.","إبداء اختلافك بوضوح مع الحفاظ على الاحترام المتبادل.","Disagreeing clearly while maintaining mutual respect."],
          ["trust","الثقة","Trust","درجة استعدادك لمنح الآخرين حسن الظن عند غياب معلومات كافية.","Your willingness to extend trust when information is incomplete.","الجمع بين حسن الظن والتحقق الملائم للسياق.","Combining openness with context-appropriate checking."],
          ["organization","التنظيم","Organization","تفضيلك للترتيب والبنية الواضحة في المهام والبيئة.","Your preference for order and structure in tasks and surroundings.","اختيار نظام بسيط يخدمك دون أن يقيدك.","Choosing a simple system that supports rather than constrains you."],
          ["productiveness","الإنتاجية","Productiveness","المثابرة على إنجاز العمل والمحافظة على الزخم.","Your persistence and ability to maintain momentum.","تقسيم المهمة إلى خطوات واضحة وفترات راحة واقعية.","Breaking a task into clear steps with realistic rest."],
          ["responsibility","المسؤولية","Responsibility","الاهتمام بالالتزامات والوعود التي تقطعها.","Your attention to commitments and promises.","مراجعة الالتزامات وتحديد ما يمكن الوفاء به فعلاً.","Reviewing commitments and deciding what you can realistically honor."],
          ["anxiety","القلق","Worry","مدى ملاحظتك للقلق والتوتر في حياتك اليومية.","How often you notice worry and tension in daily life.","تمييز الإشارة المفيدة من القلق الذي يستنزفك، وطلب الدعم عند الحاجة.","Distinguishing useful signals from draining worry, and seeking support when needed."],
          ["depression","المزاج المنخفض","Low mood","مدى تكرر مشاعر الحزن أو انخفاض المزاج في إجاباتك.","How often low mood appeared in your responses.","ملاحظة المدة والسياق والأثر؛ هذه النتيجة لا تشخّص حالة.","Noticing duration, context, and impact; this score is not a diagnosis."],
          ["volatility","التقلب الانفعالي","Emotional variability","مدى وصفك لتغير الانفعالات في المواقف المختلفة.","How you described emotional shifts across situations.","تحديد المحفزات والاحتياجات التي تساعدك على الاستقرار.","Identifying triggers and needs that help you regain steadiness."],
          ["curiosity","الفضول الفكري","Intellectual curiosity","الاهتمام بالتعلم والأسئلة والأفكار الجديدة.","Your interest in learning, questions, and new ideas.","اختيار موضوع صغير لاستكشافه بفضول.","Choosing one small subject to explore with curiosity."],
          ["aesthetics","الحساسية الجمالية","Aesthetic appreciation","الانتباه للفن والجمال والتفاصيل الحسية.","Your attention to art, beauty, and sensory detail.","إفساح وقت لخبرة جمالية أو إبداعية تحبها.","Making time for an aesthetic or creative experience you enjoy."],
          ["imagination","الخيال","Imagination","الميل إلى تصور الاحتمالات والأفكار الإبداعية.","Your tendency to imagine possibilities and creative ideas.","تحويل فكرة متخيلة إلى تجربة صغيرة قابلة للتنفيذ.","Turning an imagined idea into a small, doable experiment."]
        ];
        const page = (title,body,extra="") => `<section class="book-page ${extra}"><header><small>${en?"DISCOVER YOURSELF • PERSONAL WORKBOOK":"اكتشف ذاتك • كتاب الاستكشاف الشخصي"}</small><h1>${title}</h1></header><div class="page-content">${body}</div></section>`;
        const bar = value => {
            const width = Number.isFinite(value) ? Math.max(0,Math.min(100,((value-1)/4)*100)) : 0;
            return `<div class="score"><strong>${scoreText(value)}</strong><div><i style="width:${width}%"></i></div><small>${en?"Descriptive response average; not a norm-based percentile.":"متوسط وصفي للإجابات، وليس رتبة معيارية مقارنة بالناس."}</small></div>`;
        };
        const prompt = (labelText,question) => `<div class="prompt"><b>${labelText}</b><p>${question}</p><div class="write-lines"></div></div>`;
        const pages = [];
        const name = safe(user?.name || label("القارئ/ة","Reader"));
        const title = safe(document.getElementById("coverBookTitle")?.innerText || label("خريطة استكشافك الذاتي","Your Self-Exploration Map"));
        const date = new Intl.DateTimeFormat(en?"en-US":"ar-JO",{year:"numeric",month:"long",day:"numeric"}).format(new Date());
        pages.push(`<section class="book-page cover"><small>${en?"A PERSONAL SELF-EXPLORATION WORKBOOK":"كتاب شخصي للاستكشاف الذاتي"}</small><h1>${title}</h1><h2>${name}</h2><p>${date}</p><p>${en?"A reflective guide based on your responses":"دليل تأملي مبني على إجاباتك"}</p></section>`);
        pages.push(page(label("قبل أن تبدأ: كيف تستخدم هذا الكتاب","Before you begin: using this book"),
          `<p>${label("هذا الكتاب يجمع إجاباتك في صورة وصفية تساعدك على التأمل، وليس تشخيصاً أو حكماً ثابتاً على شخصيتك. الدرجات تلخص إجاباتك على هذه البنود فقط؛ لا تُعد مقياساً معيارياً مقنناً، ولا تقارن نتيجتك بعامة الناس.","This workbook organizes your responses descriptively for reflection. It is not a diagnosis or a fixed judgment of personality. Scores summarize your answers to these items only; they are not normed measures and should not be compared with population norms.")}</p>
           <div class="notice"><b>${label("حدود مهمة","Important limits")}</b><p>${label("المحتوى تثقيفي واستكشافي ولا يحل محل التقييم أو العلاج المهني. بعض البنود مستوحاة من أطر نظرية ولم يثبت لهذا الإصدار صدق أو ثبات معياري. استخدم ما يفيدك واترك ما لا يناسب تجربتك.","This material is educational and exploratory, not a substitute for professional assessment or care. Some items are inspired by theoretical frameworks; psychometric validity and reliability have not been established for this version. Use what fits and set aside what does not.")}</p></div>
           <h2>${label("طريقة القراءة","How to read")}</h2><p>${label("اقرأ النمط مع سياقه، لا كصفة مطلقة. ابحث عن أمثلة واقعية، وراجع النتائج بعد تغير الظروف. لا يلزم أن تكون الدرجة الأعلى هدفاً؛ الأهم هو المرونة والاختيار.","Read each pattern in context, not as an absolute trait. Look for real examples and revisit results when circumstances change. A higher score is not automatically a goal; flexibility and choice matter more.")}</p>${prompt(label("سياقي الآن","My current context"),label("ما الظروف أو التغيرات الحياتية التي قد تكون أثرت في إجاباتي؟","What circumstances or life changes may have influenced my answers?"))}`));
        const domainList = Object.entries(domainNames);
        const domainRows = domainList.map(([key,name])=>`<tr><td>${name}</td><td>${scoreText(d[key])}</td></tr>`).join("");
        const radarValues = domainList.map(([key])=>Number.isFinite(d[key])?d[key]:null);
        const radarPoints = radarValues.map((value,index)=>{
            const angle=(-Math.PI/2)+(index*2*Math.PI/5);
            const radius=value===null?0:((value-1)/4)*66;
            return `${100+Math.cos(angle)*radius},${90+Math.sin(angle)*radius}`;
        }).join(" ");
        const radar = `<svg viewBox="0 0 200 180" role="img" aria-label="${label("مخطط وصفي للمجالات الخمسة","Descriptive five-domain chart")}" style="width:100%;max-height:78mm"><polygon points="100,24 163,69 139,143 61,143 37,69" fill="none" stroke="#b9b1a0"/><polygon points="100,57 131,79 119,116 81,116 69,79" fill="none" stroke="#d2ccbf"/><polygon points="${radarPoints}" fill="rgba(183,149,69,.28)" stroke="#98752f" stroke-width="2"/></svg>`;
        pages.push(page(label("ملخص استجاباتك","Your response snapshot"),`<p>${label("هذه الدرجات متوسطات وصفية على مقياس من 1 إلى 5. لا تمثل تشخيصاً أو مقارنة معيارية.","These are descriptive averages on a 1–5 scale. They are not diagnoses or norm-based comparisons.")}</p><table><thead><tr><th>${label("المجال","Domain")}</th><th>${label("المتوسط","Average")}</th></tr></thead><tbody>${domainRows}</tbody></table><h2>${label("قيم تصدرت إجاباتك","Values most emphasized in your responses")}</h2>${radar}<p>${topValues.map(v=>`${safe(v.key.replaceAll("_"," "))} (${scoreText(v.score)})`).join(" • ") || label("لا توجد بيانات كافية","Not enough data")}</p>${prompt(label("قراءة أولية","First reflection"),label("ما النتيجة التي لفتت انتباهي؟ وما المثال الواقعي الذي يؤيدها أو يضيف سياقاً لها؟","Which result caught my attention? What real-life example supports it or adds context?"))}`));
        for (const [key,ar,enName,arDesc,enDesc,arExercise,enExercise] of facetInfo) {
            const v=f[key];
            pages.push(page(`${label("بصمة الشخصية","Personality facet")}: ${label(ar,enName)}`,
             `${bar(v)}<h2>${label("ما الذي يستكشفه هذا البعد؟","What this area explores")}</h2><p>${label(arDesc,enDesc)}</p><h2>${label("قراءة إجاباتك","Reading your responses")}</h2><p>${bandText(v)}</p><div class="notice">${label("استكشاف متوازن","Balanced reflection")}<p>${label("قد يظهر هذا الجانب بشكل مختلف في العمل والمنزل والعلاقات أو تحت الضغط. فكر في موقف محدد قبل أن تعمم النتيجة.","This area may look different at work, at home, in relationships, or under pressure. Consider a specific situation before generalizing.")}</p></div>
             ${prompt(label("قوة أو مورد محتمل","Possible strength or resource"),label("متى ساعدني هذا الجانب؟ ما الذي أفعله بفاعلية عندما أكون في أفضل حالاتي؟","When has this area helped me? What do I do effectively when I am at my best?"))}
             ${prompt(label("تجربة صغيرة","Small experiment"),`${label("هذا الأسبوع، جرّب خطوة واحدة مرتبطة بـ","This week, try one small step related to")} ${label(ar,enName)}: ${label(arExercise,enExercise)}`)}`));
        }
        const ei = [
          ["emotional_self_appraisal","تقييم المشاعر الذاتية","Awareness of your own emotions","تسمية مشاعرك وفهم إشاراتها.","Noticing and naming your own feelings."],
          ["others_emotion_appraisal","ملاحظة مشاعر الآخرين","Awareness of others’ emotions","الانتباه إلى مشاعر الآخرين مع التحقق من فهمك بدلاً من الافتراض.","Noticing others’ feelings while checking your interpretation rather than assuming."],
          ["use_of_emotion","الاستفادة من المشاعر","Using emotion in thinking","ملاحظة كيف تؤثر الحالة العاطفية في التركيز والدافعية.","Noticing how emotional states affect focus and motivation."],
          ["regulation_of_emotion","تنظيم المشاعر","Emotion regulation","اختيار استجابة مناسبة للمشاعر والتعافي بعد الضيق.","Choosing responses to emotions and recovering after distress."]
        ];
        pages.push(page(label("نظامك العاطفي الداخلي","Your emotional self-reflection"),`<p>${label("الوعي العاطفي يتأثر بالسياق والثقافة والخبرة. هذا القسم يعرض استجاباتك لموضوعات محددة ولا يقيس ذكاءً ثابتاً أو قدرة سريرية.","Emotional awareness is shaped by context, culture, and experience. This section reflects responses to specific topics; it does not measure fixed intelligence or clinical ability.")}</p>${ei.map(([k,ar,enN,arD,enD])=>`<div class="score-row"><b>${label(ar,enN)}</b><span>${scoreText(f[k])}</span></div><p>${label(arD,enD)}</p>`).join("")}${prompt(label("سجل لحظة عاطفية","A moment to notice"),label("ما الموقف؟ ما الشعور؟ ما حاجتي أو قيمي في تلك اللحظة؟ كيف أستطيع الاستجابة بوعي؟","What happened? What did I feel? What need or value was present? How could I respond with awareness?"))}`));
        pages.push(page(label("سجل ملاحظة عاطفية لسبعة أيام","Seven-day emotion check-in"),`<p>${label("استخدم الجدول اختيارياً؛ لا تحتاج إلى تسجيل كل شيء. أوقف التمرين إذا زاد ضيقك.","Use this optional log; you do not need to record everything. Stop if it increases distress.")}</p><table><thead><tr><th>${label("اليوم / الموقف","Day / situation")}</th><th>${label("العاطفة وشدتها 1–10","Emotion & intensity 1–10")}</th><th>${label("ما الذي ساعدني؟","What helped?")}</th></tr></thead><tbody>${Array.from({length:7},(_,n)=>`<tr><td>${n+1}</td><td>&nbsp;</td><td>&nbsp;</td></tr>`).join("")}</tbody></table><p>${label("الهدف هو الملاحظة، لا تقييم أدائك أو إجبار نفسك على الشعور بطريقة معينة.","The aim is noticing, not judging your performance or forcing a particular feeling.")}</p>`));
        const att=profile?.attachmentProfile||{};
        const styles={secure:["آمن نسبيّاً","Lower anxiety and avoidance in this response set"],anxious:["قلق / منشغل","Higher anxiety, lower avoidance in this response set"],dismissive:["متجنب / رافض","Lower anxiety, higher avoidance in this response set"],fearful:["قلق ومتجنب","Higher anxiety and avoidance in this response set"]};
        const style=styles[att.style]||["غير محدد","Not available"];
        pages.push(page(label("القرب والعلاقات","Closeness and relationships"),`<p>${label("تصف درجات التعلق ميولاً محتملة في العلاقات القريبة، وليست تصنيفاً ثابتاً أو تشخيصاً. النتائج القريبة من نقطة الفصل تستدعي الحذر في التفسير.","Attachment scores describe possible tendencies in close relationships, not a fixed classification or diagnosis. Scores near a cutoff call for extra caution.")}</p><div class="score-row"><b>${label("قلق التعلق","Attachment anxiety")}</b><span>${scoreText(att.anxiety)}</span></div><div class="score-row"><b>${label("التجنب / عدم الارتياح للقرب","Avoidance / discomfort with closeness")}</b><span>${scoreText(att.avoidance)}</span></div><h2>${label("نمط تقريبي في هذه الإجابات","A tentative pattern in these responses")}</h2><p><b>${label(style[0],style[1])}</b></p><p>${label("النمط مستنتج من متوسطات بنود قصيرة وحدّ فاصل استكشافي. قد يختلف عبر العلاقات والوقت، ولا يحدد قدرتك على تكوين علاقة آمنة.","This pattern is inferred from short item averages and an exploratory cutoff. It may vary across relationships and time, and does not determine your capacity for secure connection.")}</p>${prompt(label("احتياج وحدّ","A need and a boundary"),label("ما الذي يساعدني على الشعور بالأمان في علاقة قريبة؟ كيف أطلبه بوضوح واحترام؟","What helps me feel safe in a close relationship? How can I ask for it clearly and respectfully?"))}`));
        const coping = [
          ["active_coping","المواجهة النشطة","Active coping"],["planning","التخطيط","Planning"],["instrumental_support","الدعم العملي","Practical support"],["emotional_support","الدعم العاطفي","Emotional support"],["venting","التعبير عن المشاعر","Expressing feelings"],["denial","الإنكار","Denial"],["behavioral_disengagement","الانسحاب من المحاولة","Behavioral disengagement"],["self_distraction","الإلهاء الذهني","Mental distraction"],["substitute_escape","الهروب الرقمي أو السلوكي","Digital or behavioral escape"],["spiritual_coping","الممارسة الروحية","Spiritual coping"],["positive_reframing","إعادة التقييم الإيجابي","Positive reframing"],["humor","الفكاهة","Humor"],["acceptance","القبول","Acceptance"],["self_blame","اللوم الذاتي","Self-blame"]
        ];
        const copingSorted=coping.map(([k,ar,enN])=>({k,ar,enN,score:f[k]})).sort((x,y)=>(y.score||0)-(x.score||0));
        pages.push(page(label("المواجهة حسب السياق","Coping in context"),`<p>${label("لا توجد استراتيجية واحدة مناسبة لكل موقف. قيّم ما إذا كان الموقف قابلاً للتغيير، وما إذا كانت الاستراتيجية تعينك فعلاً أو تزيد كلفتها مع الوقت.","No single coping response fits every situation. Consider whether the situation can be changed and whether a response helps or becomes costly over time.")}</p><h2>${label("المرونة","Flexibility")}</h2><p>${profile?.copingFlexibilityPotential?label("إجاباتك تشير إلى حضور كل من المواجهة النشطة والقبول. استكشف كيف تختار بينهما بحسب ما يمكن تغييره وما لا يمكن تغييره.","Your responses show both active coping and acceptance. Explore how you choose between them based on what can and cannot be changed."):label("فكر في التوازن بين اتخاذ خطوة عملية وقبول ما لا يقع ضمن سيطرتك.","Reflect on balancing a practical step with accepting what is outside your control.")}</p><h2>${label("درجات استراتيجياتك","Your strategy averages")}</h2>${copingSorted.map(x=>`<div class="score-row"><span>${label(x.ar,x.enN)}</span><b>${scoreText(x.score)}</b></div>`).join("")}`));
        for (const item of copingSorted) {
          pages.push(page(`${label("أداة مواجهة","Coping response")}: ${label(item.ar,item.enN)}`,`${bar(item.score)}<p>${bandText(item.score)}</p><div class="notice"><b>${label("تذكير سياقي","Context check")}</b><p>${label("قد تكون هذه الاستجابة مفيدة في موقف ومكلفة في آخر. راقب أثرها الفوري وأثرها بعد يوم أو أسبوع، دون لوم.","This response may help in one situation and cost more in another. Notice its immediate effect and its effect a day or week later, without blame.")}</p></div>${prompt(label("متى تفيد؟","When does it help?"),label("ما نوع الموقف الذي تجعل فيه هذه الاستراتيجية الأمور أسهل؟","What kind of situation does this response make easier?"))}${prompt(label("بديل مرن","A flexible alternative"),label("ما خيار آخر صغير يمكنني تجربته إذا لم تعد الاستراتيجية الحالية نافعة؟","What small alternative could I try if the current response stops helping?"))}`));
        }
        const contradictions=[];
        if((f.positive_reframing||0)>=4&&(f.self_blame||0)>=4) contradictions.push(label("قد تجمع إجاباتك بين محاولة إيجاد معنى إيجابي ونقد ذاتي قوي. جرّب الاعتراف بصعوبة الموقف قبل البحث عن درس أو حل.","Your responses may combine a search for positive meaning with strong self-criticism. Try acknowledging the difficulty before looking for a lesson or solution."));
        if((f.emotional_support||0)>=4&&(att.avoidance||0)>=4) contradictions.push(label("قد تظهر رغبة في الدعم إلى جانب عدم ارتياح للقرب. قد يساعدك طلب محدد وبحدود واضحة.","Your responses may show a wish for support alongside discomfort with closeness. A specific request with clear boundaries may help."));
        if(contradictions.length) pages.push(page(label("توازنات وتوترات محتملة","Possible tensions and balances"),`<p>${label("هذه ليست تناقضات مرضية؛ قد تعكس احتياجات مختلفة بحسب الموقف.","These are not pathological contradictions; they may reflect different needs across situations.")}</p><ul>${contradictions.map(x=>`<li>${x}</li>`).join("")}</ul>${prompt(label("تأمل","Reflect"),label("أي الجانبين يحتاج إلى مساحة أو اهتمام أكبر في هذه المرحلة؟","Which side needs more room or attention at this stage?"))}`));
        const valueNames={self_direction:["الاستقلال والتوجيه الذاتي","Self-direction"],stimulation:["التجديد والإثارة","Stimulation"],hedonism:["المتعة والاستمتاع","Hedonism"],achievement_values:["الإنجاز","Achievement"],power:["التأثير والنفوذ","Power and influence"],security:["الأمان والاستقرار","Security"],conformity:["الامتثال والانسجام","Conformity"],tradition:["التقاليد","Tradition"],benevolence:["الإحسان للآخرين","Benevolence"],universalism:["العدالة والشمولية","Universalism"]};
        pages.push(page(label("بوصلة القيم","Values compass"),`<p>${label("القيم أولويات نسبية تتأثر بالمرحلة والظروف. ترتيبك هنا يصف استجاباتك لهذه البنود، ولا يعني أن قيمة منخفضة غير مهمة أخلاقياً أو أنك تفتقر إليها.","Values are relative priorities shaped by life stage and circumstances. This ranking describes your responses to these items; a lower score does not mean a value is morally unimportant or absent from you.")}</p><table><thead><tr><th>${label("القيمة","Value")}</th><th>${label("المتوسط","Average")}</th></tr></thead><tbody>${valueEntries.map(v=>`<tr><td>${label(valueNames[v.key]?.[0]||v.key,valueNames[v.key]?.[1]||v.key)}</td><td>${scoreText(v.score)}</td></tr>`).join("")}</tbody></table><h2>${label("أبرز ثلاث قيم في إجاباتك","Three most emphasized values")}</h2><p>${topValues.map(v=>label(valueNames[v.key]?.[0]||v.key,valueNames[v.key]?.[1]||v.key)).join(" • ")}</p>`));
        for (const v of valueEntries) {
          pages.push(page(`${label("قيمة تستحق التأمل","A value to reflect on")}: ${label(valueNames[v.key]?.[0]||v.key,valueNames[v.key]?.[1]||v.key)}`,`${bar(v.score)}<p>${bandText(v.score)}</p><p>${label("اسأل نفسك كيف تظهر هذه الأولوية عملياً، ومتى تتعارض مع قيمة أخرى أو متطلبات الواقع.","Consider how this priority appears in practice, and when it conflicts with another value or real-world constraints.")}</p>${prompt(label("دليل من حياتي","Evidence from my life"),label("ما قرار حديث يعكس هذه القيمة؟ ما الثمن أو التنازل الذي رافقه؟","What recent decision reflected this value? What tradeoff came with it?"))}${prompt(label("خطوة متوافقة","A values-aligned step"),label("ما خطوة صغيرة أستطيع اتخاذها هذا الشهر تعبر عنها بواقعية؟","What small, realistic step could I take this month that expresses it?"))}`));
        }
        const pair=topValues.slice(0,2).map(v=>label(valueNames[v.key]?.[0]||v.key,valueNames[v.key]?.[1]||v.key));
        pages.push(page(label("التكامل: ما الذي يهمك ولماذا","Integration: what matters and why"),`<h2>${label("قيمك البارزة","Your prominent values")}</h2><p>${pair.join(" + ") || label("غير متاح","Not available")}</p><p>${label("قد تعكس هذه المجموعة ما تبحث عنه في اختياراتك، لكنها ليست تفسيراً وحيداً لدوافعك. تحقق منها عبر أمثلة من حياتك.","This combination may reflect what you seek in your choices, but it is not the only explanation of your motives. Check it against real examples.")}</p>${prompt(label("توافق بيئي","Environment fit"),label("ما خصائص بيئة العمل أو الحياة التي تدعم هذه القيم؟ وما القيود التي تستطيع قبولها؟","What features of a work or life setting support these values? Which constraints can you accept?"))}
        <h2>${label("نقاط قوة واحتياجات نمو للتأمل","Strengths and growth needs to explore")}</h2><ul><li>${label("مورد محتمل: استخدم أعلى مجال لديك في سياق يناسبك، ولا تحوله إلى مطلب دائم من نفسك.","Possible resource: use your highest domain in a setting that fits, without turning it into a constant demand on yourself.")}</li><li>${label("مجال نمو: اختر بُعداً واحداً أقل حضوراً واسأل إن كان مهماً لهدفك الحالي، بدلاً من محاولة تغيير كل شيء.","Growth area: choose one less prominent area and ask whether it matters to your current goal, rather than trying to change everything.")}</li></ul>`));
        const topFacet=facetInfo.map(x=>({key:x[0],label:label(x[1],x[2]),score:f[x[0]]})).filter(x=>Number.isFinite(x.score)).sort((x,y)=>y.score-x.score)[0];
        const growthFacet=facetInfo.map(x=>({key:x[0],label:label(x[1],x[2]),score:f[x[0]]})).filter(x=>Number.isFinite(x.score)).sort((x,y)=>x.score-y.score)[0];
        pages.push(page(label("خطة نمو مرنة لمدة 90 يوماً","A flexible 90-day growth plan"),`<p>${label("اختر هدفاً واحداً قابلاً للمراجعة؛ الخطة اقتراح للتأمل وليست تدخلاً علاجياً أو وعداً بنتيجة.","Choose one revisable goal; this plan is a reflection aid, not treatment or a promise of an outcome.")}</p><h2>${label("الأسابيع 1–4: الملاحظة","Weeks 1–4: notice")}</h2><p>${label("سجّل موقفاً أسبوعياً يبرز فيه","Record one weekly situation involving")} ${safe(topFacet?.label||label("أحد مواردك","a resource"))}.</p><h2>${label("الأسابيع 5–8: التجربة","Weeks 5–8: experiment")}</h2><p>${label("جرّب خطوة صغيرة في مجال","Try a small step in")} ${safe(growthFacet?.label||label("مجال نمو تختاره","a growth area you choose"))}.</p><h2>${label("الأسابيع 9–12: المراجعة","Weeks 9–12: review")}</h2><p>${label("راجع ما ساعدك وعدّل الهدف ليناسب وقتك ومواردك. الاستمرار أو تغيير الخطة كلاهما خياران.","Review what helped and adjust the goal to your time and resources. Continuing or changing the plan are both valid options.")}</p>${prompt(label("هدف قابل للقياس","A measurable goal"),label("ما الذي سأفعله؟ متى؟ كيف سأعرف أن الخطوة مناسبة لي؟","What will I do? When? How will I know whether this step fits me?"))}`));
        pages.push(page(label("خطة العمل: خطوة صغيرة","Action plan: a small step"),`<table><tbody><tr><th>${label("هدفي","My goal")}</th><td style="height:44px"></td></tr><tr><th>${label("الخطوة الأولى","First step")}</th><td style="height:44px"></td></tr><tr><th>${label("موعد المراجعة","Review date")}</th><td style="height:44px"></td></tr><tr><th>${label("ما قد يعطلني؟","What might get in the way?")}</th><td style="height:44px"></td></tr><tr><th>${label("مصدر الدعم","Support I can use")}</th><td style="height:44px"></td></tr></tbody></table>${prompt(label("ملاحظة","Notes"),label("ما الذي أريد تذكره عندما أراجع الخطة؟","What do I want to remember when I review this plan?"))}`));
        const questionList = window.ASSESSMENT_QUESTIONS || [];
        for (let start=0; start<questionList.length; start+=18) {
            const chunk=questionList.slice(start,start+18);
            const rows=chunk.map((q,index)=>{
                const answer=answers?.[q.id];
                const statement=q.text?.[lang]||q.text?.en||q.text?.ar||q.id;
                const selected=Number.isFinite(answer?.raw)?answer.raw:label("غير مجاب","Unanswered");
                return `<tr><td>${start+index+1}</td><td>${safe(statement)}</td><td>${selected}</td></tr>`;
            }).join("");
            pages.push(page(`${label("سجل إجابات البنود","Item-level response record")} (${start+1}–${start+chunk.length})`,`<p>${label("يُدرج هذا السجل إجاباتك كما اخترتها، لأغراض المراجعة الشفافة فقط. البنود ليست تشخيصاً.","This record lists your selected responses for transparent review. The items are not diagnostic.")}</p><table class="answer-table"><thead><tr><th>#</th><th>${label("العبارة","Item")}</th><th>${label("اختيارك 1–5","Your choice 1–5")}</th></tr></thead><tbody>${rows}</tbody></table>`));
        }
        const refs = [
          "Soto, C. J., & John, O. P. (2017). The Next Big Five Inventory (BFI-2). Journal of Personality and Social Psychology, 113(1), 117–143.",
          "Wong, C.-S., & Law, K. S. (2002). The effects of leader and follower emotional intelligence on performance and attitude. The Leadership Quarterly, 13(3), 243–274.",
          "Wei, M., Russell, D. W., Mallinckrodt, B., & Vogel, D. L. (2007). The Experiences in Close Relationships Scale (ECR)-short form. Journal of Personality Assessment, 88(2), 187–204.",
          "Carver, C. S. (1997). You want to measure coping but your protocol's too long: Consider the Brief COPE. International Journal of Behavioral Medicine, 4, 92–100.",
          "Schwartz, S. H. (2012). An overview of the Schwartz theory of basic values. Online Readings in Psychology and Culture, 2(1)."
        ];
        pages.push(page(label("الأطر والمراجع","Frameworks and references"),`<p>${label("تصف المراجع أطر الإلهام النظري. بنود الموقع صياغات استكشافية خاصة، وليست ترجمة معيارية أو تطبيقاً موثقاً لأي من هذه المقاييس. لا توجد في هذه الأداة معايير سكانية أو أدلة منشورة على خصائصها السيكومترية.","These references identify theoretical frameworks that inspired the material. The site’s items are original exploratory wording, not standardized translations or documented administrations of these measures. This tool has no population norms or published psychometric evidence.")}</p><ol>${refs.map(r=>`<li>${safe(r)}</li>`).join("")}</ol><h2>${label("مسرد مختصر","Brief glossary")}</h2><p>${label("المتوسط الوصفي: متوسط إجابات هذا التمرين. إطار نظري: فكرة بحثية تساعد على تنظيم الأسئلة. التعلق: مفاهيم تتناول خبرات القرب في العلاقات. المواجهة: استجابات الشخص لمطالب أو ضغوط موقف ما.","Descriptive average: the mean of responses in this exercise. Theoretical framework: a research idea used to organize questions. Attachment: concepts about experiences of closeness in relationships. Coping: responses to demands or stressors in a situation.")}</p>`));
        for(let n=1;n<=7;n++) pages.push(page(`${label("صفحة تدوين","Journal page")} ${n}`,`<p>${label("اكتب بحرية. يمكنك استخدام هذه الصفحة لتسجيل ملاحظة أو سؤال أو فكرة ترغب في العودة إليها.","Write freely. Use this page for a note, question, or idea you want to revisit.")}</p><div class="journal-lines"></div>`));
        const css = `<style>
          *{box-sizing:border-box}body{margin:0;background:#e8e5df;color:#25231f;font-family:Arial,"Noto Naskh Arabic",sans-serif;font-size:12pt;line-height:1.65}
          #bookDocument{width:210mm;margin:auto;background:#fff} .book-page{width:210mm;min-height:285mm;padding:18mm 19mm 17mm;position:relative;break-after:page;page-break-after:always;background:#fff}
          .book-page:last-child{break-after:auto;page-break-after:auto}header{border-bottom:1px solid #c9a95b;padding-bottom:8mm;margin-bottom:7mm}header small{color:#8a6a27;letter-spacing:.08em;font-size:8pt}h1{font-size:22pt;line-height:1.3;margin:5mm 0 0}h2{font-size:15pt;margin:6mm 0 2mm;color:#70531e}p{margin:2mm 0 4mm}li{margin-bottom:3mm}.cover{display:flex;flex-direction:column;justify-content:center;text-align:center;background:#25231f;color:#fff}.cover h1{font-size:30pt;color:#d4b45f;margin:18mm 0}.cover h2{color:#fff}.cover p,.cover small{color:#eee}.score{margin:4mm 0;padding:4mm;background:#f7f3e8;border:1px solid #e1d4ac;border-radius:3mm}.score>div{height:3mm;background:#e4dfd3;margin:3mm 0}.score i{display:block;height:100%;background:#b79545}.score small{font-size:8pt;color:#6a655b}.notice{border-inline-start:3px solid #b79545;background:#fbf8ef;padding:4mm;margin:4mm 0}.prompt{border:1px solid #ded9cd;padding:4mm;margin-top:4mm;min-height:38mm}.write-lines{height:23mm;margin-top:3mm;background:repeating-linear-gradient(to bottom,transparent 0,transparent 7mm,#ddd 7.2mm)}.journal-lines{height:220mm;background:repeating-linear-gradient(to bottom,transparent 0,transparent 9mm,#ccc 9.2mm)}table{width:100%;border-collapse:collapse;margin:5mm 0}td,th{border:1px solid #d5d0c6;padding:3mm;text-align:start}th{background:#f5f0e3}.score-row{display:flex;justify-content:space-between;border-bottom:1px solid #ddd;padding:2.5mm 0}.page-content{padding-bottom:5mm}.answer-table{font-size:8pt;line-height:1.35}.answer-table td,.answer-table th{padding:1.5mm}
          [dir="rtl"]{direction:rtl;text-align:right}[dir="ltr"]{direction:ltr;text-align:left}
          @media print{body{background:#fff}#bookDocument{margin:0;width:210mm}.book-page{margin:0;box-shadow:none}}
        </style>`;
        const direction=en?"ltr":"rtl";
        return `<div id="bookDocument" dir="${direction}">${css}${pages.join("")}</div>`;
    },
};
window.BookContentGenerator = BookContentGenerator;

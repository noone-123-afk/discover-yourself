// Public preview only. The paid full book is delivered manually after payment is verified.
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
        const whatsappText = encodeURIComponent(isEn
            ? "Hello, I would like to purchase the personalized self-reflection book for $10. Please let me know the available payment methods. I understand the full PDF is sent after payment is manually verified."
            : "مرحباً، أرغب بشراء كتاب الاستكشاف الذاتي المخصص بسعر 10 دولارات. يرجى إبلاغي بطرق الدفع المتاحة. أعلم أن النسخة الكاملة تُرسل بعد التحقق اليدوي من الدفع.");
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
                    ? "This preview shows the chapter themes and a short sample. The full personalized PDF is not displayed or downloadable here. It is sent by the site supervisor after payment is manually confirmed."
                    : "تعرض هذه المعاينة موضوعات الفصول ونبذة قصيرة فقط. لا تظهر النسخة الشخصية الكاملة هنا ولا تتاح للتنزيل؛ ترسلها مشرفة الموقع بعد التحقق اليدوي من الدفع."}</p>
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
            <section class="p-6 border-2 border-amber-700 rounded-2xl space-y-3">
                <h2 class="text-xl font-bold">${isEn ? "Full book · $10 USD" : "الكتاب الكامل · 10 دولارات أمريكية"}</h2>
                <p>${isEn
                    ? "Contact the site supervisor on WhatsApp to choose a payment method. After payment is received and manually approved, the full PDF will be sent to you via WhatsApp or email."
                    : "تواصل مع مشرفة الموقع عبر واتساب لاختيار طريقة الدفع. بعد استلام المبلغ والموافقة عليه يدوياً، تُرسل إليك نسخة PDF كاملة عبر واتساب أو البريد الإلكتروني."}</p>
                <a class="inline-block px-5 py-3 rounded-xl bg-stone-900 text-white font-bold" target="_blank" rel="noopener noreferrer" href="https://wa.me/962770795947?text=${whatsappText}">${isEn ? "WhatsApp: +962 77 079 5947" : "واتساب: ‎+962 77 079 5947"}</a>
                <p class="text-sm">${isEn ? "Email for book delivery: " : "البريد الإلكتروني لإرسال الكتاب: "}<a class="underline" href="mailto:one497303@gmail.com">one497303@gmail.com</a></p>
                <p class="text-xs text-stone-600">${isEn ? "This site does not process payments or automatically verify them. Delivery is handled manually by the site supervisor." : "لا يعالج الموقع المدفوعات ولا يتحقق منها تلقائياً؛ تتولى مشرفة الموقع الإرسال يدوياً."}</p>
            </section>
        </article>`;
    }
};
window.BookContentGenerator = BookContentGenerator;

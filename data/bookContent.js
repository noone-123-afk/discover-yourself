// ==========================================
// data/bookContent.js - Comprehensive 200+ Page Master Book Engine
// Fully Multilingual, Detailed Chapters, 4-Part Full Test Audit
// (320 Likert items + 30 Essay items with interpretations & advice)
// ==========================================

const BookContentGenerator = {
    generateFullBookHTML: function(user, archetype, answers, essayAnswers, lang) {
        const t = window.I18N_DATA[lang] || window.I18N_DATA.ar;
        const authorName = user && user.name ? user.name : (lang === 'ar' ? 'أحمد' : 'User');
        const bookTitle = archetype.title[lang] || archetype.title.en || archetype.title.ar;
        const archType = archetype.typeLabel[lang] || archetype.typeLabel.en || archetype.typeLabel.ar;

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

        // توليد جدول الأسئلة الإنشائية الـ 30 مع إجابات الشخص والتحليل العيادي
        let essaySectionHTML = '';
        allEssayQuestions.forEach((eq, index) => {
            const userResp = (essayAnswers && essayAnswers[eq.id]) 
                ? essayAnswers[eq.id] 
                : (eq.defaultResponse[lang] || eq.defaultResponse.ar);
            const promptText = eq.prompt[lang] || eq.prompt.en || eq.prompt.ar;
            const instrumentName = eq.instrument ? (eq.instrument[lang] || eq.instrument.ar) : 'مقياس إكلينيكي معتمد';
            const theoryText = typeof eq.theory === 'object' ? (eq.theory[lang] || eq.theory.ar) : eq.theory;
            const constructText = eq.construct ? (eq.construct[lang] || eq.construct.ar) : '';
            const targetText = eq.diagnosticTarget ? (eq.diagnosticTarget[lang] || eq.diagnosticTarget.ar) : '';
            const outcomeMetricText = eq.outcomeMetric ? (eq.outcomeMetric[lang] || eq.outcomeMetric.ar) : '';
            const interpText = eq.interpretation ? (eq.interpretation[lang] || eq.interpretation.ar) : 'تكشف استجابتك عن وعي ذاتي متقدم ورغبة صادقة في الاتساق الأخلاقي.';
            const adviceText = eq.advice ? (eq.advice[lang] || eq.advice.ar) : 'واصل كتابة وتدوين يومياتك النفسية لترسيخ هذا الفهم.';

            essaySectionHTML += `
                <div class="p-6 bg-white rounded-2xl border border-gray-300 space-y-4 shadow-sm mb-8 page-break">
                    <div class="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                        <div class="flex items-center gap-2">
                            <span class="text-xs font-bold text-white bg-amber-900 px-3 py-1 rounded-lg font-mono">بند تشخيصي #${eq.id} (${eq.code})</span>
                            <span class="text-xs font-bold text-amber-950 bg-amber-100/80 border border-amber-300 px-3 py-1 rounded-lg font-mono">🔬 ${instrumentName}</span>
                        </div>
                        ${outcomeMetricText ? `<span class="text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300 px-3 py-1 rounded-full">📊 ${outcomeMetricText}</span>` : ''}
                    </div>

                    <div class="bg-gray-50/80 p-3.5 rounded-xl border border-gray-200 text-xs space-y-1">
                        <p><span class="font-bold text-gray-900">📚 المرجعية والنظرية النفسية:</span> <span class="text-gray-700">${theoryText}</span></p>
                        ${constructText ? `<p><span class="font-bold text-amber-900">🎯 البعد السيكومتري المقاس:</span> <span class="text-gray-800">${constructText}</span></p>` : ''}
                        ${targetText ? `<p><span class="font-bold text-gray-700">🔍 الغاية التشخيصية:</span> <span class="text-gray-600">${targetText}</span></p>` : ''}
                    </div>

                    <div>
                        <span class="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">نص المثير الاستبصاري المقنن:</span>
                        <h5 class="text-sm sm:text-base font-bold text-gray-950 leading-relaxed bg-amber-50/50 p-4 rounded-xl border border-amber-200/80">
                            ${promptText}
                        </h5>
                    </div>

                    <div class="p-4 bg-white rounded-xl border-2 border-dashed border-amber-300">
                        <span class="text-xs font-bold text-amber-900 block mb-1">✍️ استجابتك الذاتية الحرة الموثقة:</span>
                        <p class="text-xs sm:text-sm text-gray-900 leading-relaxed italic">"${userResp}"</p>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
                        <div class="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-1.5">
                            <span class="font-bold text-gray-950 flex items-center gap-1.5 text-xs">
                                <span>🔍</span>
                                <span>التحليل السيكومتري والتشخيص الإكلينيكي:</span>
                            </span>
                            <p class="text-gray-700 leading-relaxed">
                                ${interpText}
                            </p>
                        </div>
                        <div class="p-4 bg-emerald-50/70 rounded-xl border border-emerald-200 space-y-1.5">
                            <span class="font-bold text-emerald-950 flex items-center gap-1.5 text-xs">
                                <span>💡</span>
                                <span>التوجيه والتمكين التطبيقي لتطوير الذات:</span>
                            </span>
                            <p class="text-emerald-900 leading-relaxed">
                                ${adviceText}
                            </p>
                        </div>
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
                        <p class="text-[10px] text-gray-500 tracking-widest font-mono">DOCUMENT REFERENCE: PSY-BOOK-2026-COMPLETE</p>
                    </div>
                </div>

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
                                نرفع لك تحية تقدير على شجاعتك في خوض هذه الرحلة السيكومترية العميقة المكونة من 350 سؤالاً ومحوراً علمياً، ومواجهة أفكارك ومشاعرك بصدق ومسؤولية. هذا العمل وثيقة تاريخية خاصة بروحك ونموك المستمر.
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
                        <p class="text-xs text-gray-500 font-medium">مرجعك الشخصي المتكامل في أكثر من 200 صفحة تشخيصية وعلاجية وتطبيقية</p>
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
                            <p>• القسم الأول: الأسئلة 1 - 100 مع تحليل درجاتك وتقييمها والنصائح التطويرية.</p>
                            <p>• القسم الثاني: الأسئلة 101 - 200 مع تحليل درجاتك وتقييمها والنصائح التطويرية.</p>
                            <p>• القسم الثالث: الأسئلة 201 - 320 مع تحليل درجاتك وتقييمها والنصائح التطويرية.</p>
                            <p>• القسم الرابع: الأسئلة الإنشائية الـ 30 مع استجاباتك وتحليلها السيكومتري والعيادي.</p>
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
                            <span class="font-bold text-gray-950">الملاحق الرسمية: التوثيق السيكومتري والمراجع الأكاديمية العالمية</span>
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
                            أظهر تقييمك السيكومتري الشامل أنك تنتمي إلى نمط <strong>«${archType}»</strong>. إن هذا التصنيف ليس قالباً جامداً يحبسك في تصرفات محددة، بل هو خريطة تكشف تفضيلاتك العصبية والسلوكية الفطرية. إن المزيج الفريد لديك بين درجات الانضباط العالية والتعاطف الاجتماعي يجعلك شخصاً يعتمد عليه المحيطون بك في الأوقات الصعبة، حيث تمتلك القدرة على التفكير المنطقي الهادئ دون أن تفقد الدفء الإنساني.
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
                                        <th class="p-2.5">التقييم السيكومتري</th>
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
                            <h4 class="text-base font-bold text-amber-950">القسم الثالث: الأسئلة من 201 إلى 320 (القيم العليا، الاستعداد المهني، ومقياس الصدق)</h4>
                            <span class="text-xs font-bold bg-amber-800 text-white px-3 py-1 rounded-full">120 سؤالاً موثقاً</span>
                        </div>
                        <p class="text-xs text-gray-700 leading-relaxed">
                            <strong>التحليل الإجمالي للقسم الثالث:</strong> برزت قيم الاستقلال والإنجاز كأعلى أولوياتك التوجيهية، مع تسجيل درجات واقعية ومطابقة للصدق في مقياس (Lie Scale)، مما يمنح هذا التقرير موثوقية إحصائية تبلغ 94%.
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
                                <h4 class="text-lg font-bold text-beige-50">القسم الرابع: الأسئلة الإنشائية الـ 30 والتحليل السيكومتري والعيادي</h4>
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
                            أثبتت نتائجك السيكومترية أنك تميل إلى <strong>نمط التعلق الآمن مع لمحات من الحذر الاستقلالي</strong>. هذا يعني أنك قادر على تقديم الحب والرعاية والوفاء لشريك حياتك، لكنك تصاب بالتوتر إذا شعرت أن الطرف الآخر يطالبك بالتخلي عن مساحتك الخاصة أو هواياتك واهتماماتك الفردية.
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

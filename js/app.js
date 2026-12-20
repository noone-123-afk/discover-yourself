// ==========================================
// js/app.js - Main Application Controller
// Five core exploratory axes (136 Likert items)
// Self-exploration results and a public book preview
// ==========================================

let currentLang = 'ar';
const SUPPORTED_LANGUAGES = new Set(['ar','en']);
let currentUser = JSON.parse(localStorage.getItem('psy_user')) || null;
let currentQuestionIndex = parseInt(localStorage.getItem('psy_current_q_values_exploration_v6')) || 0;
let userAnswers = JSON.parse(localStorage.getItem('psy_answers_values_exploration_v6')) || {};
let activeProfileResult = null;

const TOTAL_ASSESSMENT_ITEMS = 136; // 60 Big Five + 16 emotional + 12 relationships + 28 coping + 20 values

document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('psy_cookies_accepted')) {
        const banner = document.getElementById('cookieBanner');
        if (banner) banner.style.display = 'none';
    }

    if (currentUser) {
        updateUserUI();
    }

    applyLanguage(currentLang);
});

function setLikertScaleForAxis(axis) {
    const copingLabels = {
        ar: ['لم أفعل هذا أبداً', 'فعلته نادراً', 'فعلته أحياناً', 'فعلته كثيراً', 'فعلته كثيراً جداً'],
        en: ['Not at all', 'Rarely', 'Sometimes', 'Often', 'Very often'],
        fr: ['Jamais', 'Rarement', 'Parfois', 'Souvent', 'Très souvent'],
        hi: ['बिल्कुल नहीं', 'शायद ही कभी', 'कभी-कभी', 'अक्सर', 'बहुत अक्सर'],
        de: ['Gar nicht', 'Selten', 'Manchmal', 'Oft', 'Sehr oft']
    };
    const valueLabels = {
        ar: ['لا يشبهني أبداً', 'يشبهني قليلاً', 'يشبهني إلى حد ما', 'يشبهني كثيراً', 'يشبهني تماماً'],
        en: ['Not like me at all', 'A little like me', 'Somewhat like me', 'Much like me', 'Very much like me'],
        fr: ['Pas du tout comme moi', 'Un peu comme moi', 'Assez comme moi', 'Beaucoup comme moi', 'Tout à fait comme moi'],
        hi: ['बिल्कुल मेरे जैसा नहीं', 'थोड़ा मेरे जैसा', 'कुछ हद तक मेरे जैसा', 'काफी मेरे जैसा', 'पूरी तरह मेरे जैसा'],
        de: ['Gar nicht wie ich', 'Ein wenig wie ich', 'Etwas wie ich', 'Sehr wie ich', 'Ganz wie ich']
    };
    const labels = axis === 'coping'
        ? (copingLabels[currentLang] || copingLabels.ar)
        : axis === 'motivation'
            ? (valueLabels[currentLang] || valueLabels.ar)
            : (window.I18N_DATA[currentLang]?.assessment?.likert || window.I18N_DATA.ar.assessment.likert).map(item => item.label);
    labels.forEach((label,index) => {
        const element = document.getElementById(`likert-${index+1}`);
        if (element) element.innerText = label;
    });
}

// تطبيق اللغة على كافة عناصر الصفحة
function applyLanguage(lang) {
    if (!SUPPORTED_LANGUAGES.has(lang)) lang = 'en';
    currentLang = lang;
    const t = window.I18N_DATA[lang];
    if (!t) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.title = t.pageTitle;

    // ترويسة وهوية الموقع
    const brandTitle = document.getElementById('brandTitle');
    if (brandTitle) brandTitle.innerText = t.appName;
    const brandSub = document.getElementById('brandSub');
    if (brandSub) brandSub.innerText = t.appSubtitle;
    const brandLetter = document.getElementById('brandLogoLetter');
    if (brandLetter) brandLetter.innerText = t.brandLetter;
    const footerLetter = document.getElementById('footerLogoLetter');
    if (footerLetter) footerLetter.innerText = t.brandLetter;

    // روابط التنقل
    document.getElementById('nav-home').innerText = t.nav.home;
    document.getElementById('nav-test').innerText = t.nav.assessment;
    document.getElementById('nav-about').innerText = t.nav.about;
    document.getElementById('nav-privacy').innerText = t.nav.privacy;
    document.getElementById('nav-contact').innerText = t.nav.contact;

    // شريط الكوكيز
    document.getElementById('clinical-disclaimer-title').innerText = t.disclaimer.title;
    document.getElementById('clinical-disclaimer-body').innerText = t.disclaimer.body;
    document.getElementById('footer-disclaimer').innerText = t.disclaimer.body;

    document.getElementById('t-cookie-title').innerText = t.cookie.title;
    document.getElementById('t-cookie-desc').innerText = t.cookie.desc;
    document.getElementById('t-cookie-accept').innerText = t.cookie.accept;
    document.getElementById('t-cookie-reject').innerText = t.cookie.reject;
    document.getElementById('t-cookie-more').innerText = t.cookie.details;

    // واجهة الصفحة الرئيسية
    document.getElementById('hero-badge').innerText = t.hero.badge;
    document.getElementById('hero-title').innerHTML = t.hero.title;
    document.getElementById('hero-desc').innerText = t.hero.desc;
    document.getElementById('btn-start-hero').innerText = t.hero.btnStart;
    document.getElementById('btn-resume-hero').innerText = t.hero.btnResume;

    document.getElementById('stat-1-label').innerText = t.hero.stat1Label;
    document.getElementById('stat-2-label').innerText = t.hero.stat2Label;
    document.getElementById('stat-3-label').innerText = t.hero.stat3Label;

    // بطاقة الدخول السريع
    document.getElementById('auth-title').innerText = t.auth.title;
    document.getElementById('auth-subtitle').innerText = t.auth.subtitle;
    document.getElementById('lbl-name').innerText = t.auth.nameLabel;
    document.getElementById('inputName').placeholder = t.auth.namePlaceholder;
    document.getElementById('lbl-email').innerText = t.auth.emailLabel;
    document.getElementById('btn-auth-submit').innerText = t.auth.btnSubmit;
    document.getElementById('auth-agree-text').innerText = t.auth.agreeText;

    // واجهة الاختبار
    document.getElementById('btn-save-progress').innerText = t.assessment.btnSave;
    document.getElementById('btnPrev').innerText = t.assessment.btnPrev;
    for (let i = 1; i <= 5; i++) {
        const item = t.assessment.likert[i - 1];
        const el = document.getElementById(`likert-${i}`);
        if (el) el.innerText = item.label;
    }
    const activeQuestionForScale = window.ASSESSMENT_QUESTIONS[currentQuestionIndex];
    if (activeQuestionForScale) setLikertScaleForAxis(activeQuestionForScale.axis);

    // نافذة الاستئناف
    document.getElementById('resumeModalTitle').innerText = t.assessment.resumeModalTitle;
    document.getElementById('resumeModalDesc').innerText = t.assessment.resumeModalDesc;
    document.getElementById('resumeCodeInput').placeholder = t.assessment.resumeInputPlaceholder;
    document.getElementById('btnApplyResume').innerText = t.assessment.resumeBtn;
    document.getElementById('btnCancelResume').innerText = t.assessment.cancelBtn;

    // شاشة التقرير والكتاب
    document.getElementById('reportBannerBadge').innerText = t.report.bannerBadge;
    document.getElementById('reportBannerTitlePrefix').innerText = t.report.bannerTitle;
    document.getElementById('reportBannerDesc').innerText = t.report.bannerDesc;
    document.getElementById('btnScrollBook').innerText = t.report.btnGoToBook;

    document.getElementById('reportArchetypeBadge').innerText = t.report.archetypeBadge;
    document.getElementById('lblConfidence').innerText = t.report.confidenceLabel;
    document.getElementById('radarMapTitle').innerText = t.report.radarTitle;
    document.getElementById('swotMapTitle').innerText = t.report.swotTitle;
    const reportTextIds = currentLang === "en" ? {
        facetScoresTitle: t.report.facetScoresTitle, facetScoresIntro: t.report.facetScoresIntro, facetDomainsSubhead: t.report.facetDomainsSubhead,
        eqPanelTitle: t.report.eqPanelTitle, eqPanelDesc: t.report.eqPanelDesc, attachmentIntro: t.report.attachmentIntro,
        attachmentCutoffNote: t.report.attachmentCutoffNote, copingIntro: t.report.copingIntro, copingGroupingNote: t.report.copingGroupingNote,
        attachmentProfileTitle: 'Close-relationship self-reflection', copingProfileTitle: 'Coping responses in context'
    } : {
        facetScoresTitle: 'ملف السمات والمهارات العاطفية',
        facetScoresIntro: 'هذه صياغات أصلية مستوحاة من مجالات نموذج السمات الخمس، وليست نسخة BFI-2 الرسمية ولا مقياساً عربياً مقنناً. الدرجات وصفية لإجاباتك ولا تقارن بمعايير سكانية أو تشخّص حالة.',
        facetDomainsSubhead: 'أبعاد السمات الخمس',
        eqPanelTitle: 'الاستكشاف العاطفي: أربعة أبعاد',
        eqPanelDesc: 'محور أصلي من 16 عبارة مستوحاة من بنية WLEIS، بمقياس خماسي وصياغات معكوسة خاصة بهذه المنصة؛ ليس تطبيقاً معيارياً أو ترجمة معتمدة للمقياس.',
        attachmentIntro: 'عبارات أصلية من 12 بنداً مستوحاة من بُعدي القلق والتجنب في أبحاث العلاقات القريبة. ليست نسخة ECR-S/ECR-R-12 الرسمية ولا ترجمة عربية متحققة. يُقرأ المتوسطان وصفياً، ويتغير الشعور بالقرب باختلاف العلاقة والسياق.',
        attachmentCutoffNote: 'تستخدم الأرباع نقطة المنتصف (3 من 5) كقاعدة وصفية داخل الموقع، لا كحد معياري. إذا كانت الدرجة قريبة من المنتصف فقد يتغير اسم الربع بفارق صغير في الإجابات.',
        copingIntro: '28 عبارة أصلية مستوحاة من مجالات Brief COPE، مع إضافة إلهاء رقمي/سلوكي بدلاً من أسئلة تعاطي المواد. ليست بنود المقياس الرسمي ولا تستخدم معاييره. تُعرض متوسطات الاستراتيجيات كلٌّ على حدة، فطريقة المواجهة قد تفيد أو تعيق بحسب الظرف والجرعة والسياق.',
        copingGroupingNote: 'المجموعات الثلاث منظور وصفي من إعداد المنصة، وليست درجات كلية معيارية. لا توجد هنا درجة كلية واحدة للمواجهة، ولا تُفسر النتائج كتشخيص.',
        attachmentProfileTitle: 'استكشاف القرب والأمان في العلاقات', copingProfileTitle: 'استراتيجياتك في مواجهة الضغط'
    };
    Object.entries(reportTextIds).forEach(([id,text])=>{ const el=document.getElementById(id); if(el) el.innerText=text; });

    document.getElementById('swotSTitle').innerText = `✅ ${t.report.swotS}`;
    document.getElementById('swotWTitle').innerText = `⚠️ ${t.report.swotW}`;
    document.getElementById('swotOTitle').innerText = `🚀 ${t.report.swotO}`;
    document.getElementById('swotTTitle').innerText = `🛡️ ${t.report.swotT}`;

    // استوديو الكتاب
    document.getElementById('bookEditionBadge').innerText = t.book.badge;
    document.getElementById('bookMainHeadingPrefix').innerText = t.book.mainTitle;
    document.getElementById('bookSubHeadingDesc').innerText = t.book.subtitleDesc;
    document.getElementById('coverTagLabel').innerText = t.book.coverTag;
    document.getElementById('coverPublisherLabel').innerText = t.book.publisher;
    document.getElementById('dedicationHeading').innerText = t.book.dedicationTitle;
    document.getElementById('bookDedicationText').innerText = `"${t.book.dedicationBody}"`;
    document.getElementById('tocHeaderTitle').innerText = t.book.tocTitle;
    const bookTextIds = {
        bookPreviewNotice: t.book.fullBookNote,
        bookOrderTitle: t.book.bookOrderTitle,
        bookOrderDescription: t.book.bookOrderDescription,
        bookWhatsAppLink: t.book.bookWhatsAppLabel,
        bookEmailLink: t.book.bookEmailLabel,
        bookOrderManualNote: t.book.bookOrderManualNote,
        emailBookConsentTitle: t.book.emailBookConsentTitle,
        emailBookConsentText: t.book.emailBookConsentText,
        emailBookPanelTitle: t.book.emailBookPanelTitle,
        emailBookPanelText: t.book.emailBookPanelText,
        emailBookConsentAfterText: t.book.emailBookConsentAfterText,
        btnEmailBook: t.book.emailBookSendButton,
        readerBookTitle: t.book.readerTitle,
        readerBookSubtitle: t.book.readerSubtitle,
        supervisorTitle: t.about.supervisorTitle,
        supervisorCredentials: t.about.supervisorCredentials,
        supervisorClarification: t.about.supervisorClarification,
        supervisorContact: t.about.supervisorContact,
        supervisorEmailLink: t.about.supervisorEmailLabel,
        contactSupervisorEmailLink: t.about.supervisorEmailLabel
    };
    Object.entries(bookTextIds).forEach(([id,text])=>{const el=document.getElementById(id);if(el)el.innerText=text;});
    const afterConsent = document.getElementById('emailBookConsentAfter');
    if (afterConsent && currentUser?.bookEmailConsent) afterConsent.checked = true;

    document.getElementById('btnDownloadBook').innerText = t.book.btnDownload;
    document.getElementById('btnCustomizeBook').innerText = t.book.btnCustomize;

    // محرر الكتاب
    document.getElementById('editModalHeaderTitle').innerText = t.book.editModalTitle;
    document.getElementById('lblEditBookTitle').innerText = t.book.editTitleLabel;
    document.getElementById('lblEditBookAuthor').innerText = t.book.editAuthorLabel;
    document.getElementById('lblEditBookDedication').innerText = t.book.editDedicationLabel;
    document.getElementById('btnSaveBookEdits').innerText = t.book.saveEditsBtn;
    const btnCancelEdits = document.getElementById('btnCancelBookEdits');
    if (btnCancelEdits) btnCancelEdits.innerText = t.book.cancelEditsBtn;

    // قسم من نحن والخصوصية وتواصل
    document.getElementById('about-title').innerText = t.about.title;
    document.getElementById('about-sub').innerText = t.about.sub;
    document.getElementById('about-p1').innerText = t.about.p1;
    document.getElementById('about-c1-t').innerText = t.about.card1Title;
    document.getElementById('about-c1-d').innerText = t.about.card1Desc;
    document.getElementById('about-c2-t').innerText = t.about.card2Title;
    document.getElementById('about-c2-d').innerText = t.about.card2Desc;
    document.getElementById('about-c3-t').innerText = t.about.card3Title;
    document.getElementById('about-c3-d').innerText = t.about.card3Desc;

    document.getElementById('privacy-title').innerText = t.privacy.title;
    document.getElementById('privacy-sub').innerText = t.privacy.sub;
    document.getElementById('privacy-p1-t').innerText = t.privacy.p1Title;
    document.getElementById('privacy-p1-d').innerText = t.privacy.p1Desc;
    document.getElementById('privacy-p2-t').innerText = t.privacy.p2Title;
    document.getElementById('privacy-p2-d').innerText = t.privacy.p2Desc;
    document.getElementById('privacy-p3-t').innerText = t.privacy.p3Title;
    document.getElementById('privacy-p3-d').innerText = t.privacy.p3Desc;
    const clearDataButton = document.getElementById('clearLocalDataButton');
    if (clearDataButton) clearDataButton.innerText = t.privacy.clearDataBtn;

    document.getElementById('contact-title').innerText = t.contact.title;
    document.getElementById('contact-sub').innerText = t.contact.sub;
    const contactNotice = document.getElementById('contactOfflineNotice');
    if (contactNotice) contactNotice.innerText = t.contact.offlineNotice;

    const footerRights = document.getElementById('footerRightsText');
    if (footerRights) footerRights.innerText = `${t.appName} - ${t.footerRights}`;

    if (!document.getElementById('assessmentSection').classList.contains('hidden')) {
        renderQuestion(currentQuestionIndex);
    }

    if (!document.getElementById('reportSection').classList.contains('hidden')) {
        renderAssessmentReport();
    }
}

// تبديل الأقسام الرئيسية
function navigate(sectionId) {
    const sections = ['homeSection', 'assessmentSection', 'reportSection', 'aboutSection', 'privacySection', 'contactSection'];
    sections.forEach(s => {
        const el = document.getElementById(s);
        if (el) el.classList.add('hidden');
    });

    const target = document.getElementById(`${sectionId}Section`);
    if (target) target.classList.remove('hidden');

    if (sectionId === 'assessment') {
        renderQuestion(currentQuestionIndex);
    } else if (sectionId === 'report') {
        renderAssessmentReport();
        window.setTimeout(maybeAutoEmailBook, 250);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// تسجيل الدخول السريع الفوري
function handleQuickAuth(e) {
    e.preventDefault();
    const name = document.getElementById('inputName').value.trim();
    const email = document.getElementById('inputEmail').value.trim();

    if (!name || !email) return;

    currentUser = {
        name: name,
        email: email,
        code: Math.floor(100000 + Math.random() * 900000).toString(),
        createdAt: new Date().toISOString(),
        bookEmailConsent: Boolean(document.getElementById('emailBookConsent')?.checked)
    };

    localStorage.setItem('psy_user', JSON.stringify(currentUser));
    updateUserUI();
    navigate('assessment');
}

function updateUserUI() {
    if (!currentUser) return;
    const badge = document.getElementById('userBadge');
    if (badge) {
        badge.classList.remove('hidden');
        badge.classList.add('flex');
        document.getElementById('displayUserName').innerText = currentUser.name;
    }
    const coverName = document.getElementById('coverAuthorName');
    if (coverName) coverName.innerText = currentUser.name;
    const repName = document.getElementById('reportHeaderName');
    if (repName) repName.innerText = currentUser.name;
}

function startOrResumeTest() {
    if (!currentUser) {
        document.getElementById('inputName').focus();
        document.getElementById('authCard').scrollIntoView({ behavior: 'smooth' });
        return;
    }
    navigate('assessment');
}

// عرض السؤال الحالي ضمن بنود التأمل الذاتي
function renderQuestion(index) {
    if (index >= TOTAL_ASSESSMENT_ITEMS) {
        finishAssessment();
        return;
    }

    currentQuestionIndex = index;
    localStorage.setItem('psy_current_q_values_exploration_v6', index);

    const t = window.I18N_DATA[currentLang];
    const likertContainer = document.getElementById('likertChoicesContainer');
    likertContainer.classList.remove('hidden');

    const q = window.ASSESSMENT_QUESTIONS[index];
    setLikertScaleForAxis(q.axis);
    const currentStage = q.stage;
    const stageCount = Math.ceil(TOTAL_ASSESSMENT_ITEMS / 30);
    const qInStage = index - ((currentStage - 1) * 30) + 1;
    const stageQuestionCount = Math.min(30, TOTAL_ASSESSMENT_ITEMS - ((currentStage - 1) * 30));

    document.getElementById('stage-badge').innerText = `${t.assessment.stagePrefix} ${currentStage} من ${stageCount} مراحل`;
    document.getElementById('stage-title').innerText = `${t.assessment.stagePrefix} ${currentStage}: ${t.assessment.stageDesc}`;

    if (q.axis === 'coping') {
        const copingPrompt = {
            ar: 'اختر موقفاً ضاغطاً واحداً حديثاً، وأجب عن جميع البنود بحسب ما فعلته للتعامل معه.',
            en: 'Choose one recent stressful situation and answer all items based on what you did about it.',
            fr: 'Pensez à une situation stressante récente et répondez selon ce que vous avez réellement fait.',
            hi: 'हाल की तनावपूर्ण स्थिति को याद करें और आपने वास्तव में क्या किया, उसके आधार पर उत्तर दें।',
            de: 'Denken Sie an eine kürzliche belastende Situation und antworten Sie danach, was Sie tatsächlich getan haben.'
        };
        document.getElementById('stage-title').innerText = copingPrompt[currentLang] || copingPrompt.ar;
    }
    if (q.axis === 'motivation') {
        const valuesPrompt = {
            ar: 'اختر مدى شبه كل عبارة بأولوياتك وما تراه مهماً لك عموماً. لا توجد إجابات صحيحة أو خاطئة، وقد تتغير الأولويات بحسب المرحلة والسياق.',
            en: 'Rate how well each statement reflects priorities that matter to you. There are no right or wrong answers, and priorities may vary with context and life stage.',
            fr: 'Indiquez dans quelle mesure chaque affirmation reflète vos priorités. Il n’y a pas de bonne ou mauvaise réponse; les priorités peuvent varier selon le contexte.',
            hi: 'बताएँ कि प्रत्येक कथन आपकी प्राथमिकताओं से कितना मेल खाता है। सही या गलत उत्तर नहीं हैं; प्राथमिकताएँ संदर्भ के अनुसार बदल सकती हैं।',
            de: 'Geben Sie an, wie gut jede Aussage Ihre Prioritäten widerspiegelt. Es gibt keine richtigen oder falschen Antworten; Prioritäten können sich je nach Kontext ändern.'
        };
        document.getElementById('stage-title').innerText = valuesPrompt[currentLang] || valuesPrompt.ar;
    }
    if (q.axis === 'attachment') {
        const relationPrompt = {
            ar: 'أجب بحسب ما تلاحظه عادةً في علاقاتك القريبة عموماً، لا عن موقف عابر واحد.',
            en: 'Answer about your usual experience across close relationships, not one isolated event.',
            fr: 'Répondez selon votre expérience habituelle des relations proches, et non un événement isolé.',
            hi: 'एक अकेली घटना के बजाय निकट संबंधों के अपने सामान्य अनुभव के आधार पर उत्तर दें।',
            de: 'Antworten Sie nach Ihren üblichen Erfahrungen in engen Beziehungen, nicht nach einem einzelnen Ereignis.'
        };
        document.getElementById('stage-title').innerText = relationPrompt[currentLang] || relationPrompt.ar;
    }

    const axisInfo = window.AXIS_NAMES[q.axis];
    const axisName = axisInfo ? (axisInfo[currentLang] || axisInfo.en) : q.axis.toUpperCase();
    document.getElementById('questionCategory').innerText = `${t.assessment.dimensionPrefix}: ${axisName}`;
    document.getElementById('questionText').innerText = q.text[currentLang] || q.text.en || q.text.ar;

    const questionNumberLabels = {
        ar: `السؤال ${qInStage} من ${stageQuestionCount} في هذه المرحلة (الإجمالي: ${index + 1} / ${TOTAL_ASSESSMENT_ITEMS})`,
        en: `Question ${qInStage} of ${stageQuestionCount} in this stage (total: ${index + 1} / ${TOTAL_ASSESSMENT_ITEMS})`,
        fr: `Question ${qInStage} sur ${stageQuestionCount} dans cette étape (total : ${index + 1} / ${TOTAL_ASSESSMENT_ITEMS})`,
        hi: `इस चरण में प्रश्न ${qInStage}/${stageQuestionCount} (कुल: ${index + 1}/${TOTAL_ASSESSMENT_ITEMS})`,
        de: `Frage ${qInStage} von ${stageQuestionCount} in dieser Stufe (gesamt: ${index + 1}/${TOTAL_ASSESSMENT_ITEMS})`
    };
    document.getElementById('questionNumberIndicator').innerText = questionNumberLabels[currentLang] || questionNumberLabels.ar;

    const percent = Math.round((index / TOTAL_ASSESSMENT_ITEMS) * 100);
    document.getElementById('progressBar').style.width = `${percent}%`;
    document.getElementById('percent-label').innerText = `${percent}%`;
    const answeredTotal = Object.keys(userAnswers).length;
    document.getElementById('answered-count').innerText = `${answeredTotal} سؤالاً تم الإجابة عليها من أصل ${TOTAL_ASSESSMENT_ITEMS}`;

    const btnPrev = document.getElementById('btnPrev');
    if (index > 0) {
        btnPrev.classList.remove('opacity-50', 'cursor-not-allowed');
        btnPrev.onclick = () => renderQuestion(currentQuestionIndex - 1);
    } else {
        btnPrev.classList.add('opacity-50', 'cursor-not-allowed');
        btnPrev.onclick = null;
    }
}

// تسجيل إجابة سؤال ليكرت
function handleAnswer(val) {
    const q = window.ASSESSMENT_QUESTIONS[currentQuestionIndex];
    const calibratedScore = q.reversed ? (6 - val) : val;

    userAnswers[q.id] = {
        questionId: q.id,
        raw: val,
        calibrated: calibratedScore,
        axis: q.axis,
        facet: q.facet || null,
        stage: q.stage
    };

    localStorage.setItem('psy_answers_values_exploration_v6', JSON.stringify(userAnswers));
    renderQuestion(currentQuestionIndex + 1);
}

// حفظ إجابة السؤال الإنشائي
// حفظ التقدم وعرض الرمز المكون من 6 أرقام
function clearLocalData() {
    const privacyText = window.I18N_DATA[currentLang].privacy;
    if (!window.confirm(privacyText.clearConfirm)) return;
    Object.keys(localStorage).filter(key=>key.startsWith('psy_')).forEach(key=>localStorage.removeItem(key));
    window.location.reload();
}

// Attach local-only persistence to editable workbook areas.
function attachWorkbookPersistence(root) {
    if (!root) return;
    const userTag = currentUser?.code || 'guest';
    const storageKey = `psy_book_workbook_${userTag}`;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch (_) { saved = {}; }
    const fields = [...root.querySelectorAll('[contenteditable="true"], [data-workbook-field]')];
    fields.forEach((field,index)=>{
        const fieldKey = field.dataset.workbookField || `field-${index+1}`;
        field.dataset.workbookField = fieldKey;
        if (Object.prototype.hasOwnProperty.call(saved,fieldKey)) field.textContent = saved[fieldKey];
        field.addEventListener('input',()=>{
            const current = {};
            fields.forEach((item,itemIndex)=>{
                const key=item.dataset.workbookField || `field-${itemIndex+1}`;
                current[key]=item.innerText || item.textContent || "";
            });
            localStorage.setItem(storageKey,JSON.stringify(current));
        });
    });
}

function saveAndGetCode() {
    if (!currentUser) return;
    const t = window.I18N_DATA[currentLang].assessment;
    alert(`${t.saveModalTitle}\n\n${t.saveModalDesc} [ ${currentUser.code} ]\n\n${t.saveModalHint}`);
}

// نوافذ الاستئناف
function showResumeModal() {
    document.getElementById('resumeModal').classList.remove('hidden');
}
function closeResumeModal() {
    document.getElementById('resumeModal').classList.add('hidden');
}
function applyResumeCode() {
    const code = document.getElementById('resumeCodeInput').value.trim();
    if (currentUser && currentUser.code === code) {
        closeResumeModal();
        navigate('assessment');
    } else {
        alert(currentLang === 'ar' 
            ? 'رمز الاسترجاع غير مطابق. يرجى التأكد من الرمز المدخل.' 
            : 'Invalid recovery code. Please check your 6-digit code.');
    }
}

// إنهاء الاختبار وعرض التقرير
function finishAssessment() {
    navigate('report');
}

// بناء وتحديث التقرير الشامل واستوديو الكتاب

function renderEnglishAssessmentReport(profile) {
    const {facetScores: f, domainScores: d, emotionalIntelligenceMean: eiMean, attachmentProfile: att, copingGroupScores: groups, copingFlexibilityPotential} = profile;
    const name = currentUser?.name || "Reader";
    const domains={extraversion:"Extraversion",agreeableness:"Agreeableness",conscientiousness:"Conscientiousness",neuroticism:"Negative emotionality",openness:"Open-mindedness"};
    const facets={sociability:"Sociability",assertiveness:"Assertiveness",energy:"Energy",compassion:"Compassion",respect:"Respectfulness",trust:"Trust",organization:"Organization",productiveness:"Productiveness",responsibility:"Responsibility",anxiety:"Worry",depression:"Low mood",volatility:"Emotional variability",curiosity:"Intellectual curiosity",aesthetics:"Aesthetic appreciation",imagination:"Imagination",emotional_self_appraisal:"Awareness of your own emotions",others_emotion_appraisal:"Awareness of others’ emotions",use_of_emotion:"Using emotion to support thinking",regulation_of_emotion:"Emotion regulation",attachment_anxiety:"Attachment anxiety",attachment_avoidance:"Discomfort with closeness",active_coping:"Active coping",planning:"Planning",instrumental_support:"Practical support",emotional_support:"Emotional support",venting:"Expressing feelings",denial:"Denial",behavioral_disengagement:"Behavioral disengagement",self_distraction:"Mental distraction",substitute_escape:"Substitute escape",spiritual_coping:"Spiritual coping",positive_reframing:"Positive reframing",humor:"Humor",acceptance:"Acceptance",self_blame:"Self-blame",self_direction:"Self-direction",stimulation:"Stimulation",hedonism:"Hedonism",achievement_values:"Achievement",power:"Power and influence",security:"Security",conformity:"Conformity",tradition:"Tradition",benevolence:"Benevolence",universalism:"Universalism"};
    const keys=["sociability","assertiveness","energy","compassion","respect","trust","organization","productiveness","responsibility","anxiety","depression","volatility","curiosity","aesthetics","imagination"];
    const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
    const show=x=>Number.isFinite(x)?x.toFixed(2)+" / 5":"Not available";
    const card=(key)=>{const v=f[key];const w=Number.isFinite(v)?Math.max(0,Math.min(100,((v-1)/4)*100)):0;return `<div class="rounded-xl bg-white border border-beige-300 p-4"><div class="flex justify-between gap-3 text-sm"><span class="font-semibold">${facets[key]||key}</span><strong>${show(v)}</strong></div><div class="mt-2 h-2 rounded bg-beige-200"><div class="h-2 rounded bg-luxury-gold" style="width:${w}%"></div></div></div>`};
    const sorted=Object.entries(domains).filter(([k])=>Number.isFinite(d[k])).sort((a,b)=>b[1]-a[1]);
    const topDomain=sorted[0]?.[0]||"openness";
    const topValue=(profile.valuesProfile?.top||[])[0];
    const valNames={self_direction:"Self-direction",stimulation:"Stimulation",hedonism:"Hedonism",achievement_values:"Achievement",power:"Power and influence",security:"Security",conformity:"Conformity",tradition:"Tradition",benevolence:"Benevolence",universalism:"Universalism"};
    const title=`Your Self-Reflection Map: ${domains[topDomain]} & ${topValue?valNames[topValue.key]:"Your Priorities"}`;
    document.getElementById("reportBannerBadge").innerText="Your responses are complete";
    document.getElementById("reportBannerTitlePrefix").innerText="Your self-reflection summary,";
    document.getElementById("reportHeaderName").innerText=name;
    document.getElementById("reportBannerDesc").innerText="This descriptive summary organizes your responses for reflection. It is not a diagnosis, a standardized assessment, or a comparison with population norms.";
    document.getElementById("archetypeName").innerText="A pattern in these responses";
    document.getElementById("archetypeSummary").innerText=`Among the five personality domains, your highest average in this response set was ${domains[topDomain]} (${show(d[topDomain])}). Treat this as a prompt to explore, not as a defining label.`;
    document.getElementById("coverArchetype").innerText="A snapshot for reflection";
    document.getElementById("coverBookTitle").innerText=title;
    document.getElementById("coverBookTitleVisual").innerText=title;
    document.getElementById("coverAuthorName").innerText=name;
    document.getElementById("confidenceScore").innerText="Exploratory; not norm-referenced";
    window.PsychometricEngine.renderRadarChart("radarChart",d,currentLang);
    const fc=document.getElementById("facetScoresList"); if(fc)fc.innerHTML=keys.map(card).join("");
    const eqKeys=["emotional_self_appraisal","others_emotion_appraisal","use_of_emotion","regulation_of_emotion"];
    const eq=document.getElementById("eqFacetScoresList");if(eq)eq.innerHTML=eqKeys.map(card).join("");
    const eo=document.getElementById("eqOverallScore");if(eo)eo.innerText=Number.isFinite(eiMean)?`Descriptive average across four response areas: ${show(eiMean)}`:"";
    window.PsychometricEngine.renderEmotionalFacetRadar("emotionalFacetRadar",f,currentLang);
    const attachment=document.getElementById("attachmentProfileResult");
    const attachmentLabels={secure:"Lower anxiety and lower avoidance in these answers",anxious:"Higher anxiety and lower avoidance in these answers",dismissive:"Lower anxiety and higher avoidance in these answers",fearful:"Higher anxiety and higher avoidance in these answers"};
    if(attachment) attachment.innerHTML=`<div class="p-4 bg-white border border-beige-300 rounded-xl"><span class="text-xs">Attachment anxiety</span><p class="text-lg font-bold">${show(att.anxiety)}</p></div><div class="p-4 bg-white border border-beige-300 rounded-xl"><span class="text-xs">Discomfort with closeness</span><p class="text-lg font-bold">${show(att.avoidance)}</p></div><div class="md:col-span-2 p-4 rounded-xl bg-beige-100"><span class="text-xs">Descriptive midpoint grouping (3/5; not a validated cutoff)</span><p class="font-bold mt-1">${attachmentLabels[att.style]||"Not enough responses"}</p>${att.nearCutoff?'<p class="text-xs mt-2">A score is close to the midpoint; a small response change could change the descriptive grouping.</p>':""}</div>`;
    const ag=document.getElementById("attachmentProfileGraphic");
    if(ag&&Number.isFinite(att.anxiety)&&Number.isFinite(att.avoidance)){const x=30+((att.avoidance-1)/4)*240,y=30+((5-att.anxiety)/4)*160;ag.setAttribute("aria-label","Descriptive plot of self-reported attachment anxiety and avoidance");ag.innerHTML=`<rect x="30" y="30" width="120" height="80" fill="#faf7f0" stroke="#d8cbb4"/><rect x="150" y="30" width="120" height="80" fill="#f5eadf" stroke="#d8cbb4"/><rect x="30" y="110" width="120" height="80" fill="#f3f1e9" stroke="#d8cbb4"/><rect x="150" y="110" width="120" height="80" fill="#efe7dc" stroke="#d8cbb4"/><text x="90" y="72" text-anchor="middle" font-size="10">Lower avoidance</text><text x="210" y="72" text-anchor="middle" font-size="10">Higher on both</text><text x="90" y="150" text-anchor="middle" font-size="10">Lower on both</text><text x="210" y="150" text-anchor="middle" font-size="10">Higher avoidance</text><circle cx="${x}" cy="${y}" r="7" fill="#9a742f" stroke="#fff" stroke-width="2"/><text x="150" y="212" text-anchor="middle" font-size="10">Avoidance: lower ← → higher</text><text x="10" y="112" text-anchor="middle" font-size="10" transform="rotate(-90 10 112)">Anxiety: higher ↑</text>`;}
    const copeKeys=["active_coping","planning","instrumental_support","emotional_support","venting","denial","behavioral_disengagement","self_distraction","substitute_escape","spiritual_coping","positive_reframing","humor","acceptance","self_blame"];
    const cl=document.getElementById("copingFacetScores");if(cl)cl.innerHTML=copeKeys.map(card).join("");
    const groupLabels={potentiallySupportive:"Responses that may be supportive",situationalExpression:"Expressing feelings (context-dependent)",potentiallyCostlyWhenOverused:"Responses that may become costly when overused"};
    const cg=document.getElementById("copingGroupScores");if(cg)cg.innerHTML=Object.entries(groups||{}).map(([k,v])=>`<div class="p-4 rounded-xl bg-beige-100"><span class="text-xs">${groupLabels[k]||k}</span><p class="text-lg font-bold mt-1">${show(v)}</p></div>`).join("");
    const flex=document.getElementById("copingFlexibilityHint");if(flex)flex.innerText=copingFlexibilityPotential?"Your responses were relatively high on both active coping and acceptance. This is a descriptive co-occurrence, not a measure of flexible switching or fit to context.":"A coping-flexibility indicator is not assigned. Active coping and acceptance are shown separately; context matters.";
    const valueEntries=Object.entries(profile.valuesProfile?.scores||{}).map(([k,v])=>({k,v})).filter(x=>Number.isFinite(x.v)).sort((a,b)=>b.v-a.v);
    const topTools=copeKeys.filter(k=>["active_coping","planning","instrumental_support","emotional_support","spiritual_coping","positive_reframing","humor","acceptance"].includes(k)).map(k=>({k,v:f[k]})).filter(x=>Number.isFinite(x.v)).sort((a,b)=>b.v-a.v);
    const costly=copeKeys.filter(k=>["denial","behavioral_disengagement","self_distraction","substitute_escape","self_blame"].includes(k)).map(k=>({k,v:f[k]})).filter(x=>Number.isFinite(x.v)).sort((a,b)=>b.v-a.v)[0];
    document.getElementById("swotMapTitle").innerText="Cross-domain reflection prompts";
    document.getElementById("swotStrengthsList").innerHTML=`<li>Your highest Big Five-inspired domain in this response set is ${domains[topDomain]} (${show(d[topDomain])}).</li><li>One comparatively frequent potentially supportive coping response is ${topTools[0]?facets[topTools[0].k]:"not available"}.</li>`;
    document.getElementById("swotGrowthList").innerHTML=`<li>Consider where the lowest-rated personality domain may matter in a particular setting; a lower score is not a deficit.</li><li>${costly?"Your most frequently reported response in the potentially costly-when-overused group is "+facets[costly.k]+". Its effect depends on context.":"No response in this group stands out clearly."}</li>`;
    document.getElementById("swotOpportunitiesList").innerHTML=`<li>Explore work settings that align with your relatively higher values: ${valueEntries.slice(0,3).map(x=>valNames[x.k]).join(", ")||"not available"}.</li><li>These are questions for exploration, not career recommendations.</li>`;
    document.getElementById("swotThreatsList").innerHTML=`<li>Notice situations where stress, limited support, or conflicting priorities make your usual responses less helpful.</li><li>This summary cannot predict risk or diagnose a condition.</li>`;
    const toc=document.getElementById("bookChaptersList");
    if(toc)toc.innerHTML=window.BookContentGenerator.getChapterTeasers(currentLang).map((ch,i)=>`<div class="p-3.5 bg-white rounded-2xl border border-beige-300"><p class="font-bold text-charcoal-900 text-xs sm:text-sm">${i+1}. ${ch.title}</p><p class="text-[11px] text-charcoal-800/70 mt-0.5">${ch.teaser}</p></div>`).join("");
}

function renderAssessmentReport() {
    activeProfileResult = window.PsychometricEngine.computeProfileScores(userAnswers);
    if (currentLang === "en") { renderEnglishAssessmentReport(activeProfileResult); return; }
    const { axisScores, facetScores, domainScores, emotionalIntelligenceMean, attachmentProfile, copingGroupScores, copingFlexibilityPotential, matchedArchetype } = activeProfileResult;
    const t = window.I18N_DATA[currentLang];

    const archName = matchedArchetype.typeLabel[currentLang] || matchedArchetype.typeLabel.en || matchedArchetype.typeLabel.ar;
    const archSummary = matchedArchetype.summary[currentLang] || matchedArchetype.summary.en || matchedArchetype.summary.ar;
    const bookTitle = matchedArchetype.title[currentLang] || matchedArchetype.title.en || matchedArchetype.title.ar;

    document.getElementById('archetypeName').innerText = archName;
    document.getElementById('archetypeSummary').innerText = archSummary;
    document.getElementById('coverArchetype').innerText = archName;
    document.getElementById('coverBookTitle').innerText = bookTitle;
    const visualCoverTitle = document.getElementById('coverBookTitleVisual');
    if (visualCoverTitle) visualCoverTitle.innerText = bookTitle;

    document.getElementById('confidenceScore').innerText = t.report.confidenceHigh;

    window.PsychometricEngine.renderRadarChart('radarChart', domainScores, currentLang);
    const facetContainer = document.getElementById('facetScoresList');
    if (facetContainer) {
        const names = window.FACET_NAMES || {};
        facetContainer.innerHTML = Object.entries(facetScores).filter(([key]) => !key.startsWith('emotional_') && !key.startsWith('attachment_') && !['active_coping','planning','instrumental_support','emotional_support','venting','denial','behavioral_disengagement','self_distraction','substitute_escape','spiritual_coping','positive_reframing','humor','acceptance','self_blame'].includes(key) && key !== 'others_emotion_appraisal' && key !== 'use_of_emotion' && key !== 'regulation_of_emotion').map(([key, score]) => {
            const label = names[key] ? (names[key][currentLang] || names[key].en) : key;
            const display = score === null ? '—' : `${score.toFixed(2)} / 5`;
            const width = score === null ? 0 : Math.max(0, Math.min(100, ((score - 1) / 4) * 100));
            return `<div class="rounded-xl bg-white border border-beige-300 p-4"><div class="flex justify-between gap-3 text-sm"><span class="font-semibold">${label}</span><strong>${display}</strong></div><div class="mt-2 h-2 rounded bg-beige-200"><div class="h-2 rounded bg-luxury-gold" style="width:${width}%"></div></div></div>`;
        }).join('');
    }
    const eqKeys = ['emotional_self_appraisal','others_emotion_appraisal','use_of_emotion','regulation_of_emotion'];
    const eqList = document.getElementById('eqFacetScoresList');
    if (eqList) eqList.innerHTML = eqKeys.map(key => {
        const label = window.FACET_NAMES[key][currentLang] || window.FACET_NAMES[key].en;
        const score = facetScores[key];
        const value = score === null ? '—' : `${score.toFixed(2)} / 5`;
        return `<div class="rounded-xl bg-white border border-beige-300 p-4 text-sm flex justify-between gap-2"><span>${label}</span><strong>${value}</strong></div>`;
    }).join('');
    const eqOverall = document.getElementById('eqOverallScore');
    if (eqOverall) eqOverall.innerText = emotionalIntelligenceMean === null ? '' : `المتوسط الكلي للاستكشاف العاطفي: ${emotionalIntelligenceMean.toFixed(2)} / 5`;
    window.PsychometricEngine.renderEmotionalFacetRadar('emotionalFacetRadar', facetScores, currentLang);

    const attachmentResult = document.getElementById('attachmentProfileResult');
    const attachmentGraphic = document.getElementById('attachmentProfileGraphic');
    const attachmentLabels = {
        secure: 'تعلق آمن: قلق وتجنب أقل في هذه الإجابات',
        anxious: 'تعلق قلق/منشغل: قلق أعلى مع تجنب أقل',
        dismissive: 'تعلق رافض/متجنب: تجنب أعلى مع قلق أقل',
        fearful: 'تعلق خائف/متجنب: ارتفاع نسبي في القلق والتجنب معاً'
    };
    if (attachmentResult) {
        const style = attachmentProfile.style;
        const styleLabel = attachmentLabels[style] || 'لا تتوفر إجابات كافية لتقدير التقاطع';
        const anxietyText = attachmentProfile.anxiety === null ? '—' : attachmentProfile.anxiety.toFixed(2) + ' / 5';
        const avoidanceText = attachmentProfile.avoidance === null ? '—' : attachmentProfile.avoidance.toFixed(2) + ' / 5';
        attachmentResult.innerHTML = `<div class="p-4 bg-white border border-beige-300 rounded-xl"><span class="text-xs text-charcoal-800/70">قلق التعلق</span><p class="text-lg font-bold">${anxietyText}</p></div><div class="p-4 bg-white border border-beige-300 rounded-xl"><span class="text-xs text-charcoal-800/70">تجنب القرب العاطفي</span><p class="text-lg font-bold">${avoidanceText}</p></div><div class="md:col-span-2 p-4 rounded-xl bg-beige-100"><span class="text-xs">تقاطع وصفي للتأمل</span><p class="font-bold mt-1">${styleLabel}</p>${attachmentProfile.nearCutoff ? '<p class="text-xs mt-2">إحدى الدرجتين قريبة من نقطة المنتصف؛ تعامل مع اسم الربع بحذر.</p>' : ''}</div>`;
    }
    if (attachmentGraphic && attachmentProfile.anxiety !== null && attachmentProfile.avoidance !== null) {
        const x = 30 + ((attachmentProfile.avoidance - 1) / 4) * 240;
        const y = 30 + ((5 - attachmentProfile.anxiety) / 4) * 160;
        attachmentGraphic.innerHTML = `<rect x="30" y="30" width="120" height="80" fill="#faf7f0" stroke="#d8cbb4"/><rect x="150" y="30" width="120" height="80" fill="#f5eadf" stroke="#d8cbb4"/><rect x="30" y="110" width="120" height="80" fill="#f3f1e9" stroke="#d8cbb4"/><rect x="150" y="110" width="120" height="80" fill="#efe7dc" stroke="#d8cbb4"/><text x="90" y="72" text-anchor="middle" font-size="10">قلق أعلى، تجنب أقل</text><text x="210" y="72" text-anchor="middle" font-size="10">قلق وتجنب أعلى</text><text x="90" y="150" text-anchor="middle" font-size="10">أقل في البعدين</text><text x="210" y="150" text-anchor="middle" font-size="10">تجنب أعلى، قلق أقل</text><circle cx="${x}" cy="${y}" r="7" fill="#9a742f" stroke="#fff" stroke-width="2"/><text x="150" y="212" text-anchor="middle" font-size="10">تجنب القرب: منخفض ← → مرتفع</text><text x="10" y="112" text-anchor="middle" font-size="10" transform="rotate(-90 10 112)">قلق التعلق: مرتفع ↑</text>`;
    }

    const copingList = document.getElementById('copingFacetScores');
    const copingKeys = ['active_coping','planning','instrumental_support','emotional_support','venting','denial','behavioral_disengagement','self_distraction','substitute_escape','spiritual_coping','positive_reframing','humor','acceptance','self_blame'];
    if (copingList) copingList.innerHTML = copingKeys.map(key => {
        const score = facetScores[key];
        const label = window.FACET_NAMES[key][currentLang] || window.FACET_NAMES[key].en;
        const display = score === null ? '—' : score.toFixed(2) + ' / 5';
        const width = score === null ? 0 : Math.max(0, Math.min(100, ((score - 1) / 4) * 100));
        return `<div class="rounded-xl bg-white border border-beige-300 p-4"><div class="flex justify-between gap-3 text-sm"><span class="font-semibold">${label}</span><strong>${display}</strong></div><div class="mt-2 h-2 rounded bg-beige-200"><div class="h-2 rounded bg-luxury-gold" style="width:${width}%"></div></div></div>`;
    }).join('');
    const copingGroups = document.getElementById('copingGroupScores');
    const copingGroupLabels = {
        potentiallySupportive: 'استراتيجيات قد تكون مساندة',
        situationalExpression: 'التعبير عن المشاعر',
        potentiallyCostlyWhenOverused: 'استراتيجيات قد تزيد العبء إذا طغت'
    };
    if (copingGroups) copingGroups.innerHTML = Object.entries(copingGroupScores).map(([key,score]) => {
        const width = score === null ? 0 : Math.max(0, Math.min(100, score * 20));
        return `<div class="p-4 rounded-xl bg-beige-100"><span class="text-xs">${copingGroupLabels[key]}</span><p class="text-lg font-bold mt-1">${score === null ? '—' : score.toFixed(2) + ' / 5'}</p><div class="mt-2 h-2 rounded bg-white"><div class="h-2 rounded bg-luxury-gold" style="width:${width}%"></div></div></div>`;
    }).join('');
    const flexHint = document.getElementById('copingFlexibilityHint');
    if (flexHint) flexHint.innerText = copingFlexibilityPotential
        ? 'مؤشر أولي: ارتفع متوسط المواجهة النشطة والقبول معاً. يعرض هذا حضور خيارين في الإجابات، ولا يثبت أن المستخدم يبدّل بينهما بما يلائم السياق.'
        : 'سيظهر مؤشر أولي إذا ارتفع متوسط المواجهة النشطة والقبول معاً. هذا التقاطع لا يقيس المرونة الكاملة أو ملاءمة الاستراتيجية للموقف.';

    const swot = matchedArchetype.swot;
    const strengths = swot.strengths[currentLang] || swot.strengths.en || swot.strengths.ar;
    const growth = swot.growth[currentLang] || swot.growth.en || swot.growth.ar;
    const opportunities = swot.opportunities[currentLang] || swot.opportunities.en || swot.opportunities.ar;
    const threats = swot.threats[currentLang] || swot.threats.en || swot.threats.ar;

    document.getElementById('swotStrengthsList').innerHTML = strengths.map(s => `<li>${s}</li>`).join('');
    document.getElementById('swotGrowthList').innerHTML = growth.map(w => `<li>${w}</li>`).join('');
    document.getElementById('swotOpportunitiesList').innerHTML = opportunities.map(o => `<li>${o}</li>`).join('');
    document.getElementById('swotThreatsList').innerHTML = threats.map(t => `<li>${t}</li>`).join('');

    const tocContainer = document.getElementById('bookChaptersList');
    if (tocContainer) {
        tocContainer.innerHTML = window.BookContentGenerator.getChapterTeasers(currentLang).map((ch,index) => `
            <div class="p-3.5 bg-white rounded-2xl border border-beige-300">
                <p class="font-bold text-charcoal-900 text-xs sm:text-sm">${index+1}. ${ch.title}</p>
                <p class="text-[11px] text-charcoal-800/70 mt-0.5">${ch.teaser}</p>
            </div>
        `).join('');
    }
}

function scrollToBookStudio() {
    document.getElementById('bookStudioSection').scrollIntoView({ behavior: 'smooth' });
}

function openEditBookModal() {
    document.getElementById('editBookTitleInput').value = document.getElementById('coverBookTitle').innerText;
    document.getElementById('editBookAuthorInput').value = document.getElementById('coverAuthorName').innerText;
    document.getElementById('editBookDedicationInput').value = document.getElementById('bookDedicationText').innerText.replace(/"/g, '');
    document.getElementById('bookEditModal').classList.remove('hidden');
}

function closeEditModal() {
    document.getElementById('bookEditModal').classList.add('hidden');
}

function saveBookEdits() {
    const title = document.getElementById('editBookTitleInput').value.trim();
    const author = document.getElementById('editBookAuthorInput').value.trim();
    const dedication = document.getElementById('editBookDedicationInput').value.trim();

    if (title) {
        document.getElementById('coverBookTitle').innerText = title;
        const visual = document.getElementById('coverBookTitleVisual');
        if (visual) visual.innerText = title;
    }
    if (author) {
        document.getElementById('coverAuthorName').innerText = author;
    }
    if (dedication) {
        document.getElementById('bookDedicationText').innerText = `"${dedication}"`;
    }

    closeEditModal();
}

// ==================== قارئ الكتاب الفاخر التفاعلي ====================
function openBookReader() {
    const preview = window.BookContentGenerator.generateBookTeaserHTML(currentUser, activeProfileResult, currentLang);
    const container = document.getElementById('bookReaderContentContainer');
    if (container) container.innerHTML = preview;
    const modal = document.getElementById('bookReaderModal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function closeBookReader() {
    const modal = document.getElementById('bookReaderModal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

// ==================== طلب النسخة الكاملة بعد ترتيب الدفع ====================
// ملفات تعريف الارتباط
function acceptCookies() {
    localStorage.setItem('psy_cookies_accepted', 'all');
    document.getElementById('cookieBanner').style.display = 'none';
}
function dismissCookies() {
    localStorage.setItem('psy_cookies_accepted', 'essential');
    document.getElementById('cookieBanner').style.display = 'none';
}




let bookEmailSending = false;
let bookTurnstileWidget = null;
let bookTurnstileTokenWaiter = null;
const BOOK_EMAIL_STATUS = {
    pending: () => window.I18N_DATA[currentLang].book.emailStatusPendingSetup,
    challenge: () => window.I18N_DATA[currentLang].book.emailStatusChallenge,
    generating: () => window.I18N_DATA[currentLang].book.emailStatusGenerating,
    sent: () => window.I18N_DATA[currentLang].book.emailStatusSent,
    failed: () => window.I18N_DATA[currentLang].book.emailStatusFailed,
    consent: () => window.I18N_DATA[currentLang].book.emailStatusConsent
};

function setBookEmailStatus(message, isError = false) {
    const status = document.getElementById('emailBookStatus');
    if (!status) return;
    status.textContent = message;
    status.className = isError ? "text-xs text-red-700" : "text-xs text-emerald-800";
}

function consentIsRecorded() {
    return Boolean(currentUser?.bookEmailConsent || document.getElementById('emailBookConsentAfter')?.checked);
}

function getTurnstileToken() {
    return new Promise((resolve, reject) => {
        const siteKey = window.TURNSTILE_SITE_KEY;
        if (!siteKey || siteKey.includes("TO_BE_CONFIGURED") || !window.turnstile) {
            reject(new Error("turnstile_not_ready"));
            return;
        }
        const node = document.getElementById("emailTurnstile");
        if (!node) { reject(new Error("turnstile_widget_missing")); return; }
        try {
            if (bookTurnstileWidget !== null) window.turnstile.remove(bookTurnstileWidget);
            bookTurnstileTokenWaiter = {resolve, reject};
            bookTurnstileWidget = window.turnstile.render(node, {
                sitekey: siteKey,
                execution: "execute", appearance: "execute",
                callback: token => {
                    const waiter = bookTurnstileTokenWaiter;
                    bookTurnstileTokenWaiter = null;
                    if (waiter) waiter.resolve(token);
                },
                "error-callback": () => {
                    const waiter = bookTurnstileTokenWaiter;
                    bookTurnstileTokenWaiter = null;
                    if (waiter) waiter.reject(new Error("turnstile_failed"));
                },
                "expired-callback": () => {
                    const waiter = bookTurnstileTokenWaiter;
                    bookTurnstileTokenWaiter = null;
                    if (waiter) waiter.reject(new Error("turnstile_expired"));
                }
            });
            window.turnstile.execute(bookTurnstileWidget);
        } catch (error) { reject(error); }
    });
}

async function buildPersonalizedBookPdfBase64() {
    if (typeof window.html2pdf !== "function") throw new Error("pdf_library_unavailable");
    if (!activeProfileResult || !currentUser) throw new Error("assessment_data_unavailable");
    const wrapper = document.createElement("div");
    wrapper.id = "bookPdfRenderRoot";
    wrapper.innerHTML = window.BookContentGenerator.generateFullBookHTML(currentUser, activeProfileResult, currentLang, userAnswers);
    wrapper.style.cssText = "position:fixed;left:-10000px;top:0;width:210mm;background:#fff;z-index:-1;";
    document.body.appendChild(wrapper);
    try {
        const options = {
            margin: 0,
            filename: "discover-yourself.pdf",
            image: {type:"jpeg",quality:0.76},
            html2canvas: {scale:0.9,useCORS:true,backgroundColor:"#ffffff",windowWidth:900,scrollX:0,scrollY:0},
            jsPDF: {unit:"mm",format:"a4",orientation:"portrait",compress:true},
            pagebreak: {mode:["css","legacy"]}
        };
        const bookPages = [...wrapper.querySelectorAll(".book-page")];
        if (bookPages.length !== 200) throw new Error("book_page_count_invalid");
        let pdf = null;
        for (let index = 0; index < bookPages.length; index += 1) {
            const worker = window.html2pdf().set(options).from(bookPages[index]).toPdf();
            const renderedPdf = await worker.get("pdf");
            const canvas = await worker.get("canvas");
            if (!canvas || !renderedPdf) throw new Error("pdf_page_render_failed");
            const imageData = canvas.toDataURL("image/jpeg", 0.76);
            let imageWidth = 210;
            let imageHeight = 210 * canvas.height / canvas.width;
            if (imageHeight > 285) {
                imageWidth = 285 * canvas.width / canvas.height;
                imageHeight = 285;
            }
            const imageLeft = (210 - imageWidth) / 2;
            if (!pdf) {
                pdf = renderedPdf;
                while (pdf.internal.getNumberOfPages() > 1) pdf.deletePage(pdf.internal.getNumberOfPages());
                pdf.setFillColor(255, 255, 255);
                pdf.rect(0, 0, 210, 297, "F");
                pdf.addImage(imageData, "JPEG", imageLeft, 0, imageWidth, imageHeight, undefined, "FAST");
            } else {
                pdf.addPage("a4", "portrait");
                pdf.addImage(imageData, "JPEG", imageLeft, 0, imageWidth, imageHeight, undefined, "FAST");
            }
            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(8);
            pdf.setTextColor(120, 116, 106);
                        pdf.text(`${index + 1} / 200`, 105, 292, {align:"center"});
            canvas.width = 0;
            canvas.height = 0;
            if ((index + 1) % 5 === 0 || index === bookPages.length - 1) {
                const progress = currentLang === "en"
                    ? `Preparing workbook PDF (${index + 1}/${bookPages.length})…`
                    : `جارٍ إعداد صفحات الكتاب (${index + 1}/${bookPages.length})…`;
                setBookEmailStatus(progress);
                await new Promise(resolve => window.setTimeout(resolve, 0));
            }

        }
        if (!pdf || pdf.internal.getNumberOfPages() !== 200) throw new Error("pdf_page_count_invalid");
                const pdfBuffer = pdf.output("arraybuffer");
        if (!pdfBuffer || pdfBuffer.byteLength === 0) throw new Error("pdf_encoding_failed");
        if (pdfBuffer.byteLength > 13_500_000) throw new Error("pdf_too_large");
        const bytes = new Uint8Array(pdfBuffer);
        const binaryParts = [];
        const chunkSize = 0x8000;
        for (let offset = 0; offset < bytes.length; offset += chunkSize) {
            binaryParts.push(String.fromCharCode(...bytes.subarray(offset, offset + chunkSize)));
        }
        const base64 = btoa(binaryParts.join(""));
        if (base64.length > 18_000_000) throw new Error("pdf_too_large");
        return base64;
    } finally {
        wrapper.remove();
    }
}

async function maybeAutoEmailBook() {
    const sentKey = currentUser?.code ? `psy_book_email_sent_${currentUser.code}` : "";
    if (!currentUser?.bookEmailConsent || !sentKey || localStorage.getItem(sentKey) === "yes") return;
    await sendPersonalizedBook({automatic:true});
}

async function sendPersonalizedBook(options = {}) {
    if (bookEmailSending) return;
    const automatic = options.automatic === true;
    if (!consentIsRecorded()) {
        setBookEmailStatus(BOOK_EMAIL_STATUS.consent(), true);
        return;
    }
    if (!window.WORKBOOK_EMAIL_ENDPOINT) {
        setBookEmailStatus(BOOK_EMAIL_STATUS.pending(), true);
        return;
    }
    if (!window.TURNSTILE_SITE_KEY || window.TURNSTILE_SITE_KEY.includes("TO_BE_CONFIGURED")) {
        setBookEmailStatus(BOOK_EMAIL_STATUS.pending(), true);
        return;
    }
    if (!automatic) {
        currentUser.bookEmailConsent = true;
        localStorage.setItem("psy_user", JSON.stringify(currentUser));
    }
    bookEmailSending = true;
    const button = document.getElementById("btnEmailBook");
    if (button) button.disabled = true;
    setBookEmailStatus(BOOK_EMAIL_STATUS.generating());
    try {
        const pdfBase64 = await buildPersonalizedBookPdfBase64();
        const token = await getTurnstileToken();
        const requestKey = currentUser.code ? `psy_book_request_${currentUser.code}` : "psy_book_request_guest";
        let requestId = localStorage.getItem(requestKey);
        if (!requestId) {
            requestId = crypto.randomUUID();
            localStorage.setItem(requestKey, requestId);
        }
        const response = await fetch(window.WORKBOOK_EMAIL_ENDPOINT, {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({
                consent: true,
                turnstileToken: token,
                pdfBase64,
                name: currentUser.name || "Participant",
                language: currentLang,
                requestId
            })
        });
        const result = await response.json().catch(()=>({}));
        if (!response.ok || result.ok !== true) throw new Error(result.error || "email_send_failed");
        if (currentUser.code) localStorage.setItem(`psy_book_email_sent_${currentUser.code}`,"yes");
        setBookEmailStatus(BOOK_EMAIL_STATUS.sent());
    } catch (error) {
        const status = error?.message === "turnstile_not_ready" || error?.message === "turnstile_widget_missing"
            ? BOOK_EMAIL_STATUS.pending()
            : error?.message === "turnstile_failed" || error?.message === "turnstile_expired"
                ? BOOK_EMAIL_STATUS.challenge()
                : BOOK_EMAIL_STATUS.failed();
        setBookEmailStatus(status, true);
    } finally {
        bookEmailSending = false;
        if (button) button.disabled = false;
        if (window.turnstile && bookTurnstileWidget !== null) {
            try { window.turnstile.remove(bookTurnstileWidget); } catch (_) {}
            bookTurnstileWidget = null;
        }
    }
}

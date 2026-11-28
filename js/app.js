// ==========================================
// js/app.js - Main Application Controller
// Integrated 350 Items (320 Likert + 30 Essay Questions)
// Self-Exploration Book Engine & Direct PDF Downloader
// ==========================================

let currentLang = 'ar';
let currentUser = JSON.parse(localStorage.getItem('psy_user')) || null;
let currentQuestionIndex = parseInt(localStorage.getItem('psy_current_q_coping_exploration_v4')) || 0;
let userAnswers = JSON.parse(localStorage.getItem('psy_answers_coping_exploration_v4')) || {};
let userEssayAnswers = JSON.parse(localStorage.getItem('psy_essay_answers_coping_exploration_v4')) || {};
let activeProfileResult = null;

const TOTAL_ASSESSMENT_ITEMS = 350; // 320 Likert + 30 Essay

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
    const labels = axis === 'coping'
        ? (copingLabels[currentLang] || copingLabels.ar)
        : (window.I18N_DATA[currentLang]?.assessment?.likert || window.I18N_DATA.ar.assessment.likert).map(item => item.label);
    labels.forEach((label,index) => {
        const element = document.getElementById(`likert-${index+1}`);
        if (element) element.innerText = label;
    });
}

// تطبيق اللغة على كافة عناصر الصفحة
function applyLanguage(lang) {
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

    document.getElementById('contact-title').innerText = t.contact.title;
    document.getElementById('contact-sub').innerText = t.contact.sub;
    document.getElementById('lblContactName').innerText = t.contact.name;
    document.getElementById('lblContactEmail').innerText = t.contact.email;
    document.getElementById('lblContactMsg').innerText = t.contact.msg;
    document.getElementById('btnContactSubmit').innerText = t.contact.submit;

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
        createdAt: new Date().toISOString()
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

// عرض السؤال الحالي (الـ 320 الأولية ليكرت، والـ 30 التالية إنشائية)
function renderQuestion(index) {
    if (index >= TOTAL_ASSESSMENT_ITEMS) {
        finishAssessment();
        return;
    }

    currentQuestionIndex = index;
    localStorage.setItem('psy_current_q_coping_exploration_v4', index);

    const t = window.I18N_DATA[currentLang];
    const likertContainer = document.getElementById('likertChoicesContainer');
    const essayContainer = document.getElementById('essayInputContainer');

    // الحالة 1: الأسئلة الـ 320 الأولى (مقياس ليكرت الخماسي)
    if (index < 320) {
        likertContainer.classList.remove('hidden');
        essayContainer.classList.add('hidden');

        const q = window.ASSESSMENT_QUESTIONS[index];
        setLikertScaleForAxis(q.axis);
        const currentStage = q.stage;
        const qInStage = (index % 30) + 1;

        document.getElementById('stage-badge').innerText = `${t.assessment.stagePrefix} ${currentStage} من 12 مرحلة`;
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
        
        const qText = q.text[currentLang] || q.text.en || q.text.ar;
        document.getElementById('questionText').innerText = qText;

        document.getElementById('questionNumberIndicator').innerText = 
            `سؤال ${qInStage} من 30 في هذه المرحلة (الإجمالي: ${index + 1} / ${TOTAL_ASSESSMENT_ITEMS})`;
    } 
    // الحالة 2: الأسئلة الـ 30 التالية (المرحلة 12: الاستكشاف الإنشائي السردي)
    else {
        likertContainer.classList.add('hidden');
        essayContainer.classList.remove('hidden');

        const essayIdx = index - 320;
        const eq = window.ESSAY_QUESTIONS_LIST[essayIdx];

        const theoryText = typeof eq.theory === 'object' ? (eq.theory[currentLang] || eq.theory.ar) : eq.theory;
        const categoryText = typeof eq.category === 'object' ? (eq.category[currentLang] || eq.category.ar) : (eq.category || '');

        const stageBadgeLabels = {
            ar: 'المرحلة 12: الاستكشاف الإنشائي السردي والتحليل النوعي',
            en: 'Stage 12: Deep Qualitative & Narrative Exploration',
            fr: 'Étape 12 : Exploration Qualitative et Narrative Approfondie',
            hi: 'चरण 12: गहन गुणात्मक और कथात्मक अन्वेषण',
            de: 'Stufe 12: Tiefenpsychologische & Narrative Exploration'
        };

        const stageTitleLabels = {
            ar: `المرحلة 12: تحليلك واستجابتك الذاتية الحرة (السؤال ${essayIdx + 1} من 30)`,
            en: `Stage 12: Your Autonomous Narrative Insights (Item ${essayIdx + 1} of 30)`,
            fr: `Étape 12 : Votre Réflexion Narrative Autonome (Question ${essayIdx + 1} sur 30)`,
            hi: `चरण 12: आपकी स्वतंत्र कथात्मक अंतर्दृष्टि (प्रश्न ${essayIdx + 1}/30)`,
            de: `Stufe 12: Ihre narrative Selbsteinschätzung (Frage ${essayIdx + 1} von 30)`
        };

        const questionIndicatorLabels = {
            ar: `سؤال إنشائي ${essayIdx + 1} من 30 (الإجمالي: ${index + 1} / ${TOTAL_ASSESSMENT_ITEMS})`,
            en: `Essay Item ${essayIdx + 1} of 30 (Overall: ${index + 1} / ${TOTAL_ASSESSMENT_ITEMS})`,
            fr: `Question narrative ${essayIdx + 1} sur 30 (Total : ${index + 1} / ${TOTAL_ASSESSMENT_ITEMS})`,
            hi: `कथात्मक प्रश्न ${essayIdx + 1}/30 (कुल: ${index + 1} / ${TOTAL_ASSESSMENT_ITEMS})`,
            de: `Essay-Frage ${essayIdx + 1} von 30 (Gesamt: ${index + 1} / ${TOTAL_ASSESSMENT_ITEMS})`
        };

        const categoryPrefixLabels = {
            ar: 'موضوع للتأمل',
            en: 'Topic for reflection',
            fr: 'Thème de réflexion',
            hi: 'चिंतन का विषय',
            de: 'Reflexionsthema'
        };

        // The project does not document these prompts as a standardized instrument.

        document.getElementById('stage-badge').innerText = stageBadgeLabels[currentLang] || stageBadgeLabels.ar;
        document.getElementById('stage-title').innerText = stageTitleLabels[currentLang] || stageTitleLabels.ar;
        document.getElementById('questionCategory').innerText = `${categoryPrefixLabels[currentLang] || categoryPrefixLabels.ar}: ${theoryText}`;

        ['essayInstrumentBadge', 'essayOutcomeBadge', 'essayTheoryDetail', 'essayConstructDetail'].forEach(id => {
            const detail = document.getElementById(id);
            if (detail) detail.hidden = true;
        });

        const promptText = eq.prompt[currentLang] || eq.prompt.en || eq.prompt.ar;
        document.getElementById('questionText').innerText = promptText;

        document.getElementById('questionNumberIndicator').innerText = 
            questionIndicatorLabels[currentLang] || questionIndicatorLabels.ar;

        const textInput = document.getElementById('essayResponseInput');
        textInput.value = (userEssayAnswers && userEssayAnswers[eq.id]) ? userEssayAnswers[eq.id] : '';
        textInput.focus();
    }

    // تحديث شريط التقدم الكلي
    const percent = Math.round(((index) / TOTAL_ASSESSMENT_ITEMS) * 100);
    document.getElementById('progressBar').style.width = `${percent}%`;
    document.getElementById('percent-label').innerText = `${percent}%`;
    
    const answeredTotal = Object.keys(userAnswers).length + Object.keys(userEssayAnswers).length;
    document.getElementById('answered-count').innerText = `${answeredTotal} سؤالاً ومحوراً تم الإجابة عليها من أصل ${TOTAL_ASSESSMENT_ITEMS}`;

    // زر السابق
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

    localStorage.setItem('psy_answers_coping_exploration_v4', JSON.stringify(userAnswers));
    renderQuestion(currentQuestionIndex + 1);
}

// حفظ إجابة السؤال الإنشائي
function handleEssaySubmit() {
    const essayIdx = currentQuestionIndex - 320;
    const eq = window.ESSAY_QUESTIONS_LIST[essayIdx];
    const textInput = document.getElementById('essayResponseInput');
    let responseText = textInput.value.trim();

    if (!responseText) {
        responseText = eq.defaultResponse[currentLang] || eq.defaultResponse.ar;
    }

    userEssayAnswers[eq.id] = responseText;
    localStorage.setItem('psy_essay_answers_coping_exploration_v4', JSON.stringify(userEssayAnswers));

    renderQuestion(currentQuestionIndex + 1);
}

// استخدام الإجابة الإرشادية المقترحة
function fillDefaultEssayResponse() {
    const essayIdx = currentQuestionIndex - 320;
    const eq = window.ESSAY_QUESTIONS_LIST[essayIdx];
    const textInput = document.getElementById('essayResponseInput');
    textInput.value = eq.defaultResponse[currentLang] || eq.defaultResponse.ar;
}

// حفظ التقدم وعرض الرمز المكون من 6 أرقام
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
function renderAssessmentReport() {
    activeProfileResult = window.PsychometricEngine.computeProfileScores(userAnswers);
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

    window.PsychometricEngine.renderRadarChart('radarChart', axisScores, currentLang);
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
    if (tocContainer && matchedArchetype.bookChapters) {
        tocContainer.innerHTML = matchedArchetype.bookChapters.map(ch => {
            const chTitle = ch.title[currentLang] || ch.title.en || ch.title.ar;
            const chTeaser = ch.teaser[currentLang] || ch.teaser.en || ch.teaser.ar;
            return `
                <div class="p-3.5 bg-white rounded-2xl border border-beige-300 flex items-center justify-between gap-4">
                    <div>
                        <p class="font-bold text-charcoal-900 text-xs sm:text-sm">${chTitle}</p>
                        <p class="text-[11px] text-charcoal-800/70 mt-0.5">${chTeaser}</p>
                    </div>
                    <span class="text-luxury-gold font-bold text-xs whitespace-nowrap">${t.book.pagePrefix} ${ch.page}</span>
                </div>
            `;
        }).join('');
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
    const matchedArchetype = (activeProfileResult && activeProfileResult.matchedArchetype) 
        ? activeProfileResult.matchedArchetype 
        : window.ARCHETYPES_REGISTRY[0];

    const bookHtml = window.BookContentGenerator.generateFullBookHTML(
        currentUser,
        matchedArchetype,
        userAnswers,
        userEssayAnswers,
        currentLang,
        activeProfileResult
    );

    const container = document.getElementById('bookReaderContentContainer');
    if (container) {
        container.innerHTML = bookHtml;
    }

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

// ==================== تحميل وتنزيل ملف الـ PDF المباشر ====================
function downloadBookDirectPDF() {
    const statusMsg = document.getElementById('downloadStatusMsg');
    if (statusMsg) {
        statusMsg.classList.remove('hidden');
        statusMsg.innerText = currentLang === 'ar' 
            ? '⏳ جاري تجهيز ملخصك الشخصي كملف PDF، سيبدأ التنزيل تلقائياً خلال لحظات...' 
            : '⏳ Preparing your personal summary as a PDF. The download will begin shortly...';
    }

    const matchedArchetype = (activeProfileResult && activeProfileResult.matchedArchetype) 
        ? activeProfileResult.matchedArchetype 
        : window.ARCHETYPES_REGISTRY[0];

    const bookHtml = window.BookContentGenerator.generateFullBookHTML(
        currentUser,
        matchedArchetype,
        userAnswers,
        userEssayAnswers,
        currentLang,
        activeProfileResult
    );

    const stage = document.getElementById('pdfRenderStage');
    stage.innerHTML = bookHtml;

    const authorName = currentUser && currentUser.name ? currentUser.name : (currentLang === 'ar' ? 'أحمد' : 'User');
    const bookTitle = matchedArchetype.title[currentLang] || matchedArchetype.title.ar;
    const cleanFileName = `${bookTitle}_${authorName}_Master_Book.pdf`.replace(/[\s\/:*?"<>|]+/g, '_');

    const opt = {
        margin: [6, 6, 6, 6],
        filename: cleanFileName,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    if (window.html2pdf) {
        window.html2pdf().set(opt).from(stage.firstElementChild).save().then(() => {
            if (statusMsg) {
                statusMsg.innerText = currentLang === 'ar'
                    ? '✅ تم تنزيل الملخص بنجاح! تفقد مجلد التنزيلات في جهازك.'
                    : '✅ Your summary has been downloaded successfully! Check your Downloads folder.';
            }
        }).catch(err => {
            console.error('PDF generation error, switching to print fallback:', err);
            window.print();
        });
    } else {
        window.print();
    }
}

// ملفات تعريف الارتباط
function acceptCookies() {
    localStorage.setItem('psy_cookies_accepted', 'all');
    document.getElementById('cookieBanner').style.display = 'none';
}
function dismissCookies() {
    localStorage.setItem('psy_cookies_accepted', 'essential');
    document.getElementById('cookieBanner').style.display = 'none';
}

function handleContactSubmit(e) {
    e.preventDefault();
    const t = window.I18N_DATA[currentLang].contact;
    alert(t.successAlert);
    navigate('home');
}

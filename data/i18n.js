// ==========================================
// data/i18n.js - Comprehensive 5-Language Dictionary
// Arabic, English, French, Hindi, German
// 100% Full Translation for all UI & Content
// ==========================================

const I18N_DATA = {
    ar: {
        dir: 'rtl',
        pageTitle: 'اكتشف ذاتك | الاستكشاف الذاتي',
        brandLetter: 'ذ',
        appName: 'اكتشف ذاتك',
        appSubtitle: 'أداة متقدمة للاستكشاف الذاتي والتثقيف النفسي',
        footerRights: 'جميع الحقوق محفوظة © 2026',
        nav: {
            home: 'الرئيسية',
            assessment: 'الاستكشاف الذاتي',
            about: 'من نحن',
            privacy: 'الخصوصية',
            contact: 'تواصل معنا'
        },
        cookie: {
            title: 'إشعار الخصوصية وملفات تعريف الارتباط (GDPR / CCPA)',
            desc: 'نستخدم ملفات تعريف الارتباط الوظيفية لتأمين حفظ تقدمك في الاختبار وتمكين استئنافه بأمان، وفق أرقى معايير الخصوصية الدولية.',
            accept: 'قبول الكل',
            reject: 'الضرورية فقط',
            details: 'تفاصيل الخصوصية'
        },
        disclaimer: { title: 'تنويه مهني هام', body: 'صُممت هذه الأداة للاستكشاف الذاتي والتثقيف النفسي وتنمية الوعي بالذات فقط. لا تُعد نتائجها تشخيصاً سريرياً أو بديلاً عن التقييم لدى أخصائي أو طبيب نفسي مرخص. إذا كنت تمر بضائقة نفسية أو أزمة حادة، فتوجّه فوراً لطلب المساعدة المهنية المتخصصة.' },
        hero: {
            badge: 'أداة للاستكشاف الذاتي والتثقيف النفسي',
            title: 'رحلة علمية عميقة لفهم <span class="text-luxury-gold underline decoration-beige-300 underline-offset-8">أعماق نفسك</span> الحقيقية',
            desc: 'أداة متقدمة للاستكشاف الذاتي والتثقيف النفسي، تضم أسئلة تأملية في مجالات متعددة. تساعدك الإجابات على تنظيم أفكارك، ولا تمثل قياساً معيارياً أو تشخيصاً.',
            btnStart: 'ابدأ رحلة الاكتشاف الآن',
            btnResume: 'استئناف تقييم سابق',
            stat1Val: '320',
            stat1Label: 'بنداً للتأمل الذاتي',
            stat2Val: '15',
            stat2Label: 'مجالاً للاستكشاف',
            stat3Val: '11',
            stat3Label: 'مرحلة تفاعلية'
        },
        auth: {
            title: 'إنشاء هويتك في المنصة',
            subtitle: 'تسجيل فوري ببريدك الإلكتروني واسمك دون الحاجة لانتظار كود أو رسالة تفعيل، لحفظ تقدمك واستخراج كتابك.',
            nameLabel: 'اسمك الكريم (أو اللقب المفضل للكتاب)',
            namePlaceholder: 'مثلاً: أحمد',
            emailLabel: 'البريد الإلكتروني',
            emailPlaceholder: 'name@example.com',
            btnSubmit: 'ابدأ الاستكشاف الذاتي',
            agreeText: 'بالمتابعة، تقرّ بأن هذه الأداة للاستكشاف والتثقيف فقط وليست للتشخيص أو بديلاً عن الرعاية النفسية المهنية.'
        },
        assessment: {
            stagePrefix: 'المرحلة',
            ofStages: 'من 11 مرحلة',
            stageDesc: 'أسئلة للتأمل في أبعاد وسلوكيات متعددة',
            btnSave: '💾 حفظ واستئناف لاحقاً',
            answeredLabel: 'سؤالاً تم الإجابة عليها',
            totalQuestions: '320 سؤالاً',
            btnPrev: 'السابق',
            dimensionPrefix: 'مجال للاستكشاف',
            questionIndicator: (qInStage, totalInStage, overall, totalAll) => 
                `السؤال ${qInStage} من ${totalInStage} في هذه المرحلة (الإجمالي: ${overall} / ${totalAll})`,
            likert: [
                { val: 1, label: 'لا تنطبق أبداً', icon: '❌' },
                { val: 2, label: 'نادراً', icon: '⚡' },
                { val: 3, label: 'أحياناً', icon: '⚖️' },
                { val: 4, label: 'غالباً', icon: '🌿' },
                { val: 5, label: 'تنطبق دائماً', icon: '⭐' }
            ],
            saveModalTitle: 'تم حفظ تقدمك بنجاح!',
            saveModalDesc: 'رمز الاسترجاع الخاص بك هو:',
            saveModalHint: 'احتفظ بهذا الرمز؛ يمكنك استخدامه من أي جهاز للعودة لنفس النقطة.',
            resumeModalTitle: 'استئناف تقييمك المحفوظ',
            resumeModalDesc: 'أدخل رمز الاسترجاع المكون من 6 أرقام للعودة لنفس السؤال والمرحلة التي توقفت عندها.',
            resumeBtn: 'استرجاع الآن',
            cancelBtn: 'إلغاء',
            resumeInputPlaceholder: 'مثلاً: 849201'
        },
        report: {
            bannerBadge: 'اكتملت إجاباتك',
            bannerTitle: 'مرحباً بك في مرآة ذاتك،',
            bannerDesc: 'هذه خلاصة وصفية لإجاباتك لأغراض التأمل الذاتي، وليست تشخيصاً أو مقارنة بمعايير سكانية.',
            btnGoToBook: '📖 استعراض وتنزيل كتابك المخصص',
            archetypeBadge: 'عنوان استكشافي',
            confidenceLabel: 'طبيعة النتائج:',
            confidenceHigh: 'استكشافية وغير معيارية',
            radarTitle: 'مؤشرات إجاباتك (غير معيارية)',
            swotTitle: 'ملخص للتأمل الذاتي',
            swotS: 'نقاط القوة الجوهرية (Strengths)',
            swotW: 'مجالات النمو والعمى الإدراكي (Growth Areas)',
            swotO: 'البيئات والفرص المهنية الأنسب (Opportunities)',
            swotT: 'المخاطر النفسية تحت الضغط (Vulnerabilities)'
        },
        book: {
            badge: 'ملخصك الشخصي',
            mainTitle: 'كتابك المخصص:',
            defaultTitle: 'ذاتي وأنا',
            subtitleDesc: 'يُنظّم إجاباتك في عرض تأملي يجمع بين المؤشرات الحسابية والأسئلة المفتوحة.',
            coverTag: 'SELF-EXPLORATION EDITION',
            publisher: 'منصة اكتشف ذاتك للعلوم النفسية والسلوكية',
            dedicationTitle: 'إهداء المنصة إلى روحك الجميلة',
            dedicationBody: 'إلى الصديق العزيز، هذا الكتاب ليس مجرد أوراق تُقرأ، بل هو مرآة تحتفي بإنسانيتك العظيمة، بصدقك في مواجهة ضعفك، وبشجاعتك في السعي لتزكية نفسك. نهديك هذا العمل تقديراً لنبلك، وتذكيراً بأنك إنسان يستحق الحب والسلام والسكينة.',
            tocTitle: 'فهرس الكتاب ورؤوس الأقلام (مقتطفات وتشويق)',
            pagePrefix: 'ص',
            btnDownload: '📥 تحميل الكتاب الفاخر كاملاً (PDF)',
            btnCustomize: '✏️ تخصيص تفاصيل الغلاف والإهداء',
            editModalTitle: 'تخصيص غلاف وإهداء كتابك',
            editTitleLabel: 'عنوان الكتاب المفضل',
            editAuthorLabel: 'اسمك على الغلاف',
            editDedicationLabel: 'نص الإهداء المخصص',
            saveEditsBtn: 'حفظ التعديلات',
            cancelEditsBtn: 'إلغاء'
        },
        about: {
            title: 'عن منصة اكتشف ذاتك',
            sub: 'أداة للتأمل والاستكشاف الذاتي والتثقيف النفسي.',
            p1: 'تشير بعض بيانات الأسئلة في ملفات المشروع إلى أطر أو مقاييس معروفة مثل Big Five وECR-R، لكن المستودع لا يحدد نسخة بعينها، ولا يوثق تكييف البنود أو تعريبها وتقنينها لهذه الأداة. لذلك نذكر هذه الأسماء كسياق نظري فقط، ولا ندّعي أن المنصة تطبق نسخة معيارية منها أو أن نتائجها تتمتع بصدق وثبات مثبتين.',
            card1Title: 'طبيعة الأداة',
            card1Desc: 'أسئلة للتأمل الذاتي؛ ليست مقياساً معيارياً مقنناً.',
            card2Title: 'البيانات والخصوصية',
            card2Desc: 'راجع سياسة الخصوصية لمعرفة كيفية معالجة البيانات.',
            card3Title: 'مواد للتأمل',
            card3Desc: 'ملخصات وأسئلة تساعدك على مواصلة التفكير في إجاباتك.'
        },
        privacy: {
            title: 'سياسة الخصوصية واستخدام البيانات',
            sub: 'متوافقة مع النظام الأوروبي العام لحماية البيانات (GDPR) وقانون خصوصية المستهلك في كاليفورنيا (CCPA)',
            p1Title: '1. سرية نتائج التقييم',
            p1Desc: 'كافة الإجابات والدرجات السيكومترية تُعالج لغرض حساب النتائج وتوليد الكتاب فقط، ولا يتم بيع أو مشاركة أي بيانات نفسية أو شخصية مع أي جهة إعلانية أو تجارية إطلاقاً.',
            p2Title: '2. سياسة ملفات تعريف الارتباط (Cookies)',
            p2Desc: 'نستخدم ملفات تعريف الارتباط الوظيفية لغرض حفظ مراحل تقدمك في الاختبار لتمكينك من استئنافه بأمان في أي وقت.',
            p3Title: '3. حق الحذف والنسيان (Right to be Forgotten)',
            p3Desc: 'يحق لأي مستخدم حذف حسابه وكافة إجاباته المخزنة محلياً بضغطة زر في أي وقت يرغب به.'
        },
        contact: {
            title: 'طريقة التواصل معنا',
            sub: 'فريق الدعم النفسي والتقني متواجد للإجابة على استفساراتك على مدار الساعة.',
            name: 'الاسم الكامل',
            email: 'البريد الإلكتروني',
            msg: 'رسالتك أو استفسارك',
            submit: 'إرسال الرسالة',
            successAlert: 'شكراً لتواصلك معنا! استلمنا رسالتك وسيرد فريق الدعم النفسي والتقني عليك خلال 24 ساعة.'
        }
    },

    en: {
        dir: 'ltr',
        pageTitle: 'Discover Yourself | Self-Exploration',
        brandLetter: 'D',
        appName: 'Discover Yourself',
        appSubtitle: 'An advanced self-exploration and psychoeducation tool',
        footerRights: 'All rights reserved © 2026',
        nav: {
            home: 'Home',
            assessment: 'Self-Exploration',
            about: 'About Us',
            privacy: 'Privacy',
            contact: 'Contact Us'
        },
        cookie: {
            title: 'Privacy & Cookie Notice (GDPR / CCPA)',
            desc: 'We use functional cookies to securely store your test progress and ensure a smooth experience in accordance with global privacy regulations.',
            accept: 'Accept All',
            reject: 'Essential Only',
            details: 'Privacy Details'
        },
        disclaimer: { title: 'Important professional notice', body: 'This tool is designed for self-exploration, psychoeducation, and self-awareness only. Its results are not a clinical diagnosis or a substitute for assessment by a licensed mental health professional. If you are in acute distress or crisis, seek professional help promptly.' },
        hero: {
            badge: 'A tool for self-exploration and psychoeducation',
            title: 'A Deep Scientific Journey to Understand <span class="text-luxury-gold underline decoration-beige-300 underline-offset-8">Your True Self</span>',
            desc: 'An advanced tool for self-exploration and psychoeducation, with reflective questions across several areas. Your responses can help organize your thoughts; they are not a standardized measure or diagnosis.',
            btnStart: 'Start Assessment Now',
            btnResume: 'Resume Saved Test',
            stat1Val: '320',
            stat1Label: 'items for reflection',
            stat2Val: '15',
            stat2Label: 'areas to explore',
            stat3Val: '11',
            stat3Label: 'interactive stages'
        },
        auth: {
            title: 'Create Your Platform Profile',
            subtitle: 'Instant registration with your name and email. No waiting for verification emails or OTP codes.',
            nameLabel: 'Your Preferred Name (for the book cover)',
            namePlaceholder: 'e.g., Alex',
            emailLabel: 'Email Address',
            emailPlaceholder: 'name@example.com',
            btnSubmit: 'Begin Self-Exploration',
            agreeText: 'By continuing, you acknowledge that this tool is for exploration and education only, not diagnosis or a substitute for professional mental health care.'
        },
        assessment: {
            stagePrefix: 'Stage',
            ofStages: 'of 11 Stages',
            stageDesc: 'Reflective prompts about varied traits and behaviors',
            btnSave: '💾 Save & Resume Later',
            answeredLabel: 'Questions Answered',
            totalQuestions: '320 Items',
            btnPrev: 'Previous',
            dimensionPrefix: 'Area for reflection',
            questionIndicator: (qInStage, totalInStage, overall, totalAll) => 
                `Question ${qInStage} of ${totalInStage} in this stage (Overall: ${overall} / ${totalAll})`,
            likert: [
                { val: 1, label: 'Never Applies', icon: '❌' },
                { val: 2, label: 'Rarely', icon: '⚡' },
                { val: 3, label: 'Sometimes', icon: '⚖️' },
                { val: 4, label: 'Often', icon: '🌿' },
                { val: 5, label: 'Always Applies', icon: '⭐' }
            ],
            saveModalTitle: 'Progress Saved Successfully!',
            saveModalDesc: 'Your unique 6-digit recovery code is:',
            saveModalHint: 'Keep this code; you can resume from any browser or device anytime.',
            resumeModalTitle: 'Resume Your Saved Assessment',
            resumeModalDesc: 'Enter your 6-digit recovery code to pick up right where you left off.',
            resumeBtn: 'Resume Now',
            cancelBtn: 'Cancel',
            resumeInputPlaceholder: 'e.g., 849201'
        },
        report: {
            bannerBadge: 'Your responses are complete',
            bannerTitle: 'Welcome to the Mirror of Your Soul,',
            bannerDesc: 'This is a descriptive summary of your responses for reflection. It is not a diagnosis or a comparison with population norms.',
            btnGoToBook: '📖 Preview & Download Your Book',
            archetypeBadge: 'Exploratory description',
            confidenceLabel: 'How to interpret these results:',
            confidenceHigh: 'Exploratory, not norm-referenced',
            radarTitle: 'Response indicators (not norm-referenced)',
            swotTitle: 'Self-reflection summary',
            swotS: 'Core Strengths',
            swotW: 'Growth Areas & Blind Spots',
            swotO: 'Optimal Career Opportunities',
            swotT: 'Vulnerabilities Under Stress'
        },
        book: {
            badge: 'Your personal reflection summary',
            mainTitle: 'Your Personalized Book:',
            defaultTitle: 'Myself and I',
            subtitleDesc: 'Your responses are organized into a reflective overview with simple indicators and open questions.',
            coverTag: 'SELF-EXPLORATION EDITION',
            publisher: 'Discover Yourself Psychometric Press',
            dedicationTitle: 'Heartfelt Platform Dedication to You',
            dedicationBody: 'To our dear friend, this book is not merely printed pages to browse; it is a mirror celebrating your profound humanity, your bravery in confronting weakness, and your honest striving for growth. We dedicate this work to your dignity, reminding you that you are a noble soul deserving of peace and fulfillment.',
            tocTitle: 'Table of Contents & Chapter Teasers',
            pagePrefix: 'p.',
            btnDownload: '📥 Download Full Luxury Book (PDF)',
            btnCustomize: '✏️ Customize Cover & Dedication',
            editModalTitle: 'Customize Cover & Dedication',
            editTitleLabel: 'Book Title',
            editAuthorLabel: 'Your Name on Cover',
            editDedicationLabel: 'Dedication Message',
            saveEditsBtn: 'Save Adjustments',
            cancelEditsBtn: 'Cancel'
        },
        about: {
            title: 'About Discover Yourself',
            sub: 'A tool for reflection, self-exploration, and psychoeducation.',
            p1: 'Some question metadata in the repository names established frameworks or instruments, including the Big Five and ECR-R. However, the repository does not identify a specific edition or document item adaptation, translation, or validation for this tool. These names are therefore presented as theoretical context only; the platform does not claim to administer a standardized version or to have established reliability or validity.',
            card1Title: 'About this tool',
            card1Desc: 'Prompts for self-reflection; not a standardized validated scale.',
            card2Title: 'Data and privacy',
            card2Desc: 'See the privacy policy for information about data handling.',
            card3Title: 'Reflection materials',
            card3Desc: 'Summaries and prompts to help you reflect on your responses.'
        },
        privacy: {
            title: 'Privacy Policy & Data Usage',
            sub: 'Fully compliant with EU GDPR and California CCPA regulations.',
            p1Title: '1. Strict Confidentiality',
            p1Desc: 'All scores and responses are processed solely to compute your profile and generate your custom book. Never sold or shared.',
            p2Title: '2. Cookie Usage',
            p2Desc: 'Functional cookies are used solely to store session progress and enable multi-device resumption.',
            p3Title: '3. Right to be Forgotten',
            p3Desc: 'Users retain the absolute right to purge all stored local data and profiles with a single click.'
        },
        contact: {
            title: 'Contact Us',
            sub: 'Our dedicated psychometric and support team is here around the clock.',
            name: 'Full Name',
            email: 'Email Address',
            msg: 'Your Message or Inquiry',
            submit: 'Send Message',
            successAlert: 'Thank you for contacting us! Our team will respond to your message within 24 hours.'
        }
    },

    fr: {
        dir: 'ltr',
        pageTitle: 'Découvrez-vous | Exploration de soi',
        brandLetter: 'D',
        appName: 'Découvrez-vous',
        appSubtitle: 'Outil d'exploration de soi et de psychoéducation',
        footerRights: 'Tous droits réservés © 2026',
        nav: {
            home: 'Accueil',
            assessment: 'Exploration de soi',
            about: 'À Propos',
            privacy: 'Confidentialité',
            contact: 'Contact'
        },
        cookie: {
            title: 'Avis de Confidentialité et Cookies (RGPD / CCPA)',
            desc: 'Nous utilisons des cookies fonctionnels pour sauvegarder en toute sécurité votre progression conformément aux normes internationales.',
            accept: 'Tout Accepter',
            reject: 'Essentiels Uniquement',
            details: 'Détails'
        },
        disclaimer: { title: 'Avis professionnel important', body: 'Cet outil est destiné uniquement à l'exploration de soi, à la psychoéducation et au développement de la connaissance de soi. Ses résultats ne constituent pas un diagnostic clinique et ne remplacent pas une évaluation par un professionnel de santé mentale agréé. En cas de détresse aiguë ou de crise, demandez rapidement une aide professionnelle.' },
        hero: {
            badge: 'Outil d\'exploration de soi et de psychoéducation',
            title: 'Un Voyage Scientifique Profond vers <span class="text-luxury-gold underline decoration-beige-300 underline-offset-8">Votre Vraie Nature</span>',
            desc: 'Un outil avancé d'exploration de soi et de psychoéducation, avec des questions de réflexion sur plusieurs domaines. Vos réponses peuvent aider à organiser vos idées ; elles ne constituent ni une mesure standardisée ni un diagnostic.',
            btnStart: 'Commencer le Voyage',
            btnResume: 'Reprendre le Test',
            stat1Val: '320',
            stat1Label: 'questions de réflexion',
            stat2Val: '15',
            stat2Label: 'domaines à explorer',
            stat3Val: '11',
            stat3Label: 'étapes interactives'
        },
        auth: {
            title: 'Créez Votre Profil',
            subtitle: 'Inscription instantanée avec votre nom et e-mail. Pas de code de vérification ni d’attente.',
            nameLabel: 'Votre Nom ou Surnom (pour la couverture)',
            namePlaceholder: 'ex: Thomas',
            emailLabel: 'Adresse E-mail',
            emailPlaceholder: 'nom@exemple.com',
            btnSubmit: 'Commencer l\'exploration de soi',
            agreeText: 'En continuant, vous reconnaissez que cet outil sert uniquement à l'exploration et à l'information, et ne constitue ni un diagnostic ni un substitut aux soins professionnels.'
        },
        assessment: {
            stagePrefix: 'Étape',
            ofStages: 'sur 11 Étapes',
            stageDesc: 'Questions de réflexion sur divers traits et comportements',
            btnSave: '💾 Sauvegarder & Reprendre',
            answeredLabel: 'Questions Répondues',
            totalQuestions: '320 Questions',
            btnPrev: 'Précédent',
            dimensionPrefix: 'Domaine de réflexion',
            questionIndicator: (qInStage, totalInStage, overall, totalAll) => 
                `Question ${qInStage} sur ${totalInStage} dans cette étape (Total: ${overall} / ${totalAll})`,
            likert: [
                { val: 1, label: 'Pas du tout', icon: '❌' },
                { val: 2, label: 'Rarement', icon: '⚡' },
                { val: 3, label: 'Parfois', icon: '⚖️' },
                { val: 4, label: 'Souvent', icon: '🌿' },
                { val: 5, label: 'Toujours', icon: '⭐' }
            ],
            saveModalTitle: 'Progression Sauvegardée !',
            saveModalDesc: 'Votre code de récupération à 6 chiffres est :',
            saveModalHint: 'Conservez ce code pour reprendre le test à tout moment.',
            resumeModalTitle: 'Reprendre Votre Test',
            resumeModalDesc: 'Entrez votre code à 6 chiffres pour reprendre là où vous vous êtes arrêté.',
            resumeBtn: 'Reprendre',
            cancelBtn: 'Annuler',
            resumeInputPlaceholder: 'ex: 849201'
        },
        report: {
            bannerBadge: 'Vos réponses sont terminées',
            bannerTitle: 'Bienvenue dans le Miroir de Votre Âme,',
            bannerDesc: 'Ce résumé descriptif de vos réponses est proposé à des fins de réflexion. Il ne constitue pas un diagnostic ni une comparaison avec des normes de population.',
            btnGoToBook: '📖 Découvrir Votre Livre Personnalisé',
            archetypeBadge: 'Description exploratoire',
            confidenceLabel: 'Interprétation des résultats :',
            confidenceHigh: 'Exploratoires, non étalonnés',
            radarTitle: 'Indicateurs de réponse (non étalonnés)',
            swotTitle: 'Résumé de réflexion personnelle',
            swotS: 'Forces Principales',
            swotW: 'Zones de Développement',
            swotO: 'Opportunités Professionnelles',
            swotT: 'Vulnérabilités sous Pression'
        },
        book: {
            badge: 'Votre résumé personnel de réflexion',
            mainTitle: 'Votre Livre Personnalisé :',
            defaultTitle: 'Moi-même et moi',
            subtitleDesc: 'Vos réponses sont organisées en une synthèse réflexive avec des indicateurs simples et des questions ouvertes.',
            coverTag: 'ÉDITION EXPLORATION DE SOI',
            publisher: 'Éditions Découvrez-vous',
            dedicationTitle: 'Dédicace Spéciale de la Plateforme',
            dedicationBody: 'À notre cher ami, ce livre est un miroir célébrant votre humanité, votre honnêteté face à vos doutes et votre quête de paix intérieure. Nous vous dédions cet ouvrage en hommage à votre noble parcours.',
            tocTitle: 'Sommaire et Aperçu des Chapitres',
            pagePrefix: 'p.',
            btnDownload: '📥 Télécharger le Livre Complet (PDF)',
            btnCustomize: '✏️ Personnaliser la Couverture & Dédicace',
            editModalTitle: 'Modifier la Couverture',
            editTitleLabel: 'Titre du Livre',
            editAuthorLabel: 'Votre Nom',
            editDedicationLabel: 'Texte de Dédicace',
            saveEditsBtn: 'Enregistrer',
            cancelEditsBtn: 'Annuler'
        },
        about: {
            title: 'À Propos de Découvrez-vous',
            sub: 'Un outil de réflexion, d'exploration de soi et de psychoéducation.',
            p1: 'Certaines métadonnées des questions citent des cadres ou instruments connus, notamment le Big Five et l\'ECR-R. Le dépôt ne précise toutefois aucune version et ne documente ni l\'adaptation des items, ni leur traduction ou validation pour cet outil. Ces noms sont donc mentionnés uniquement comme contexte théorique ; la plateforme ne prétend pas administrer une version standardisée ni avoir établi sa fidélité ou sa validité.',
            card1Title: 'À propos de l\'outil',
            card1Desc: 'Des questions de réflexion, pas une échelle standardisée et validée.',
            card2Title: 'Données et confidentialité',
            card2Desc: 'Consultez la politique de confidentialité pour le traitement des données.',
            card3Title: 'Supports de réflexion',
            card3Desc: 'Résumés et questions pour prolonger votre réflexion.'
        },
        privacy: {
            title: 'Politique de Confidentialité',
            sub: 'Conforme au RGPD européen et au CCPA californien.',
            p1Title: '1. Confidentialité Stricte',
            p1Desc: 'Les réponses servent uniquement à générer votre bilan et livre.',
            p2Title: '2. Cookies',
            p2Desc: 'Utilisés pour la sauvegarde de votre session.',
            p3Title: '3. Droit à l’Oubli',
            p3Desc: 'Suppression totale des données locales en un clic.'
        },
        contact: {
            title: 'Contactez-nous',
            sub: 'Notre équipe est à votre disposition.',
            name: 'Nom Complet',
            email: 'Adresse E-mail',
            msg: 'Votre Message',
            submit: 'Envoyer',
            successAlert: 'Merci de nous avoir contactés ! Notre équipe vous répondra dans les 24 heures.'
        }
    },

    hi: {
        dir: 'ltr',
        pageTitle: 'स्वयं को जानें | आत्म-अन्वेषण',
        brandLetter: 'स्व',
        appName: 'स्वयं को जानें',
        appSubtitle: 'आत्म-अन्वेषण और मनोशिक्षा का उन्नत उपकरण',
        footerRights: 'सर्वाधिकार सुरक्षित © 2026',
        nav: {
            home: 'होम',
            assessment: 'आत्म-अन्वेषण',
            about: 'हमारे बारे में',
            privacy: 'गोपनीयता',
            contact: 'संपर्क करें'
        },
        cookie: {
            title: 'गोपनीयता और कुकी सूचना (GDPR / CCPA)',
            desc: 'हम आपकी परीक्षण प्रगति को सुरक्षित रूप से सहेजने और सहज अनुभव के लिए कुकीज़ का उपयोग करते हैं।',
            accept: 'सभी स्वीकारें',
            reject: 'केवल आवश्यक',
            details: 'विवरण'
        },
        disclaimer: { title: 'महत्वपूर्ण पेशेवर सूचना', body: 'यह उपकरण केवल आत्म-अन्वेषण, मनोशिक्षा और आत्म-जागरूकता के लिए बनाया गया है। इसके परिणाम नैदानिक निदान नहीं हैं और किसी लाइसेंस प्राप्त मानसिक स्वास्थ्य विशेषज्ञ के मूल्यांकन का विकल्प नहीं हैं। यदि आप गंभीर मानसिक परेशानी या संकट में हैं, तो शीघ्र पेशेवर सहायता लें।' },
        hero: {
            badge: 'आत्म-अन्वेषण और मनोशिक्षा का उपकरण',
            title: 'अपने वास्तविक स्वरूप को समझने की <span class="text-luxury-gold underline decoration-beige-300 underline-offset-8">गहरी वैज्ञानिक यात्रा</span>',
            desc: 'आत्म-अन्वेषण और मनोशिक्षा के लिए एक उन्नत उपकरण, जिसमें कई क्षेत्रों पर चिंतनशील प्रश्न हैं। आपके उत्तर विचारों को व्यवस्थित करने में मदद कर सकते हैं; वे मानकीकृत माप या निदान नहीं हैं।',
            btnStart: 'अभी शुरू करें',
            btnResume: 'सहेजा गया परीक्षण जारी रखें',
            stat1Val: '320',
            stat1Label: 'आत्म-चिंतन प्रश्न',
            stat2Val: '15',
            stat2Label: 'अन्वेषण के क्षेत्र',
            stat3Val: '11',
            stat3Label: 'इंटरैक्टिव चरण'
        },
        auth: {
            title: 'अपनी प्रोफ़ाइल बनाएं',
            subtitle: 'ईमेल और नाम के साथ त्वरित पंजीकरण। कोई ओटीपी या सत्यापन की प्रतीक्षा नहीं।',
            nameLabel: 'आपका नाम (पुस्तक कवर के लिए)',
            namePlaceholder: 'उदा: राहुल',
            emailLabel: 'ईमेल पता',
            emailPlaceholder: 'name@example.com',
            btnSubmit: 'आत्म-अन्वेषण शुरू करें',
            agreeText: 'आगे बढ़कर आप स्वीकार करते हैं कि यह उपकरण केवल आत्म-अन्वेषण और शिक्षा के लिए है; यह निदान या पेशेवर मानसिक स्वास्थ्य देखभाल का विकल्प नहीं है।'
        },
        assessment: {
            stagePrefix: 'चरण',
            ofStages: '11 में से',
            stageDesc: 'विभिन्न गुणों और व्यवहारों पर चिंतनशील प्रश्न',
            btnSave: '💾 सहेजें और बाद में जारी रखें',
            answeredLabel: 'उत्तर दिए गए प्रश्न',
            totalQuestions: '320 प्रश्न',
            btnPrev: 'पिछला',
            dimensionPrefix: 'चिंतन का क्षेत्र',
            questionIndicator: (qInStage, totalInStage, overall, totalAll) => 
                `इस चरण में प्रश्न ${qInStage}/${totalInStage} (कुल: ${overall}/${totalAll})`,
            likert: [
                { val: 1, label: 'कभी नहीं', icon: '❌' },
                { val: 2, label: 'दुर्लभ', icon: '⚡' },
                { val: 3, label: 'कभी-कभी', icon: '⚖️' },
                { val: 4, label: 'अक्सर', icon: '🌿' },
                { val: 5, label: 'हमेशा', icon: '⭐' }
            ],
            saveModalTitle: 'प्रगति सफलतापूर्वक सहेजी गई!',
            saveModalDesc: 'आपका 6-अंकीय पुनर्प्राप्ति कोड है:',
            saveModalHint: 'इस कोड को सुरक्षित रखें; आप कभी भी परीक्षण फिर से शुरू कर सकते हैं।',
            resumeModalTitle: 'सहेजा गया परीक्षण फिर से शुरू करें',
            resumeModalDesc: 'अपना 6-अंकीय कोड दर्ज करें।',
            resumeBtn: 'पुनः आरंभ करें',
            cancelBtn: 'रद्द करें',
            resumeInputPlaceholder: 'उदा: 849201'
        },
        report: {
            bannerBadge: 'आपके उत्तर पूरे हुए',
            bannerTitle: 'अपने आत्म-दर्पण में स्वागत है,',
            bannerDesc: 'यह आपके उत्तरों का आत्म-चिंतन हेतु वर्णनात्मक सार है। यह निदान या जनसंख्या मानकों से तुलना नहीं है।',
            btnGoToBook: '📖 अपनी व्यक्तिगत पुस्तक देखें और डाउनलोड करें',
            archetypeBadge: 'अन्वेषणात्मक विवरण',
            confidenceLabel: 'परिणामों की प्रकृति:',
            confidenceHigh: 'अन्वेषणात्मक, गैर-मानकीकृत',
            radarTitle: 'उत्तर संकेतक (गैर-मानकीकृत)',
            swotTitle: 'आत्म-चिंतन सारांश',
            swotS: 'मुख्य ताकत',
            swotW: 'विकास के क्षेत्र',
            swotO: 'करियर के अवसर',
            swotT: 'तनाव में जोखिम'
        },
        book: {
            badge: 'आपका व्यक्तिगत आत्म-चिंतन सारांश',
            mainTitle: 'आपकी पुस्तक:',
            defaultTitle: 'स्वयं और मैं',
            subtitleDesc: 'आपके उत्तरों को सरल संकेतकों और खुले प्रश्नों के साथ चिंतनशील रूप में व्यवस्थित किया गया है।',
            coverTag: 'आत्म-अन्वेषण संस्करण',
            publisher: 'स्वयं को जानें प्रकाशन',
            dedicationTitle: 'मंच की ओर से आपको हार्दिक समर्पण',
            dedicationBody: 'प्रिय मित्र, यह पुस्तक आपकी मानवता, साहस और शांति की खोज का उत्सव मनाने वाला एक दर्पण है।',
            tocTitle: 'विषय-सूची और झलकियां',
            pagePrefix: 'पृष्ठ',
            btnDownload: '📥 पूरी पुस्तक डाउनलोड करें (PDF)',
            btnCustomize: '✏️ कवर और समर्पण अनुकूलित करें',
            editModalTitle: 'कवर अनुकूलित करें',
            editTitleLabel: 'पुस्तक का शीर्षक',
            editAuthorLabel: 'कवर पर आपका नाम',
            editDedicationLabel: 'समर्पण संदेश',
            saveEditsBtn: 'परिवर्तन सहेजें',
            cancelEditsBtn: 'रद्द करें'
        },
        about: {
            title: 'हमारे बारे में',
            sub: 'आत्म-चिंतन, आत्म-अन्वेषण और मनोशिक्षा का उपकरण।',
            p1: 'परियोजना की कुछ प्रश्न-संबंधी मेटाडेटा में बिग फाइव और ECR-R जैसे जाने-माने ढाँचों या उपकरणों के नाम हैं। हालांकि, रिपॉज़िटरी किसी विशिष्ट संस्करण की पहचान नहीं करती और इस उपकरण के लिए प्रश्नों के अनुकूलन, अनुवाद या सत्यापन का दस्तावेज़ नहीं देती। इसलिए इन नामों का उल्लेख केवल सैद्धांतिक संदर्भ के रूप में है; मंच किसी मानकीकृत संस्करण के उपयोग या प्रमाणित विश्वसनीयता/वैधता का दावा नहीं करता।',
            card1Title: 'इस उपकरण के बारे में',
            card1Desc: 'आत्म-चिंतन के प्रश्न; मानकीकृत सत्यापित पैमाना नहीं।',
            card2Title: 'डेटा और गोपनीयता',
            card2Desc: 'डेटा प्रबंधन की जानकारी के लिए गोपनीयता नीति देखें।',
            card3Title: 'चिंतन सामग्री',
            card3Desc: 'उत्तर पर आगे विचार करने के लिए सारांश और प्रश्न।'
        },
        privacy: {
            title: 'गोपनीयता नीति',
            sub: 'GDPR और CCPA के अनुरूप।',
            p1Title: '1. डेटा गोपनीयता',
            p1Desc: 'प्रतिक्रियाओं का उपयोग केवल विश्लेषण और पुस्तक के लिए किया जाता है।',
            p2Title: '2. कुकीज़',
            p2Desc: 'सत्र सहेजने के लिए उपयोग की जाती हैं।',
            p3Title: '3. डेटा हटाने का अधिकार',
            p3Desc: 'एक क्लिक में डेटा हटाने की सुविधा।'
        },
        contact: {
            title: 'संपर्क करें',
            sub: 'हमारी सहायता टीम हमेशा उपलब्ध है।',
            name: 'पूरा नाम',
            email: 'ईमेल पता',
            msg: 'आपका संदेश',
            submit: 'संदेश भेजें',
            successAlert: 'हमसे संपर्क करने के लिए धन्यवाद! हमारी टीम 24 घंटों के भीतर जवाब देगी।'
        }
    },

    de: {
        dir: 'ltr',
        pageTitle: 'Entdecke Dich Selbst | Selbsterkundung',
        brandLetter: 'E',
        appName: 'Entdecke Dich Selbst',
        appSubtitle: 'Angebot zur Selbsterkundung und Psychoedukation',
        footerRights: 'Alle Rechte vorbehalten © 2026',
        nav: {
            home: 'Startseite',
            assessment: 'Selbsterkundung',
            about: 'Über Uns',
            privacy: 'Datenschutz',
            contact: 'Kontakt'
        },
        cookie: {
            title: 'Datenschutz- & Cookie-Hinweis (DSGVO / CCPA)',
            desc: 'Wir verwenden funktionale Cookies, um Ihren Testfortschritt sicher zu speichern und ein optimales Erlebnis gemäß den Datenschutzstandards zu gewährleisten.',
            accept: 'Alle Akzeptieren',
            reject: 'Nur Notwendige',
            details: 'Details'
        },
        disclaimer: { title: 'Wichtiger fachlicher Hinweis', body: 'Dieses Angebot dient ausschließlich der Selbsterkundung, Psychoedukation und Selbstwahrnehmung. Die Ergebnisse sind keine klinische Diagnose und ersetzen keine Untersuchung durch eine zugelassene Fachkraft für psychische Gesundheit. Wenn Sie sich in einer akuten Krise oder schweren seelischen Belastung befinden, suchen Sie bitte zeitnah professionelle Hilfe.' },
        hero: {
            badge: 'Angebot zur Selbsterkundung und Psychoedukation',
            title: 'Eine tiefe wissenschaftliche Reise zu <span class="text-luxury-gold underline decoration-beige-300 underline-offset-8">Ihrem wahren Selbst</span>',
            desc: 'Ein erweitertes Angebot zur Selbsterkundung und Psychoedukation mit Reflexionsfragen zu verschiedenen Themen. Ihre Antworten können helfen, Gedanken zu ordnen; sie sind weder ein standardisiertes Messverfahren noch eine Diagnose.',
            btnStart: 'Reise Jetzt Beginnen',
            btnResume: 'Test Fortsetzen',
            stat1Val: '320',
            stat1Label: 'Fragen zur Reflexion',
            stat2Val: '15',
            stat2Label: 'Themen zur Erkundung',
            stat3Val: '11',
            stat3Label: 'interaktive Abschnitte'
        },
        auth: {
            title: 'Profil Erstellen',
            subtitle: 'Sofortige Registrierung mit Name und E-Mail. Keine Wartezeit auf Bestätigungscodes.',
            nameLabel: 'Ihr Name (für das Buchcover)',
            namePlaceholder: 'z.B. Maximilian',
            emailLabel: 'E-Mail-Adresse',
            emailPlaceholder: 'name@example.com',
            btnSubmit: 'Selbsterkundung beginnen',
            agreeText: 'Mit dem Fortfahren bestätigen Sie, dass dieses Angebot nur der Selbsterkundung und Information dient und keine Diagnose oder professionelle Versorgung ersetzt.'
        },
        assessment: {
            stagePrefix: 'Stufe',
            ofStages: 'von 11 Stufen',
            stageDesc: 'Reflexionsfragen zu verschiedenen Eigenschaften und Verhaltensweisen',
            btnSave: '💾 Speichern & Später Fortsetzen',
            answeredLabel: 'Beantwortete Fragen',
            totalQuestions: '320 Fragen',
            btnPrev: 'Zurück',
            dimensionPrefix: 'Thema zur Reflexion',
            questionIndicator: (qInStage, totalInStage, overall, totalAll) => 
                `Frage ${qInStage} von ${totalInStage} in dieser Stufe (Gesamt: ${overall} / ${totalAll})`,
            likert: [
                { val: 1, label: 'Trifft nie zu', icon: '❌' },
                { val: 2, label: 'Selten', icon: '⚡' },
                { val: 3, label: 'Manchmal', icon: '⚖️' },
                { val: 4, label: 'Oft', icon: '🌿' },
                { val: 5, label: 'Trifft immer zu', icon: '⭐' }
            ],
            saveModalTitle: 'Fortschritt Erfolgreich Gespeichert!',
            saveModalDesc: 'Ihr persönlicher 6-stelliger Wiederherstellungscode lautet:',
            saveModalHint: 'Bewahren Sie diesen Code auf; Sie können jederzeit von jedem Gerät fortfahren.',
            resumeModalTitle: 'Gespeicherten Test Fortsetzen',
            resumeModalDesc: 'Geben Sie Ihren 6-stelligen Wiederherstellungscode ein.',
            resumeBtn: 'Jetzt Fortsetzen',
            cancelBtn: 'Abbrechen',
            resumeInputPlaceholder: 'z.B. 849201'
        },
        report: {
            bannerBadge: 'Ihre Antworten sind vollständig',
            bannerTitle: 'Willkommen im Spiegel Ihrer Seele,',
            bannerDesc: 'Diese beschreibende Zusammenfassung Ihrer Antworten dient der Reflexion. Sie ist weder eine Diagnose noch ein Vergleich mit Bevölkerungsnormen.',
            btnGoToBook: '📖 Persönliches Buch Vorschauen & Herunterladen',
            archetypeBadge: 'Explorative Beschreibung',
            confidenceLabel: 'Einordnung der Ergebnisse:',
            confidenceHigh: 'Explorativ, nicht normiert',
            radarTitle: 'Antwortindikatoren (nicht normiert)',
            swotTitle: 'Zusammenfassung zur Selbstreflexion',
            swotS: 'Kernstärken',
            swotW: 'Wachstumsbereiche',
            swotO: 'Optimale Karrierechancen',
            swotT: 'Verletzlichkeiten unter Druck'
        },
        book: {
            badge: 'Ihre persönliche Reflexionsübersicht',
            mainTitle: 'Ihr Personalisiertes Buch:',
            defaultTitle: 'Mein Selbst und Ich',
            subtitleDesc: 'Ihre Antworten werden als Reflexionsübersicht mit einfachen Indikatoren und offenen Fragen geordnet.',
            coverTag: 'AUSGABE SELBSTERKUNDUNG',
            publisher: 'Entdecke Dich Selbst Verlag',
            dedicationTitle: 'Persönliche Widmung der Plattform an Sie',
            dedicationBody: 'An unseren geschätzten Freund: Dieses Buch ist ein Spiegel, der Ihre Menschlichkeit feiert, Ihren Mut zur Selbsterkenntnis würdigt und Sie daran erinnert, dass Sie inneren Frieden verdienen.',
            tocTitle: 'Inhaltsverzeichnis & Kapitel-Einblicke',
            pagePrefix: 'S.',
            btnDownload: '📥 Vollständiges Buch Herunterladen (PDF)',
            btnCustomize: '✏️ Cover & Widmung Anpassen',
            editModalTitle: 'Buch Anpassen',
            editTitleLabel: 'Buchtitel',
            editAuthorLabel: 'Ihr Name auf dem Cover',
            editDedicationLabel: 'Widmungstext',
            saveEditsBtn: 'Änderungen Speichern',
            cancelEditsBtn: 'Abbrechen'
        },
        about: {
            title: 'Über Entdecke Dich Selbst',
            sub: 'Ein Angebot zur Reflexion, Selbsterkundung und Psychoedukation.',
            p1: 'Einige Metadaten der Fragen nennen bekannte Modelle oder Instrumente, darunter Big Five und ECR-R. Das Repository bezeichnet jedoch keine konkrete Version und dokumentiert weder eine Anpassung der Items noch Übersetzung oder Validierung für dieses Angebot. Die Namen dienen daher nur als theoretischer Kontext; die Plattform beansprucht weder die Anwendung einer standardisierten Version noch eine nachgewiesene Reliabilität oder Validität.',
            card1Title: 'Über dieses Angebot',
            card1Desc: 'Impulse zur Selbstreflexion, keine standardisierte validierte Skala.',
            card2Title: 'Daten und Datenschutz',
            card2Desc: 'Informationen zur Datenverarbeitung finden Sie in der Datenschutzerklärung.',
            card3Title: 'Material zur Reflexion',
            card3Desc: 'Zusammenfassungen und Fragen für die weitere Auseinandersetzung.'
        },
        privacy: {
            title: 'Datenschutzerklärung',
            sub: 'Vollständig konform mit DSGVO und CCPA.',
            p1Title: '1. Strikte Vertraulichkeit',
            p1Desc: 'Daten dienen ausschließlich der Testerstellung und Buchgenerierung.',
            p2Title: '2. Cookies',
            p2Desc: 'Nur für funktionale Sitzungsspeicherung genutzt.',
            p3Title: '3. Recht auf Vergessenwerden',
            p3Desc: 'Vollständiges Löschen gespeicherter Daten mit einem Klick.'
        },
        contact: {
            title: 'Kontaktieren Sie Uns',
            sub: 'Unser Support-Team ist jederzeit erreichbar.',
            name: 'Vollständiger Name',
            email: 'E-Mail-Adresse',
            msg: 'Ihre Nachricht',
            submit: 'Nachricht Senden',
            successAlert: 'Vielen Dank für Ihre Kontaktaufnahme! Unser Team wird innerhalb von 24 Stunden antworten.'
        }
    }
};

window.I18N_DATA = I18N_DATA;

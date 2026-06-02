document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // TRANSLATIONS DICTIONARY (English & Arabic)
    // ==========================================================================
    const translations = {
        en: {
            nav_home: "Home",
            nav_about: "About",
            nav_skills: "Skills",
            nav_experience: "Experience",
            nav_projects: "Projects",
            nav_certificates: "Certifications",
            nav_contact: "Contact",
            nav_cv_btn: "Download CV",

            hero_status_text: "Available for Projects & Developer Roles",
            hero_title: "Building Robust <br> <span class=\"text-accent\">Software Solutions</span> <br> For Real Businesses",
            hero_description: "I am <strong class=\"text-white\">Abdullah Nabil Salem</strong>, a Software Developer and Information Systems Student based in Aden, Yemen. I specialize in building high-performance desktop software, complete ERP systems, secure RESTful APIs, and intelligent AI integrations.",
            hero_meta_desktop_web: "Desktop & Web",
            hero_meta_erp_specialist: "ERP Specialist",
            hero_meta_ai_enthusiast: "AI Enthusiast",
            hero_contact_btn: "Get in Touch",
            hero_projects_btn: "View Projects",
            hero_connect_label: "Connect:",

            about_subtitle_top: "Who I Am",
            about_title: "About Me",
            about_main_subtitle: "Founder of <span class=\"text-accent\">ProTech</span> & Systems Analyst",
            about_p1: "I am a Software Developer and Information Systems student driven by a passion for software engineering, system analysis, business automation, and artificial intelligence. My development approach is grounded in the principles of writing clean, maintainable, and robust code using SOLID design principles and structural OOP patterns.",
            about_p2: "Recognizing the need for custom business systems, I founded <strong>ProTech</strong>—a software development initiative dedicated to designing and delivering custom enterprise systems, technical support suites, and administrative platforms. I bridge the gap between complex business requirements and reliable, scalable technical solutions.",
            detail_name_label: "Name:",
            detail_name_val: "Abdullah Nabil Salem",
            detail_loc_label: "Location:",
            detail_loc_val: "Aden, Yemen",
            detail_email_label: "Email:",
            detail_phone_label: "Phone:",

            about_card1_title: "ProTech Initiative",
            about_card1_desc: "Founder of ProTech, delivering tailored ERP systems and desktop software for commercial enterprises and organizations.",
            about_card2_title: "System Analysis",
            about_card2_desc: "Specialized in software architecture, entity relational database models, and structured business flow diagrams.",
            about_card3_title: "AI Road Safety",
            about_card3_desc: "Created computer-vision systems for driver safety, gaining local media coverage and television recognition.",

            skills_subtitle: "My Toolbox",
            skills_title: "Technical Skills",
            skills_cat_lang: "Languages",
            skills_cat_web: "Web Development",
            skills_cat_desktop: "Desktop & DBs",
            skills_cat_engineering: "Software Engineering",
            skills_cat_tools: "Tools & Analytics",
            badge_advanced: "Advanced",
            badge_intermediate: "Intermediate",
            badge_core: "Core",
            badge_foundational: "Foundational",

            experience_subtitle: "Career Journey",
            experience_title: "Work Experience",
            exp_date1: "Current",
            exp_role1: "Founder & Software Developer",
            exp_company1: "ProTech",
            exp_summary1: "Launched and structured ProTech to build tailored desktop solutions and integrated enterprise applications for regional businesses and administration.",
            exp_b1_1: "Architected and developed complete desktop ERP suites, customer relationship systems, and accounting workflows using C#, .NET Framework, Windows Forms, and SQL Server.",
            exp_b1_2: "Guided the complete application lifecycle: from scoping operations and entity diagram design to final system integration, client training, and database tuning.",
            exp_b1_3: "Integrated modules for advanced reporting, automated invoices (QuestPDF), and real-time WhatsApp API updates for client status notifications.",
            tag_erp: "ERP Design",

            exp_date2: "Freelance",
            exp_role2: "Systems Analyst & Software Designer",
            exp_company2: "INFORAM",
            exp_summary2: "Provided system planning, conceptual data models, and workflow mapping services to optimize software development requirements.",
            exp_b2_1: "Conducted deep business process analysis and mapped relational schemas to match software design specifications.",
            exp_b2_2: "Created structural documentation, UML diagrams, entity-relationship models, and system validation workflows.",
            tag_sys_analysis: "System Analysis",
            tag_db_design: "Database Design",
            tag_architecture: "Architecture",

            exp_date3: "Contract",
            exp_role3: "Junior Web Developer",
            exp_company3: "Unicom Company (Remote)",
            exp_summary3: "Assisted in responsive layout implementations and modular interface components.",
            exp_b3_1: "Developed cross-browser compatible layouts and user panels using JavaScript, CSS3, and Bootstrap.",
            exp_b3_2: "Collaborated closely with system designers to convert wireframes into functional, clean front-end code.",

            projects_subtitle: "My Portfolio",
            projects_title: "Featured Projects",
            proj_spotlight_tag: "Featured AI Project",
            proj_spotlight_title: "AI-Based Driver Drowsiness Detection System",
            proj_spotlight_desc: "A real-time safety automation application that processes live driver webcam streams to detect early signs of fatigue and alert the driver. Built to reduce transport accidents, the system tracks facial coordinates and calculates eye closure rates in real time.",
            proj_spotlight_media: "Featured in a television interview as an innovative AI road safety solution.",
            proj_spotlight_f1: "Real-time eye coordinates mapping via MediaPipe.",
            proj_spotlight_f2: "Fatigue threshold verification algorithms via OpenCV.",
            proj_spotlight_f3: "Audible sound alarms (Pygame) and structured Tkinter configuration panel.",

            proj1_type: "Enterprise Software",
            proj1_title: "Business Master ERP",
            proj1_desc: "A complete enterprise resources planning solution for managing business logistics. Built to automate tracking and administrative reports for scaling businesses.",
            proj1_f1: "Inventory & Sales",
            proj1_f2: "Purchase Ledger",
            proj1_f3: "Chart of Accounts",
            proj1_f4: "QuestPDF Invoices",

            proj2_type: "Management Tool",
            proj2_title: "Technical Support Suite",
            proj2_desc: "A tracking database system built for electronic repair facilities. Handles device repair lifecycles, and automatically updates clients on job status.",
            proj2_f1: "Device Repair Queue",
            proj2_f2: "WhatsApp Updates",
            proj2_f3: "Delivery Records",
            proj2_f4: "Customer History",

            proj3_type: "Web Portal & API",
            proj3_title: "Gov Portal & API",
            proj3_desc: "Administrative back-office portal supporting government structures, complete with secure databases and uniform JSON response APIs.",
            proj3_f1: "Role-Based Access",
            proj3_f2: "Standard REST API",
            proj3_f3: "MySQL Database",
            proj3_f4: "CRUD Operations",

            proj4_type: "Verification Platform",
            proj4_title: "Atmaen Platform",
            proj4_desc: "A robust validation database enabling clients to retrieve comprehensive vehicle histories of import cars by scanning or inputting VIN codes.",
            proj4_f1: "Korean Car Records",
            proj4_f2: "VIN verification",
            proj4_f3: "Tailwind CSS",
            proj4_f4: "Framer Motion",

            certs_subtitle: "My Credentials",
            certs_title: "Certifications",
            cert1_title: "Digital Creativity in Artificial Intelligence",
            cert1_issuer: "Professional Diploma",
            cert2_title: "Certified Ethical Hacker (CEH)",
            cert2_issuer: "Cybersecurity Diploma",
            cert3_title: "Linux Operating System Course",
            cert3_issuer: "Technical Training",
            cert4_title: "ICDL Certification",
            cert4_issuer: "Core Computing Skills",

            contact_subtitle: "Let's Connect",
            contact_title: "Get In Touch",
            contact_info_heading: "Let's build something <span class=\"text-accent\">exceptional</span>",
            contact_info_desc: "Whether you need a custom ERP suite, system mapping, a RESTful API, or custom desktop tools, feel free to reach out. I am open to developer job opportunities and contract integrations.",
            contact_label_email: "Email Me",
            contact_label_phone: "Call Me",
            contact_label_loc: "Location",

            form_label_name: "Name",
            form_label_email: "Email",
            form_label_subject: "Subject",
            form_label_message: "Message",
            form_placeholder_name: "Your Name",
            form_placeholder_email: "your.email@example.com",
            form_placeholder_subject: "Project Discussion",
            form_placeholder_message: "Write your message here...",
            form_submit_btn: "Send Message",

            footer_copy: "Abdullah Nabil Salem. All rights reserved.",
            footer_signature: "Built for professional-grade reliability and performance.",

            form_sending: "Sending...",
            form_success: "Thank you, {name}! Your message has been sent successfully. Abdullah will contact you shortly.",
            form_error_fill: "Please fill in all the required fields.",
            form_error_api: "Something went wrong. Please try again later."
        },
        ar: {
            nav_home: "الرئيسية",
            nav_about: "نبذة عني",
            nav_skills: "المهارات",
            nav_experience: "الخبرة",
            nav_projects: "المشاريع",
            nav_certificates: "الشهادات",
            nav_contact: "اتصل بي",
            nav_cv_btn: "تحميل السيرة",

            hero_status_text: "متاح للمشاريع والفرص البرمجية",
            hero_title: "بناء حلول برمجية <br> <span class=\"text-accent\">متينة وعملية</span> <br> لأعمال حقيقية",
            hero_description: "أنا <strong class=\"text-white\">عبدالله نبيل سالم</strong>، مطور برمجيات وطالب نظم معلومات مقيم في عدن، اليمن. متخصص في بناء التطبيقات المكتبية عالية الأداء، وأنظمة تخطيط موارد المؤسسات المتكاملة (ERP)، والواجهات البرمجية الآمنة (RESTful APIs)، وتطبيقات الذكاء الاصطناعي.",
            hero_meta_desktop_web: "تطبيقات الويب والمكتب",
            hero_meta_erp_specialist: "خبير أنظمة ERP",
            hero_meta_ai_enthusiast: "مهتم بالذكاء الاصطناعي",
            hero_contact_btn: "تواصل معي",
            hero_projects_btn: "عرض المشاريع",
            hero_connect_label: "تواصل:",

            about_subtitle_top: "من أكون",
            about_title: "نبذة عني",
            about_main_subtitle: "مؤسس مبادرة <span class=\"text-accent\">ProTech</span> ومحلل نظم",
            about_p1: "أنا مطور برمجيات وطالب نظم معلومات، يحركني شغف هندسة البرمجيات وتحليل النظم وأتمتة الأعمال والذكاء الاصطناعي. يرتكز أسلوبي التطويري على مبادئ كتابة كود نظيف، قابل للصيانة، وقوي؛ باستخدام مبادئ تصميم SOLID وأنماط البرمجة كائنية التوجه (OOP) الهيكلية وعلم هندسة البرمجيات.",
            about_p2: "إدراكاً مني للحاجة الماسة إلى أنظمة أعمال مخصصة، قمت بتأسيس مبادرة <strong>ProTech</strong>—وهي مبادرة لتطوير البرمجيات مكرسة لتصميم وتقديم أنظمة مؤسسية مخصصة، وأنظمة دعم فني، ومنصات إدارية. أسعى دائماً لسد الفجوة بين متطلبات الأعمال المعقدة والحلول البرمجية الموثوقة والقابلة للتوسع.",
            detail_name_label: "الاسم:",
            detail_name_val: "عبدالله نبيل سالم",
            detail_loc_label: "الموقع:",
            detail_loc_val: "عدن، اليمن",
            detail_email_label: "البريد:",
            detail_phone_label: "الهاتف:",

            about_card1_title: "مبادرة ProTech",
            about_card1_desc: "مؤسس مبادرة ProTech لتقديم حلول برمجية وأنظمة ERP مخصصة للمؤسسات التجارية والشركات والجهات الإدارية.",
            about_card2_title: "تحليل النظم",
            about_card2_desc: "متخصص في هيكلة البرمجيات، وتصميم قواعد البيانات العلائقية، ورسم مخططات سير العمل والعمليات التنظيمية.",
            about_card3_title: "السلامة بالذكاء الاصطناعي",
            about_card3_desc: "طورت أنظمة رؤية حاسوبية لسلامة السائقين، ونلت تغطية إعلامية ومقابلة تلفزيونية لعرض الابتكار.",

            skills_subtitle: "أدواتي البرمجية",
            skills_title: "المهارات التقنية",
            skills_cat_lang: "لغات البرمجة",
            skills_cat_web: "تطوير الويب",
            skills_cat_desktop: "تطبيقات سطح المكتب && قواعد البيانات",
            skills_cat_engineering: "هندسة البرمجيات",
            skills_cat_tools: "الأدوات والتحليل",
            badge_advanced: "متقدم",
            badge_intermediate: "متوسط",
            badge_core: "أساسي",
            badge_foundational: "تأسيسي",

            experience_subtitle: "المسيرة المهنية",
            experience_title: "الخبرة العمليّة",
            exp_date1: "الحالي",
            exp_role1: "المؤسس ومطور البرمجيات",
            exp_company1: "برو تيك (ProTech)",
            exp_summary1: "أطلقت وأسست مبادرة برو تيك (ProTech) لبناء حلول برمجية مكتبية وتطبيقات مؤسسية متكاملة للشركات التجارية والجهات الإدارية.",
            exp_b1_1: "هيكلة وتطوير حزم ERP كاملة لسطح المكتب، وأنظمة علاقات العملاء، وحسابات المبيعات والمشتريات والمخازن والتقارير المالية باستخدام C# و .NET Framework و Windows Forms و SQL Server.",
            exp_b1_2: "إدارة دورة حياة التطبيقات بالكامل: بدءاً من دراسة المتطلبات وتصميم الهيكل وقواعد البيانات إلى دمج الأنظمة وتدريب العملاء وتحسين أداء الاستعلامات وصيانتها.",
            exp_b1_3: "تضمين وحدات لتقارير متقدمة وفواتير الكترونية مؤتمتة (QuestPDF) وإشعارات WhatsApp فورية لإبلاغ العملاء بحالة العمليات الفنية وتتبع الأجهزة.",
            tag_erp: "تصميم ERP",

            exp_date2: "عمل حر",
            exp_role2: "محلل نظم ومصمم برمجيات",
            exp_company2: "إنفورام (INFORAM)",
            exp_summary2: "تقديم خدمات تخطيط النظم، وبناء النماذج البيانية الهيكلية، ورسم خرائط تدفق العمل والعمليات لتطوير برمجيات عالية الكفاءة.",
            exp_b2_1: "إجراء تحليل عميق لعمليات الأعمال والأنظمة وتصميم مخططات العلاقات لقواعد البيانات والكيانات لتطابق المواصفات التقنية المطلوبة.",
            exp_b2_2: "كتابة الوثائق الهيكلية، ورسم مخططات UML، وتصميم مخططات الكيانات والعلاقات (ERD)، ومخططات التحقق من صحة مدخلات النظام.",
            tag_sys_analysis: "تحليل النظم",
            tag_db_design: "تصميم قواعد البيانات",
            tag_architecture: "المعمارية",

            exp_date3: "تعاقد",
            exp_role3: "مطور ويب مبتدئ",
            exp_company3: "شركة يونيكوم (Unicom) - عن بعد",
            exp_summary3: "المساهمة في بناء وتطوير واجهات الويب المتجاوبة والمكونات البرمجية التفاعلية للمستخدمين.",
            exp_b3_1: "تطوير واجهات متوافقة مع المتصفحات المختلفة ولوحات التحكم البرمجية المتجاوبة باستخدام JavaScript و CSS3 و Bootstrap.",
            exp_b3_2: "العمل المباشر والمستمر مع مصممي الواجهات لتحويل النماذج الهيكلية (Wireframes) إلى أكواد واجهة أمامية نظيفة وعالية الأداء.",

            projects_subtitle: "أعمالي",
            projects_title: "المشاريع البارزة",
            proj_spotlight_tag: "مشروع ذكاء اصطناعي مميز",
            proj_spotlight_title: "نظام كشف نعاس السائق القائم على الذكاء الاصطناعي",
            proj_spotlight_desc: "تطبيق أمان وأتمتة يعمل في الوقت الفعلي لمعالجة بث كاميرا السائق واكتشاف علامات التعب والنعاس المبكرة وتنبيه السائق فوراً بالصوت. صُمم هذا النظام لتقليل حوادث الطرق عن طريق تتبع إحداثيات الوجه وحساب معدلات إغلاق العين لحظياً.",
            proj_spotlight_media: "تم استضافتي وعرض المشروع في مقابلة تلفزيونية كحل مبتكر قائم على الذكاء الاصطناعي للسلامة المرورية.",
            proj_spotlight_f1: "تتبع ورسم إحداثيات العين في الوقت الفعلي باستخدام MediaPipe.",
            proj_spotlight_f2: "خوارزميات ذكية لتحديد وتحليل عتبات التعب والنعاس الفوري عبر OpenCV.",
            proj_spotlight_f3: "تنبيهات صوتية فورية (بواسطة Pygame) مع واجهة مستخدم إدارية وتفاعلية باستخدام Tkinter.",

            proj1_type: "أنظمة مؤسسية",
            proj1_title: "Business Master ERP",
            proj1_desc: "حل متكامل لتخطيط موارد المؤسسات وإدارة العمليات التجارية واللوجستية. صمم لأتمتة المخازن والمبيعات والمشتريات والقيود والتقارير الإدارية للشركات الناشئة.",
            proj1_f1: "إدارة المخازن والمبيعات",
            proj1_f2: "إدارة المشتريات والعملاء",
            proj1_f3: "شجرة الحسابات والقيود",
            proj1_f4: "فواتير الكترونية عبر QuestPDF",

            proj2_type: "أدوات إدارة وتتبع",
            proj2_title: "نظام إدارة الدعم الفني",
            proj2_desc: "قاعدة بيانات متكاملة صُممت لمراكز صيانة الأجهزة الإلكترونية. تتبع دورة الصيانة للأجهزة والتسليم، وتُرسل إشعارات تلقائية للعملاء بحالة أجهزتهم.",
            proj2_f1: "طابور تتبع صيانة الأجهزة",
            proj2_f2: "إشعارات فورية عبر WhatsApp",
            proj2_f3: "سجلات تسليم واستلام الأجهزة",
            proj2_f4: "سجل العمليات وقاعدة العملاء",

            proj3_type: "بوابات ويب وواجهات برمجية",
            proj3_title: "بوابة إدارية حكومية ونظام API",
            proj3_desc: "بوابة مكتب خلفي إدارية لدعم الهياكل والمؤسسات الحكومية، كاملة مع قاعدة بيانات آمنة وواجهات برمجية تدعم استجابات موحدة بصيغة JSON.",
            proj3_f1: "صلاحيات وصول مبنية على الأدوار",
            proj3_f2: "واجهات برمجية معيارية REST API",
            proj3_f3: "قواعد بيانات MySQL متكاملة",
            proj3_f4: "لوحة تحكم إدارية كاملة (CRUD)",

            proj4_type: "منصات التحقق والبيانات",
            proj4_title: "منصة أطمن (Atmaen)",
            proj4_desc: "قاعدة بيانات قوية للتحقق تتيح للمستخدمين استعلام سجلات وتاريخ السيارات الكورية المستوردة عن طريق إدخال أو فحص رقم شاسيه السيارة (VIN).",
            proj4_f1: "سجلات السيارات الكورية",
            proj4_f2: "التحقق برقم الشاسيه VIN",
            proj4_f3: "تصميم بـ Tailwind CSS",
            proj4_f4: "حركات انتقالية بـ Framer Motion",

            certs_subtitle: "مؤهلاتي العلمية",
            certs_title: "الشهادات والدبلومات",
            cert1_title: "دبلوم الإبداع الرقمي في الذكاء الاصطناعي",
            cert1_issuer: "دبلوم مهني متكامل",
            cert2_title: "دبلوم الهاكر الأخلاقي المعتمد (CEH)",
            cert2_issuer: "دبلوم في الأمن السيبراني",
            cert3_title: "دورة تدريبية في نظام تشغيل لينكس (Linux)",
            cert3_issuer: "تدريب تقني متخصص",
            cert4_title: "شهادة رخصة قيادة الحاسوب الدولية ICDL",
            cert4_issuer: "المهارات الأساسية للحاسب الآلي",

            contact_subtitle: "تواصل معي",
            contact_title: "قنوات الاتصال",
            contact_info_heading: "دعنا نبني شيئاً <span class=\"text-accent\">مميزاً ومبتكراً</span>",
            contact_info_desc: "سواء كنت تبحث عن نظام ERP مخصص، أو تحليل ونمذجة الأنظمة، أو بناء APIs آمنة، أو تطبيقات مكتبية، يسعدني دائماً تواصلك معي. أنا متاح للوظائف البرمجية وعقود التطوير والتحليل الفني.",
            contact_label_email: "البريد الإلكتروني",
            contact_label_phone: "الهاتف المحمول",
            contact_label_loc: "الموقع الجغرافي",

            form_label_name: "الاسم",
            form_label_email: "البريد الإلكتروني",
            form_label_subject: "الموضوع",
            form_label_message: "نص الرسالة",
            form_placeholder_name: "اسمك الكريم",
            form_placeholder_email: "your.email@example.com",
            form_placeholder_subject: "مثال: مناقشة مشروع جديد",
            form_placeholder_message: "اكتب تفاصيل رسالتك هنا...",
            form_submit_btn: "إرسال الرسالة",

            footer_copy: "عبدالله نبيل سالم. جميع الحقوق محفوظة.",
            footer_signature: "صُمم ليقدم أداءً واعتمادية بمعايير برمجية احترافية.",

            form_sending: "جاري الإرسال...",
            form_success: "شكراً لك يا {name}! تم إرسال رسالتك بنجاح. سيتواصل معك عبدالله قريباً.",
            form_error_fill: "يرجى ملء جميع الحقول المطلوبة.",
            form_error_api: "حدث خطأ ما. يرجى المحاولة مرة أخرى لاحقاً."
        }
    };

    // ==========================================================================
    // LANGUAGE SWITCHING LOGIC
    // ==========================================================================
    const langToggleBtn = document.getElementById('lang-toggle-btn');
    const langTextElement = langToggleBtn ? langToggleBtn.querySelector('.lang-text') : null;

    // Default system language helper
    let currentLang = localStorage.getItem('selected_language') || 'en';

    const setLanguage = (lang) => {
        currentLang = lang;
        localStorage.setItem('selected_language', lang);

        // Update document attributes
        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

        // Update button text indicator (shows alternative language to switch to)
        if (langTextElement) {
            langTextElement.innerText = (lang === 'en') ? 'العربية' : 'English';
        }

        // Translate all marked content elements
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key] !== undefined) {
                element.innerHTML = translations[lang][key];
            }
        });

        // Translate all marked form input placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (translations[lang][key] !== undefined) {
                element.placeholder = translations[lang][key];
            }
        });

        // Trigger scroll spy check to adjust active state styling on load
        scrollSpy();
    };

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            const nextLang = (currentLang === 'en') ? 'ar' : 'en';
            setLanguage(nextLang);
        });
    }

    // ==========================================================================
    // MOBILE NAVIGATION TOGGLE
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            navMenu.classList.toggle('open');

            // Prevent body scroll when menu is open on mobile
            if (navMenu.classList.contains('open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Close menu when a navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileToggle && navMenu) {
                mobileToggle.classList.remove('open');
                navMenu.classList.remove('open');
                document.body.style.overflow = 'auto';
            }
        });
    });

    // Close menu when mobile CV button is clicked
    const mobileCvBtn = document.getElementById('download-cv-mobile');
    if (mobileCvBtn) {
        mobileCvBtn.addEventListener('click', () => {
            if (mobileToggle && navMenu) {
                mobileToggle.classList.remove('open');
                navMenu.classList.remove('open');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // ==========================================================================
    // HEADER SCROLL STATE
    // ==========================================================================
    const header = document.getElementById('header');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on init

    // ==========================================================================
    // INTERSECTION OBSERVER FOR SCROLL REVEALS
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve once revealed to keep animations lightweight
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealOnScroll.observe(element);
    });

    // ==========================================================================
    // ACTIVE NAVIGATION STATE ON SCROLL (SCROLL SPY)
    // ==========================================================================
    const sections = document.querySelectorAll('section');

    function scrollSpy() {
        const scrollPosition = window.scrollY + 120; // offset for nav height + comfort

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', scrollSpy);

    // ==========================================================================
    // CONTACT FORM HANDLING
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // UI Visual Feedback
            submitBtn.disabled = true;
            const originalBtnText = submitBtn.innerHTML;

            submitBtn.innerHTML = `
                <span>${translations[currentLang].form_sending}</span>
                <i class="fa-solid fa-spinner fa-spin btn-icon"></i>
            `;

            formStatus.className = 'form-status';
            formStatus.innerText = '';

            // Gather input fields
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            // Simulate API Request with a Timeout
            setTimeout(() => {
                try {
                    // Simulating validation
                    if (!name || !email || !subject || !message) {
                        throw new Error(translations[currentLang].form_error_fill);
                    }

                    // Success Scenario
                    formStatus.classList.add('success');

                    // Map success response text
                    let successText = translations[currentLang].form_success.replace('{name}', name);
                    formStatus.innerText = successText;

                    // Reset Form
                    contactForm.reset();

                } catch (error) {
                    // Error Scenario
                    formStatus.classList.add('error');
                    formStatus.innerText = error.message || translations[currentLang].form_error_api;
                } finally {
                    // Reset Button State
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;

                    // Clear status after 8 seconds
                    setTimeout(() => {
                        formStatus.className = 'form-status';
                        formStatus.innerText = '';
                    }, 8000);
                }
            }, 1500); // 1.5s delay
        });
    }

    // Initialize Language
    setLanguage(currentLang);
});

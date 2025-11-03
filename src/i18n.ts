import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    fallbackLng: "en",
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          // Navbar
          "home": "Home",
          "projects": "Projects",
          "about": "About",
          "contact": "Contact",
          "toggle_menu": "Toggle menu",
          "eslam_moghazy": "Eslam Moghazy",

          // Hero Section
          "hero_title": "Eslam Moghazy",
          "hero_role": "UX Designer & UX Writer",
          "hero_desc_1": "I'm passionate about creating intuitive digital experiences that connect people and ideas.",
          "hero_desc_2": "My expertise lies in crafting engaging designs that are both functional and visually appealing.",
          "hero_image_alt": "Eslam Moghazy Portrait",
          "view_work": "View My Work",
          "view_work_aria_label": "View Eslam's portfolio projects",
          "contact_me": "Contact Me",
          "contact_me_aria_label": "Get in touch with Eslam",

          // Navbar addition for Blogs link
          "blogs_nav_title": "Blogs",

          // Blog Details Page
          "blog_post_1_full_content": "This is the full content of the first blog post about user-centered design. It delves into the principles, methodologies, and benefits of focusing on users throughout the design process. Expect insights, practical tips, and real-world examples that illustrate how user empathy drives successful product development. This section can be extended with more detailed paragraphs, subheadings, and lists to create a comprehensive article.",
          "blog_post_2_full_content": "Here you'll find the complete article on mastering UX writing. This piece explores how to craft clear, concise, and compelling copy that guides users through digital interfaces. It covers tone of voice, microcopy best practices, error message strategies, and the importance of consistency in language to enhance the overall user experience. Practical examples will demonstrate the impact of effective UX writing.",
          "blog_post_3_full_content": "This article provides an in-depth look at designing for accessibility, emphasizing the creation of inclusive digital experiences for all users. It covers WCAG guidelines, assistive technologies, and design considerations for various disabilities. The goal is to empower designers and developers to build products that are usable and enjoyable by everyone, ensuring no user is left behind due to design barriers.",
          "blog_post_not_found_title": "Blog Post Not Found",
          "blog_post_not_found_desc": "The article you are looking for does not exist or has been moved.",
          "view_all_articles": "View All Articles",
          "back_to_blogs": "Back to Blogs",

          // Social Section
          "social_section_title": "Let's Connect",
          "social_video_alt": "Short video showcasing Eslam Moghazy's work and personality",
          "visit_channel": "Visit Channel",
          "youtube_aria_label": "YouTube Channel",
          "facebook_aria_label": "Facebook Profile",
          "linkedin_aria_label": "LinkedIn Profile",
          "behance_aria_label": "Behance Profile",
          "dribbble_aria_label": "Dribbble Profile",
          "instagram_aria_label": "Instagram Profile",

          // Blog Preview Section
          "blog_preview_title": "Latest Articles & Insights",
          "view_more_blogs": "View All Articles",
          "blog_post_1_title": "What is the UX Design?",
          "blog_post_1_excerpt": "Discover how placing users at the heart of your design process leads to intuitive and impactful products.",
          "blog_post_2_title": "Mastering UX Writing: Crafting Clear Digital Narratives",
          "blog_post_2_excerpt": "Learn the art of concise and effective communication that guides users seamlessly through your interface.",
          "blog_post_3_title": "Designing for Accessibility: Inclusive Experiences for All",
          "blog_post_3_excerpt": "Explore key principles and practices to ensure your digital products are usable and enjoyable by everyone.",
          "read_article": "Read Article",

          // Gallery Section
          "gallery_title": "My Design Gallery",
          "view_gallery_item": "View {{type}} titled {{alt}} in a modal",
          "gallery_image_1_alt": "Modern mobile application UI design showcasing clean typography and vibrant colors.",
          "gallery_video_1_alt": "Motion graphic video demonstrating a smooth user onboarding flow with custom animations.",
          "gallery_image_2_alt": "Website wireframe focusing on information architecture and user flow efficiency.",
          "gallery_video_2_alt": "Usability testing session recording highlighting user interactions and feedback analysis.",
          "gallery_image_3_alt": "Digital illustration of user journey mapping from initial contact to conversion.",
          "gallery_image_4_alt": "Mood board presenting visual elements and typography for a new brand identity project.",

          // Index Page - Description / Intro Section
          "intro_paragraph_1": "In a world driven by digital experiences, I believe in crafting solutions that are not only visually appealing ",
          "intro_paragraph_2": "but also intuitively functional. My journey in UX/UI design is about bridging the gap between complex ideas and ",
          "intro_paragraph_3": "seamless user interactions, ensuring every click and scroll feels purposeful.",

          // Index Page - About Preview Section
          "about_greeting": "Hello, I'm Eslam Moghazy",
  "about_paragraph_1": "I’m Eslam Moghazy, a passionate UX/UI Designer and UX Writer with over 3 years of experience in creating intuitive and meaningful digital experiences.My journey began in the world of UX/UI Design, where I learned how design shapes user interaction and emotions. After gaining hands-on experience, ",
          "about_paragraph_2": " ",
          "about_paragraph_3": "connect with their users through thoughtful design solutions.",
          "about_paragraph_4": "With expertise in user research, wireframing, prototyping, and visual design, I help businessesI decided to specialize in UX Design, focusing deeply on understanding user behavior, research, and problem-solving ",
          "about_paragraph_5": "products that are both functional and beautiful.",
          "more_about_me": "More About Me",
          "about_image_alt": "Eslam Moghazy UX/UI Designer",

          // Index Page - Projects Section
          "featured_projects": "Projects",
          "explore_projects_desc": "Explore some of my recent work showcasing my design process and solutions.",
          "view_all_projects": "View All Projects",

          // Index Page - Services Section
          "my_services": "My Services",
          "services_desc": "I offer comprehensive UX/UI design services to help your business succeed in the digital space.",
          "ux_audit_title": "UX Design",
          "ux_audit_desc": "A comprehensive analysis of your digital product to identify usability issues and opportunities for improvement.",
          "app_web_design_title": "UX Writing",
          "app_web_design_desc": "End-to-end design services from wireframing and prototyping to high-fidelity designs and design systems.",
          "consulting_title": "UX UI Design",
          "consulting_desc": "Expert advice on UX strategy, design processes, and team collaboration to elevate your product design.",

          // Index Page - Call to Action Section
          "cta_title": "Ready to Start Your Project?",
          "cta_desc": "Let's collaborate to create an amazing digital experience for your users.",
          "get_in_touch": "Get in Touch",

          // Footer
          "footer_name": "Eslam Moghazy",
          "footer_desc": "UX Designer & Writer passionate about intuitive and beautiful digital experiences.",
          "quick_links": "Quick Links",
          "connect": "My Social Media",
          "email_contact": "eslammoghazy02@gmail.com",
          "email_aria_label": "Email",
          "copyright": "© {{year}} Eslam Moghazy. All rights reserved.",
        },
      },
      ar: {
        translation: {
          // Navbar
          "home": "الصفحة الرئيسية",
          "projects": "الأعمال",
          "about": "عنّي",
          "contact": "تواصل",
          "toggle_menu": "افتح القائمة",
          "eslam_moghazy": "إسلام المغازي",

          // Hero Section
          "hero_title": "إسلام المغازي",
          "hero_role": "مصمم تجربة مستخدم وكاتب UX",
          "hero_desc_1": "أصمم تجارب رقمية بسيطة وبديهية تُحبّها الناس.",
          "hero_desc_2": "أدمج السرد مع الاستعمال لإنشاء منتجات ذات معنى.",
          "hero_image_alt": "صورة إسلام المغازي الشخصية",
          "view_work": "عرض الأعمال",
          "view_work_aria_label": "عرض مشاريع محفظة إسلام",
          "contact_me": "تواصل معي",
          "contact_me_aria_label": "تواصل مع إسلام",

          // Navbar addition for Blogs link
          "blogs_nav_title": "المدونات",

          // Blog Details Page
          "blog_post_1_full_content": "هذا هو المحتوى الكامل للمقالة الأولى حول التصميم المرتكز على المستخدم. يتعمق في المبادئ والمنهجيات والفوائد المترتبة على التركيز على المستخدمين طوال عملية التصميم. توقع رؤى ونصائح عملية وأمثلة واقعية توضح كيف يدفع التعاطف مع المستخدم تطوير المنتجات الناجحة. يمكن توسيع هذا القسم بمزيد من الفقرات والعناوين الفرعية والقوائم لإنشاء مقال شامل.",
          "blog_post_2_full_content": "هنا ستجد المقالة الكاملة حول إتقان كتابة الـ UX. تستكشف هذه القطعة كيفية صياغة نصوص واضحة وموجزة وجذابة ترشد المستخدمين عبر الواجهات الرقمية. وتغطي نبرة الصوت وأفضل ممارسات الـ microcopy واستراتيجيات رسائل الخطأ وأهمية الاتساق في اللغة لتعزيز تجربة المستخدم الكلية. ستوضح الأمثلة العملية تأثير كتابة الـ UX الفعالة.",
          "blog_post_3_full_content": "تقدم هذه المقالة نظرة متعمقة على التصميم من أجل سهولة الوصول، مع التركيز على إنشاء تجارب رقمية شاملة لجميع المستخدمين. وتغطي إرشادات WCAG والتقنيات المساعدة واعتبارات التصميم لمختلف الإعاقات. الهدف هو تمكين المصممين والمطورين من بناء منتجات قابلة للاستخدام وممتعة للجميع، مع ضمان عدم تخلف أي مستخدم بسبب حواجز التصميم.",
          "blog_post_not_found_title": "المقالة غير موجودة",
          "blog_post_not_found_desc": "المقالة التي تبحث عنها غير موجودة أو تم نقلها.",
          "view_all_articles": "عرض جميع المقالات",
          "back_to_blogs": "العودة إلى المدونات",

          // Social Section
          "social_section_title": "تابعني على السوشيال",
          "social_video_alt": "فيديو قصير يعرض أعمال وشخصية إسلام المغازي",
          "visit_channel": "زيارة القناة",
          "youtube_aria_label": "قناة يوتيوب",
          "facebook_aria_label": "حساب فيسبوك",
          "linkedin_aria_label": "حساب LinkedIn",
          "behance_aria_label": "ملف Behance الشخصي",
          "dribbble_aria_label": "ملف Dribbble الشخصي",
          "instagram_aria_label": "انستغرام",

          // Blog Preview Section
          "blog_preview_title": "أحدث المقالات والرؤى",
          "view_more_blogs": "عرض جميع المقالات",
          "blog_post_1_title": "قوة التصميم المرتكز على المستخدم",
          "blog_post_1_excerpt": "اكتشف كيف يؤدي وضع المستخدمين في صميم عملية التصميم إلى منتجات بديهية ومؤثرة.",
          "blog_post_2_title": "إتقان كتابة الـ UX: صياغة روايات رقمية واضحة",
          "blog_post_2_excerpt": "تعلم فن التواصل الموجز والفعال الذي يرشد المستخدمين بسلاسة عبر واجهتك.",
          "blog_post_3_title": "التصميم من أجل سهولة الوصول: تجارب شاملة للجميع",
          "blog_post_3_excerpt": "استكشف المبادئ والممارسات الأساسية لضمان أن تكون منتجاتك الرقمية قابلة للاستخدام وممتعة للجميع.",
          "read_article": "قراءة المقال",

          // Gallery Section
          "gallery_title": "معرض أعمالي التصميمية",
          "view_gallery_item": "عرض {{type}} بعنوان {{alt}} في نافذة منبثقة",
          "gallery_image_1_alt": "تصميم واجهة مستخدم لتطبيق جوال حديث يعرض خطوطًا واضحة وألوانًا نابضة بالحياة.",
          "gallery_video_1_alt": "فيديو رسوم متحركة يوضح تدفقًا سلسًا لانضمام المستخدم مع رسوم متحركة مخصصة.",
          "gallery_image_2_alt": "Wireframe لتخطيط موقع ويب يركز على بنية المعلومات وكفاءة تدفق المستخدم.",
          "gallery_video_2_alt": "تسجيل جلسة اختبار قابلية الاستخدام يبرز تفاعلات المستخدم وتحليل الملاحظات.",
          "gallery_image_3_alt": "رسم توضيحي رقمي لخرائط رحلة المستخدم من الاتصال الأولي إلى التحويل.",
          "gallery_image_4_alt": "لوحة مزاجية تعرض عناصر بصرية وخطوطًا لمشروع هوية علامة تجارية جديدة.",

          // Index Page - Description / Intro Section
          "intro_paragraph_1": "في عالم تحركه التجارب الرقمية، أؤمن بصناعة حلول ليست فقط جذابة بصريًا ",
          "intro_paragraph_2": "ولكنها أيضًا عملية بشكل حدسي. رحلتي في تصميم تجربة المستخدم وواجهة المستخدم تدور حول سد الفجوة بين الأفكار المعقدة و",
          "intro_paragraph_3": "التفاعلات السلسة للمستخدم، مع ضمان أن كل نقرة وتمرير لها هدف محدد.",

          // Index Page - About Preview Section
          "about_greeting": "مرحباً، أنا إسلام",
          "about_paragraph_1": "أنا مصمم تجربة مستخدم وواجهة مستخدم متحمس لإنشاء تجارب رقمية بديهية وجذابة. ",
          "about_paragraph_2": "بخبرتي في بحث المستخدم، النماذج الأولية، التصميم البصري، ",
          "about_paragraph_3": "أساعد الشركات على التواصل مع مستخدميها من خلال حلول تصميم مدروسة.",
          "about_paragraph_4": "نهجي يجمع بين مبادئ التصميم المرتكز على المستخدم والحس الجمالي لإنشاء ",
          "about_paragraph_5": "منتجات وظيفية وجميلة في آن واحد.",
          "more_about_me": "المزيد عني",
          "about_image_alt": "إسلام المغازي مصمم تجربة مستخدم وواجهة مستخدم",

          // Index Page - Projects Section
          "featured_projects": "المشاريع المميزة",
          "explore_projects_desc": "اكتشف بعض أعمالي الأخيرة التي تعرض عملية التصميم والحلول التي قدمتها.",
          "view_all_projects": "عرض جميع الأعمال",

          // Index Page - Services Section
          "my_services": "خدماتي",
          "services_desc": "أقدم خدمات شاملة في تصميم تجربة المستخدم وواجهة المستخدم لمساعدة عملك على النجاح في الفضاء الرقمي.",
          "ux_audit_title": "تدقيق تجربة المستخدم (UX Audit)",
          "ux_audit_desc": "تحليل شامل لمنتجك الرقمي لتحديد مشكلات سهولة الاستخدام وفرص التحسين.",
          "app_web_design_title": "تصميم تطبيقات الويب/الموبايل",
          "app_web_design_desc": "خدمات تصميم شاملة بدءًا من wireframing والنماذج الأولية ووصولاً إلى التصاميم عالية الدقة وأنظمة التصميم.",
          "consulting_title": "استشارات UX",
          "consulting_desc": "نصيحة الخبراء حول استراتيجية تجربة المستخدم، وعمليات التصميم، والتعاون الفريقي لرفع مستوى تصميم منتجك.",

          // Index Page - Call to Action Section
          "cta_title": "هل أنت مستعد لبدء مشروعك؟",
          "cta_desc": "دعنا نتعاون لإنشاء تجربة رقمية مذهلة لمستخدميك.",
          "get_in_touch": "تواصل معي",

          // Footer
          "footer_name": "إسلام المغازي",
          "footer_desc": "مصمم تجربة مستخدم وكاتب UX متحمس لإنشاء تجارب رقمية بديهية وجميلة.",
          "quick_links": "روابط سريعة",
          "connect": "تواصل",
          "email_contact": "contact@eslammoghazy.com",
          "email_aria_label": "البريد الإلكتروني",
          "copyright": "© {{year}} إسلام المغازي. جميع الحقوق محفوظة.",
        },
      },
    },
  });

export default i18n;

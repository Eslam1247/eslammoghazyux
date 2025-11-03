
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next"; // استيراد useTranslation للتعامل مع الترجمة
// import { useLanguage } from "@/hooks/useLanguage"; // استيراد useLanguage hook المخصص للغة

const Navbar = () => {
  // حالة لفتح/إغلاق قائمة الجوال
  const [isOpen, setIsOpen] = useState(false);
  // حالة لتحديد ما إذا كانت الصفحة قد تم التمرير (لإضافة تأثيرات بصرية)
  const [scrolled, setScrolled] = useState(false);
  // hook من react-router-dom للحصول على معلومات المسار الحالي
  const location = useLocation();
  // hook من react-i18next للوصول إلى دالة الترجمة (t) ولغة i18n
  const { t, i18n } = useTranslation();
  // hook مخصص للحصول على اللغة الحالية ودالة تغيير اللغة واتجاه الصفحة (dir)
  // const { lang, changeLanguage, dir } = useLanguage(); // تم إزالته

  // دالة لتبديل حالة قائمة الجوال (فتح/إغلاق)
  const toggleMenu = () => setIsOpen(!isOpen);
  // دالة لإغلاق قائمة الجوال
  const closeMenu = () => setIsOpen(false);

  // دالة للتعامل مع تغيير اللغة
  const handleLanguageChange = () => {
    // تبديل اللغة بين الإنجليزية والعربية
    i18n.changeLanguage(i18n.language === "en" ? "ar" : "en");
    closeMenu(); // إغلاق قائمة الجوال بعد تغيير اللغة
  };

  // useEffect للتحكم في تأثير التمرير (scrolled state)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    // إضافة مستمع حدث التمرير عند تحميل المكون
    window.addEventListener("scroll", handleScroll);

    // إزالة مستمع الحدث عند إلغاء تحميل المكون لتجنب تسرب الذاكرة
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // تشغيل useEffect مرة واحدة فقط عند التحميل الأولي

  // قائمة عناصر التنقل (Navbar items)
  const navItems = [
    { name: t("home"), path: "/" },
    { name: t("projects"), path: "/projects" },
    { name: t("blog"), path: "/blogs" },
    { name: t("about"), path: "/about" },
    { name: t("contact"), path: "/contact" },
  ];

  return (
    // شريط التنقل الرئيسي (Navbar)
    <nav
      role="navigation"
      // يتم تطبيق فئات Tailwind CSS بشكل شرطي لتغيير الخلفية وحدود الشريط عند التمرير
      className={`sticky top-0 z-50 transition-all duration-[var(--transition-duration)] ease-[var(--transition-timing)] bg-[var(--glass-background)] backdrop-blur-md py-4 ${scrolled ? "border-b-2 border-[var(--color-primary)] shadow-[var(--shadow-primary)]" : ""}`}
      dir={i18n.dir()} // تعيين اتجاه الـ Navbar بناءً على اللغة (RTL أو LTR)
    >
      <div className="max-w-[1200px] mx-auto px-[80px] flex justify-between items-center relative">
        {/* شعار الموقع واسمه */}
        <Link 
          to="/"
          // ترتيب الشعار ديناميكيًا بناءً على اتجاه اللغة
          className={`flex items-center gap-2 ${i18n.dir() === "rtl" ? "order-last" : ""}`}
          onClick={closeMenu}
        >
          <span className="font-bold text-xl text-[var(--color-primary)] font-poppins">
            {t("eslam_moghazy")}
          </span>
        </Link>

        {/* قائمة التنقل لسطح المكتب (تختفي في وضع الجوال) */}
        <div className="hidden md:flex items-center gap-x-8 absolute inset-x-0 justify-center pointer-events-none">
          <div className="flex items-center gap-x-8 pointer-events-auto">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                // تطبيق فئات Tailwind CSS لتنسيق الروابط
                className={`font-medium no-underline text-[var(--text-primary)] hover:text-[var(--color-accent)] hover:scale-105 transition-all duration-[var(--transition-duration)] ease-[var(--transition-timing)] relative ${
                  location.pathname === item.path ? "text-[var(--color-accent)]" : ""
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* زر تبديل اللغة لسطح المكتب (يظهر على اليمين في LTR وعلى اليسار في RTL) */}
        <div className="hidden md:flex items-center ml-auto">
          <button
            onClick={handleLanguageChange}
            className="p-2 rounded-full text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--hover-gradient-start)] hover:from-[var(--hover-gradient-start)] hover:to-[var(--color-primary)] transition-all duration-[var(--transition-duration)] ease-[var(--transition-timing)] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-primary)] hover:scale-105"
            aria-label="Change language"
          >
            {i18n.language === "en" ? "AR" : "EN"}
          </button>
        </div>

        {/* زر قائمة الجوال وزر تبديل اللغة للجوال (يظهر في وضع الجوال فقط) */}
        <div className="md:hidden flex items-center gap-4">
          {/* زر تبديل اللغة للجوال */}
          <button
            onClick={handleLanguageChange}
            className="p-2 rounded-full text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--hover-gradient-start)] hover:from-[var(--hover-gradient-start)] hover:to-[var(--color-primary)] transition-all duration-[var(--transition-duration)] ease-[var(--transition-timing)] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-primary)] hover:scale-105"
            aria-label="Change language"
          >
            {i18n.language === "en" ? "AR" : "EN"}
          </button>
          {/* زر فتح/إغلاق قائمة الجوال */}
          <button
            onClick={toggleMenu}
            className="block text-[var(--text-primary)] hover:text-[var(--color-accent)] transition-colors duration-[var(--transition-duration)] ease-[var(--transition-timing)] hover:scale-110"
            aria-label={t("toggle_menu")}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* قائمة الجوال (تظهر فقط عند الفتح في وضع الجوال) */}
      {isOpen && (
        <div className={`md:hidden absolute top-full left-0 right-0 bg-[var(--glass-background)] backdrop-blur-md border-t-2 border-[var(--color-primary)] shadow-[var(--shadow-primary)] transition-all duration-[var(--transition-duration)] ease-[var(--transition-timing)] transform origin-top 
          ${isOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"}`}>
          <div className="py-4 text-right">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`block py-3 px-4 font-medium text-[var(--text-primary)] hover:text-[var(--color-accent)] transition-all duration-[var(--transition-duration)] ease-[var(--transition-timing)] hover:scale-[1.02] transform origin-right no-underline hover:bg-[var(--color-primary)]/10 hover:shadow-[var(--shadow-soft)] ${
                  location.pathname === item.path ? "text-[var(--color-accent)] bg-[var(--color-primary)]/10" : ""
                }`}
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Send } from "lucide-react";

export default function Hero() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "ar" | "en";
  return (
    <section className="relative py-16 min-h-[75vh] flex items-center justify-center overflow-hidden">
      {/* Glass blob background */}
      <div className="absolute -z-1 inset-0 flex items-center justify-center pointer-events-none select-none">
        <div className="absolute -top-24 left-1/4 w-80 h-80 bg-[var(--chocolate-brown-deep)]/20 blur-2xl rounded-full"></div>
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-[var(--near-black-brown)]/20 blur-2xl rounded-full"></div>
        <div className="absolute top-1/2 right-16 w-52 h-52 bg-[var(--accent-copper)]/40 blur-2xl rounded-full"></div>
      </div>
      <div className="relative w-full max-w-6xl mx-auto flex flex-col-reverse md:flex-row gap-12 md:gap-24 items-center animate-fadein-up">
        {/* النص */ }
        <div className="flex-1 flex flex-col gap-5 items-center md:items-start rtl:md:items-end text-center md:text-left rtl:text-right">
          <h1 className="text-4xl sm:text-5xl md:text-6xl tracking-tight font-extrabold text-gradient bg-clip-text animate-fadein-slide font-cairo mb-2">
            {t("eslam_moghazy")}
          </h1>
          <div className="text-lg md:text-2xl font-semibold text-[var(--color-primary)] mb-2 animate-fadein-up font-cairo">
            {t("hero_role")}
          </div>
          <p className="text-base md:text-lg text-white leading-relaxed max-w-xl animate-fadein-up font-cairo mb-4">
            {t("hero_desc_2")}
          </p>
          <div className="flex gap-4 mt-4 animate-fadein-up">
            <Link to="/projects">
              <button className="btn-primary py-3 px-7 text-base font-bold gap-2 flex items-center justify-center ">
                {t("view_work")}
                <ArrowRight size={18} className={lang === 'ar' ? 'order-first ml-1' : 'order-last mr-1'} />
              </button>
            </Link>
            <Link to="/contact">
              <button className="btn-outline py-3 px-7 text-base font-bold gap-2 flex items-center justify-center">
                {t("contact_me")}
                <Send size={18} className={lang === 'ar' ? 'order-first ml-1' : 'order-last mr-1'} />
              </button>
            </Link>
          </div>
        </div>
        {/* الصورة */}
        <div className="flex-1 flex justify-center md:justify-end animate-fadein-up">
          <div className="relative group">
            <img
              src="/public/img/113.jpeg"
              
              className="w-60 h-60 sm:w-80 sm:h-100 object-full border-8 border-[var(--color-primary)] shadow-xl transition-all duration-400 group-hover:scale-105 group-hover:shadow-[var(--shadow-accent)] bg-[var(--near-black-brown)]"
              />
            {/* Orange/Copper glow ring */}
            <div className="absolute -inset-2 rounded-full blur-2xl bg-gradient-to-br from-[var(--primary-orange-light)]/50 to-[var(--accent-copper)]/40 opacity-70 animate-pulse z-[-1]"/>
          </div>
        </div>
      </div>
    </section>
  );
}
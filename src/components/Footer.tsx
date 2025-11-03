import { Link } from "react-router-dom";
import { Linkedin, Instagram, Mail, Youtube, Facebook } from "lucide-react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-[var(--background-primary)] text-[var(--text-primary)] pt-12 pb-6">
      <div className="max-w-[1200px] mx-auto px-[80px] flex flex-col gap-10 md:flex-row-reverse md:justify-between md:items-start">
        {/* Social */}
        <div className="flex-1 min-w-[220px] flex flex-col items-center md:items-end">
          <div className="text-lg font-semibold mb-3">{t("connect")}</div>
          <div className="flex gap-4 items-center mb-3">
            <a
              href="https://www.linkedin.com/in/eslammoghazyux1/"
              className="p-2 bg-white rounded-full hover:bg-[var(--color-accent)] transition"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("linkedin_aria_label")}
            >
              <Linkedin size={20} color="black" />
            </a>
            <a
              href="https://www.youtube.com/@eslammoghazy.ux1"
              className="p-2 bg-white rounded-full hover:bg-[var(--color-accent)] transition"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("linkedin_aria_label")}
            >
              <Youtube size={20} color="black" />
            </a>
            <a
              href="https://www.instagram.com/eslammoghazy.ux1/"
              className="p-2 bg-white rounded-full hover:bg-[var(--color-accent)] transition"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("instagram_aria_label")}
            >
              <Instagram size={20} color="black" />
            </a>
            <a
              href="https://www.facebook.com/eslammoghazy.ux1/"
              className="p-2 bg-white rounded-full hover:bg-[var(--color-accent)] transition"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("instagram_aria_label")}
            >
              <Facebook size={20} color="black" />
            </a>
          </div>
          <div className="text-[var(--text-primary)] text-xs text-right">
            {t("email_contact")}
          </div>
        </div>
        
        {/* Links */}
        <div className="flex-1 min-w-[170px] mb-6 md:mb-0 text-right">
          <div className="text-lg font-semibold mb-3">{t("quick_links")}</div>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-[var(--color-accent)] text-[var(--text-primary)] transition">{t("home")}</Link></li>
            <li><Link to="/projects" className="hover:text-[var(--color-accent)] text-[var(--text-primary)] transition">{t("projects")}</Link></li>
            <li><Link to="/about" className="hover:text-[var(--color-accent)] text-[var(--text-primary)] transition">{t("about")}</Link></li>
            <li><Link to="/contact" className="hover:text-[var(--color-accent)] text-[var(--text-primary)] transition">{t("contact")}</Link></li>
          </ul>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-[220px] mb-6 md:mb-0 text-right">
          <div className="text-2xl font-bold mb-2 tracking-tight">{t("footer_name")}</div>
          <div className="text-[var(--text-primary)] text-sm">
            {t("footer_desc")}
          </div>
        </div>
      </div>
      <div className="mt-8 border-t border-[var(--color-primary)] pt-6 text-center text-white text-xs">
        {t("copyright", { year: new Date().getFullYear() })}
      </div>
    </footer>
  );
};

export default Footer;
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Blog } from "@/data/blogs";
export default function BlogCard({ blog }: { blog: Blog }) {
  const { i18n, t } = useTranslation();
  const lang = i18n.language as "ar" | "en";
  return (
    <div className="group bg-[var(--background-secondary)] rounded-xl overflow-hidden shadow-lg transition-all hover:scale-[1.03] hover:shadow-2xl flex flex-col font-cairo rtl:text-right ltr:text-left">
      <img
        src={blog.thumbnail}
        alt={blog.title[lang]}
        className="object-cover w-full aspect-video transition-all duration-300 rounded-b-none"
      />
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-[var(--color-secondary)] font-cairo">
          {blog.title[lang]}
        </h3>
        <div className="text-sm text-[var(--color-primary)] mb-3">{blog.date}</div>
        <Link to={`/blogs/${blog.id}`}>
          <button className="btn-primary w-full mt-auto py-2 font-semibold rounded-lg bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] shadow group-hover:from-[var(--color-secondary)]">
            {t("read_more")}
          </button>
        </Link>
      </div>
    </div>
  );
}

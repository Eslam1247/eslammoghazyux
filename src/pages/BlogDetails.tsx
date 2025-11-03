import { useParams, Navigate } from "react-router-dom";
import blogs from "@/data/blogs";
import { useTranslation } from "react-i18next";

export default function BlogDetails() {
  const { id } = useParams();
  const { i18n } = useTranslation();
  const blog = blogs.find((b) => b.id === id);
  const lang = i18n.language as "en" | "ar";
  if (!blog) return <Navigate to="/blogs" />;

  return (
    <main className="max-w-2xl mx-auto px-4 py-16 rtl:text-right">
      <img
        src={blog.thumbnail}
        className="rounded-xl shadow-[var(--shadow-accent)] w-full mb-8"
        alt={blog.title[lang]}
      />
      <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between text-[var(--text-secondary)]">
        <h1 className="text-3xl md:text-5xl font-extrabold text-gradient">
          {blog.title[lang]}
        </h1>
        <span className="text-base">{blog.date}</span>
      </div>
      <p className="mb-6 text-[var(--text-secondary)] text-lg">
        {blog.description[lang]}
      </p>
      <section className="prose prose-invert text-[var(--text-primary)] max-w-none">
        {/* المحتوى مباشرة HTML لمرونة النص */}
        <div dangerouslySetInnerHTML={{ __html: blog.content[lang] }} />
      </section>
    </main>
  );
}

import blogs from "@/data/blogs";
import BlogCard from "@/components/BlogCard";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

import { useTranslation } from "react-i18next";
export default function Blogs() {
  const { i18n } = useTranslation();
  return (
    <Layout>
      <main className="min-h-[100vh]  pb-20 px-24 pt-28 font-cairo">
        <h1 className="mb-12 text-4xl md:text-6xl font-extrabold  text-center font-cairo">
          {i18n.language === "ar" ? "المدونة" : "Blog"}
        </h1>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </main>
    </Layout>
  );
}


import { useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import { useTranslation } from "react-i18next";
import ProjectCard from "@/components/ProjectCard";
import projects from "@/data/projects";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import BlogCard from "@/components/BlogCard";
import blogs from "@/data/blogs";
import SocialVideoSection from "@/components/SocialVideoSection";

const Index = () => {
  const animatedElements = useRef<HTMLDivElement[]>([]);
  const { t, i18n } = useTranslation();

  const handleIntersection = (entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  };

  const setRef = useCallback((node: HTMLDivElement) => {
    if (node) {
      animatedElements.current.push(node);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    animatedElements.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      animatedElements.current.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const featuredProjects = projects.filter((_, index) => index < 3);

  return (
    <Layout>
      <Hero />
      <SocialVideoSection />

      {/* Description / Intro Section */}
      <section className="py-16 bg-background">
        <div className="max-w-[1200px] mx-auto px-[80px] text-center">
          <div
            className="animate-on-scroll max-w-[800px] mx-auto mt-6 mb-12 text-muted-foreground leading-relaxed"
            ref={setRef}
          >
            <p className="text-lg">
              {t("intro_paragraph_1")}
              {t("intro_paragraph_2")}
              {t("intro_paragraph_3")}
            </p>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-28 bg-background relative">
        <div className="max-w-[1200px] mx-auto px-[80px]">
          <div className={`grid md:grid-cols-2 gap-16 items-center ${i18n.dir() === 'rtl' ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
            <div
              className="animate-on-scroll"
              ref={setRef}
            >
              <div className="rounded-2xl overflow-hidden shadow-soft hover:shadow-hover transition-all duration-500 transform">
                <AspectRatio ratio={4/3} className="bg-muted">
                  <img
                    src="/public/img/112.jpeg"
                    alt={t("about_image_alt")}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </AspectRatio>
              </div>
            </div>
            <div
              className={`animate-on-scroll space-y-7 ${i18n.dir() === 'rtl' ? 'text-right' : 'text-left'}`}
              ref={setRef}
            >
              <h2 className="text-gradient mb-2">{t("about_greeting")}</h2>
              <p className="text-lg text-muted-foreground">
                {t("about_paragraph_1")}
                {t("about_paragraph_2")}
                {t("about_paragraph_3")}
              </p>
              <p className="text-lg text-muted-foreground">
                {t("about_paragraph_4")}
                {t("about_paragraph_5")}
              </p>
              <Link to="/about" className={`inline-flex items-center text-primary hover:underline group ${i18n.dir() === 'rtl' ? 'flex-row-reverse' : 'flex-row'}`}>
                {t("more_about_me")}
                <ArrowRight className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${i18n.dir() === 'rtl' ? 'mr-2' : 'ml-2'}`} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-28 bg-muted/30 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute right-1/4 top-1/4 w-72 h-72 rounded-full bg{var(--color-primary)} blur-3xl"></div>
        </div>
        <div className={`max-w-[1200px] mx-auto px-[80px] relative z-10 ${i18n.dir() === 'rtl' ? 'text-right' : 'text-left'}`}>
          <div
            className="animate-on-scroll text-center mb-16"
            ref={setRef}
          >
            <h2 className="text-gradient mb-4">{t("featured_projects")}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("explore_projects_desc")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 ">
            {featuredProjects.map((project, index) => (
              <div
                key={project.id}
                className="animate-on-scroll bg-[var(--color-accent)]"
                ref={setRef}
              >
                <ProjectCard
                  id={project.id}
                  title={t(project.id)}
                  category={t(project.category)}
                  image={project.image}
                  description={t(`project_${project.id}_description`)}
                />
              </div>
            ))}
          </div>

          <div
            className="animate-on-scroll text-center mt-16"
            ref={setRef}
          >
            <Link to="/projects" className="btn-primary shadow-soft hover:shadow-hover transition-all duration-300 transform hover:-translate-y-1 flex-row-reverse inline-flex items-center text-white">
              {t("view_all_projects")}
              <ChevronRight className={`h-4 w-4 ${i18n.dir() === 'rtl' ? 'mr-2' : 'ml-2'}`} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section with enhanced cards */}
      <section className="py-28 bg-background relative">
        <div className="max-w-[1200px] mx-auto px-[80px]">
          <div
            className="animate-on-scroll text-center mb-16"
            ref={setRef}
          >
            <h2 className="text-gradient mb-4">{t("my_services")}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("services_desc")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div
              className="animate-on-scroll p-8 rounded-xl bg-card shadow-soft hover:shadow-hover transition-all duration-300 border border-border hover:-translate-y-2 group"
              ref={setRef}
            >
              {/* ... SVG icon ... */}
              <h3 className="text-primary mb-4 text-xl font-semibold">{t("ux_audit_title")}</h3>
              <p className="text-muted-foreground mb-4">
                {t("ux_audit_desc")}
              </p>
            </div>

            <div
              className="animate-on-scroll p-8 rounded-xl bg-card shadow-soft hover:shadow-hover transition-all duration-300 border border-border hover:-translate-y-2 group"
              ref={setRef}
            >
              {/* ... SVG icon ... */}
              <h3 className="text-primary mb-4 text-xl font-semibold">{t("app_web_design_title")}</h3>
              <p className="text-muted-foreground mb-4">
                {t("app_web_design_desc")}
              </p>
            </div>

            <div
              className="animate-on-scroll p-8 rounded-xl bg-card shadow-soft hover:shadow-hover transition-all duration-300 border border-border hover:-translate-y-2 group"
              ref={setRef}
            >
              {/* ... SVG icon ... */}
              <h3 className="text-primary mb-4 text-xl font-semibold">{t("consulting_title")}</h3>
              <p className="text-muted-foreground mb-4">
                {t("consulting_desc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Blogs Section */}
      <section className="py-24 max-w-7xl mx-auto">
        <h2 className="text-gradient text-center text-4xl md:text-5xl font-extrabold font-cairo mb-12 animate-fadein-up">
          {i18n.language === "ar" ? "مقالات مختارة" : "Featured Blogs"}
        </h2>
        <div className="grid gap-9 md:gap-12 sm:grid-cols-2 lg:grid-cols-3 px-2 animate-fadein-up">
          {blogs.slice(0, 3).map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
        <div className="flex justify-center mt-12 animate-fadein-up">
          <Link to="/blogs">
            <button className="btn-primary px-9 py-3 font-bold shadow-[var(--shadow-soft)] text-lg font-cairo">
              {t("read_more")}
            </button>
          </Link>
        </div>
      </section>

    </Layout>
  );
};

export default Index;


import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import projects from "../data/projects";
import ProjectCard from "@/components/ProjectCard";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = useMemo(() => {
    const uniqueCategories = new Set<string>();
    projects.forEach((project) => uniqueCategories.add(project.category));
    return ["all", ...Array.from(uniqueCategories)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") {
      return projects;
    }
    return projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <Layout>
      <section className="py-20">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-gradient mb-6">{t("projects")}</h1>
          <p className="text-lg text-white">
            {t("explore_projects_desc")}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`capitalize text-white data-[state=active]:bg-primary data-[state=active]:text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground ${
                activeCategory === category ? "bg-primary" : ""
              }`}
            >
              {t(category)}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              id={project.id}
              title={project.title}
              category={project.category}
              image={project.image}
              description={project.description}
            />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Projects;

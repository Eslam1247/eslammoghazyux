import { useEffect, useRef, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeftIcon, ChevronRight, ArrowRight } from "lucide-react";

import Layout from "@/components/Layout";
import projects from "@/data/projects";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const animatedElements = useRef<(HTMLDivElement | HTMLAnchorElement)[]>([]);

  const handleIntersection = (entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  };

  const setRef = useCallback((node: HTMLDivElement | HTMLAnchorElement) => {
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

  const project = projects.find(p => p.id === id);

  // Get next and previous projects for navigation
  const currentIndex = projects.findIndex(p => p.id === id);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];

  if (!project) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-bold mb-6">Project Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The project you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/projects" className="btn-primary">
            Back to Projects
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section 
        className="relative w-full h-[60vh] md:h-[70vh] bg-cover bg-center flex items-center justify-center overflow-hidden rounded-b-3xl shadow-lg"
        style={{ backgroundImage: `url(${project.image})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center p-4 animate-on-scroll" ref={setRef}>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-md">
            {project.title}
          </h1>
        </div>
      </section>

      {/* Project Summary */}
      <section className="bg-background py-12 md:py-16 -mt-8 relative z-20">
        <div className="container mx-auto px-4">
          <div 
            className="animate-on-scroll mb-8 text-center md:text-left"
            ref={setRef}
          >
            <Button asChild variant="outline" className="rounded-full pr-4 shadow-sm hover:shadow-md transition-all">
              <Link to="/projects" className="inline-flex items-center">
                <ChevronLeftIcon className="mr-2 h-4 w-4" />
                Back to Projects
              </Link>
            </Button>
          </div>

          <div 
            className="animate-on-scroll max-w-5xl mx-auto bg-card p-8 md:p-12 rounded-2xl shadow-xl border border-border space-y-8"
            ref={setRef}
          >
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Project Summary</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{project.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <h3 className="text-xl font-semibold mb-2">My Role</h3>
                <p className="text-muted-foreground">{project.role}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Duration</h3>
                <p className="text-muted-foreground">{project.duration}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Tools Used</h3>
                <div className="flex flex-wrap justify-center gap-2 mt-2">
                  {project.tools.map((tool, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-1 bg-muted text-sm rounded-full border border-border"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Details */}
      <section className="py-16 md:py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-20 md:space-y-32">
            {/* Problem Statement */}
            <div 
              className="animate-on-scroll"
              ref={setRef}
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">The Problem</h2>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">{project.details.problem}</p>
              </div>
            </div>

            {/* Design Process */}
            <div className="space-y-16">
              <h2 className="animate-on-scroll text-4xl md:text-5xl font-bold text-center text-gradient mb-12" ref={setRef}>Design Process</h2>

              {project.details.designProcess && project.details.designProcess.map((stage, stageIndex) => (
                <div key={stageIndex} className="animate-on-scroll space-y-8"
                  ref={setRef}>
                  <div className="text-center space-y-4">
                    <h3 className="text-3xl md:text-4xl font-bold text-primary-orange-light">{stage.title}</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">{stage.description}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
                    {stage.images.map((image, imageIndex) => (
                      <div key={imageIndex} className="bg-card p-4 rounded-xl shadow-lg border border-border flex flex-col items-center text-center space-y-3 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
                        <img
                          src={image.url}
                          alt={image.caption}
                          className="w-full h-48 object-cover rounded-lg shadow-md"
                        />
                        <p className="text-sm font-medium text-muted-foreground">{image.caption}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Key Insights */}
            <div 
              className="animate-on-scroll"
              ref={setRef}
            >
              <div className="bg{[--color-accent]} p-10 md:p-16 rounded-3xl shadow-xl border border-purple-200">
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center text-gradient leading-tight">Key Insights</h2>
                <ul className="list-disc list-inside space-y-4 text-left text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
                  {project.key_insights.map((insight, index) => (
                    <li key={index}>{insight}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Final Solution */}
            <div 
              className="animate-on-scroll"
              ref={setRef}
            >
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl p-10 md:p-16 text-center shadow-xl">
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gradient">The Solution</h2>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
                  {project.details.solution}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next/Prev Projects */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gradient">Explore More Projects</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div
              className="animate-on-scroll"
              ref={setRef}
            >
              <Link 
                to={`/projects/${prevProject.id}`}
                className="block bg-card p-6 rounded-2xl shadow-soft hover:shadow-hover transition-all group border border-border"
              >
                <div className="flex items-center space-x-4">
                  <ChevronLeftIcon className="h-8 w-8 text-primary group-hover:translate-x-[-4px] transition-transform" />
                  <div>
                    <p className="text-sm text-muted-foreground">Previous Project</p>
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{prevProject.title}</h3>
                  </div>
                </div>
              </Link>
            </div>
            
            <div
              className="animate-on-scroll"
              ref={setRef}
            >
              <Link 
                to={`/projects/${nextProject.id}`}
                className="block bg-card p-6 rounded-2xl shadow-soft hover:shadow-hover transition-all group border border-border"
              >
                <div className="flex items-center justify-end space-x-4">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Next Project</p>
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{nextProject.title}</h3>
                  </div>
                  <ChevronRight className="h-8 w-8 text-primary group-hover:translate-x-[4px] transition-transform" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32  dark:from-primary/20 dark:to-purple-500/20 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div 
            className="animate-on-scroll max-w-3xl mx-auto"
            ref={setRef}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient leading-tight">Ready to start your project?</h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
              Let's work together to create an amazing digital experience for your users.
            </p>
            <Button asChild size="lg" className="rounded-full px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all group">
              <Link to="/contact" className="inline-flex items-center">
                Get in Touch
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-yellow-500/20 via-transparent to-transparent animate-pulse-slow-reverse"></div>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetail;


import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, FileText, Figma, Instagram, Linkedin } from "lucide-react";
import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useTranslation } from "react-i18next";

const About = () => {
  const animatedElements = useRef<HTMLDivElement[]>([]);
  const { i18n } = useTranslation();

  const handleIntersection = (entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    animatedElements.current.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      animatedElements.current.forEach((el) => {
        observer.unobserve(el);
      });
    };
  }, []);

  const skills = [
    // UX/UI Design Skills
    { name: "User Experience (UX) Design", proficiency: 90, status: "Expert" },
    { name: "User Interface (UI) Design", proficiency: 88, status: "Expert" },
    { name: "Wireframing & Prototyping", proficiency: 87, status: "Advanced" },
    { name: "User Research & Testing", proficiency: 85, status: "Advanced" },
    { name: "Interaction Design", proficiency: 83, status: "Advanced" },
    { name: "Design Systems", proficiency: 82, status: "Advanced" },
    { name: "Information Architecture", proficiency: 80, status: "Advanced" },
  
    // UX Writing Skills
    { name: "UX Writing", proficiency: 90, status: "Expert" },
    { name: "Microcopy Writing", proficiency: 88, status: "Expert" },
    { name: "Content Strategy", proficiency: 85, status: "Advanced" },
    { name: "Tone of Voice & Consistency", proficiency: 84, status: "Advanced" },
    { name: "Accessibility & Inclusive Design", proficiency: 82, status: "Advanced" },
  ];

  const tools = [
    { name: "Figma", icon: Figma, proficiency: 95, status: "Expert" },
    { name: "آNotion", icon: FileText, proficiency: 90, status: "Expert" },
    { name: "Miro", icon: FileText, proficiency: 85, status: "Advanced" },
    { name: "InVision", icon: FileText, proficiency: 80, status: "Advanced" },
    { name: "Maze", icon: FileText, proficiency: 75, status: "Intermediate" },
    { name: "Jira", icon: FileText, proficiency: 70, status: "Intermediate" },
  ];

  const experiences = [
    {
      position: " UX/UI Designer",
      company: "Freelancer| Real State Website (SAAS)",
      period: "2024 - 2025",
      duration: "4 month",
      status: "Past",
      description: "Conducted research, designed modern dashboards and web interfaces with strong clarity and accessibility."
    }, 
    {
      position: "UX/UI Designer",
      company: "Freelancer| Delivery App",
      period: "2023 - 2024",
      duration: "5 Month",
      status: "Past",
      description: "Explored popular delivery apps, identified UX challenges, and designed a full user journey with fast, simple UI"
    },

    {
      position: "UX/UI Designer ",
      company: "Freelancer|E-commerce App",
      period: "2023 - 2023",
      duration: "3 Month",
      status: "Past",
      description: "Conducted usability testing on an online shopping app and redesigned key screens for better experience.."
    },
    {
      position: "UI/UX Intern",
      company: "Route Academy",
      period: "2022 - 2023",
      duration: "4 Month",
      status: "Past",
      description: "Worked on multiple mini-projects, participated in user testing sessions, and iterated designs based on feedback.."
    },
  ];

  const education = [
    {
      degree: "Bachelor of Law",
      institution: "Law",
      year: "2025",
   
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "expert":
        return "bg-[var(--color-accent)] text-[var(--text-primary)]";
      case "advanced":
        return "bg-[var(--color-accent)]/80 text-[var(--text-primary)]";
      case "intermediate":
        return "bg-[var(--color-accent)]/60 text-[var(--text-primary)]";
      case "beginner":
        return "bg-[var(--color-accent)]/40 text-[var(--text-primary)]";
      case "current":
        return "bg-[var(--color-accent)] text-[var(--text-primary)]";
      case "past":
        return "bg-[var(--text-secondary)]/20 text-[var(--text-primary)]";
      default:
        return "bg-[var(--text-secondary)]/10 text-[var(--text-primary)]";
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-[var( --background-secondary)]">
        <div className="container mx-auto px-4" dir={i18n.dir()}>
          <div className="max-w-3xl mx-auto text-center">
            <div 
              className="animate-on-scroll"
              ref={el => { if (el) animatedElements.current.push(el); }}
            >
              <h1 className="text-5xl font-extrabold text-[var(--text-primary)] mb-6">About Me</h1>
              <p className="text-xl text-[var(--text-primary)]">
                Get to know more about my background, experience, and passion for design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-16 bg-white]">
        <div className="container mx-auto px-4" dir={i18n.dir()}>
          <div className={`grid md:grid-cols-2 gap-12 items-center ${i18n.dir() === "rtl" ? "md:flex-row-reverse" : ""}`}>
            <div 
              className="animate-on-scroll"
              ref={el => { if (el) animatedElements.current.push(el); }}
            >
              <div className="rounded-lg overflow-hidden border border-[var(--color-primary)] shadow-soft hover:shadow-hover transition-all duration-[var(--transition-duration)] ease-[var(--transition-timing)] transform hover:scale-[1.02]">
                <img 
                  src="/public/img/111.jpeg" 
                  alt="Eslam Moghazy UX/UI Designer" 
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
            
            <div 
              className="animate-on-scroll space-y-6"
              ref={el => { if (el) animatedElements.current.push(el); }}
            >
              <h2 className="text-4xl font-extrabold text-[var(--text-primary)]">My Story</h2>
              <p className="text-[var(--text-primary)]">
              I’m Eslam Moghazy, a passionate UX/UI prDesigner and UX Writer with over 3 years of experience in creating intuitive and meaningful digital experiences.
My journey began in the world of UX/UI Design, where I learned how design shapes user interaction and emotions. After gaining hands-on experience, 
              </p>
              <p className="text-[var(--text-primary)]">
              I decided to specialize in UX Design, focusing deeply on understanding user behavior, research, and problem-solving
              I see design and writing as two sides of the same story — both working together to make technology more human, intuitive, and emotionally resonan
              </p>
              <div className={`flex space-x-4 pt-4 ${i18n.dir() === "rtl" ? "flex-row-reverse space-x-reverse" : ""}`}>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full border border-[var(--color-primary)] text-[var(--text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-[var(--transition-duration)] ease-[var(--transition-timing)] transform hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full border border-[var(--color-primary)] text-[var(--text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-[var(--transition-duration)] ease-[var(--transition-timing)] transform hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="/eslam-moghazy-cv.pdf"
                  target="_blank"
                  className="btn-primary inline-flex items-center group text-[var(--text-primary)]"
                  aria-label="Download CV"
                >
                  Download CV
                  <FileText className={`h-4 w-4 transition-transform duration-[var(--transition-duration)] group-hover:translate-x-1 ${i18n.dir() === "rtl" ? "mr-2" : "ml-2"}`} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 bg-white]">
        <div className="container mx-auto px-4" dir={i18n.dir()}>
          <div 
            className="animate-on-scroll text-center mb-12"
            ref={el => { if (el) animatedElements.current.push(el); }}
          >
            <h2 className="text-4xl font-extrabold text-[var(--text-primary)] mb-4">Skills & Expertise</h2>
            <p className="text-[var(--text-primary)] max-w-2xl mx-auto">
              My core competencies and areas of expertise in UX/UI design.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div 
              className="animate-on-scroll space-y-8"
              ref={el => { if (el) animatedElements.current.push(el); }}
            >
              {skills.map((skill, index) => (
                <div key={index}>
                  <div className={`flex justify-between mb-1 ${i18n.dir() === "rtl" ? "flex-row-reverse" : ""}`}>
                    <div className={`flex items-center gap-2 ${i18n.dir() === "rtl" ? "flex-row-reverse" : ""}`}>
                      <span className="font-medium text-[var(--text-primary)]">{skill.name}</span>
                      <Badge className={`${getStatusColor(skill.status)} text-xs`}>
                        {skill.status}
                      </Badge>
                    </div>
                    <span className="text-[var(--text-primary]">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full bg-[var(--text-secondary)]/30 rounded h-2">
                    <div
                      className="bg-[var(--color-primary)] h-2 rounded"
                      style={{ width: `${skill.proficiency}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div 
              className="animate-on-scroll"
              ref={el => { if (el) animatedElements.current.push(el); }}
            >
              <div className="grid grid-cols-2 gap-6">
                {tools.map((tool, index) => (
                  <div key={index} className="bg-[var(--background-primary)] rounded-lg p-6 border border-[var(--color-primary)] shadow-soft hover:shadow-hover transition-all duration-[var(--transition-duration)] ease-[var(--transition-timing)] text-center">
                    <tool.icon className="mx-auto h-8 w-8 mb-3 text-[var(--color-primary)]" />
                    <p className="font-medium text-[var(--text-primary)] mb-2">{tool.name}</p>
                    <Badge className={`${getStatusColor(tool.status)} text-xs`}>
                      {tool.status}
                    </Badge>
                    <div className="mt-3 w-full bg-[var(--text-secondary)]/30 rounded h-1.5">
                      <div
                        className="bg-[var(--color-primary)] h-1.5 rounded"
                        style={{ width: `${tool.proficiency}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 ">
        <div className="container mx-auto px-4" dir={i18n.dir()}>
          <div 
            className="animate-on-scroll text-center mb-12"
            ref={el => { if (el) animatedElements.current.push(el); }}
          >
            <h2 className="text-4xl font-extrabold text-[var(--text-primary)] mb-4">My Experience</h2>
            <p className="text-[var(--text-primary)] max-w-2xl mx-auto">
              My professional journey and career highlights.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`animate-on-scroll mb-8 border-l-2 border-[var(--color-primary)] ${i18n.dir() === "rtl" ? "border-l-0 border-r-2 pr-6 pl-0" : "pl-6 pr-0"} py-2 relative`}
                ref={el => { if (el) animatedElements.current.push(el); }}
              >
                <div className={`absolute -top-[9px] w-4 h-4 rounded-full bg-[var(--color-primary)] ${i18n.dir() === "rtl" ? "-right-[9px]" : "-left-[9px]"}`}></div>
                <div className={`flex flex-wrap items-center gap-2 mb-1 ${i18n.dir() === "rtl" ? "flex-row-reverse" : ""}`}>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)]">{exp.position}</h3>
                  <Badge className={`${getStatusColor(exp.status)}`}>
                    {exp.status}
                  </Badge>
                  <Badge className="bg-[var(--background-primary)] text-[var(--text-primary)] border-[var(--color-primary)]">
                    {exp.duration}
                  </Badge>
                </div>
                <div className={`flex justify-between text-sm text-[var(--text-primary)] mb-2 ${i18n.dir() === "rtl" ? "flex-row-reverse" : ""}`}>
                  <p>{exp.company}</p>
                  <p>{exp.period}</p>
                </div>
                <p className="text-[var(--text-primary)]">{exp.description}</p>
              </div>
            ))}
          </div>
          <div className="max-w-3xl mx-auto mt-12">
            <div 
              className="animate-on-scroll mb-8"
              ref={el => { if (el) animatedElements.current.push(el); }}
            >
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">Detailed Experiences</h3>
              <Accordion type="single" collapsible className="w-full">
                {experiences.map((exp, index) => (
                  <AccordionItem key={index} value={`exp-${index}`} className="border-b border-[var(--color-primary)]">
                    <AccordionTrigger className="text-lg text-[var(--text-primary)] hover:no-underline hover:text-[var(--color-accent)] transition-colors duration-[var(--transition-duration)] ease-[var(--transition-timing)]">
                      <div className={`flex items-center ${i18n.dir() === "rtl" ? "flex-row-reverse w-full justify-between" : ""}`}>
                        <span>{exp.position} at {exp.company}</span>
                        <Badge className={`${getStatusColor(exp.status)} ${i18n.dir() === "rtl" ? "mr-2" : "ml-2"}`}>
                          {exp.status}
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className={`border-l-2 border-[var(--text-secondary)]/20 space-y-4 py-2 ${i18n.dir() === "rtl" ? "border-l-0 border-r-2 pr-4 pl-0" : "pl-4 pr-0"}`}>
                        <p className="text-[var(--text-secondary)]">{exp.description}</p>
                        <div>
                          <h4 className="font-medium mb-2 text-[var(--text-primary)]">Key Responsibilities:</h4>
                          <ul className={`list-disc space-y-1 text-[var(--text-secondary)] ${i18n.dir() === "rtl" ? "pr-5" : "pl-5"}`}>
                            <li>Led design thinking workshops with stakeholders</li>
                            <li>Created comprehensive user flows and wireframes</li>
                            <li>Conducted user research and usability testing</li>
                            <li>Collaborated with development team for implementation</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2 text-[var(--text-primary)]">Achievements:</h4>
                          <ul className={`list-disc space-y-1 text-[var(--text-secondary)] ${i18n.dir() === "rtl" ? "pr-5" : "pl-5"}`}>
                            <li>Improved user engagement by 35% through redesign</li>
                            <li>Established cohesive design system across products</li>
                            <li>Reduced user error rates by 25% through UI improvements</li>
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16">
        <div className="container mx-auto px-4" dir={i18n.dir()}>
          <div 
            className="animate-on-scroll text-center mb-12"
            ref={el => { if (el) animatedElements.current.push(el); }}
          >
            <h2 className="text-4xl font-extrabold text-[var(--text-primary)] mb-4">Education</h2>
            <p className="text-[var(--text-primary)] max-w-2xl mx-auto">
              My academic background and qualifications.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {education.map((edu, index) => (
              <div 
                key={index}
                className={`animate-on-scroll mb-8 border-l-2 border-[var(--color-primary)] ${i18n.dir() === "rtl" ? "border-l-0 border-r-2 pr-6 pl-0" : "pl-6 pr-0"} py-2 relative`}
                ref={el => { if (el) animatedElements.current.push(el); }}
              >
                <div className={`absolute -top-[9px] w-4 h-4 rounded-full bg-[var(--color-primary)] ${i18n.dir() === "rtl" ? "-right-[9px]" : "-left-[9px]"}`}></div>
                <h3 className="text-xl font-semibold text-[var(--text-primary)]">{edu.degree}</h3>
                <div className={`flex justify-between text-sm text-[var(--text-primary)] mb-2 ${i18n.dir() === "rtl" ? "flex-row-reverse" : ""}`}>
                  <p>{edu.institution}</p>
                  <p>{edu.year}</p>
                </div>
                {/* Removed edu.description, as it doesn't exist on type */}
                <Separator className="my-4 bg-[var(--color-primary)]/50" />
                <div className={`flex flex-wrap gap-2 ${i18n.dir() === "rtl" ? "flex-row-reverse" : ""}`}>
                  <Badge className="bg-[var(--background-primary)] text-[var(--text-primary)] border-[var(--color-primary)]">UX Research</Badge>
                  <Badge className="bg-[var(--background-primary)] text-[var(--text-primary)] border-[var(--color-primary)]">Design Theory</Badge>
                  <Badge className="bg-[var(--background-primary)] text-[var(--text-primary)] border-[var(--color-primary)]">Human-Computer Interaction</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </Layout>
  );
};

export default About;

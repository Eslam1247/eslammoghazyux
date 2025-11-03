import { useLanguage } from "@/hooks/useLanguage";
import { content as contentEn } from "./content.en";
import { content as contentAr } from "./content.ar";

const Project2 = () => {
  const { lang, dir } = useLanguage();
  const content = lang === "ar" ? contentAr : contentEn;

  return (
    <div dir={dir} className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{content.title}</h1>
      <p className="text-lg mb-2">{content.description}</p>
      <p className="text-md">Role: {content.role}</p>
      <p className="text-md">Year: {content.year}</p>
      <p className="text-md">Tools: {content.tools.join(", ")}</p>
    </div>
  );
};

export default Project2;

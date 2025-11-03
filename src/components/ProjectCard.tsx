import { Link } from "react-router-dom";

interface ProjectCardProps {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

const ProjectCard = ({ id, title, category, image, description }: ProjectCardProps) => {
  return (
    <Link
      to={`/projects/${id}`}
      className="group h-full block rounded-2xl overflow-hidden bg-gradient-to-b from-[#1B1035] to-[#120826] border border-white/5 hover:border-[var(--color-accent)] shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-500"
    >
      {/* الصورة */}
      <div className="aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      {/* المحتوى */}
      <div className="p-8 flex flex-col justify-between h-[200px] bg-[var(--background-secondary)] ">
        <div>
          <p className="text-sm font-medium text-#653618 mb-2 tracking-wide">
            {category.replace(/_/g, " ")}
          </p>
          <h3 className="text-xl font-semibold text-white mb-3 leading-snug group-hover:text-orange-400 transition-colors">
            {title.replace(/_/g, " ")}
          </h3>
        </div>

        <button className="w-fit bg-[var(--primary-orange-light)] text-white px-5 py-2 rounded-xl text-sm font-medium hover: hover:to-fuchsia-700 transition-all duration-300">
          Read More →
        </button>
      </div>
    </Link>
  );
};

export default ProjectCard;

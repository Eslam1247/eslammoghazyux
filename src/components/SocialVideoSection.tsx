import { useState } from "react";
import { Play } from "lucide-react";

const VIDEOS = [
  {
    id: "fJfu-Pm-TY4",
    title: "Project Showcase",
    thumbnail: "/public/img/video1.jpg",
  },
  {
    id: "qzgIlg_xvtE",
    title: "UX Case Study",
    thumbnail: "/public/img/video2.jpg",
  },
  {
    id: "9k9G3twWW0Y",
    title: "UI Motion Design",
    thumbnail: "/public/img/video3.jpg",
  },
];

export default function VideoGallery() {
  const [activeVideo, setActiveVideo] = useState(VIDEOS[0].id);

  return (
    <section className="py-16 px-6 bg-[var( --primary-orange-dark )]  text-white text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-10 text-[var(--color-primary)] bg-clip-text ">
        My Videos
      </h2>

      {/* الفيديو الرئيسي */}
      <div className="relative max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-2xl transition-all duration-500">
        <iframe
          key={activeVideo}
          className="w-full aspect-video"
          src={`https://www.youtube.com/embed/${activeVideo}`}
          title="Main Video"
          allowFullScreen
        ></iframe>
      </div>

      {/* الفيديوهات الصغيرة */}
      <div className="mt-10 flex flex-wrap justify-center gap-5">
        {VIDEOS.map((video) => (
          <div
            key={video.id}
            className={`relative w-[180px] h-[100px] rounded-xl overflow-hidden cursor-pointer transition-transform hover:scale-105 ${
              activeVideo === video.id ? "ring-4 ring-orange-500" : ""
            }`}
            onClick={() => setActiveVideo(video.id)}
          >
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full aspect-video object-cover opacity-90 hover:opacity-100"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white bg-opacity-70 p-3 rounded-full">
                <Play className="text-orange-700 w-6 h-6" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
              <h3 className="text-lg font-semibold">{video.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
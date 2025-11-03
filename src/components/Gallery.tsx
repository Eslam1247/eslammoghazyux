import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, Maximize } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog"; // Assuming shadcn/ui Dialog

// Placeholder for gallery items data (will be moved to src/data/galleryItems.ts later)
const galleryItems = [
  {
    id: '1',
    type: 'image',
    altKey: 'gallery_image_1_alt',
    src: 'https://images.unsplash.com/photo-1557804506-668b57771747?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80', // Replace with your image path
  },
  {
    id: '2',
    type: 'video',
    altKey: 'gallery_video_1_alt',
    src: '/videos/gallery_video_1.mp4', // Replace with your video path
    thumbnail: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80', // Replace with your video thumbnail
  },
  {
    id: '3',
    type: 'image',
    altKey: 'gallery_image_2_alt',
    src: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80', // Replace with your image path
  },
  {
    id: '4',
    type: 'video',
    altKey: 'gallery_video_2_alt',
    src: '/videos/gallery_video_2.mp4', // Replace with your video path
    thumbnail: 'https://images.unsplash.com/photo-1593642531955-b62e17b3bd86?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80', // Replace with your video thumbnail
  },
  {
    id: '5',
    type: 'image',
    altKey: 'gallery_image_3_alt',
    src: 'https://images.unsplash.com/photo-1506157788647-b5b487d605f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80', // Replace with your image path
  },
  {
    id: '6',
    type: 'image',
    altKey: 'gallery_image_4_alt',
    src: 'https://images.unsplash.com/photo-1517457375882-53b03f0b83b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80', // Replace with your image path
  },
];

const Gallery = () => {
  const { t, i18n } = useTranslation();
  const dir = i18n.dir();
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const openModal = (item) => {
    setSelectedItem(item);
    setOpen(true);
  };

  return (
    <section className="py-28 bg-background relative">
      <div className="max-w-[1200px] mx-auto px-[80px]">
        <div className={`animate-on-scroll text-center mb-16 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
          <h2 className="text-gradient mb-4">{t("gallery_title")}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("explore_projects_desc")} {/* Reusing this translation key for a similar purpose */}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, index) => (
            <div 
              key={item.id}
              className="animate-on-scroll"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div 
                className="relative group cursor-pointer rounded-xl overflow-hidden shadow-lg border border-border aspect-square"
                onClick={() => openModal(item)}
                role="button"
                tabIndex={0}
                aria-label={t("view_gallery_item", { type: item.type, alt: t(item.altKey) })}
              >
                <img 
                  src={item.type === 'video' ? item.thumbnail : item.src}
                  alt={t(item.altKey)}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.type === 'video' ? <Play size={48} className="text-white" /> : <Maximize size={48} className="text-white" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none">
          {selectedItem && (
            selectedItem.type === 'image' ? (
              <img src={selectedItem.src} alt={t(selectedItem.altKey)} className="w-full h-full object-contain" />
            ) : (
              <video src={selectedItem.src} controls autoPlay className="w-full h-full object-contain" aria-label={t(selectedItem.altKey)} />
            )
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Gallery;

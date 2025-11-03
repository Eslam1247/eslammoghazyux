export type Blog = {
  id: string;
  title: { en: string; ar: string };
  date: string;
  description: { en: string; ar: string };
  content: { en: string; ar: string };
  thumbnail: string;
};

const blogs: Blog[] = [
  {
    id: "ux-flows",
    title: { en: "What is The UX Design?", ar: "فهم تدفقات المستخدم" },
    date: "2024-06-01",
    description: {
      en: "A deep dive into the value of user flow design for effective and engaging experiences.",
      ar: "نظرة عميقة حول أهمية تدفقات المستخدم في تجربة المستخدم الفعالة."
    },
    content: {
      en: "<p>User flows help designers predict interactions and guide the user seamlessly. ...</p>",
      ar: "<p>تساعد تدفقات المستخدم المصممين على توقع التفاعل وتوجيه المستخدم بسلاسة ...</p>"
    },
    thumbnail: "public/img/shoes/1.png"
  },
  {
    id: "prototyping-power",
    title: { en: "What is the User Flow?", ar: "قوة النماذج الأولية" },
    date: "2024-06-10",
    description: {
      en: "Exploring how prototyping elevates your projects and increases feedback success.",
      ar: "استكشاف كيف تسهم النماذج الأولية في نجاح المشاريع وزيادة التفاعل."
    },
    content: {
      en: "<p>Prototypes enable teams to test ideas and enhance communication...</p>",
      ar: "<p>النماذج الأولية تساعد على اختبار الأفكار وتحسين التواصل بين الفرق ...</p>"
    },
    thumbnail: "/thumbnails/prototype.webp"
  },
  {
    id: "ux-writing-guide",
    title: { en: "UX Writing Guide", ar: "دليل كاتب تجربة المستخدم" },
    date: "2024-06-15",
    description: {
      en: "Quick tips for effective, user-focused UX writing.",
      ar: "نصائح سريعة لكتابة نصوص UX فعّالة تركز على المستخدم."
    },
    content: {
      en: "<p>Clear microcopy increases usability and reduces friction...</p>",
      ar: "<p>النصوص الصغيرة والواضحة تعزز قابلية الاستخدام وتقلل التشويش ...</p>"
    },
    thumbnail: "/thumbnails/ux-writing.webp"
  },
];

export default blogs;

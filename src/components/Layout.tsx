
import { ReactNode, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useTranslation } from "react-i18next";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { i18n } = useTranslation();

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col min-h-screen" dir={i18n.dir()}>
      <Navbar />
      <main className="flex-grow pt-24 max-w-[1200px] mx-auto px-[80px]">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;

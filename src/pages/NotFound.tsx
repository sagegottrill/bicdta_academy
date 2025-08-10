import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useAppContext } from '@/contexts/AppContext';

const notFoundTranslations = {
  en: {
    notFound: 'Page not found',
    returnHome: 'Return to Home',
  },
  ha: {
    notFound: 'Ba a samo shafi ba',
    returnHome: 'Koma Gida',
  },
  kr: {
    notFound: 'Shafi ba a samu ba',
    returnHome: 'Koma Gida',
  }
};

const NotFound = () => {
  const location = useLocation();
  const { language } = useAppContext();
  const t = notFoundTranslations[language];

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center p-8 rounded-lg border border-border bg-card shadow-md animate-slide-in">
        <h1 className="text-5xl font-bold mb-6 text-primary">404</h1>
        <p className="text-xl text-card-foreground mb-6">{t.notFound}</p>
        <a href="/" className="text-primary hover:text-primary/80 underline transition-colors">
          {t.returnHome}
        </a>
      </div>
    </div>
  );
};

export default NotFound;

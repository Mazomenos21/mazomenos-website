import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/shared/i18n/LanguageContext";

const NotFoundPage = () => {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center px-6">
        <p className="font-mono text-xs text-primary tracking-[0.16em] uppercase mb-2">404</p>
        <h1 className="mb-3 text-3xl font-bold text-foreground">{t.notFound.message}</h1>
        <a href="/" className="text-sm text-primary hover:underline">
          {t.notFound.backHome}
        </a>
      </div>
    </div>
  );
};

export default NotFoundPage;

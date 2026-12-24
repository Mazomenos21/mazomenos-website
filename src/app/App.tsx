import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/shared/i18n/LanguageContext";
import PortfolioPage from "@/app/pages/PortfolioPage";
import NotFoundPage from "@/app/pages/NotFoundPage";

const App = () => (
  <LanguageProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  </LanguageProvider>
);

export default App;

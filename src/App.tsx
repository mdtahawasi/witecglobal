import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { lazy, Suspense } from "react";
import { ScrollToTop } from "./components/ScrollToTop";
import DivisionRoute from "./routes/DivisionRoute";
import BimHome from "./pages/Index";
import ConstructionHome from "./pages/construction/ConstructionHome";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { DivisionProvider } from "./contexts/DivisionContext";

const BimAbout = lazy(() => import("./pages/About"));
const BimServices = lazy(() => import("./pages/Services"));
const BimProjects = lazy(() => import("./pages/Projects"));
const BimTechnology = lazy(() => import("./pages/Technology"));
const BimInsightsPage = lazy(() => import("./pages/BIMInsights"));
const BimCareers = lazy(() => import("./pages/Careers"));
const BimContact = lazy(() => import("./pages/Contact"));
const ConstructionAbout = lazy(() => import("./pages/construction/ConstructionAbout"));
const ConstructionServices = lazy(() => import("./pages/construction/ConstructionServices"));
const ConstructionProjects = lazy(() => import("./pages/construction/ConstructionProjects"));
const ConstructionTechnology = lazy(() => import("./pages/construction/ConstructionTechnology"));
const ConstructionContact = lazy(() => import("./pages/construction/ConstructionContact"));
const ConstructionCareersPage = lazy(() => import("./pages/construction/ConstructionPlaceholder"));
const ConstructionCareers = () => (
  <ConstructionCareersPage title="Careers at WITEC Construction" subtitle="Openings coming soon." />
);
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={false}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
      >
        <Suspense
          fallback={
            <div
              className="flex min-h-screen items-center justify-center bg-background"
              role="status"
              aria-label="Loading page"
            >
              <span className="text-sm font-medium text-muted-foreground motion-safe:animate-pulse">
                Loading page…
              </span>
            </div>
          }
        >
        <Routes location={location}>
          <Route path="/" element={<DivisionRoute bim={<BimHome />} construction={<ConstructionHome />} />} />
          <Route path="/about" element={<DivisionRoute bim={<BimAbout />} construction={<ConstructionAbout />} />} />
          <Route path="/services" element={<DivisionRoute bim={<BimServices />} construction={<ConstructionServices />} />} />
          <Route path="/projects" element={<DivisionRoute bim={<BimProjects />} construction={<ConstructionProjects />} />} />
          <Route path="/careers" element={<DivisionRoute bim={<BimCareers />} construction={<ConstructionCareers />} />} />
          <Route path="/contact" element={<DivisionRoute bim={<BimContact />} construction={<ConstructionContact />} />} />
          <Route path="/bim-insights" element={<DivisionRoute bim={<BimInsightsPage />} construction={<Navigate to="/" replace />} />} />
          <Route path="/technology" element={<DivisionRoute bim={<BimTechnology />} construction={<ConstructionTechnology />} />} />
          <Route path="/privacy-policy" element={<DivisionRoute bim={<PrivacyPolicy />} construction={<PrivacyPolicy />} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
    <ThemeProvider>
    <DivisionProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <AnimatedRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </DivisionProvider>
    </ThemeProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;

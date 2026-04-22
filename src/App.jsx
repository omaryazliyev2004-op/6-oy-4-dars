import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header/header";
import Footer from "./components/Footer/footer";
import AboutPage from "./pages/AboutPage";
import FeaturesPage from "./pages/FeaturesPage";
import PricingPage from "./pages/PricingPage";
import TestimonialsPage from "./pages/TestimonialsPage";
import HelpPage from "./pages/HelpPage";

function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#fdfdfd] text-[#0B132A]">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <AppLayout>
              <AboutPage />
            </AppLayout>
          }
        />
        <Route
          path="/features"
          element={
            <AppLayout>
              <FeaturesPage />
            </AppLayout>
          }
        />
        <Route
          path="/pricing"
          element={
            <AppLayout>
              <PricingPage />
            </AppLayout>
          }
        />
        <Route
          path="/testimonials"
          element={
            <AppLayout>
              <TestimonialsPage />
            </AppLayout>
          }
        />
        <Route
          path="/help"
          element={
            <AppLayout>
              <HelpPage />
            </AppLayout>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

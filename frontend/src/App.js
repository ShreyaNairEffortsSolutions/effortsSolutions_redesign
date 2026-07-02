import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";
import RouteSEO from "./components/RouteSEO";

import Home from "./pages/Home";
import About from "./pages/About";
import ServicesPage from "./pages/Services";
import SolutionsPage from "./pages/Solutions";
import Clients from "./pages/Clients";
import Contact from "./pages/Contact";
import TechUpdates from "./pages/TechUpdates";
import FAQ from "./pages/FAQ";
import JobOpenings from "./pages/JobOpenings";
import Partner from "./pages/Partner";
import Quality from "./pages/Quality";
import Privacy from "./pages/Privacy";
import GenericPage from "./pages/GenericPage";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ScrollProgress />
      <RouteSEO />
      <SiteHeader />
      <ScrollToTop />
      <main id="main-content" className="relative">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/our-services" element={<ServicesPage />} />
            <Route path="/our-solutions" element={<SolutionsPage />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/contact-us" element={<Contact />} />
            <Route path="/technology-updates" element={<TechUpdates />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/job-openings" element={<JobOpenings />} />
            <Route path="/become-a-partner" element={<Partner />} />
            <Route path="/quality-policy" element={<Quality />} />
            <Route path="/privacy-statement" element={<Privacy />} />
            <Route path="*" element={<GenericPage />} />
          </Routes>
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

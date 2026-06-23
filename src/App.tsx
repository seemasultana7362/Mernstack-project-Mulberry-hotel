/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { PageId } from "./types";

// Global Layout & UX UI
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import SmoothScrollProvider from "./components/ux/SmoothScrollProvider";
import ScrollProgress from "./components/ux/ScrollProgress";
import LuxuryLoader from "./components/ux/LuxuryLoader";
import CursorGlow from "./components/ux/CursorGlow";
import StructuredData from "./components/seo/StructuredData";

// Multipage views
import HomeView from "./views/HomeView";
import RoomsView from "./views/RoomsView";
import DiningView from "./views/DiningView";
import WellnessView from "./views/WellnessView";
import ExperiencesView from "./views/ExperiencesView";
import GalleryView from "./views/GalleryView";
import StaycationView from "./views/StaycationView";
import ContactView from "./views/ContactView";

export default function App() {
  // Sync page state with window.location.hash
  const [currentPage, setCurrentPage] = useState<PageId>("home");

  // State transfers for dynamic preloaded contact templates
  const [preInquiryMessage, setPreInquiryMessage] = useState<string>("");
  const [preInquiryExperience, setPreInquiryExperience] = useState<string>("");

  useEffect(() => {
    // Secret licensing console verification
    console.log(
      "%c🔑 MULBERRY SHADES SYSTEM // LICENSED CLIENT PORTAL",
      "color: #D4AF37; font-family: 'Courier New', Courier, monospace; font-size: 13px; font-weight: bold; background: #131415; padding: 6px 12px; border: 1px solid rgba(212, 175, 55, 0.4); border-radius: 4px;"
    );
    console.log(
      "%cThis digital resort gateway and exclusive booking client is registered, secure, and privately licensed to: SIDDIQ.\nCertificate Ref: MS-SDQ-2026-X8 // Tribute Portfolio concept key validated.",
      "color: #a0a0a0; font-family: sans-serif; font-size: 11px; line-height: 1.4;"
    );

    // Read starting hash route
    const hash = window.location.hash.replace("#", "") as PageId;
    const validPages: PageId[] = [
      "home",
      "rooms",
      "dining",
      "wellness",
      "experiences",
      "gallery",
      "staycation",
      "contact",
    ];

    if (validPages.includes(hash)) {
      setCurrentPage(hash);
    } else {
      setCurrentPage("home");
      window.location.hash = "home";
    }

    const handleHashChange = () => {
      const updatedHash = window.location.hash.replace("#", "") as PageId;
      if (validPages.includes(updatedHash)) {
        setCurrentPage(updatedHash);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Update URL hash when state is changed programmatically
  const handlePageChange = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderActiveView = () => {
    switch (currentPage) {
      case "home":
        return <HomeView setCurrentPage={handlePageChange} />;
      case "rooms":
        return (
          <RoomsView
            setCurrentPage={handlePageChange}
            setPreInquiryMessage={setPreInquiryMessage}
            setPreInquiryExperience={setPreInquiryExperience}
          />
        );
      case "dining":
        return (
          <DiningView
            setCurrentPage={handlePageChange}
            setPreInquiryMessage={setPreInquiryMessage}
            setPreInquiryExperience={setPreInquiryExperience}
          />
        );
      case "wellness":
        return (
          <WellnessView
            setCurrentPage={handlePageChange}
            setPreInquiryMessage={setPreInquiryMessage}
            setPreInquiryExperience={setPreInquiryExperience}
          />
        );
      case "experiences":
        return (
          <ExperiencesView
            setCurrentPage={handlePageChange}
            setPreInquiryMessage={setPreInquiryMessage}
            setPreInquiryExperience={setPreInquiryExperience}
          />
        );
      case "gallery":
        return <GalleryView setCurrentPage={handlePageChange} />;
      case "staycation":
        return (
          <StaycationView
            setCurrentPage={handlePageChange}
            setPreInquiryMessage={setPreInquiryMessage}
            setPreInquiryExperience={setPreInquiryExperience}
          />
        );
      case "contact":
        return (
          <ContactView
            setCurrentPage={handlePageChange}
            preInquiryMessage={preInquiryMessage}
            preInquiryExperience={preInquiryExperience}
            setPreInquiryMessage={setPreInquiryMessage}
          />
        );
      default:
        return <HomeView setCurrentPage={handlePageChange} />;
    }
  };

  return (
    <div className="bg-bg-primary text-warm-white min-h-screen relative overflow-hidden" id="luxury-app-root">
      
      {/* Structural Schema and background micro layers */}
      <StructuredData />
      <LuxuryLoader />
      <CursorGlow />
      <ScrollProgress />

      {/* Global Navbar */}
      <Navbar currentPage={currentPage} setCurrentPage={handlePageChange} />

      {/* Kinetic Scrolling layout wrapper */}
      <SmoothScrollProvider>
        
        {/* Active Route View transitions */}
        <main className="relative z-10 w-full min-h-screen" id="master-view-portal">
          {renderActiveView()}
        </main>

        {/* Global Footer */}
        <Footer setCurrentPage={handlePageChange} />

      </SmoothScrollProvider>

    </div>
  );
}

import { HashRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "@/pages/Home";
import BookingPage from "@/pages/Booking";
import RoomsPage from "@/pages/Rooms";
import ContactPage from "@/pages/Contact";
import AboutPage from "@/pages/About";
import DiningPage from "@/pages/Dining";
import ConferenceFacilitiesPage from "@/pages/ConferenceFacilities";
import SpaPage from "@/pages/Spa";
import WeddingsPage from "@/pages/Weddings";
import ExperiencesPage from "@/pages/Experiences";
import NewsPage from "@/pages/News";
import GalleryPage from "@/pages/Gallery";
import PoliciesPage from "@/pages/Policies";
import FAQPage from "@/pages/FAQ";
import CareersPage from "@/pages/Careers";
import PagesPage from "@/pages/Pages";
import BlocksPage from "@/pages/Blocks";
import { ROUTES } from "@/lib/routes";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path={ROUTES.home} element={<Home />} />
        <Route path={ROUTES.booking} element={<BookingPage />} />
        <Route path={ROUTES.rooms} element={<RoomsPage />} />
        <Route path={ROUTES.about} element={<AboutPage />} />
        <Route path={ROUTES.dining} element={<DiningPage />} />
        <Route path={ROUTES.conferenceFacilities} element={<ConferenceFacilitiesPage />} />
        <Route path={ROUTES.spa} element={<SpaPage />} />
        <Route path={ROUTES.weddings} element={<WeddingsPage />} />
        <Route path={ROUTES.experiences} element={<ExperiencesPage />} />
        <Route path={ROUTES.news} element={<NewsPage />} />
        <Route path={ROUTES.newsLatest} element={<NewsPage />} />
        <Route path={ROUTES.newsTravel} element={<NewsPage />} />
        <Route path={ROUTES.newsFood} element={<NewsPage />} />
        <Route path={ROUTES.gallery} element={<GalleryPage />} />
        <Route path={ROUTES.contact} element={<ContactPage />} />
        <Route path={ROUTES.policies} element={<PoliciesPage />} />
        <Route path={ROUTES.faq} element={<FAQPage />} />
        <Route path={ROUTES.careers} element={<CareersPage />} />
        <Route path={ROUTES.pages} element={<PagesPage />} />
        <Route path={ROUTES.blocks} element={<BlocksPage />} />
        <Route
          path="*"
          element={
            <div className="min-h-screen bg-cream grid place-items-center p-10">
              <div className="text-center max-w-md">
                <p className="eyebrow-label text-navy/70 mb-5">404</p>
                <h1 className="font-serif text-5xl text-navy mb-4 leading-tight">
                  Lost in the <span className="italic text-gold">forest.</span>
                </h1>
                <p className="text-charcoal/70 mb-8 leading-[1.85]">
                  The page you’re looking for could not be found. 
                  Head back to the lodge homepage from here.
                </p>
                <Link
                  to={ROUTES.home}
                  className="btn btn-primary inline-flex"
                >
                  Return to TreeShed
                </Link>
              </div>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

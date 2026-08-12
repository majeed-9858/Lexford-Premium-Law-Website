import { Suspense, lazy, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { Preloader } from '@/components/Preloader';
import { ScrollToTop } from '@/components/ScrollToTop';
import { BackToTop } from '@/components/BackToTop';
import { PageTransition } from '@/components/PageTransition';
import { PageLoader } from '@/components/PageLoader';
import { organisationJsonLd } from '@/components/Seo';

/* Route-level code splitting keeps the first paint light. */
const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const PracticeAreasPage = lazy(() => import('@/pages/PracticeAreas'));
const PracticeAreaDetail = lazy(() => import('@/pages/PracticeAreaDetail'));
const AttorneysPage = lazy(() => import('@/pages/Attorneys'));
const AttorneyProfile = lazy(() => import('@/pages/AttorneyProfile'));
const CaseResultsPage = lazy(() => import('@/pages/CaseResults'));
const TestimonialsPage = lazy(() => import('@/pages/Testimonials'));
const BlogPage = lazy(() => import('@/pages/Blog'));
const BlogArticle = lazy(() => import('@/pages/BlogArticle'));
const Contact = lazy(() => import('@/pages/Contact'));
const LegalPage = lazy(() => import('@/pages/Legal'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export default function App() {
  const location = useLocation();
  const [ready, setReady] = useState(false);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd) }} />

      <Preloader onDone={() => setReady(true)} />
      <CustomCursor />
      <ScrollToTop />
      <Header />

      <main id="main" className={ready ? '' : 'opacity-0'}>
        <AnimatePresence mode="wait" initial={false}>
          <PageTransition key={location.pathname}>
            <Suspense fallback={<PageLoader />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/practice-areas" element={<PracticeAreasPage />} />
                <Route path="/practice-areas/:slug" element={<PracticeAreaDetail />} />
                <Route path="/attorneys" element={<AttorneysPage />} />
                <Route path="/attorneys/:slug" element={<AttorneyProfile />} />
                <Route path="/case-results" element={<CaseResultsPage />} />
                <Route path="/testimonials" element={<TestimonialsPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:slug" element={<BlogArticle />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/legal/:slug" element={<LegalPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </PageTransition>
        </AnimatePresence>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}

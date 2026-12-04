import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';

const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const EducationPage = lazy(() =>
  import('@/pages/EducationPage').then((m) => ({ default: m.EducationPage })),
);
const ConsultingPage = lazy(() =>
  import('@/pages/ConsultingPage').then((m) => ({ default: m.ConsultingPage })),
);
const ProductsPage = lazy(() =>
  import('@/pages/ProductsPage').then((m) => ({ default: m.ProductsPage })),
);
const ContentsPage = lazy(() =>
  import('@/pages/ContentsPage').then((m) => ({ default: m.ContentsPage })),
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const PrivacyPage = lazy(() =>
  import('@/pages/LegalPages').then((m) => ({ default: m.PrivacyPage })),
);
const TermsPage = lazy(() =>
  import('@/pages/LegalPages').then((m) => ({ default: m.TermsPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/LegalPages').then((m) => ({ default: m.NotFoundPage })),
);

function RouteLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center p-8" role="status">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#C2FCE3] border-t-[#58CC02]" />
      <span className="sr-only">Carregando página...</span>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Layout>
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/sobre" element={<AboutPage />} />
              <Route path="/educacao" element={<EducationPage />} />
              <Route path="/consultoria" element={<ConsultingPage />} />
              <Route path="/produtos" element={<ProductsPage />} />
              <Route path="/conteudos" element={<ContentsPage />} />
              <Route path="/contato" element={<ContactPage />} />
              <Route path="/privacidade" element={<PrivacyPage />} />
              <Route path="/termos" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;

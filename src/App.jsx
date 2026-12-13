import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoadError from '@/components/LoadError';
import Layout from '@/components/layout/Layout';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import BlogListPage from '@/pages/BlogListPage';
import ContactPage from '@/pages/ContactPage';
import PrivacyPage from '@/pages/PrivacyPage';
import TermsPage from '@/pages/TermsPage';
import NotFoundPage from '@/pages/NotFoundPage';

// El lector de artículos (Markdown) solo se descarga al abrir uno.
const BlogPostPage = lazy(() => import('@/pages/BlogPostPage').catch(() => ({ default: LoadError })));

function App() {
  return (
    <Router basename="/">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="acerca-de" element={<AboutPage />} />
            <Route path="blog" element={<BlogListPage />} />
            <Route path="blog/:postId" element={<Suspense fallback={<div className="min-h-screen" />}><BlogPostPage /></Suspense>} />
            <Route path="contacto" element={<ContactPage />} />
            <Route path="privacidad" element={<PrivacyPage />} />
            <Route path="terminos" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
    </Router>
  );
}

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import BlogListPage from '@/pages/BlogListPage';
import BlogPostPage from '@/pages/BlogPostPage';
import ResourcesPage from '@/pages/ResourcesPage';
import ResourcePage from '@/pages/ResourcePage';
import ContactPage from '@/pages/ContactPage';
import PrivacyPage from '@/pages/PrivacyPage';
import TermsPage from '@/pages/TermsPage';
import NotFoundPage from '@/pages/NotFoundPage';
import { AuthProvider } from '@/contexts/SupabaseAuthContext';

function App() {
  return (
    <AuthProvider>
      <Router basename="/">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="acerca-de" element={<AboutPage />} />
            <Route path="blog" element={<BlogListPage />} />
            <Route path="blog/:postId" element={<BlogPostPage />} />
            <Route path="portafolio" element={<BlogListPage />} />
            <Route path="portafolio/:postId" element={<BlogPostPage />} />
            <Route path="recursos" element={<ResourcesPage />} />
            <Route path="recursos/:resourceId" element={<ResourcePage />} />
            <Route path="contacto" element={<ContactPage />} />
            <Route path="privacidad" element={<PrivacyPage />} />
            <Route path="terminos" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import ScrollToTop from '@/components/ScrollToTop';
import PageTransition from '@/components/PageTransition';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useAuth } from '@/hooks/useDashboardStore';

// Lazy load public pages
const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Products = lazy(() => import('@/pages/Products'));
const Tips = lazy(() => import('@/pages/Tips'));
const FAQ = lazy(() => import('@/pages/FAQ'));
const Contact = lazy(() => import('@/pages/Contact'));
const SizeGuide = lazy(() => import('@/pages/SizeGuide'));
const Blog = lazy(() => import('@/pages/Blog'));
const NotFound = lazy(() => import('@/pages/NotFound'));

// Lazy load admin pages
const AdminLogin = lazy(() => import('@/pages/admin/Login'));
const DashboardLayout = lazy(() => import('@/pages/admin/DashboardLayout'));
const Overview = lazy(() => import('@/pages/admin/Overview'));
const ProductManager = lazy(() => import('@/pages/admin/ProductManager'));
const BlogManager = lazy(() => import('@/pages/admin/BlogManager'));
const MessageManager = lazy(() => import('@/pages/admin/MessageManager'));
const AboutManager = lazy(() => import('@/pages/admin/AboutManager'));

// Private Route Guard
function PrivateRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated } = useAuth();
    if (!isAuthenticated) {
        return <Navigate to="/admin/login" replace />;
    }
    return <>{children}</>;
}

export default function AppRoutes() {
    const location = useLocation();
    const isAdminRoute = location.pathname.startsWith('/admin');

    // Admin routes rendered without the public Layout
    if (isAdminRoute) {
        return (
            <>
                <ScrollToTop />
                <Suspense fallback={<LoadingSpinner />}>
                    <Routes location={location}>
                        <Route path="/admin/login" element={<AdminLogin />} />
                        <Route path="/admin" element={<PrivateRoute><DashboardLayout /></PrivateRoute>}>
                            <Route index element={<Overview />} />
                            <Route path="products" element={<ProductManager />} />
                            <Route path="blog" element={<BlogManager />} />
                            <Route path="messages" element={<MessageManager />} />
                            <Route path="about" element={<AboutManager />} />
                        </Route>
                        <Route path="*" element={<Navigate to="/admin" replace />} />
                    </Routes>
                </Suspense>
            </>
        );
    }

    // Public routes with the standard Layout
    return (
        <Layout>
            <ScrollToTop />
            <Suspense fallback={<LoadingSpinner />}>
                <AnimatePresence mode="wait">
                    <Routes location={location} key={location.pathname}>
                        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
                        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
                        <Route path="/products" element={<PageTransition><Products /></PageTransition>} />
                        <Route path="/tips" element={<PageTransition><Tips /></PageTransition>} />
                        <Route path="/faq" element={<PageTransition><FAQ /></PageTransition>} />
                        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
                        <Route path="/size-guide" element={<PageTransition><SizeGuide /></PageTransition>} />
                        <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
                        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
                    </Routes>
                </AnimatePresence>
            </Suspense>
        </Layout>
    );
}

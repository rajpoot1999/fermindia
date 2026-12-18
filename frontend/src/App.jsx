import { Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout.jsx';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';

// Public pages
import HomePage from './pages/HomePage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ServiceDetailPage from './pages/ServiceDetailPage.jsx';
import ShopPage from './pages/ShopPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import ProductCustomizerPage from './pages/ProductCustomizerPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ProjectDetailPage from './pages/ProjectDetailPage.jsx';
import AIStudioPage from './pages/AIStudioPage.jsx';
import CalculatorPage from './pages/CalculatorPage.jsx';
import DesignersPage from './pages/DesignersPage.jsx';
import BookingPage from './pages/BookingPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import BlogPostPage from './pages/BlogPostPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
// New feature pages
import VirtualTryOnPage from './pages/VirtualTryOnPage.jsx';
import FitCheckerPage from './pages/FitCheckerPage.jsx';
import RoomOptimizerPage from './pages/RoomOptimizerPage.jsx';
import PackagesPage from './pages/PackagesPage.jsx';
import MaintenanceAssistantPage from './pages/MaintenanceAssistantPage.jsx';

// Customer dashboard
import DashboardHome from './pages/dashboard/DashboardHome.jsx';
import MyOrders from './pages/dashboard/MyOrders.jsx';
import MyProjects from './pages/dashboard/MyProjects.jsx';
import SavedDesigns from './pages/dashboard/SavedDesigns.jsx';
import ProfilePage from './pages/dashboard/ProfilePage.jsx';
import LifetimePage from './pages/dashboard/LifetimePage.jsx';
import ExchangePage from './pages/dashboard/ExchangePage.jsx';
import CollaborationPage from './pages/dashboard/CollaborationPage.jsx';

// Admin
import AdminLogin from './pages/admin/AdminLogin.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminAnalytics from './pages/admin/AdminAnalytics.jsx';
import AdminProducts from './pages/admin/AdminProducts.jsx';
import AdminInventory from './pages/admin/AdminInventory.jsx';
import AdminOrders from './pages/admin/AdminOrders.jsx';
import AdminCoupons from './pages/admin/AdminCoupons.jsx';
import AdminLeads from './pages/admin/AdminLeads.jsx';
import AdminIntProjects from './pages/admin/AdminIntProjects.jsx';
import AdminDesigns from './pages/admin/AdminDesigns.jsx';
import AdminManufacturing from './pages/admin/AdminManufacturing.jsx';
import AdminCustomers from './pages/admin/AdminCustomers.jsx';
import AdminStaff from './pages/admin/AdminStaff.jsx';
import AdminSuppliers from './pages/admin/AdminSuppliers.jsx';
import AdminTickets from './pages/admin/AdminTickets.jsx';
import AdminReviews from './pages/admin/AdminReviews.jsx';
import AdminNotifications from './pages/admin/AdminNotifications.jsx';
import AdminCMS from './pages/admin/AdminCMS.jsx';
import AdminAI from './pages/admin/AdminAI.jsx';
import AdminAIProviders from './pages/admin/AdminAIProviders.jsx';
import AdminReports from './pages/admin/AdminReports.jsx';
import AdminSettings from './pages/admin/AdminSettings.jsx';

export default function App() {
  return (
    <Routes>
      {/* Public site */}
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/shop/:productSlug" element={<ProductDetailPage />} />
        <Route path="/shop/:productSlug/customise" element={<ProductCustomizerPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
        <Route path="/ai-studio" element={<AIStudioPage />} />
        <Route path="/ar-tryon" element={<VirtualTryOnPage />} />
        <Route path="/fit-checker" element={<FitCheckerPage />} />
        <Route path="/room-optimizer" element={<RoomOptimizerPage />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/maintenance-assistant" element={<MaintenanceAssistantPage />} />
        <Route path="/budget-calculator" element={<CalculatorPage />} />
        <Route path="/designers" element={<DesignersPage />} />
        <Route path="/book-consultation" element={<BookingPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Customer dashboard */}
      <Route path="/account" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="orders" element={<MyOrders />} />
        <Route path="projects" element={<MyProjects />} />
        <Route path="collaboration" element={<CollaborationPage />} />
        <Route path="saved-designs" element={<SavedDesigns />} />
        <Route path="lifetime" element={<LifetimePage />} />
        <Route path="exchange" element={<ExchangePage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* Admin login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Admin panel */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="inventory" element={<AdminInventory />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="coupons" element={<AdminCoupons />} />
        <Route path="leads" element={<AdminLeads />} />
        <Route path="int-projects" element={<AdminIntProjects />} />
        <Route path="designs" element={<AdminDesigns />} />
        <Route path="manufacturing" element={<AdminManufacturing />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="staff" element={<AdminStaff />} />
        <Route path="suppliers" element={<AdminSuppliers />} />
        <Route path="tickets" element={<AdminTickets />} />
        <Route path="reviews" element={<AdminReviews />} />
        <Route path="notifications" element={<AdminNotifications />} />
        <Route path="cms" element={<AdminCMS />} />
        <Route path="ai" element={<AdminAI />} />
        <Route path="ai-providers" element={<AdminAIProviders />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  );
}

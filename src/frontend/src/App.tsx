import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLoginPage from "./pages/AdminLoginPage";
import ContactPage from "./pages/ContactPage";
import GalleryPage from "./pages/GalleryPage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import OpportunitiesPage from "./pages/OpportunitiesPage";
import OpportunityDetailPage from "./pages/OpportunityDetailPage";
import PostOpportunityPage from "./pages/PostOpportunityPage";
import ProviderDashboard from "./pages/ProviderDashboard";
import RegisterPage from "./pages/RegisterPage";
import SeekerDashboard from "./pages/SeekerDashboard";
import SeekerProfilePage from "./pages/SeekerProfilePage";

export default function App() {
  const { identity } = useInternetIdentity();
  const isLoggedIn = !!identity && !identity.getPrincipal().isAnonymous();

  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/opportunities" element={<OpportunitiesPage />} />
        <Route path="/opportunities/:id" element={<OpportunityDetailPage />} />
        <Route
          path="/login"
          element={isLoggedIn ? <Navigate to="/" replace /> : <LoginPage />}
        />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard/provider" element={<ProviderDashboard />} />
        <Route
          path="/dashboard/provider/opportunity/new"
          element={<PostOpportunityPage />}
        />
        <Route
          path="/dashboard/provider/opportunity/edit/:id"
          element={<PostOpportunityPage />}
        />
        <Route path="/dashboard/seeker" element={<SeekerDashboard />} />
        <Route
          path="/dashboard/seeker/profile"
          element={<SeekerProfilePage />}
        />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route
          path="/dashboard/admin"
          element={<Navigate to="/admin/dashboard" replace />}
        />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

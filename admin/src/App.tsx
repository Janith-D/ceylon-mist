import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AdminLayout from "./components/AdminLayout";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import PagesManager from "./pages/PagesManager";
import HomeSlidesManager from "./pages/HomeSlidesManager";
import DestinationsManager from "./pages/DestinationsManager";
import FaqManager from "./pages/FaqManager";
import MediaManager from "./pages/MediaManager";
import MenusManager from "./pages/MenusManager";
import SeoManager from "./pages/SeoManager";
import SettingsManager from "./pages/SettingsManager";
import BookingsManager from "./pages/BookingsManager";
import ReviewsManager from "./pages/ReviewsManager";
import GalleryManager from "./pages/GalleryManager";

function ProtectedRoutes() {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F6F4EF] text-sm text-[#5C6B62]">
        Verifying session...
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <AdminLayout />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename="/admin">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/bookings" element={<BookingsManager />} />
            <Route path="/reviews" element={<ReviewsManager />} />
            <Route path="/pages" element={<PagesManager />} />
            <Route path="/slides" element={<HomeSlidesManager />} />
            <Route path="/destinations" element={<DestinationsManager />} />
            <Route path="/gallery" element={<GalleryManager />} />
            <Route path="/faqs" element={<FaqManager />} />
            <Route path="/media" element={<MediaManager />} />
            <Route path="/menus" element={<MenusManager />} />
            <Route path="/seo" element={<SeoManager />} />
            <Route path="/settings" element={<SettingsManager />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

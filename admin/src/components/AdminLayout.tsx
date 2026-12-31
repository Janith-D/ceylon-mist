import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Images,
  MapPin,
  HelpCircle,
  CalendarCheck,
  MessageSquareHeart,
  Image as ImageIcon,
  Menu as MenuIcon,
  Search,
  Settings,
  LogOut,
  ExternalLink,
  Camera,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { PUBLIC_SITE_URL } from "../lib/api";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/bookings", label: "Bookings & Quotes", icon: CalendarCheck },
  { to: "/reviews", label: "Customer Reviews", icon: MessageSquareHeart },
  { to: "/pages", label: "Website Pages", icon: FileText },
  { to: "/slides", label: "Home & Slides", icon: Images },
  { to: "/destinations", label: "Destinations", icon: MapPin },
  { to: "/gallery", label: "Gallery", icon: Camera },
  { to: "/faqs", label: "FAQ Section", icon: HelpCircle },
  { to: "/media", label: "Media Library", icon: ImageIcon },
  { to: "/menus", label: "Navigation Menus", icon: MenuIcon },
  { to: "/seo", label: "SEO Manager", icon: Search },
  { to: "/settings", label: "Site Settings", icon: Settings },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#F6F4EF] text-[#1A241E]">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-68 bg-[#0F2419] text-white flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Prem City Tour Logo"
              className="h-12 w-auto object-contain"
            />
            <div>
              <p className="font-semibold text-base tracking-wide">Tea Factory Tours</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C2EA56]">
                Nuwaraeliya
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white/70 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${isActive
                    ? "bg-[#C2EA56] text-[#0F2419] font-semibold shadow-sm"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4 space-y-3">
          <a
            href={PUBLIC_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-2.5 text-xs font-medium text-white/90 hover:bg-white/15 transition-colors"
          >
            <span>View Live Website</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#C2EA56]" />
          </a>

          <div className="flex items-center justify-between px-2 pt-1">
            <div className="min-w-0">
              <p className="text-xs font-semibold truncate">{user?.name}</p>
              <p className="text-[11px] text-white/60 truncate">{user?.email}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              title="Sign Out"
              className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-red-300 transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-white/85 backdrop-blur-md border-b border-[#E5E0D6] px-4 sm:px-8 py-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden rounded-lg p-2 text-[#0F2419] hover:bg-[#F2EFE9]"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2EA56]">
            Nuwara Eliya Content Management System
          </p>

        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

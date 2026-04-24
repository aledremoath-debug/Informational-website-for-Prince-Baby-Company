import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth, useMessageStore } from '@/hooks/useDashboardStore';
import {
  LayoutDashboard,
  Package,
  FileText,
  MessageSquare,
  LogOut,
  Baby,
  Menu,
  X,
  ChevronLeft,
  Info,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'نظرة عامة', end: true },
  { to: '/admin/products', icon: Package, label: 'المنتجات', end: false },
  { to: '/admin/blog', icon: FileText, label: 'المدونة', end: false },
  { to: '/admin/messages', icon: MessageSquare, label: 'الرسائل', end: false },
  { to: '/admin/about', icon: Info, label: 'من نحن', end: false },
];

export default function DashboardLayout() {
  const { logout } = useAuth();
  const { unreadCount } = useMessageStore();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E84B8A] to-[#e5a338] flex items-center justify-center shadow-lg shadow-[#E84B8A]/20">
            <Baby className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white" style={{ fontFamily: 'Fredoka, sans-serif' }}>برنس بيبي</h2>
            <p className="text-[11px] text-gray-500">لوحة الإدارة</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1.5">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-gradient-to-r from-[#E84B8A]/20 to-[#E84B8A]/5 text-[#E84B8A] shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-[#E84B8A]' : 'text-gray-500 group-hover:text-gray-300'}`} />
                <span>{item.label}</span>
                {item.label === 'الرسائل' && unreadCount > 0 && (
                  <span className="mr-auto bg-[#E84B8A] text-white text-[10px] font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                    {unreadCount}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Back to site & Logout */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
          العودة للموقع
        </button>
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="w-full justify-start gap-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl"
        >
          <LogOut className="w-4 h-4" />
          تسجيل الخروج
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 flex" dir="rtl">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-[260px] flex-col bg-slate-900/50 border-l border-white/5 backdrop-blur-xl fixed inset-y-0 right-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-[280px] bg-slate-900 border-l border-white/10 z-50 lg:hidden shadow-2xl"
            >
              <button
                onClick={() => setSidebarOpen(false)}
                className="absolute top-4 left-4 p-2 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 lg:mr-[260px]">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#E84B8A] to-[#e5a338] flex items-center justify-center">
                <span className="text-xs font-bold text-white">A</span>
              </div>
              <span className="text-sm text-gray-300 hidden sm:inline">مرحباً، المسؤول</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

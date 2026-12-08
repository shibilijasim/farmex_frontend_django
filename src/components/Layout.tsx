import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, Outlet, useLocation } from "react-router-dom";
import { useAppDispatch } from "@/hooks";
import { logoutUser } from "@/store/auth/slice/authSlice";
import { useGetConversationsQuery } from "@/store/chat/api/chatApi";

// --- REUSABLE SIDEBAR LINK COMPONENT ---
const SidebarLink = ({ to, label, currentPath, onClick }: { to: string, label: string, currentPath: string, onClick: () => void }) => {
  const isActive = currentPath === to;
  return (
    <Link 
      to={to} 
      onClick={onClick} 
      className={`block rounded-xl px-4 py-3 text-base md:text-lg font-medium transition ${
        isActive 
          ? 'bg-emerald-500/20 text-emerald-400' 
          : 'text-slate-300 hover:bg-white/5 hover:text-white'
      }`}
    >
      {label}
    </Link>
  );
};

const Layout = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation(); 
  const mainRef = useRef<HTMLElement>(null); 

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { data: conversations } = useGetConversationsQuery(undefined, { pollingInterval: 5000 });
  const totalUnread = conversations?.reduce((sum, conv) => sum + conv.unread_count, 0) || 0;

  const isChatRoute = location.pathname.includes('/chat');

  useEffect(() => {
    if (mainRef.current && !isChatRoute) {
      mainRef.current.scrollTo(0, 0);
    }
  }, [location.pathname, isChatRoute]);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  // --- MENU DATA ARRAY ---
  const menuItems = [
    { path: "/profile", label: "My Profile" },
    { path: "/explore", label: "Explore Marketplace" },
    { path: "/manage-listings", label: "Manage Listings" },
  ];

  return (
    <div className="h-[100dvh] overflow-hidden flex flex-col">
      
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Panel */}
      <div className={`fixed inset-y-0 left-0 z-50 w-72 transform border-r border-white/10 bg-slate-900 shadow-2xl transition-transform duration-300 ease-in-out ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-full flex-col p-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-emerald-400">Menu</h2>
            <button onClick={() => setIsSidebarOpen(false)} className="rounded-full p-2 text-slate-400 hover:bg-white/10 hover:text-white transition">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* --- MENU SECTION --- */}
          <nav className="flex-grow space-y-2">
            {menuItems.map((item) => (
              <SidebarLink 
                key={item.path}
                to={item.path}
                label={item.label}
                currentPath={location.pathname}
                onClick={() => setIsSidebarOpen(false)}
              />
            ))}
          </nav>

        </div>
      </div>

      {/* Header */}
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-md shrink-0">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4 sm:gap-6">
            <button onClick={() => setIsSidebarOpen(true)} className="rounded-lg p-2 -ml-2 text-emerald-400 hover:bg-white/10 transition">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
            <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-emerald-400">Farmex</h1>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ">
            <Link to="/chat" className="relative flex items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 sm:px-5 text-sm md:text-base font-medium text-emerald-300 transition hover:bg-emerald-500/20">
              <span className="hidden sm:inline">Messages</span>
              <span className="sm:hidden">Chat</span>
              {totalUnread > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-lg shadow-red-500/50">
                  {totalUnread}
                </span>
              )}
            </Link>
            <button onClick={handleLogout} className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-2 sm:px-5 text-sm md:text-base font-medium text-red-300 transition hover:bg-red-500/20">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main ref={mainRef} className={`flex-grow no-scrollbar relative ${isChatRoute ? 'flex flex-col overflow-hidden' : 'overflow-y-auto'}`}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
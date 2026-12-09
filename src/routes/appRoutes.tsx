import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import PublicRoute from "./PublicRoute"; 
import ProtectedRoute from "./ProtectedRoute";

// --- LAZY IMPORTS USING @ ALIAS ---
// Auth
const Login = lazy(() => import("@/features/auth/pages/Login"));
const Register = lazy(() => import("@/features/auth/pages/Register"));
const ForgotPassword = lazy(() => import("@/features/auth/pages/ForgotPassword"));

// Main App
const Home = lazy(() => import("@/features/home/pages/Home"));
const AddProduct = lazy(() => import("@/features/products/pages/AddProduct"));
const EditProduct = lazy(() => import("@/features/products/pages/EditProduct"));
const ManageListings = lazy(() => import("@/features/products/pages/ManageListing"));
const Explore = lazy(() => import("@/features/products/pages/Explore"));

// Chat & Profile
const Chat = lazy(() => import("@/features/chat/pages/Chat"));
const Profile = lazy(() => import("@/features/profile/pages/Profile"));
const EditProfile = lazy(() => import("@/features/profile/pages/EditProfile"));

// --- ROUTE CONFIGURATION ---
export const router = createBrowserRouter([
  // 1. PUBLIC ROUTES
  {
    element: <PublicRoute />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/forgot-password", element: <ForgotPassword />},
    ],
  },

  // 2. PROTECTED ROUTES
  {
    element: <ProtectedRoute />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/add-product", element: <AddProduct /> },
      { path: "/manage-listings", element: <ManageListings /> },
      { path: "/edit-product/:id", element: <EditProduct /> },
      { path: "/explore", element: <Explore /> },
      
      // Chat routes
      { path: "/chat", element: <Chat /> },
      { path: "/chat/:productId/:userId", element: <Chat /> },
      
      // Profile routes
      { path: "/profile", element: <Profile /> },
      { path: "/edit-profile", element: <EditProfile /> },
    ],
  },
  
  // 3. FALLBACK/404 ROUTE 
  {
    path: "*",
    element: (
      <div className="flex h-screen flex-col items-center justify-center bg-slate-950 text-center px-4">
        <h1 className="text-6xl font-bold text-emerald-500 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-white mb-2">Page Not Found</h2>
        <p className="text-slate-400 mb-8">The harvest you are looking for doesn't exist.</p>
        <a href="/" className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-6 py-3 font-medium text-emerald-400 hover:bg-emerald-500/20 transition">
          Return to Dashboard
        </a>
      </div>
    ),
  }
]);
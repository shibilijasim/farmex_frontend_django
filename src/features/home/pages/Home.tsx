import { Link } from "react-router-dom";
import { useAppSelector } from "@/hooks";

// --- REUSABLE DASHBOARD CARD COMPONENT ---
interface DashboardCardProps {
  title: string;
  description: string;
  linkTo: string;
  linkText: string;
  isPrimary?: boolean;
}

const DashboardCard = ({ title, description, linkTo, linkText, isPrimary = false }: DashboardCardProps) => {
  // Determine card background and border styles
  const cardStyles = isPrimary 
    ? "bg-gradient-to-br from-emerald-500/20 to-transparent hover:border-emerald-500/50" 
    : "bg-white/5 hover:bg-white/10";

  // Determine button styles
  const buttonStyles = isPrimary
    ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
    : "border border-white/10 text-white hover:bg-white/20";

  return (
    <div className={`rounded-3xl border border-white/10 p-6 transition ${cardStyles}`}>
      <h3 className="text-xl md:text-2xl font-semibold">{title}</h3>
      <p className="mt-3 text-sm md:text-base leading-6 text-slate-300">
        {description}
      </p>
      <Link 
        to={linkTo} 
        className={`mt-5 inline-block rounded-2xl px-5 py-3 text-sm md:text-base font-semibold transition ${buttonStyles}`}
      >
        {linkText}
      </Link>
    </div>
  );
};

// --- MAIN HOME COMPONENT ---
const Home = () => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
        
        <p className="text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] text-emerald-300">
          Welcome
        </p>

        <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          Hello, {user?.first_name} {user?.last_name || "Farmer"} 👋
        </h2>

        <p className="mt-4 max-w-2xl text-sm sm:text-base md:text-lg text-slate-300">
          Your account is ready. Start adding vegetables, fruits, grains,
          and spices to your marketplace and manage your products with ease.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          
          <DashboardCard 
            isPrimary={true}
            title="Add Products"
            description="Upload product images, set quantity in kilograms, add pricing, and write descriptions for your items."
            linkTo="/add-product"
            linkText="Add Product"
          />

          <DashboardCard 
            title="Manage Listings"
            description="Keep your vegetables, fruits, grains, and spices updated with fresh prices and stock levels."
            linkTo="/manage-listings"
            linkText="View Products"
          />

          <DashboardCard 
            title="Explore Products"
            description="Find top-quality spices, grains, and farm-fresh produce with complete product insights."
            linkTo="/explore"
            linkText="Explore"
          />

        </div>
      </div>
    </div>
  );
};

export default Home;
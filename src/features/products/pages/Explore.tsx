import type { FilterOptions } from "@/components/ProductFilter";
import { Link } from "react-router-dom";
import { useState } from "react";
import { ProductListLayout } from "../components/ProductListLayout";
import { useGetAllProductsQuery } from "@/store/products/api/productApi"; 

const Explore = () => {
  const [filters, setFilters] = useState<FilterOptions>({
    minPrice: "",
    maxPrice: "",
    sort: "latest",
  });

  const { data: products, isLoading } = useGetAllProductsQuery(filters);

    const exploreActions = (product: Product) => (
    <Link 
      to={`/chat/${product.id}/${product.user?.id}`}
      className="rounded-xl bg-emerald-500/20 px-4 py-2 text-sm md:text-base font-semibold text-emerald-300 hover:bg-emerald-500/30 transition text-center"
    >
      Contact Seller
    </Link>
  );

  return (
    <ProductListLayout
      badgeText="Marketplace"
      title="Explore Products"
      subtitle="Find the best agricultural products near you."
      backLinkTo="/"
      backLinkText="Dashboard"
      isLoading={isLoading}
      products={products}
      emptyMessage="No products available matching your filters."
      showSeller={true}
      renderActions={exploreActions}
      
      showFilter={true}
      onApplyFilter={(newFilters) => setFilters(newFilters)}
    />
  );
};

export default Explore;




// import { Link } from "react-router-dom";
// import { useGetAllProductsQuery } from "@/store/products/api/productApi";
// import { ProductListLayout } from "@/features/products/components/ProductListLayout";
// import type { Product } from "@/features/products/components/ProductListLayout";

// const Explore = () => {
//   const { data: products, isLoading } = useGetAllProductsQuery();

//   const exploreActions = (product: Product) => (
//     <Link 
//       to={`/chat/${product.id}/${product.user?.id}`}
//       className="rounded-xl bg-emerald-500/20 px-4 py-2 text-sm md:text-base font-semibold text-emerald-300 hover:bg-emerald-500/30 transition text-center"
//     >
//       Contact Seller
//     </Link>
//   );

//   return (
//     <ProductListLayout
//       badgeText="Discover"
//       title="Marketplace"
//       subtitle="Discover fresh produce from farmers worldwide"
//       backLinkTo="/"
//       backLinkText="Back to Dashboard"
//       isLoading={isLoading}
//       products={products}
//       emptyMessage="No products have been listed yet."
//       showSeller={true}
//       renderActions={exploreActions}
//     />
//   );
// };

// export default Explore;
// import { useState } from "react";
// import type { ReactNode } from "react";
// import { Link } from "react-router-dom";
// import { MediaModal } from "./MediaModal";
// import { SearchInput } from "@/components/SearchInput";
// import { PageHeader } from "@/components/PageHeader";

// import { type FilterOptions } from "@/components/ProductFilter";
// import { ProductFilter } from "@/components/ProductFilter";


// export interface Product {
//   id: number;
//   product_name: string;
//   category?: string;
//   location?: string; 
//   price: string | number;
//   description: string;
//   quantity: string | number;
//   images: { image_path: string }[];
//   user?: { id: number; first_name: string; last_name: string };
// }

// interface ProductListLayoutProps {
//   badgeText: string;
//   title: string;
//   subtitle: string;
//   backLinkTo: string;
//   backLinkText: string;
//   isLoading: boolean;
//   products?: Product[];
//   emptyMessage: string;
//   emptyActionLink?: string; 
//   emptyActionText?: string;
//   showSeller?: boolean; 
//   renderActions: (product: Product) => ReactNode; 
//   // --- OPTIONAL FILTER PROPS ---
//   showFilter?: boolean; 
//   onApplyFilter?: (filters: FilterOptions) => void;
// }

// export const ProductListLayout = ({
//   badgeText,
//   title,
//   subtitle,
//   backLinkTo,
//   backLinkText,
//   isLoading,
//   products,
//   emptyMessage,
//   emptyActionLink,
//   emptyActionText,
//   showSeller = false,
//   renderActions,
//   showFilter = false, 
//   onApplyFilter,
// }: ProductListLayoutProps) => {
  
//   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
//   // const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
//   const [searchQuery, setSearchQuery] = useState("");

//   const isVideo = (path: string) => !!path.match(/\.(mp4|mov|ogg|webm)$/i);

//   const openGallery = (product: Product) => {
//     if (product.images.length > 0) {
//       setSelectedProduct(product);
//       // setCurrentMediaIndex(0);
//     }
//   };

//   const closeGallery = () => {
//     setSelectedProduct(null);
//   };

//   const displayedProducts = products?.filter((product) => {
//     const name = product.product_name || ""; 
//     return name.toLowerCase().includes(searchQuery.toLowerCase());
//   });

//   return (
//     <div className="text-white px-4 py-10 sm:px-6 pb-12">
//       <div className="mx-auto max-w-7xl">
        
//         {/* Header Section */}
//         <PageHeader 
//           badgeText={badgeText}
//           title={title}
//           subtitle={subtitle}
//           backLinkTo={backLinkTo}
//           backLinkText={backLinkText}
//         />

//         {/* --- The Search Bar UI --- */}
//         {/* {products && products.length > 0 && (
//           <div className="mb-8 max-w-full">
//             <SearchInput 
//               value={searchQuery} 
//               onChange={setSearchQuery} 
//               placeholder="Search products by name..." 
//             />
//           </div>
//         )} */}



//         {/* --- Search & Optional Filter Row --- */}
//         {products && products.length > 0 && (
//           <div className="mb-8 max-w-full">
//             {showFilter && onApplyFilter ? (
//               // If filtering is enabled (Explore Page), put the SearchInput INSIDE the filter!
//               <ProductFilter onApplyFilter={onApplyFilter} isLoading={isLoading}>
//                 <SearchInput 
//                   value={searchQuery} 
//                   onChange={setSearchQuery} 
//                   placeholder="Search products by name..." 
//                 />
//               </ProductFilter>
//             ) : (
//               // If filtering is disabled (Manage Listings), just render the Search normally
//               <SearchInput 
//                 value={searchQuery} 
//                 onChange={setSearchQuery} 
//                 placeholder="Search products by name..." 
//               />
//             )}
//           </div>
//         )}


//         {/* Dynamic Content States */}
//         {isLoading ? (
//           <p className="text-slate-300 text-base md:text-lg">Loading products...</p>
//         ) : products?.length === 0 ? (
//           <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
//             <p className="text-slate-300 mb-4 text-base md:text-lg">{emptyMessage}</p>
//             {emptyActionLink && emptyActionText && (
//               <Link to={emptyActionLink} className="inline-block rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 text-base md:text-lg">
//                 {emptyActionText}
//               </Link>
//             )}
//           </div>
//         ) : displayedProducts?.length === 0 ? (
//           <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
//              <p className="text-slate-300 text-lg md:text-xl">No products found matching "<span className="text-emerald-400">{searchQuery}</span>"</p>
//              <button onClick={() => setSearchQuery("")} className="mt-4 text-sm md:text-base font-medium text-emerald-400 hover:text-emerald-300 underline">Clear Search</button>
//           </div>
//         ) : (
//           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//             {displayedProducts?.map((product) => (
//               <div key={product.id} className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden shadow-xl backdrop-blur-xl flex flex-col transition hover:-translate-y-1 hover:border-emerald-500/30 duration-300">
                
//                 {/* Media Thumbnail Section - CLICKABLE! */}
//                 <div 
//                   className="h-56 bg-slate-800 relative cursor-pointer group"
//                   onClick={() => openGallery(product)}
//                 >
//                   {product.images?.length > 0 ? (
//                     <>
//                       {isVideo(product.images[0].image_path) ? (
//                         <video 
//                           src={`http://example-app.test/storage/${product.images[0].image_path}`} 
//                           className="w-full h-full object-cover transition duration-300 group-hover:scale-105 group-hover:opacity-80"
//                           muted loop playsInline
//                         />
//                       ) : (
//                         <img 
//                           src={`http://example-app.test/storage/${product.images[0].image_path}`} 
//                           alt={product.product_name} 
//                           className="w-full h-full object-cover transition duration-300 group-hover:scale-105 group-hover:opacity-80"
//                         />
//                       )}
                      
//                       {product.images.length > 1 && (
//                         <div className="absolute bottom-3 right-3 rounded-lg bg-black/60 px-2 py-1 text-xs text-white backdrop-blur-sm flex items-center gap-1 shadow-lg">
//                           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
//                             <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
//                           </svg>
//                           {product.images.length}
//                         </div>
//                       )}
//                     </>
//                   ) : (
//                     <div className="flex items-center justify-center w-full h-full text-slate-500 text-sm md:text-base">No Media</div>
//                   )}
//                   <div className="absolute top-3 right-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs md:text-sm font-semibold text-emerald-400 backdrop-blur-md shadow-lg">
//                     <b>₹</b>{product.price} / kg
//                   </div>
//                 </div>
                
//                 {/* Product Details Section */}
//                 <div className="p-5 flex-grow flex flex-col">
//                   <h3 className="text-xl md:text-2xl font-bold mb-1 line-clamp-1">{product.product_name}</h3>
//                   {showSeller && product.user && (
//                     <p className="text-xs md:text-sm text-slate-400 mb-3 uppercase tracking-wider">
//                       Listed by: <span className="text-emerald-300">{product.user.first_name} {product.user.last_name}</span>
//                     </p>
//                   )}
//                   {
//                     product.category && (
//                       <p className={`text-xs md:text-sm text-slate-400 mb-3 uppercase tracking-wider`}>
//                         Category: <span className="text-emerald-300">{product.category}</span>
//                       </p>
//                     )
//                   }
//                   {
//                     product.location && (
//                       <p className={`text-xs md:text-sm text-slate-400 mb-3 uppercase tracking-wider`}>
//                         Location: <span className="text-emerald-300">{product.location}</span>
//                       </p>
//                     )
//                   }
//                   <p className={`text-sm md:text-base text-slate-300 mb-4 line-clamp-2 ${!showSeller && "mt-2"}`}>
//                     {product.description}
//                   </p>
//                   <div className="mt-auto flex justify-between items-center border-t border-white/10 pt-4">
//                     <span className="text-sm md:text-base text-slate-400">Stock: <span className="text-white font-medium">{product.quantity} kg</span></span>
//                     <div className="flex gap-2 shrink-0">
//                       {renderActions(product)}
//                     </div>
//                   </div>
//                 </div>

//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* --- FULL SCREEN MEDIA MODAL GALLERY --- */}
//       {selectedProduct && selectedProduct.images.length > 0 && (
//         <MediaModal
//           urls={selectedProduct.images.map(img => `http://example-app.test/storage/${img.image_path}`)}
//           initialIndex={0}
//           onClose={closeGallery} 
//         />
//       )}

//     </div>
//   );
// };



import { useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { MediaModal } from "./MediaModal";
import { SearchInput } from "@/components/SearchInput";
import { PageHeader } from "@/components/PageHeader";

import { type FilterOptions } from "@/components/ProductFilter";
import { ProductFilter } from "@/components/ProductFilter";

export interface Product {
  id: number;
  product_name: string;
  category?: string;
  location?: string; 
  price: string | number;
  description: string;
  quantity: string | number;
  images: { image_path: string }[];
  user?: { id: number; first_name: string; last_name: string };
}

interface ProductListLayoutProps {
  badgeText: string;
  title: string;
  subtitle: string;
  backLinkTo: string;
  backLinkText: string;
  isLoading: boolean;
  products?: Product[];
  emptyMessage: string;
  emptyActionLink?: string; 
  emptyActionText?: string;
  showSeller?: boolean; 
  renderActions: (product: Product) => ReactNode; 
  // --- OPTIONAL FILTER PROPS ---
  showFilter?: boolean; 
  onApplyFilter?: (filters: FilterOptions) => void;
}

export const ProductListLayout = ({
  badgeText,
  title,
  subtitle,
  backLinkTo,
  backLinkText,
  isLoading,
  products,
  emptyMessage,
  emptyActionLink,
  emptyActionText,
  showSeller = false,
  renderActions,
  showFilter = false, 
  onApplyFilter,
}: ProductListLayoutProps) => {
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const isVideo = (path: string) => !!path.match(/\.(mp4|mov|ogg|webm)$/i);

  const openGallery = (product: Product) => {
    if (product.images.length > 0) {
      setSelectedProduct(product);
    }
  };

  const closeGallery = () => {
    setSelectedProduct(null);
  };

  const displayedProducts = products?.filter((product) => {
    const name = product.product_name || ""; 
    return name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="text-white px-4 py-10 sm:px-6 pb-12">
      <div className="mx-auto max-w-7xl">
        
        {/* Header Section */}
        <PageHeader 
          badgeText={badgeText}
          title={title}
          subtitle={subtitle}
          backLinkTo={backLinkTo}
          backLinkText={backLinkText}
        />

        {/* --- Search & Optional Filter Row --- */}
        {products && products.length > 0 && (
          <div className="mb-8 max-w-full">
            {showFilter && onApplyFilter ? (
              <ProductFilter onApplyFilter={onApplyFilter} isLoading={isLoading}>
                <SearchInput 
                  value={searchQuery} 
                  onChange={setSearchQuery} 
                  placeholder="Search products by name..." 
                />
              </ProductFilter>
            ) : (
              <SearchInput 
                value={searchQuery} 
                onChange={setSearchQuery} 
                placeholder="Search products by name..." 
              />
            )}
          </div>
        )}

        {/* Dynamic Content States */}
        {isLoading ? (
          <p className="text-slate-300 text-base md:text-lg">Loading products...</p>
        ) : products?.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
            <p className="text-slate-300 mb-4 text-base md:text-lg">{emptyMessage}</p>
            {emptyActionLink && emptyActionText && (
              <Link to={emptyActionLink} className="inline-block rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 text-base md:text-lg">
                {emptyActionText}
              </Link>
            )}
          </div>
        ) : displayedProducts?.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
             <p className="text-slate-300 text-lg md:text-xl">No products found matching "<span className="text-emerald-400">{searchQuery}</span>"</p>
             <button onClick={() => setSearchQuery("")} className="mt-4 text-sm md:text-base font-medium text-emerald-400 hover:text-emerald-300 underline">Clear Search</button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {displayedProducts?.map((product) => (
              <div key={product.id} className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden shadow-xl backdrop-blur-xl flex flex-col transition hover:-translate-y-1 hover:border-emerald-500/30 duration-300">
                
                {/* Media Thumbnail Section - CLICKABLE! */}
                <div 
                  className="h-56 bg-slate-800 relative cursor-pointer group"
                  onClick={() => openGallery(product)}
                >
                  {product.images?.length > 0 ? (
                    <>
                      {isVideo(product.images[0].image_path) ? (
                        <video 
                          src={`http://127.0.0.1:8000/storage/${product.images[0].image_path}`} 
                          className="w-full h-full object-cover transition duration-300 group-hover:scale-105 group-hover:opacity-80"
                          muted loop playsInline
                        />
                      ) : (
                        <img 
                          src={`http://127.0.0.1:8000/storage/${product.images[0].image_path}`} 
                          alt={product.product_name} 
                          className="w-full h-full object-cover transition duration-300 group-hover:scale-105 group-hover:opacity-80"
                        />
                      )}
                      
                      {product.images.length > 1 && (
                        <div className="absolute bottom-3 right-3 rounded-lg bg-black/60 px-2 py-1 text-xs text-white backdrop-blur-sm flex items-center gap-1 shadow-lg">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                          </svg>
                          {product.images.length}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex items-center justify-center w-full h-full text-slate-500 text-sm md:text-base">No Media</div>
                  )}
                  <div className="absolute top-3 right-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs md:text-sm font-semibold text-emerald-400 backdrop-blur-md shadow-lg">
                    <b>₹</b>{product.price} / kg
                  </div>
                </div>
                
                {/* Product Details Section */}
                <div className="p-5 flex-grow flex flex-col">
                  <h3 className="text-xl md:text-2xl font-bold mb-1 line-clamp-1">{product.product_name}</h3>
                  {showSeller && product.user && (
                    <p className="text-xs md:text-sm text-slate-400 mb-3 uppercase tracking-wider">
                      Listed by: <span className="text-emerald-300">{product.user.first_name} {product.user.last_name}</span>
                    </p>
                  )}
                  {
                    product.category && (
                      <p className={`text-xs md:text-sm text-slate-400 mb-3 uppercase tracking-wider`}>
                        Category: <span className="text-emerald-300">{product.category}</span>
                      </p>
                    )
                  }
                  {
                    product.location && (
                      <p className={`text-xs md:text-sm text-slate-400 mb-3 uppercase tracking-wider`}>
                        Location: <span className="text-emerald-300">{product.location}</span>
                      </p>
                    )
                  }
                  <p className={`text-sm md:text-base text-slate-300 mb-4 line-clamp-2 ${!showSeller && "mt-2"}`}>
                    {product.description}
                  </p>
                  <div className="mt-auto flex justify-between items-center border-t border-white/10 pt-4">
                    <span className="text-sm md:text-base text-slate-400">Stock: <span className="text-white font-medium">{product.quantity} kg</span></span>
                    <div className="flex gap-2 shrink-0">
                      {renderActions(product)}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* --- FULL SCREEN MEDIA MODAL GALLERY --- */}
      {selectedProduct && selectedProduct.images.length > 0 && (
        <MediaModal
          urls={selectedProduct.images.map(img => `http://127.0.0.1:8000/storage/${img.image_path}`)}
          initialIndex={0}
          onClose={closeGallery} 
        />
      )}

    </div>
  );
};
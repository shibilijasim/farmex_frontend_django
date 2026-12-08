import { Link } from "react-router-dom";
import { useGetProductsQuery, useDeleteProductMutation } from "@/store/products/api/productApi";
import { ProductListLayout } from "@/features/products/components/ProductListLayout";
import type { Product } from "@/features/products/components/ProductListLayout";

const ManageListings = () => {
  const { data: products, isLoading } = useGetProductsQuery();
  const [deleteProduct] = useDeleteProductMutation();

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id);
    }
  };

  const manageActions = (product: Product) => (
    <>
      <Link 
        to={`/edit-product/${product.id}`}
        className="rounded-lg bg-blue-500/20 px-3 py-1.5 text-sm md:text-base font-medium text-blue-300 hover:bg-blue-500/30 transition"
      >
        Edit
      </Link>
      <button 
        onClick={() => handleDelete(product.id)}
        className="rounded-lg bg-red-500/20 px-3 py-1.5 text-sm md:text-base font-medium text-red-300 hover:bg-red-500/30 transition"
      >
        Delete
      </button>
    </>
  );

  return (
    <ProductListLayout
      badgeText="Your Store"
      title="Manage Listings"
      subtitle="Edit prices, update stock, or remove products."
      backLinkTo="/"
      backLinkText="Back to Dashboard"
      isLoading={isLoading}
      products={products}
      emptyMessage="You haven't added any products yet."
      emptyActionLink="/add-product"
      emptyActionText="Add Your First Product"
      showSeller={false}
      renderActions={manageActions}
    />
  );
};

export default ManageListings;
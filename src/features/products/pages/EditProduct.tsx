import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { FormEvent } from "react";
import { useGetProductByIdQuery, useUpdateProductMutation } from "@/store/products/api/productApi";

import { ProductFormLayout, FormInput, FormTextarea } from "@/features/products/components/ProductFormLayout";
import { MediaManager, type ExistingMedia } from "@/features/products/components/MediaManager";
import { LocationInput } from "../../../components/LocationInput";
import { CATEGORY_OPTIONS } from "@/data/category";

const EditProduct = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data: product, isLoading: isFetching } = useGetProductByIdQuery(Number(id));
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();

  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({ product_name: "", quantity: "", category: "", price: "", description: "", location: "", latitude: "", longitude: "" });
  
  // --- MEDIA STATE ---
  const [existingMedia, setExistingMedia] = useState<ExistingMedia[]>([]);
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [mediaIdsToDelete, setMediaIdsToDelete] = useState<number[]>([]);

  useEffect(() => {
    if (product) {
      setFormData({
        product_name: product.product_name,
        quantity: product.quantity,
        category: product.category || "", 
        price: product.price,
        description: product.description,
        location: product.location || "",
        latitude: product.latitude || "",
        longitude: product.longitude || "",
      });
      setExistingMedia(product.images || []);
    }
  }, [product]);

  // UPDATED: Added HTMLSelectElement to the typescript definition
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDeleteExisting = (mediaId: number) => {
    setMediaIdsToDelete((prev) => [...prev, mediaId]);
    setExistingMedia((prev) => prev.filter((m) => m.id !== mediaId));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const data = new FormData();

    data.append("_method", "PUT"); 

    data.append("product_name", formData.product_name);
    data.append("quantity", formData.quantity);
    data.append("price", formData.price);
    data.append("category", formData.category);
    data.append("description", formData.description);
    data.append("location", formData.location || "");
    
    if (formData.latitude) data.append("latitude", formData.latitude);
    if (formData.longitude) data.append("longitude", formData.longitude);
    
    newFiles.forEach((file) => {
      data.append("media[]", file); 
    });

    mediaIdsToDelete.forEach((mediaId) => {
      data.append("deleted_media_ids[]", mediaId.toString());
    });

    try {
      await updateProduct({ id: Number(id), formData: data }).unwrap();
      navigate("/manage-listings");
    } catch (error: any) {
      setErrorMessage("Failed to update product. Please try again.");
    }
  };

  if (isFetching) return <div className="p-10 text-center text-slate-400">Loading product details...</div>;

  return (
    <ProductFormLayout
      title="Edit Product"
      subtitle="Update your product details, media, or pricing."
      backLinkTo="/manage-listings"
      backLinkText="Cancel Editing"
      onSubmit={handleSubmit}
      isLoading={isUpdating}
      submitText="Update Product"
      loadingText="Updating..."
      errorMessage={errorMessage}
    >
      
      {/* Grouped Product Name and Category together nicely */}
      <div className="grid gap-6 md:grid-cols-2">
        <FormInput 
          required 
          label="Product Name" 
          name="product_name" 
          value={formData.product_name} 
          onChange={handleChange} 
        />
        
        <FormInput 
          required 
          label="Category" 
          name="category" 
          type="select"
          options={CATEGORY_OPTIONS}
          value={formData.category} 
          onChange={handleChange} 
          placeholder="Select a category"
        />
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
        <FormInput required label="Quantity (Kg)" name="quantity" type="number" step="0.01" value={formData.quantity} onChange={handleChange} />
        <FormInput required label="Price (₹/kg)" name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} />
      </div>

      <LocationInput
  value={formData.location} 
  onChange={(newLocation, lat, lng) => 
    setFormData(prev => ({ 
      ...prev, 
      location: newLocation,
      latitude: lat,
      longitude: lng 
    }))
  } 
/>

      <FormTextarea label="Description" name="description" value={formData.description} onChange={handleChange} />

      <MediaManager 
        existingMedia={existingMedia}
        onNewFilesChange={setNewFiles}
        onDeleteExisting={handleDeleteExisting}
      />

    </ProductFormLayout>
  );
};

export default EditProduct;
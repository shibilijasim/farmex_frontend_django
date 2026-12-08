import { useState } from "react";
import type { FormEvent } from "react";
import { useCreateProductMutation } from "@/store/products/api/productApi";
import { useNavigate } from "react-router-dom";
import { ProductFormLayout, FormInput, FormTextarea } from "../components/ProductFormLayout";
import { MediaManager } from "../components/MediaManager";
import { LocationInput } from "../../../components/LocationInput";
import { CATEGORY_OPTIONS } from "@/data/category";

const AddProduct = () => {
  const navigate = useNavigate();
  const [createProduct, { isLoading }] = useCreateProductMutation();
  
  const [formData, setFormData] = useState({ product_name: "", quantity: "", category: "", price: "", description: "", location: "", latitude: "", longitude: "" });
  
  // --- MEDIA STATE ---
  const [newFiles, setNewFiles] = useState<File[]>([]);
  
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Added HTMLSelectElement to the event type
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const data = new FormData();
      data.append("product_name", formData.product_name);
      data.append("category", formData.category || ""); 
      data.append("quantity", formData.quantity);
      data.append("price", formData.price);
      data.append("description", formData.description);
      data.append("location", formData.location || "");
      data.append("latitude", formData.latitude);
      data.append("longitude", formData.longitude);

      // Append all selected files (images AND videos) as "media[]"
      newFiles.forEach((file) => {
        data.append("media[]", file);
      });

      await createProduct(data).unwrap();
      navigate("/");
    } catch (error: any) {
      setErrorMessage(error?.data?.message || "Failed to add product.");
    }
  };

  return (
    <ProductFormLayout
      title="Add Product"
      subtitle="Add vegetables, fruits, grains, or spices to your marketplace."
      backLinkTo="/"
      backLinkText="Back to Dashboard"
      onSubmit={handleSubmit}
      isLoading={isLoading}
      submitText="Add Product"
      loadingText="Adding Product..."
      errorMessage={errorMessage}
      successMessage={successMessage}
    >
      
      {/* Wrapped Name and Category in a grid row for a clean layout */}
      <div className="grid gap-6 md:grid-cols-2">
        <FormInput 
          required 
          label="Product Name" 
          name="product_name" 
          value={formData.product_name} 
          onChange={handleChange} 
          placeholder="eg: Rice, Wheat, Pepper" 
        />
        <FormInput 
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
        <FormInput required label="Quantity (Kg)" name="quantity" type="number" step="0.01" value={formData.quantity} onChange={handleChange} placeholder="eg: 25" />
        <FormInput required label="Price (₹/kg)" name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} placeholder="eg: 1200" />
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

      <FormTextarea label="Description" name="description" value={formData.description} onChange={handleChange} placeholder="Write product details..." />

      <MediaManager 
        existingMedia={[]} // Empty because this is a brand new product
        onNewFilesChange={setNewFiles} // Updates our newFiles state
        onDeleteExisting={() => {}} // Empty function, nothing to delete yet
      />

    </ProductFormLayout>
  );
};

export default AddProduct;
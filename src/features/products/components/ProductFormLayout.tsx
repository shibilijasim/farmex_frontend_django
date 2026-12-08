import { CustomDropdown } from "@/components/CustomDropdown";
import { PageHeader } from "@/components/PageHeader";
import type { ReactNode, FormEvent } from "react";

interface ProductFormLayoutProps {
  title: string;
  subtitle?: string;
  backLinkTo: string;
  backLinkText: string;
  onSubmit: (e: FormEvent) => void;
  isLoading: boolean;
  submitText: string;
  loadingText: string;
  errorMessage?: string;
  successMessage?: string;
  children: ReactNode;
}

export const ProductFormLayout = ({
  title,
  subtitle,
  backLinkTo,
  backLinkText,
  onSubmit,
  isLoading,
  submitText,
  loadingText,
  errorMessage,
  successMessage,
  children,
}: ProductFormLayoutProps) => {
  return (
    <div className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <PageHeader 
          title={title}
          subtitle={subtitle}
          backLinkTo={backLinkTo}
          backLinkText={backLinkText}
        />

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
          <form onSubmit={onSubmit} className="space-y-6">
            
            {children} 

            {errorMessage && (
              <div className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm md:text-base text-red-300">
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm md:text-base text-emerald-300">
                {successMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-2xl bg-emerald-500 px-4 py-4 text-base md:text-lg font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? loadingText : submitText}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// --- FormInputProps ---
interface FormInputProps {
  label: string;
  name: string;
  type?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  placeholder?: string;
  step?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
}

// --- FormInput ---
export const FormInput = ({ 
  label, 
  name, 
  type = "text", 
  value, 
  onChange, 
  placeholder, 
  step, 
  required = false,
  options = []
}: FormInputProps) => {
  
  const baseInputStyles = "w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-base md:text-lg outline-none placeholder:text-slate-400 focus:border-emerald-400 transition";

  return (
    <div>
      <label className="mb-2 block text-sm md:text-base text-slate-200">{label}</label>
      
      {type === "select" ? (
        <CustomDropdown
          value={value}
          // Wrap the output back into a fake event so your parent forms still work!
          onChange={(val) => onChange({ target: { name, value: val } } as any)} 
          options={options}
          placeholder={placeholder || `Select ${label}`}
          required={required}
          triggerClassName={baseInputStyles} // Use the form's big input styling
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value ?? ""} 
          onChange={onChange}
          placeholder={placeholder}
          step={step}
          required={required}
          className={`${baseInputStyles} text-white`}
        />
      )}
    </div>
  );
};

export const FormTextarea = ({ label, name, value, onChange, placeholder, required = false }: FormInputProps) => (
  <div>
    <label className="mb-2 block text-sm md:text-base text-slate-200">{label}</label>
    <textarea
      name={name}
      value={value ?? ""} 
      onChange={onChange}
      placeholder={placeholder}
      rows={4}
      required={required}
      className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-base md:text-lg text-white outline-none placeholder:text-slate-400 focus:border-emerald-400 transition"
    />
  </div>
);
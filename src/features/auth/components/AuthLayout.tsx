import type { ReactNode, FormEvent } from "react";
import { Link } from "react-router-dom";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  onSubmit: (e: FormEvent) => void;
  isLoading: boolean;
  submitText: string;
  loadingText: string;
  errorMessage?: string;
  bottomText: string;
  bottomLinkText: string;
  bottomLinkTo: string;
  children: ReactNode;
}

export const AuthLayout = ({
  title,
  subtitle,
  onSubmit,
  isLoading,
  submitText,
  loadingText,
  errorMessage,
  bottomText,
  bottomLinkText,
  bottomLinkTo,
  children,
}: AuthLayoutProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-2xl">
        
        {/* Farmex Badge */}
        <div className="mb-6 inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-300">
          Farmex
        </div>

        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="mt-2 text-sm text-slate-300">{subtitle}</p>

        <form onSubmit={onSubmit} className="mt-8 space-y-5">
          
          {/* input fields injected here */}
          {children}

          {errorMessage && (
            <div className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? loadingText : submitText}
          </button>

          <p className="text-center text-sm text-slate-300">
            {bottomText}{" "}
            <Link to={bottomLinkTo} className="font-semibold text-emerald-400 hover:text-emerald-300">
              {bottomLinkText}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

interface AuthInputProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}

export const AuthInput = ({ label, name, type = "text", value, onChange, placeholder }: AuthInputProps) => (
  <div>
    <label className="mb-2 block text-sm text-slate-200">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-emerald-400"
    />
  </div>
);
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppSelector } from "@/hooks";
import { useChangePasswordMutation } from "@/store/auth/api/authApi";

const ProfileInfoRow = ({ label, value, valueClass = "" }: { label: string, value?: string, valueClass?: string }) => (
  <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
    <p className="text-sm md:text-base text-slate-400">{label}</p>
    <h4 className={`mt-2 text-xl md:text-2xl font-semibold ${valueClass}`}>{value || "Not set"}</h4>
  </div>
);

const PasswordInput = ({ label, name, value, onChange }: { label: string, name: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
  <div>
    <label className="text-sm md:text-base text-slate-300 mb-2 block">{label}</label>
    <input 
      required 
      minLength={name === "current_password" ? undefined : 6} 
      type="password" 
      name={name} 
      value={value} 
      onChange={onChange} 
      className="w-full rounded-xl bg-slate-900/50 border border-white/10 px-4 py-3 outline-none focus:border-emerald-500 transition" 
    />
  </div>
);

// --- MAIN PROFILE COMPONENT ---
const Profile = () => {
  const user = useAppSelector((state) => state.auth.user);
  const [changePassword, { isLoading }] = useChangePasswordMutation();
  
  const [passwords, setPasswords] = useState({
    current_password: "",
    new_password: "",
    new_password_confirmation: "",
  });
  
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (passwords.new_password !== passwords.new_password_confirmation) {
      setMessage({ text: "New passwords do not match.", type: "error" });
      return;
    }

    try {
      await changePassword(passwords).unwrap();
      setMessage({ text: "Password changed successfully!", type: "success" });
      setPasswords({ current_password: "", new_password: "", new_password_confirmation: "" });
    } catch (err: any) {
      setMessage({ text: err.data?.message || "Failed to change password.", type: "error" });
    }
  };

  return (
    <div className="min-h-screen px-4 py-10 sm:px-6">

      <div className="mb-8 pl-2 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <p className="text-sm md:text-base uppercase tracking-[0.25em] text-emerald-300">Settings</p>
          <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide text-white">My Profile</h2>
          <p className="text-sm md:text-base text-slate-400 mt-2">Manage your account details and security settings.</p>
        </div>

        <Link 
          to="/" 
          className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm md:text-base font-medium text-slate-300 hover:bg-white/10 hover:text-white transition w-fit"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 sm:w-4 sm:h-4 text-emerald-400 transition-transform group-hover:-translate-x-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
          </svg>
          Back to Dashboard
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        
        {/* User Details Card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl h-fit">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl md:text-2xl font-semibold">Account Information</h3>
            <Link 
              to="/edit-profile" 
              className="rounded-lg bg-emerald-500/20 px-4 py-2 text-sm md:text-base font-medium text-emerald-300 hover:bg-emerald-500/30 transition"
            >
              Edit
            </Link>
          </div>
          
          <div className="space-y-4">
            <ProfileInfoRow label="Username" value={user?.username} />
            <ProfileInfoRow label="Full Name" value={`${user?.first_name} ${user?.last_name}`} />
            <ProfileInfoRow label="Status" value="Active" valueClass="text-emerald-400" />
          </div>
        </div>

        {/* Change Password Card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl h-fit">
          <h3 className="text-xl md:text-2xl font-semibold mb-6">Change Password</h3>
          
          {message && (
            <div className={`mb-6 rounded-2xl border p-4 text-sm md:text-base font-medium backdrop-blur-md ${
              message.type === "success" 
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" 
                : "border-red-500/30 bg-red-500/10 text-red-300"
            }`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <PasswordInput label="Current Password" name="current_password" value={passwords.current_password} onChange={handleChange} />
            <PasswordInput label="New Password" name="new_password" value={passwords.new_password} onChange={handleChange} />
            <PasswordInput label="Confirm New Password" name="new_password_confirmation" value={passwords.new_password_confirmation} onChange={handleChange} />

            <button 
              type="submit" 
              disabled={isLoading} 
              className="mt-2 rounded-xl bg-emerald-500 px-5 py-4 text-base md:text-lg font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
            >
              {isLoading ? "Updating..." : "Update Password"}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Profile;
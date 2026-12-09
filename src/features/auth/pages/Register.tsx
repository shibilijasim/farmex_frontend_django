import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useRegisterMutation } from "@/store/auth/api/authApi";
import { useAppDispatch } from "@/hooks";
import { setCredentials } from "@/store/auth/slice/authSlice";
import { AuthLayout, AuthInput } from "@/features/auth/components/AuthLayout";

const Register = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [registerUser, { isLoading }] = useRegisterMutation();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      const res = await registerUser(formData).unwrap();
      dispatch(setCredentials({ user: res.user, token: res.token }));
      navigate("/");
    } catch (error: any) {
      setErrorMessage(error?.data?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <AuthLayout
      title="Create account"
      subtitle="Start listing your farm products in a premium marketplace."
      onSubmit={handleSubmit}
      isLoading={isLoading}
      submitText="Create account"
      loadingText="Creating account..."
      errorMessage={errorMessage}
      bottomText="Already have an account?"
      bottomLinkText="Sign in"
      bottomLinkTo="/login"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AuthInput label="First name" name="first_name" value={formData.first_name} onChange={handleChange} />
        <AuthInput label="Last name" name="last_name" value={formData.last_name} onChange={handleChange} />
      </div>
      <AuthInput label="Username" name="username" value={formData.username} onChange={handleChange} placeholder="Choose a username" />
      <AuthInput label="Email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" />
      <AuthInput label="Password" name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Enter password" />
      <AuthInput label="Confirm password" name="password_confirmation" type="password" value={formData.password_confirmation} onChange={handleChange} placeholder="Confirm password" />
    </AuthLayout>
  );
};

export default Register;
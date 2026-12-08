import { useState } from "react";
import type {FormEvent} from "react";
import { useNavigate } from "react-router-dom";
import { useLoginMutation } from "@/store/auth/api/authApi";
import { useAppDispatch } from "@/hooks";
import { setCredentials } from "@/store/auth/slice/authSlice";
import { AuthLayout, AuthInput } from "@/features/auth/components/AuthLayout";

const Login = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [loginUser, { isLoading }] = useLoginMutation();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      const res = await loginUser(formData).unwrap();
      dispatch(setCredentials({ user: res.user, token: res.token }));
      navigate("/");
    } catch (error: any) {
      setErrorMessage(error?.data?.message || "Login failed.");
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to manage your farm products."
      onSubmit={handleSubmit}
      isLoading={isLoading}
      submitText="Sign in"
      loadingText="Signing in..."
      errorMessage={errorMessage}
      bottomText="Don’t have an account?"
      bottomLinkText="Register"
      bottomLinkTo="/register"
    >
      <AuthInput label="Username" name="username" value={formData.username} onChange={handleChange} placeholder="Enter username" />
      <AuthInput label="Password" name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Enter password" />
    </AuthLayout>
  );
};

export default Login;
import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useForgotPasswordMutation, useResetPasswordMutation } from "@/store/auth/api/authApi";
import { AuthLayout, AuthInput } from "@/features/auth/components/AuthLayout";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);

  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [requestOtp, { isLoading: isRequesting }] = useForgotPasswordMutation();
  const [resetPassword, { isLoading: isResetting }] = useResetPasswordMutation();

  const handleRequestOtp = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const res = await requestOtp({ identifier }).unwrap();
      setSuccessMessage(res.message);
      setStep(2);
    } catch (error: any) {
      setErrorMessage(error?.data?.message || "Failed to send OTP.");
    }
  };

  const handleResetPassword = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await resetPassword({
        identifier,
        otp,
        new_password: newPassword,
        new_password_confirmation: confirmPassword,
      }).unwrap();
      navigate("/login");
    } catch (error: any) {
      setErrorMessage(error?.data?.message || "Failed to reset password.");
    }
  };

  return (
    <AuthLayout
      title={step === 1 ? "Forgot password" : "Reset password"}
      subtitle={
        step === 1
          ? "Enter your username or email to receive a 6-digit OTP."
          : "Enter the 6-digit OTP sent to your email and choose a new password."
      }
      onSubmit={step === 1 ? handleRequestOtp : handleResetPassword}
      isLoading={step === 1 ? isRequesting : isResetting}
      submitText={step === 1 ? "Send OTP" : "Reset Password"}
      loadingText={step === 1 ? "Sending OTP..." : "Resetting..."}
      errorMessage={errorMessage}
      bottomText="Remembered your password?"
      bottomLinkText="Sign in"
      bottomLinkTo="/login"
    >
      {successMessage && (
        <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
          {successMessage}
        </div>
      )}

      {step === 1 ? (
        <AuthInput
          label="Username or Email"
          name="identifier"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="Enter username or email"
        />
      ) : (
        <>
          <AuthInput
            label="6-Digit OTP"
            name="otp"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter 6-digit code"
          />
          <AuthInput
            label="New Password"
            name="new_password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
          />
          <AuthInput
            label="Confirm New Password"
            name="new_password_confirmation"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
          />
        </>
      )}
    </AuthLayout>
  );
};

export default ForgotPassword;
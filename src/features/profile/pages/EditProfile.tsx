import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "@/hooks";
import { useUpdateProfileMutation } from "@/store/auth/api/authApi";
import { updateCurrentUser } from "@/store/auth/slice/authSlice";
import { ProfileFormLayout, ProfileFormInput } from "@/features/profile/components/ProfileFormLayout";

const EditProfile = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    username: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (user) {
      setFormData({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        username: user.username || "",
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      const res = await updateProfile(formData).unwrap();
      dispatch(updateCurrentUser(res.user));
      navigate("/profile");
    } catch (error: any) {
      if (error?.data?.errors?.username) {
        setErrorMessage(error.data.errors.username[0]);
      } else {
        setErrorMessage(error?.data?.message || "Failed to update profile.");
      }
    }
  };

  return (
    <ProfileFormLayout
      title="Edit Profile"
      subtitle="Update your personal information and username."
      backLinkTo="/profile"
      backLinkText="Cancel"
      onSubmit={handleSubmit}
      isLoading={isLoading}
      submitText="Save Changes"
      loadingText="Saving..."
      errorMessage={errorMessage}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <ProfileFormInput required label="First Name" name="first_name" value={formData.first_name} onChange={handleChange} />
        <ProfileFormInput required label="Last Name" name="last_name" value={formData.last_name} onChange={handleChange} />
      </div>

      <ProfileFormInput required label="Username" name="username" value={formData.username} onChange={handleChange} />

    </ProfileFormLayout>
  );
};

export default EditProfile;
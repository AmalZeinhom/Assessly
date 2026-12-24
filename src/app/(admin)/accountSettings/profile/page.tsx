import getUserProfile from "@/features/users/api/getUSerProfile";
import ProfileForm from "@/features/users/forms/profile.form";

export default async function AdminProfilePage() {
  const response = await getUserProfile();

  return <ProfileForm user={response.payload.user} />;
}

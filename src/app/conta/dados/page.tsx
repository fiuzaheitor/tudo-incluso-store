import { ProfileForm } from "@/components/account/ProfileForm/ProfileForm";
import { RequireAuth } from "@/components/auth/RequireAuth/RequireAuth";

export default function ProfilePage() {
  return (
    <RequireAuth>
      <ProfileForm />
    </RequireAuth>
  );
}

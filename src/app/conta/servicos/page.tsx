import { ServiceList } from "@/components/account/ServiceList/ServiceList";
import { RequireAuth } from "@/components/auth/RequireAuth/RequireAuth";

export default function MyServicesPage() {
  return (
    <RequireAuth>
      <ServiceList />
    </RequireAuth>
  );
}

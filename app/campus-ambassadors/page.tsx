import type { Metadata } from "next";
import CampusAmbassadorForm from "@/app/components/CampusAmbassadorForm";
import { isAmbassadorOnly } from "@/app/lib/launch-mode";
import { registrationApiUrl } from "@/app/lib/registration-api";

export const metadata: Metadata = {
  title: "Call for campus ambassadors",
  description:
    "Represent Exodia 4.0 at your college. Apply to join our campus ambassador community.",
  alternates: { canonical: "/campus-ambassadors" },
};

export default async function CampusAmbassadorsPage() {
  return (
    <CampusAmbassadorForm
      apiUrl={registrationApiUrl}
      showSiteLink={!(await isAmbassadorOnly())}
    />
  );
}

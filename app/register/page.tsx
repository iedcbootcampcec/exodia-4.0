import type { Metadata } from "next";
import RegistrationForm from "@/app/components/RegistrationForm";
import { registrationApiUrl } from "@/app/lib/registration-api";

export const metadata: Metadata = {
  title: "Student registration",
  description:
    "Choose your learning stack and register for Exodia 4.0. The standard ticket is ₹749 per student. The main event is on 6 and 7 February 2027 at College of Engineering Chengannur.",
  alternates: { canonical: "/register" },
  robots: { index: false, follow: true },
};

export default function RegisterPage() {
  return <RegistrationForm apiUrl={registrationApiUrl} />;
}

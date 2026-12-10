export const ambassadorYears = ["1st", "2nd", "3rd", "4th"] as const;
export const ambassadorWhatsAppUrl =
  "https://chat.whatsapp.com/Iw9yuLWwwbOKG6DiByBxe0?s=cl&p=i&iam=2";
export type AmbassadorApplication = {
  name: string;
  email: string;
  phone: string;
  college: string;
  year: string;
  motivation: string;
  consent: boolean;
};
export type AmbassadorErrors = Partial<
  Record<keyof AmbassadorApplication, string>
>;

export function normalizeApplication(
  input: AmbassadorApplication,
): AmbassadorApplication {
  const compact = input.phone.replace(/[\s().-]/g, "");
  return {
    ...input,
    name: input.name.trim().replace(/\s+/g, " "),
    college: input.college.trim().replace(/\s+/g, " "),
    email: input.email.trim().toLowerCase(),
    phone: /^[6-9]\d{9}$/.test(compact)
      ? `+91${compact}`
      : /^91[6-9]\d{9}$/.test(compact)
        ? `+${compact}`
        : compact,
    motivation: input.motivation.trim(),
  };
}

export function validateApplication(
  input: AmbassadorApplication,
): AmbassadorErrors {
  const errors: AmbassadorErrors = {};
  if (input.name.length < 2 || input.name.length > 100)
    errors.name = "Enter your full name (2–100 characters).";
  if (
    input.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)
  )
    errors.email = "Enter a valid email address.";
  if (!/^\+91[6-9]\d{9}$/.test(input.phone))
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  if (input.college.length < 2 || input.college.length > 160)
    errors.college = "Enter your college (2–160 characters).";
  if (!ambassadorYears.some((year) => year === input.year))
    errors.year = "Select your year of study.";
  if (input.motivation.length < 20 || input.motivation.length > 1500)
    errors.motivation = "Tell us why you’d like to join (20–1,500 characters).";
  if (input.consent !== true)
    errors.consent =
      "Allow the Exodia team to contact you about your application.";
  return errors;
}

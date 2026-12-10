"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import CollegeAutocomplete from "@/app/components/CollegeAutocomplete";
import {
  ambassadorYears,
  normalizeApplication,
  validateApplication,
  type AmbassadorApplication,
  type AmbassadorErrors,
} from "@/app/lib/campus-ambassadors";
import styles from "./CampusAmbassadorForm.module.css";

const initial: AmbassadorApplication = {
  name: "",
  email: "",
  phone: "",
  college: "",
  year: "",
  motivation: "",
  consent: false,
};

export default function CampusAmbassadorForm({
  apiUrl,
  showSiteLink,
}: {
  apiUrl: string;
  showSiteLink: boolean;
}) {
  const [application, setApplication] = useState(initial);
  const [errors, setErrors] = useState<AmbassadorErrors>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const pending = useRef(false);
  const feedback = useRef<HTMLDivElement>(null);
  function update<K extends keyof AmbassadorApplication>(
    field: K,
    value: AmbassadorApplication[K],
  ) {
    setApplication((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }
  function focusFeedback() {
    requestAnimationFrame(() => feedback.current?.focus());
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const input = normalizeApplication(application);
    const nextErrors = validateApplication(input);
    setApplication(input);
    setErrors(nextErrors);
    setError("");
    if (Object.keys(nextErrors).length) {
      focusFeedback();
      return;
    }
    pending.current = true;
    setBusy(true);
    try {
      const response = await fetch(`${apiUrl}/api/campus-ambassadors`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
        signal: AbortSignal.timeout(20_000),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "We couldn’t save your application. Please try again.",
        );
      if (result.received !== true)
        throw new Error(
          "We couldn’t confirm your application. Please try again.",
        );
      setSent(true);
      setApplication(initial);
      focusFeedback();
    } catch (cause) {
      setError(
        cause instanceof Error &&
          cause.name !== "TimeoutError" &&
          cause.name !== "TypeError"
          ? cause.message
          : "We couldn’t reach Exodia. Check your connection and try again. Your details are still here.",
      );
      focusFeedback();
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  function fieldError(field: keyof AmbassadorApplication) {
    return errors[field] ? (
      <span className={styles.fieldError} id={`${field}-error`}>
        {errors[field]}
      </span>
    ) : null;
  }
  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#main">
        Skip to application
      </a>
      {/* <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Exodia 4.0 home">
          <Image
            src="/brand/exodia-mark.svg"
            alt=""
            width={32}
            height={32}
            unoptimized
          />
          <span>
            exodia <small>4.0</small>
          </span>
        </Link>
      </header> */}
      <main id="main" className={styles.main}>
        <div className={styles.intro}>
          <h1>
            Bring the magic.
            <br />
            <span>Be your campus’s voice.</span>
          </h1>
          <p className={styles.introp}>
            Some stories begin with a little curiosity. Yours could bring an
            entire campus along. Represent Exodia 4.0 at your college.
          </p>
        </div>
        <section
          className={styles.panel}
          aria-label="Campus ambassador application"
          aria-busy={busy}
        >
          {sent ? (
            <div
              className={styles.success}
              ref={feedback}
              tabIndex={-1}
              role="status"
            >
              <span className={styles.seal} aria-hidden="true">
                ✦
              </span>
              <p className={styles.eyebrow}>YOUR NEXT CHAPTER STARTS HERE</p>
              <h2>Your application is in.</h2>
              <p>
                Thank you for raising your hand. The Exodia team will review
                your application and contact you using the details you shared.
              </p>
              <p>Check your email for your ambassador code.</p>
              <div className={styles.successActions}>
                <a
                  className={styles.primary}
                  href="https://chat.whatsapp.com/Iw9yuLWwwbOKG6DiByBxe0?s=cl&p=i&iam=2"
                  target="_blank"
                  rel="noreferrer"
                >
                  Join WhatsApp group
                </a>
                {showSiteLink && (
                  <Link className={styles.back} href="/">
                    Explore Exodia ↗
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={(event) => void submit(event)} noValidate>
              <div className={styles.formHeading}>
                <span>THE AMBASSADOR APPLICATION</span>
                <h2>Make your introduction.</h2>
                <p>Tell us a little about yourself. All fields are required.</p>
              </div>
              {(error || Object.values(errors).some(Boolean)) && (
                <div
                  className={styles.error}
                  role="alert"
                  ref={feedback}
                  tabIndex={-1}
                >
                  {error || "A few details need your attention."}
                  {Object.values(errors).some(Boolean) && (
                    <ul>
                      {Object.entries(errors)
                        .filter(([, message]) => message)
                        .map(([field, message]) => (
                          <li key={field}>
                            <a href={`#${field}`}>{message}</a>
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              )}
              <fieldset className={styles.fields} disabled={busy}>
                <legend className={styles.srOnly}>
                  Your application details
                </legend>
                {(
                  [
                    [
                      "name",
                      "Full name",
                      "text",
                      "name",
                      "Your full name",
                      100,
                    ],
                    [
                      "email",
                      "Email address",
                      "email",
                      "email",
                      "you@example.com",
                      254,
                    ],
                    [
                      "phone",
                      "Mobile / WhatsApp number",
                      "tel",
                      "tel",
                      "Mobile Number",
                      24,
                    ],
                  ] as const
                ).map(
                  ([
                    field,
                    label,
                    type,
                    autoComplete,
                    placeholder,
                    maxLength,
                  ]) => (
                    <label className={styles.field} key={field} htmlFor={field}>
                      <span>{label}</span>
                      <input
                        id={field}
                        name={field}
                        type={type}
                        autoComplete={autoComplete}
                        placeholder={placeholder}
                        maxLength={maxLength}
                        required
                        value={application[field]}
                        onChange={(event) => update(field, event.target.value)}
                        aria-invalid={!!errors[field]}
                        aria-describedby={
                          errors[field] ? `${field}-error` : undefined
                        }
                      />
                      {fieldError(field)}
                    </label>
                  ),
                )}
                <label className={styles.field} htmlFor="year">
                  <span>Year of study</span>
                  <select
                    id="year"
                    name="year"
                    required
                    value={application.year}
                    onChange={(event) => update("year", event.target.value)}
                    aria-invalid={!!errors.year}
                    aria-describedby={errors.year ? "year-error" : undefined}
                  >
                    <option value="">Choose your year</option>
                    {ambassadorYears.map((year) => (
                      <option value={year} key={year}>
                        {`${year} Year`}
                      </option>
                    ))}
                  </select>
                  {fieldError("year")}
                </label>
                <div className={styles.fullWidth}>
                  <CollegeAutocomplete
                    value={application.college}
                    onChange={(value) => update("college", value)}
                    error={errors.college}
                  />
                </div>
                <label
                  className={`${styles.field} ${styles.fullWidth}`}
                  htmlFor="motivation"
                >
                  <span>Why would you like to be a campus ambassador?</span>
                  <textarea
                    id="motivation"
                    name="motivation"
                    rows={5}
                    minLength={20}
                    maxLength={1500}
                    required
                    placeholder="Tell us what excites you about Exodia and how you’d bring your campus together."
                    value={application.motivation}
                    onChange={(event) =>
                      update("motivation", event.target.value)
                    }
                    aria-invalid={!!errors.motivation}
                    aria-describedby={`motivation-hint${errors.motivation ? " motivation-error" : ""}`}
                  />
                  <small id="motivation-hint">
                    20–1,500 characters · {application.motivation.length}/1,500
                  </small>
                  {fieldError("motivation")}
                </label>
                <div className={styles.fullWidth}>
                  <label className={styles.consent} htmlFor="consent">
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      required
                      checked={application.consent}
                      onChange={(event) =>
                        update("consent", event.target.checked)
                      }
                      aria-invalid={!!errors.consent}
                      aria-describedby={
                        errors.consent ? "consent-error" : undefined
                      }
                    />
                    <span>
                      I agree to the Exodia team using these details to review
                      my application and contact me about the campus ambassador
                      program.
                    </span>
                  </label>
                  {fieldError("consent")}
                </div>
              </fieldset>
              <div className={styles.actions}>
                <p>One application per email address.</p>
                <button
                  className={styles.primary}
                  disabled={busy}
                  type="submit"
                >
                  {busy ? "Sending application…" : "Send application ↗"}
                </button>
              </div>
            </form>
          )}
        </section>
        <p className={styles.footnote}>
          A little curiosity. A little courage. A whole new chapter.
        </p>
      </main>
    </div>
  );
}

import { useState, type FormEvent, type ReactNode } from "react";
import { SectionKicker } from "../components/FrameMarks";
import { projectTypes, site } from "../content/site";

type Fields = {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  location: string;
  description: string;
};

const empty: Fields = {
  name: "",
  phone: "",
  email: "",
  projectType: "",
  location: "",
  description: "",
};

export function Contact() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "ok" | "blocked" | "error">("idle");
  const [message, setMessage] = useState("");

  const set = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next = validate(fields);
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("idle");
      return;
    }

    const endpoint = site.contact.formEndpoint.trim();
    if (!endpoint) {
      setStatus("blocked");
      setMessage(
        "This form is ready, but it is not connected to a backend yet. Set contact.formEndpoint in src/content/site.ts, or use the phone, email or WhatsApp fields once they are filled in.",
      );
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("ok");
      setMessage("Enquiry sent. We will respond using the details you provided.");
      setFields(empty);
    } catch {
      setStatus("error");
      setMessage("The enquiry could not be sent. Please try again or use the contact details.");
    }
  }

  const phoneHref = site.contact.phone ? `tel:${site.contact.phone}` : undefined;
  const mailHref = site.contact.email ? `mailto:${site.contact.email}` : undefined;
  const waHref = site.contact.whatsapp
    ? `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`
    : undefined;

  return (
    <section id="contact" className="bg-char text-bone">
      <div className="grid lg:grid-cols-12">
        <div className="drawing-grid-dark px-5 py-20 md:px-10 md:py-28 lg:col-span-5">
          <SectionKicker index="07" label="Enquire" />
          <h2 className="mt-6 font-display text-5xl leading-[0.95] md:text-6xl">
            Tell us about the space.
          </h2>
          <p className="mt-6 max-w-sm text-bone/70">
            Schools, clinics, restaurants, homes and commercial floors — start with a brief. Reach {site.contact.personName} directly, or send a project enquiry.
          </p>

          <dl className="mt-12 space-y-6 font-mono text-[12px] uppercase tracking-[0.18em]">
            <div>
              <dt className="text-bone/40">Studio</dt>
              <dd className="mt-1 text-base tracking-normal normal-case">{site.brand.name}</dd>
            </div>
            <div>
              <dt className="text-bone/40">Contact</dt>
              <dd className="mt-1 text-base tracking-normal normal-case">{site.contact.personName}</dd>
            </div>
            <div>
              <dt className="text-bone/40">Location</dt>
              <dd className="mt-1">{site.contact.addressLine}</dd>
            </div>
            <div>
              <dt className="text-bone/40">Phone</dt>
              <dd className="mt-1 normal-case tracking-normal">
                {phoneHref ? (
                  <a href={phoneHref} className="hover:text-terracotta">
                    {site.contact.phoneLabel}
                  </a>
                ) : (
                  site.contact.phoneLabel
                )}
              </dd>
            </div>
            <div>
              <dt className="text-bone/40">Email</dt>
              <dd className="mt-1 normal-case tracking-normal">
                {mailHref ? (
                  <a href={mailHref} className="hover:text-terracotta">
                    {site.contact.emailLabel}
                  </a>
                ) : (
                  site.contact.emailLabel
                )}
              </dd>
            </div>
          </dl>

          {waHref ? (
            <a
              href={waHref}
              className="mt-10 inline-flex border border-terracotta px-5 py-3 font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta hover:bg-terracotta hover:text-bone"
            >
              {site.contact.whatsappLabel}
            </a>
          ) : (
            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/40">
              WhatsApp CTA appears when contact.whatsapp is set
            </p>
          )}
        </div>

        <div className="border-t border-bone/10 px-5 py-20 md:px-10 md:py-28 lg:col-span-7 lg:border-l lg:border-t-0">
          <form onSubmit={onSubmit} noValidate className="grid gap-6">
            <Field label="Name" error={errors.name}>
              <input
                value={fields.name}
                onChange={(e) => set("name")(e.target.value)}
                autoComplete="name"
                className={inputClass}
              />
            </Field>
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Phone" error={errors.phone}>
                <input
                  value={fields.phone}
                  onChange={(e) => set("phone")(e.target.value)}
                  autoComplete="tel"
                  inputMode="tel"
                  className={inputClass}
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  value={fields.email}
                  onChange={(e) => set("email")(e.target.value)}
                  autoComplete="email"
                  className={inputClass}
                />
              </Field>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Project type" error={errors.projectType}>
                <select
                  value={fields.projectType}
                  onChange={(e) => set("projectType")(e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select</option>
                  {projectTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Location" error={errors.location}>
                <input
                  value={fields.location}
                  onChange={(e) => set("location")(e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
            <Field label="Brief project description" error={errors.description}>
              <textarea
                value={fields.description}
                onChange={(e) => set("description")(e.target.value)}
                rows={5}
                className={`${inputClass} resize-y`}
              />
            </Field>
            <button
              type="submit"
              className="justify-self-start border border-bone px-8 py-4 font-mono text-[11px] uppercase tracking-[0.28em] transition hover:border-terracotta hover:bg-terracotta"
            >
              Submit enquiry
            </button>
            {status !== "idle" ? (
              <p
                role="status"
                className={`text-sm leading-relaxed ${status === "ok" ? "text-bone" : "text-terracotta"}`}
              >
                {message}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full border-0 border-b border-bone/25 bg-transparent py-3 font-sans text-base text-bone outline-none transition focus:border-terracotta";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-sm text-terracotta">{error}</span> : null}
    </label>
  );
}

function validate(fields: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (!fields.name.trim()) errors.name = "Please enter your name.";
  if (!fields.phone.trim()) errors.phone = "Please enter a phone number.";
  else if (!/^[+\d][\d\s\-()]{7,}$/.test(fields.phone.trim()))
    errors.phone = "Enter a valid phone number.";
  if (!fields.email.trim()) errors.email = "Please enter an email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
    errors.email = "Enter a valid email address.";
  if (!fields.projectType) errors.projectType = "Select a project type.";
  if (!fields.location.trim()) errors.location = "Please add the project location.";
  if (fields.description.trim().length < 12)
    errors.description = "Add a short description of the project.";
  return errors;
}

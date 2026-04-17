"use client";

import { trackEvent } from "@/lib/analytics";
import { REGION_COUNTRIES } from "@/lib/countries";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

type FieldErrors = Partial<
  Record<
    "fullName" | "email" | "phone" | "country" | "partDescription" | "form",
    string
  >
>;

const initial = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  partDescription: "",
  quantity: "",
};

export function QuoteForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  function validate(): boolean {
    const next: FieldErrors = {};
    if (!values.fullName.trim()) next.fullName = "Full name is required.";
    if (!values.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "Enter a valid email address.";
    if (!values.phone.trim()) next.phone = "Phone is required.";
    if (!values.country) next.country = "Select a country.";
    if (!values.partDescription.trim())
      next.partDescription = "Describe the part(s) you need.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setMessage("");
    setErrors({});

    const fd = new FormData();
    fd.set("fullName", values.fullName.trim());
    fd.set("company", values.company.trim());
    fd.set("email", values.email.trim());
    fd.set("phone", values.phone.trim());
    fd.set("country", values.country);
    fd.set("partDescription", values.partDescription.trim());
    fd.set("quantity", values.quantity.trim());
    if (file) fd.set("file", file);

    try {
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        details?: Record<string, string>;
      };
      if (!res.ok) {
        if (data.details) {
          setErrors((prev) => ({
            ...prev,
            ...(data.details!.fullName && { fullName: data.details!.fullName }),
            ...(data.details!.email && { email: data.details!.email }),
            ...(data.details!.phone && { phone: data.details!.phone }),
            ...(data.details!.country && { country: data.details!.country }),
            ...(data.details!.partDescription && {
              partDescription: data.details!.partDescription,
            }),
          }));
        }
        throw new Error(data.error || "Submission failed.");
      }
      trackEvent("quote_submit", { country: values.country });
      setStatus("success");
      setMessage("Thank you — our desk will return a quote shortly.");
      setValues(initial);
      setFile(null);
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
      trackEvent("quote_submit_error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-5 rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6 sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full name"
          required
          value={values.fullName}
          error={errors.fullName}
          onChange={(v) => setValues((s) => ({ ...s, fullName: v }))}
        />
        <Field
          label="Company name"
          value={values.company}
          onChange={(v) => setValues((s) => ({ ...s, company: v }))}
        />
        <Field
          label="Email"
          type="email"
          required
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={(v) => setValues((s) => ({ ...s, email: v }))}
        />
        <Field
          label="Phone"
          type="tel"
          required
          autoComplete="tel"
          value={values.phone}
          error={errors.phone}
          onChange={(v) => setValues((s) => ({ ...s, phone: v }))}
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
          Country <span className="text-sky-400">*</span>
        </label>
        <select
          className="w-full rounded-lg border border-zinc-700/80 bg-zinc-950/80 px-3 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-sky-500/50 focus:ring-2 focus:ring-sky-500/20"
          value={values.country}
          onChange={(e) => setValues((s) => ({ ...s, country: e.target.value }))}
        >
          <option value="">Select country</option>
          {REGION_COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.country ? (
          <p className="mt-1 text-xs text-rose-400">{errors.country}</p>
        ) : null}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
          Part description <span className="text-sky-400">*</span>
        </label>
        <textarea
          required
          rows={5}
          className="w-full rounded-lg border border-zinc-700/80 bg-zinc-950/80 px-3 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-sky-500/50 focus:ring-2 focus:ring-sky-500/20"
          placeholder="OEM references, VIN, vehicle details, alternatives accepted, etc."
          value={values.partDescription}
          onChange={(e) =>
            setValues((s) => ({ ...s, partDescription: e.target.value }))
          }
        />
        {errors.partDescription ? (
          <p className="mt-1 text-xs text-rose-400">{errors.partDescription}</p>
        ) : null}
      </div>

      <Field
        label="Quantity"
        value={values.quantity}
        onChange={(v) => setValues((s) => ({ ...s, quantity: v }))}
      />

      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
          Attachment (optional)
        </label>
        <input
          type="file"
          className="block w-full text-sm text-zinc-400 file:mr-4 file:rounded-md file:border file:border-zinc-700 file:bg-zinc-900 file:px-3 file:py-2 file:text-xs file:font-medium file:text-zinc-200 hover:file:border-sky-500/40"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        <p className="mt-1 text-xs text-zinc-600">PDF, images, or spreadsheets up to 10 MB.</p>
      </div>

      {errors.form ? (
        <p className="text-sm text-rose-400">{errors.form}</p>
      ) : null}
      {message ? (
        <p
          className={`text-sm ${status === "success" ? "text-emerald-400" : "text-rose-400"}`}
        >
          {message}
        </p>
      ) : null}

      <Button
        type="submit"
        variant="primary"
        className="w-full justify-center sm:w-auto sm:min-w-[200px]"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Sending…" : "Get Quote"}
      </Button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
        {label}{" "}
        {required ? <span className="text-sky-400">*</span> : null}
      </label>
      <input
        type={type}
        autoComplete={autoComplete}
        className="w-full rounded-lg border border-zinc-700/80 bg-zinc-950/80 px-3 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-sky-500/50 focus:ring-2 focus:ring-sky-500/20"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {error ? <p className="mt-1 text-xs text-rose-400">{error}</p> : null}
    </div>
  );
}

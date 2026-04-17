"use client";

import { trackEvent } from "@/lib/analytics";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [banner, setBanner] = useState("");

  function validate() {
    const e: typeof errors = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid email.";
    if (!message.trim()) e.message = "Please enter a message.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setBanner("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to send.");
      setStatus("success");
      setBanner("Message received — we will reply shortly.");
      setName("");
      setEmail("");
      setMessage("");
      trackEvent("contact_submit");
    } catch (err) {
      setStatus("error");
      setBanner(err instanceof Error ? err.message : "Something went wrong.");
      trackEvent("contact_submit_error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6"
      noValidate
    >
      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
          Name <span className="text-sky-400">*</span>
        </label>
        <input
          className="w-full rounded-lg border border-zinc-700/80 bg-zinc-950/80 px-3 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-sky-500/50 focus:ring-2 focus:ring-sky-500/20"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name ? <p className="mt-1 text-xs text-rose-400">{errors.name}</p> : null}
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
          Email <span className="text-sky-400">*</span>
        </label>
        <input
          type="email"
          className="w-full rounded-lg border border-zinc-700/80 bg-zinc-950/80 px-3 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-sky-500/50 focus:ring-2 focus:ring-sky-500/20"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email ? (
          <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
        ) : null}
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
          Message <span className="text-sky-400">*</span>
        </label>
        <textarea
          rows={4}
          className="w-full rounded-lg border border-zinc-700/80 bg-zinc-950/80 px-3 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-sky-500/50 focus:ring-2 focus:ring-sky-500/20"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        {errors.message ? (
          <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
        ) : null}
      </div>
      {banner ? (
        <p
          className={`text-sm ${status === "success" ? "text-emerald-400" : "text-rose-400"}`}
        >
          {banner}
        </p>
      ) : null}
      <Button type="submit" variant="primary" className="w-full sm:w-auto" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

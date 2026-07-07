"use client";

import { useState } from "react";
import { TextInput, Textarea, Select } from "@mantine/core";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SERVICES } from "@/data/services";

type Status = "idle" | "submitting" | "success" | "error";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const EMPTY: FormState = { name: "", email: "", phone: "", service: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const serviceOptions = SERVICES.map((s) => ({ value: s.slug, label: s.title }));

/** Contact form. Posts to CONTACT_FORM_ENDPOINT when configured; otherwise simulates success. */
export function ContactForm() {
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (!EMAIL_RE.test(values.email)) next.email = "Enter a valid email address.";
    if (values.message.trim().length < 10) next.message = "Tell us a little more (min. 10 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async () => {
    if (status === "submitting") return;
    if (!validate()) return;

    setStatus("submitting");
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT;

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      } else {
        // No endpoint wired yet — simulate a successful submission for the demo.
        await new Promise((r) => setTimeout(r, 900));
      }
      setStatus("success");
      setValues(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  const fieldClasses = {
    input:
      "!rounded-sm !border-border !bg-bg !text-fg !min-h-[3rem] focus:!border-accent !transition-colors",
    label: "!readout !mb-2 !text-fg-muted",
    error: "!text-[color:var(--danger,#dc2626)]",
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-4 border border-accent/40 bg-accent/5 p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-accent/15 text-accent">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h3 className="text-xl font-semibold tracking-tight text-fg">Message received</h3>
        <p className="text-sm leading-relaxed text-fg-muted">
          Thank you — our team will get back to you within one business day. For urgent dispatch,
          reach us on WhatsApp using the button on the bottom right.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="readout text-accent hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void handleSubmit();
      }}
      noValidate
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput
          label="Full name"
          placeholder="Kwame Mensah"
          value={values.name}
          onChange={(e) => set("name", e.currentTarget.value)}
          error={errors.name}
          classNames={fieldClasses}
          withAsterisk
        />
        <TextInput
          label="Email"
          type="email"
          placeholder="you@company.com"
          value={values.email}
          onChange={(e) => set("email", e.currentTarget.value)}
          error={errors.email}
          classNames={fieldClasses}
          withAsterisk
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput
          label="Phone"
          placeholder="+233 …"
          value={values.phone}
          onChange={(e) => set("phone", e.currentTarget.value)}
          classNames={fieldClasses}
        />
        <Select
          label="Service of interest"
          placeholder="Select a service"
          data={serviceOptions}
          value={values.service || null}
          onChange={(value) => set("service", value ?? "")}
          classNames={fieldClasses}
          comboboxProps={{ withinPortal: true }}
          clearable
        />
      </div>

      <Textarea
        label="How can we help?"
        placeholder="Tell us about your route, volume or requirement…"
        autosize
        minRows={4}
        value={values.message}
        onChange={(e) => set("message", e.currentTarget.value)}
        error={errors.message}
        classNames={fieldClasses}
        withAsterisk
      />

      {status === "error" && (
        <p className="flex items-center gap-2 text-sm text-[color:var(--danger,#dc2626)]">
          <AlertCircle className="h-4 w-4" />
          Something went wrong sending your message. Please try again or email us directly.
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}

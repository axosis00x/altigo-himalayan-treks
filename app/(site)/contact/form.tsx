"use client";

import { useState, type FormEvent } from "react";

import type { ContactCopy } from "@/app/(site)/contact/copy";
import { FormError, FormField } from "@/components/form-field";
import SelectField from "@/components/select-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const API_URL = "https://mount-treks.onrender.com/api/send-email";

export default function ContactForm({ copy }: { copy: ContactCopy["form"] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [subject, setSubject] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));

    setStatus("sending");
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...fields, subject }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "Submission failed");

      form.reset();
      setSubject("");
      setStatus("sent");
    } catch (error) {
      console.error("Unable to send the contact form:", error);
      setStatus("failed");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 self-start rounded-2xl border border-white/10 bg-card p-5 sm:p-8"
    >
      <h2 className="text-xl font-semibold tracking-tight">{copy.title}</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="name" label={copy.namePlaceholder}>
          <Input id="name" name="name" required autoComplete="name" />
        </FormField>
        <FormField id="email" label={copy.emailPlaceholder}>
          <Input id="email" name="email" type="email" required autoComplete="email" />
        </FormField>
      </div>
      <SelectField
        id="subject"
        name="subject"
        required
        label={copy.topicPlaceholder}
        placeholder={copy.topicEmpty}
        value={subject}
        onValueChange={setSubject}
        options={[
          { value: "packages", label: copy.topicOptions.packages },
          { value: "materials", label: copy.topicOptions.materials },
          { value: "custom-itinerary", label: copy.topicOptions.custom },
          { value: "other", label: copy.topicOptions.other },
        ]}
      />
      <FormField id="message" label={copy.messagePlaceholder}>
        <Textarea id="message" name="message" required rows={6} />
      </FormField>

      <FormError>{status === "failed" ? copy.errorMessage : null}</FormError>
      {status === "sent" ? (
        <p role="status" className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2.5 text-sm text-emerald-200">
          {copy.successMessage}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={status === "sending"} className="w-full">
        {copy.submitLabel}
      </Button>
    </form>
  );
}

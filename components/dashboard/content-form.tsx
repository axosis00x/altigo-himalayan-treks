"use client"

import Link from "next/link"
import { useActionState } from "react"

import { Panel } from "@/components/dashboard/page-ui"
import { FormError, FormField } from "@/components/form-field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export type ContentField = {
  name: string
  label: string
  value?: string | number
  hint?: string
  placeholder?: string
  type?: "text" | "number"
  /** Renders a text area with this many rows. */
  rows?: number
  optional?: boolean
  readOnly?: boolean
  wide?: boolean
}

export type ContentSection = { title: string; fields: ContentField[] }

export type ContentFormState = { error: string; values: Record<string, string> } | null

export function ContentForm({
  action,
  sections,
  cancelHref,
}: {
  action: (state: ContentFormState, formData: FormData) => Promise<ContentFormState>
  sections: ContentSection[]
  cancelHref: string
}) {
  const [state, formAction, pending] = useActionState(action, null)

  return (
    <form action={formAction} className="space-y-6">
      {sections.map((section) => (
        <Panel key={section.title} title={section.title}>
          <div className="grid gap-5 sm:grid-cols-2">
            {section.fields.map((field) => {
              const props = {
                id: field.name,
                name: field.name,
                // A failed save resets the form, so refill it with what was typed.
                defaultValue: state?.values[field.name] ?? field.value,
                placeholder: field.placeholder,
                required: !field.optional,
                readOnly: field.readOnly,
              }
              return (
                <FormField
                  key={field.name}
                  id={field.name}
                  label={field.optional ? `${field.label} (optional)` : field.label}
                  hint={field.hint}
                  className={field.wide ? "sm:col-span-2" : undefined}
                >
                  {field.rows ? (
                    <Textarea {...props} rows={field.rows} className="resize-y" />
                  ) : (
                    <Input
                      {...props}
                      type={field.type ?? "text"}
                      step={field.type === "number" ? "any" : undefined}
                      className={field.readOnly ? "text-muted-foreground" : undefined}
                    />
                  )}
                </FormField>
              )
            })}
          </div>
        </Panel>
      ))}

      <FormError>{state?.error}</FormError>

      <div className="flex justify-end gap-2">
        <Button asChild variant="ghost">
          <Link href={cancelHref}>Cancel</Link>
        </Button>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save"}
        </Button>
      </div>
    </form>
  )
}

"use client";

import { FormField } from "@/components/form-field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SelectField({
  id,
  label,
  placeholder,
  options,
  className,
  ...props
}: {
  id: string;
  label: string;
  placeholder?: string;
  options: readonly { value: string; label: string }[];
  className?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  required?: boolean;
}) {
  return (
    <FormField id={id} label={label} className={className}>
      <Select {...props}>
        <SelectTrigger id={id} className="w-full">
          {/* Naming the label here keeps it visible before the page hydrates. */}
          <SelectValue placeholder={placeholder}>
            {options.find((option) => option.value === props.value)?.label}
          </SelectValue>
        </SelectTrigger>
        <SelectContent position="popper">
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormField>
  );
}

import React, { type HTMLInputTypeAttribute } from "react";
import { cn } from "../../lib/tw-merge-config";

export type FieldProps = {
  label: string;
  name: string;
  inputType?: HTMLInputTypeAttribute;
  isTextarea?: boolean;
  autoComplete?: string;
  maxLength?: number;
  className?: string;
};

export default function InputField({
  label,
  name,
  inputType = "text",
  autoComplete,
  className,
}: FieldProps) {
  return (
    <div className="input-field flex flex-col">
      <label htmlFor={label}>{label}</label>
      <input
        id={label}
        className={cn("user-input", className)}
        name={name}
        type={inputType}
        autoComplete={autoComplete}
        placeholder=" "
      />
    </div>
  );
}

import React, { type HTMLInputTypeAttribute } from "react";
import { cn } from "../lib/tw-merge-config";
import type { InputFieldProps } from "../types/common";

const DEFAULT_MAX_LENGTH: Partial<Record<HTMLInputTypeAttribute, number>> = {
  text: 100,
  email: 254,
};

export default function CustomInputField({
  label,
  hideLabel = false,
  name,
  inputType = "text",
  autoComplete,
  maxLength,
  className,
  placeholder = " ",
  required = false,
  pattern,
}: InputFieldProps) {
  const resolvedMaxLength = maxLength ?? DEFAULT_MAX_LENGTH[inputType];

  return (
    <div className="input-field flex flex-col">
      <label className={cn({ "sr-only": hideLabel })} htmlFor={label}>
        {label}
      </label>
      <input
        id={label}
        className={cn("user-input", className)}
        name={name}
        type={inputType}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required={required}
        maxLength={resolvedMaxLength}
        {...(pattern && { pattern })}
      />
    </div>
  );
}

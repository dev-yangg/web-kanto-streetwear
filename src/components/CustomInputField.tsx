import React, { type HTMLInputTypeAttribute } from "react";
import { cn } from "../lib/tw-merge-config";
import type { InputFieldProps } from "../types/common";

export default function CustomInputField({
  label,
  name,
  inputType = "text",
  autoComplete,
  className,
}: InputFieldProps) {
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

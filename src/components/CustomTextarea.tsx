import React, { useState } from "react";
import { cn } from "../lib/tw-merge-config";
import type { InputFieldProps } from "../types/common";

export default function CustomTextarea({
  name,
  label,
  maxLength,
  className,
  required = false,
}: InputFieldProps) {
  const [count, setCount] = useState(0);
  return (
    <div className="input-field grid grid-cols-1 md:grid-cols-2 items-center">
      <label htmlFor={label}>{label}</label>
      <span
        className={cn(
          "inline-block ml-auto text-tiny row-start-3 mt-2 md:row-start-1 md:mt-0 md:col-start-2",
          {
            "text-red-500 font-semibold": count === maxLength,
          },
        )}>
        {count} / {maxLength}
      </span>
      <textarea
        id={label}
        className={cn("user-input md:col-span-2 scrollbar-none", className)}
        name={name}
        rows={3}
        placeholder=" "
        maxLength={maxLength}
        required={required}
        onChange={(e) => setCount(e.target.value.length)}
      />
    </div>
  );
}

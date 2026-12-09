import React from "react";
import { cn } from "../../lib/tw-merge-config";
interface Props {
  className?: string;
  legendClassName?: string;
  fieldLabel: string;
  children?: React.ReactNode;
}
export default function FieldGroup({
  className,
  legendClassName,
  fieldLabel,
  children,
}: Props) {
  return (
    <fieldset className={cn("flex flex-col", className)}>
      <legend className={cn("font-bold mb-2", legendClassName)}>
        {fieldLabel}
      </legend>
      {children}
    </fieldset>
  );
}

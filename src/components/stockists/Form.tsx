import React from "react";
import { InputFieldProps } from "../../types/common";
import CustomInputField from "../CustomInputField";
import RightArrowCTA from "../RightArrowCTA";
import { cn } from "../../lib/tw-merge-config";

const stockistInquiryFields: InputFieldProps[] = [
  {
    label: "Shop name",
    name: "shopName",
    inputType: "text",
    autoComplete: "organization",
    required: true,
    pattern: ".*\\S.*",
  },
  {
    label: "Email",
    name: "email",
    inputType: "email",
    autoComplete: "email",
    required: true,
  },
  {
    label: "City",
    name: "city",
    inputType: "text",
    autoComplete: "address-level2",
    required: true,
    pattern: ".*\\S.*",
  },
];

export default function Form({ className }: { className?: string }) {
  return (
    <form
      action=""
      className={cn(
        "group/form flex flex-col lg:w-[min(700px,100%)] lg:mx-auto",
        className,
      )}>
      <fieldset className="flex flex-col gap-y-3">
        {stockistInquiryFields.map(
          ({ label, inputType, name, autoComplete, required, pattern }) => (
            <CustomInputField
              key={label}
              inputType={inputType}
              label={label}
              hideLabel={true}
              name={name}
              autoComplete={autoComplete}
              placeholder={label}
              required={required}
              pattern={pattern}
            />
          ),
        )}
      </fieldset>
      <RightArrowCTA
        variant="button"
        buttonType="submit"
        ctaLabel="Submit"
        className={cn(
          "px-4 py-2 font-bold bg-accent border-2 border-current uppercase mt-4 self-end",
        )}
      />
    </form>
  );
}

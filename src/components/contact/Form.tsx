import React from "react";
import TopicPicker from "./TopicPicker";
import CustomInputField from "../CustomInputField";
import FieldGroup from "./FieldGroup";
import { cn } from "../../lib/tw-merge-config";

import ClipMaskCTA from "../ClipMaskCTA";
import type { InputFieldProps } from "../../types/common";
import CustomTextarea from "../CustomTextarea";

interface Props {
  className?: React.ReactNode;
}

const detailsFields: InputFieldProps[] = [
  {
    label: "Name",
    name: "name",
    autoComplete: "name",
    required: true,
  },
  {
    label: "Email",
    name: "email",
    inputType: "email",
    autoComplete: "email",
    required: true,
  },
  {
    label: "Message",
    name: "message",
    isTextarea: true,
    maxLength: 500,
    required: true,
  },
];

export default function Form({ className }: Props) {
  return (
    <form action="" className={cn("flex flex-col gap-y-6", className)}>
      <TopicPicker />
      <FieldGroup fieldLabel="DETAILS" legendClassName="mb-3">
        <div className="flex flex-col gap-y-4">
          {detailsFields.map((field) =>
            !field.isTextarea ? (
              <CustomInputField {...field} />
            ) : (
              <CustomTextarea {...field} />
            ),
          )}
        </div>
      </FieldGroup>
      <div>
        <ClipMaskCTA label="SEND MESSAGE" buttonType="submit" />
        <p className="text-tiny mt-8 px-1">We usually reply within 3 days</p>
      </div>
    </form>
  );
}

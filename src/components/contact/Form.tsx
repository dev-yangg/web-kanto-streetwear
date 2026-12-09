import React from "react";
import TopicPicker from "./TopicPicker";
import InputField, { FieldProps } from "./InputField";
import FieldGroup from "./FieldGroup";
import { cn } from "../../lib/tw-merge-config";
import Textarea from "./Textarea";
import ClipMaskCTA from "../ClipMaskCTA";

interface Props {
  className?: React.ReactNode;
}

const detailsFields: FieldProps[] = [
  {
    label: "Name",
    name: "name",
    autoComplete: "name",
  },
  {
    label: "Email",
    name: "email",
    inputType: "email",
    autoComplete: "email",
  },
  {
    label: "Message",
    name: "message",
    isTextarea: true,
    maxLength: 500,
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
              <InputField {...field} />
            ) : (
              <Textarea {...field} />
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

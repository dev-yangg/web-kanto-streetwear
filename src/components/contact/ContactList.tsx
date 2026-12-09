import React from "react";
import { brand } from "../../data/brand";
import { cn } from "../../lib/tw-merge-config";

interface Props {
  className?: React.ReactNode;
}
const detailStyle = {
  container:
    "flex flex-col relative after:absolute after:bottom-0 after:left-0 after:bg-current after:h-0.5 after:w-full py-1",
  label: "font-semibold uppercase text-small",
  value: "font-bold text-heading-5 xs:text-heading-4",
};

export default function ContactList({ className }: Props) {
  const { contacts, basedIn } = brand;
  return (
    <dl className={cn("flex flex-col gap-y-6", className)}>
      {contacts.map(({ id, label, email }) => (
        <div key={id} className={detailStyle.container}>
          <dt className={detailStyle.label}>{label}</dt>
          <dd className={detailStyle.value}>
            <a
              href={`mailto:${email}`}
              className="inline-block hover:italic transition-[font-style_transform_color] duration-150 ease-out hover:translate-x-1.5 origin-left hover:text-accent">
              {email}
            </a>
          </dd>
        </div>
      ))}
      <div className={detailStyle.container}>
        <dt className={detailStyle.label}>BASED IN</dt>
        <dd className={detailStyle.value}>{basedIn}</dd>
      </div>
    </dl>
  );
}

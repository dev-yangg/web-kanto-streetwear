import React from "react";
import { cn } from "../../lib/tw-merge-config";

interface ActionProps {
  heading: string;
  description: string;
  ctaLabel: string;
  action: () => void;
  className?: string;
}

const actions = [
  {
    id: "order-direct",
    title: "Order direct",
    description: "Can't find your size nearby? Request a piece from us.",
    label: "Request a piece",
  },
  {
    id: "find-a-shop",
    title: "Find a shop",
    description: "Pick up and try on in person at these stockists.",
    label: "See the list",
  },
];

export default function HeaderActions() {
  return (
    <div className="border-2 border-current grid grid-cols-1 md:grid-cols-2">
      {actions.map(({ id, title, description, label }, index) => {
        const isFirst = index === 0;
        return (
          <ActionCard
            key={id}
            heading={title}
            description={description}
            ctaLabel={label}
            // placeholder
            action={() => console.log("Hello")}
            className={cn({
              "relative before:absolute before:left-0 before:top-0 before:h-0.5 md:before:h-full before:w-full md:before:w-0.5 before:bg-current":
                !isFirst,
            })}
          />
        );
      })}
    </div>
  );
}

const ActionCard = ({
  heading,
  description,
  ctaLabel,
  action,
  className,
}: ActionProps) => {
  return (
    <section
      className={cn("px-6 py-4 flex flex-col gap-y-3 items-start", className)}>
      <h2 className="text-heading-5 section-title">{heading}</h2>
      <p className="leading-snug">{description}</p>
      <button onClick={action}>{ctaLabel}</button>
    </section>
  );
};

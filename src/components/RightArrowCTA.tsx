import { Link } from "gatsby";
import { BsArrowRight } from "react-icons/bs";
import React from "react";
import { cn } from "../lib/tw-merge-config";

type Props = { ctaLabel: string; className?: string } & (
  | { isButton?: false; to: string; onClick?: never; buttonType?: never }
  | {
      isButton: true;
      buttonType?: "button" | "submit";
      onClick?: () => void;
      to?: never;
    }
);

const baseClass = "cursor-pointer flex gap-x-1.5 items-center text-small group";

export default function RightArrowCTA({
  ctaLabel,
  isButton,
  to,
  onClick,
  buttonType = "button",
  className,
}: Props) {
  const content = (
    <>
      <span className="group-hover:translate-x-0.5 transition-transform duration-100 ease-in-out">
        {ctaLabel}
      </span>
      <BsArrowRight className="size-[1.15em] group-hover:translate-x-1 transition-transform duration-150 ease-in-out" />
    </>
  );

  if (isButton) {
    return (
      <button
        type={buttonType}
        onClick={onClick}
        className={cn(baseClass, className)}>
        {content}
      </button>
    );
  }

  return (
    <Link to={to} className={cn(baseClass, className)}>
      {content}
    </Link>
  );
}

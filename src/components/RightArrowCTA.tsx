import { Link } from "gatsby";
import { BsArrowRight } from "react-icons/bs";
import React from "react";
import { cn } from "../lib/tw-merge-config";

type BaseProps = { ctaLabel: string; className?: string };

// default when variant is omitted
type InternalLink = {
  variant?: "internal";
  to: string;
};

type ExternalLink = {
  variant: "external";
  to: string;
  openInNewTab?: boolean;
};

type ButtonCTA = {
  variant: "button";
  buttonType?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

type Props = BaseProps & (InternalLink | ExternalLink | ButtonCTA);

const baseClass = "cursor-pointer flex gap-x-1.5 items-center text-small group";

export default function RightArrowCTA(props: Props) {
  const { ctaLabel, className } = props;

  // content inside button/link component
  const content = (
    <>
      <span className="group-hover:translate-x-0.5 transition-transform duration-100 ease-in-out">
        {ctaLabel}
      </span>
      <BsArrowRight className="size-[1.15em] group-hover:translate-x-1 transition-transform duration-150 ease-in-out" />
    </>
  );

  // button wrapper component
  if (props.variant === "button") {
    const { buttonType = "button", onClick, disabled = false } = props;
    return (
      <button
        type={buttonType}
        onClick={onClick}
        disabled={disabled}
        className={cn(baseClass, className)}>
        {content}
      </button>
    );
  }

  // Link wrapper components
  const { to } = props;

  if (props.variant === "external") {
    const { openInNewTab } = props;
    return (
      <a
        href={to}
        // conditionally adding attributes (I just wanted a clean markup)
        {...(openInNewTab && { target: "_blank", rel: "noopener noreferrer" })}
        className={cn(baseClass, className)}>
        {content}
      </a>
    );
  }

  return (
    <Link to={to} className={cn(baseClass, className)}>
      {content}
    </Link>
  );
}

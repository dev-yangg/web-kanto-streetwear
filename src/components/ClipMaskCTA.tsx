import { Link } from "gatsby";
import React from "react";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "../lib/tw-merge-config";

interface Props {
  className?: string;
  clipStyle?: string;
  label: string;
  to?: string;
  buttonType?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  onClick?: () => void;
}

const styles =
  "group relative isolate uppercase px-8 py-2 font-semibold border-2 border-current motion-reduce:transition-none";

export default function ClipMaskCTA({
  label,
  to,
  onClick,
  buttonType = "button",
  className,
  clipStyle,
}: Props) {
  const content = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 bg-accent [clip-path:ellipse(75%_0%_at_50%_100%)] transition-[clip-path] duration-500 ease-out group-hover:[clip-path:ellipse(75%_150%_at_50%_100%)] group-focus-visible:[clip-path:ellipse(75%_150%_at_50%_100%)] motion-reduce:transition-none delay-100",
          clipStyle,
        )}
      />
      {label}
    </>
  );

  if (to !== undefined) {
    return (
      <Link to={to} onClick={onClick} className={cn(`${styles}`, className)}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={buttonType}
      onClick={onClick}
      className={cn(`${styles}`, className)}>
      {content}
    </button>
  );
}

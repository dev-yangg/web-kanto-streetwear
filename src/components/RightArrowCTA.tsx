import { Link } from "gatsby";
import { ArrowRight } from "lucide-react";
import React from "react";
interface Props {
  to: string;
  ctaLabel: string;
}
export default function RightArrowCTA({ to, ctaLabel }: Props) {
  return (
    <Link to={to} className="flex gap-x-1 items-center text-small group">
      <span className="group-hover:translate-x-0.5 transition-transform duration-100 ease-in-out">
        {ctaLabel}
      </span>{" "}
      <ArrowRight className="size-[1.15em] group-hover:translate-x-1 transition-transform duration-150 ease-in-out" />
    </Link>
  );
}

import { Link } from "gatsby";
import { LuArrowUpRight } from "react-icons/lu";
import React from "react";
import { cn } from "../lib/tw-merge-config";

interface Props {
  path: string;
  label: string;
  className?: string;
  labelClassName?: string;
  iconClassName?: string;
}
export default function UpRightArrowCTA({
  path,
  label,
  className,
  labelClassName,
  iconClassName,
}: Props) {
  return (
    <Link to={path} className={cn("inline-flex items-center", className)}>
      <span className={cn("", labelClassName)}>{label}</span>
      <LuArrowUpRight className={cn("size-[1.5em] ml-2", iconClassName)} />
    </Link>
  );
}

import React from "react";
import { Link } from "gatsby";
import { cn } from "../lib/tw-merge-config";

const appLinks = [
  { label: "Collections", path: "/collections" },
  { label: "Lookbook", path: "/lookbook" },
  { label: "Stories", path: "/stories" },
  { label: "About", path: "/about" },
  { label: "Stockists", path: "/stockists" },
  { label: "Contact", path: "/contact" },
  { label: "Shop", path: "/shop" },
];

const linkStyles = {
  tilted: "-skew-4 rotate-4",
  animatedUnderline: [
    "py-0.25 after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-current after:scale-x-0 after:origin-bottom-right after:translate-y-0.75 after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100 after:rounded-full",
  ].join(" "),
} as const;

export type LinkVariants = keyof typeof linkStyles;

interface Props {
  className?: string;
  linksContainerStyle?: string;
  linkVariants?: LinkVariants[];
  roundedIndicator?: boolean;
  mobileMenu?: boolean;
  styledShopBtn?: boolean;
  onClick?: () => void;
}

export default function AppLinks({
  className,
  linksContainerStyle,
  linkVariants,
  mobileMenu = false,
  onClick,
}: Props) {
  return (
    <ul
      className={cn(
        linksContainerStyle,
        { "flex items-center gap-x-8": !mobileMenu },
        { "flex flex-col": mobileMenu },
      )}>
      {appLinks.map((link) => {
        const isShop = link.label.toLowerCase() === "shop";

        return (
          <li
            key={link.label}
            className={cn("lg:uppercase lg:italic", className)}>
            <Link
              onClick={onClick}
              data-label={link.label}
              to={link.path}
              className={cn({
                "inline-block bg-accent text-foreground w-full text-center lg:w-fit lg:text-left lg:px-4 py-1.5 font-extrabold rounded-sm mt-14 lg:mt-0":
                  isShop,
              })}
              activeClassName={cn({ "text-accent": !isShop })}>
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

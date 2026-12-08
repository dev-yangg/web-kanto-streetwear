import React from "react";
import { Link } from "gatsby";
import AppLinks from "./AppLinks";
import AppLogo from "./AppLogo";

export default function AppHeader() {
  return (
    <header className="z-app-header bg-foreground text-background h-app-header-height sticky top-0">
      <div className="content-boundary flex items-center justify-between py-4 h-full">
        <Link to="/">
          <AppLogo />
        </Link>
        <nav className="hidden md:block">
          <AppLinks
            className="flex items-center gap-x-8 font-bold"
            linkVariants={["tilted", "animatedUnderline"]}
            roundedIndicator
          />
        </nav>
      </div>
    </header>
  );
}

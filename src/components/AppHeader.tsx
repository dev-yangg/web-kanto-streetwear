import React from "react";
import { Link } from "gatsby";
import AppLinks from "./AppLinks";
import AppLogo from "./AppLogo";
import MenuButton from "./MenuButton";
import useMainMenu from "../hooks/useMainMenu";
import MobileMenu from "./MobileMenu";

export default function AppHeader() {
  const { menuOpen, handleMenuToggle, closeMenu } = useMainMenu();
  return (
    <header className="z-app-header bg-foreground text-background h-app-header-height sticky top-0">
      <div className="content-boundary flex items-center justify-between py-4 h-full">
        <Link to="/" className="z-menu-btn" onClick={closeMenu}>
          <AppLogo />
        </Link>
        <nav className="hidden lg:block">
          <AppLinks className="font-bold" />
        </nav>
        <MenuButton menuOpen={menuOpen} toggleMenu={handleMenuToggle} />
      </div>
      <MobileMenu menuOpen={menuOpen} closeMenu={closeMenu} />
    </header>
  );
}

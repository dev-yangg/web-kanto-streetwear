import React, { useEffect, useState } from "react";

export default function useMainMenu() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return { menuOpen, handleMenuToggle, closeMenu };
}

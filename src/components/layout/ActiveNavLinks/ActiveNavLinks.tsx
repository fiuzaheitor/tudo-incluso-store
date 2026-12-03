"use client";

import { usePathname } from "next/navigation";
import { NavLinks } from "../NavLinks/NavLinks";

export function ActiveNavLinks() {
  return <NavLinks pathname={usePathname()} />;
}

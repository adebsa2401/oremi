"use client";

import Link from "next/link";
import {
  CircleUserRoundIcon,
  FlagIcon,
  HouseIcon,
  ShieldCheckIcon,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const blacklist = [
  "/dashboard/sinister/new",
  "/dashboard/invoice/auto",
  "/dashboard/learning",
  "/dashboard/quiz",
  "/dashboard/news",
];

export const TabsNavigation = () => {
  const pathname = usePathname();

  return blacklist.some((path) => pathname.startsWith(path)) ? null : (
    <>
      <div className="h-24 shrink-0" />
      <footer className="bg-primary fixed inset-x-0 bottom-0 z-50 flex justify-around p-5">
        <Link
          href="/dashboard"
          className={cn("text-primary-foreground flex flex-col items-center", {
            "text-secondary": pathname === "/dashboard",
          })}
        >
          <HouseIcon />
          <span className="text-sm font-medium">Accueil</span>
        </Link>

        <button
          className={cn("text-primary-foreground flex flex-col items-center", {
            "text-secondary": pathname.startsWith("/dashboard/assurance"),
          })}
        >
          <ShieldCheckIcon />
          <span className="text-sm font-medium">Assurances</span>
        </button>

        <Link
          href="/dashboard/sinister"
          className={cn("text-primary-foreground flex flex-col items-center", {
            "text-secondary": pathname.startsWith("/dashboard/sinister"),
          })}
        >
          <FlagIcon />
          <span className="text-sm font-medium">Sinistres</span>
        </Link>

        <button
          className={cn("text-primary-foreground flex flex-col items-center", {
            "text-secondary": pathname.startsWith("/dashboard/account"),
          })}
        >
          <CircleUserRoundIcon />
          <span className="text-sm font-medium">Compte</span>
        </button>
      </footer>
    </>
  );
};

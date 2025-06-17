import {
  BellIcon,
  CircleUserRoundIcon,
  FlagIcon,
  HouseIcon,
  ShieldCheckIcon,
  UserRoundIcon,
} from "lucide-react";
import { PropsWithChildren } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const DashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="h-svh overflow-auto">
      <div className="bg-primary-light h-10" />
      <header className="bg-primary-light sticky inset-x-0 top-0 z-50 rounded-b-4xl p-5">
        <div className="bg-primary-lighter flex items-center justify-between rounded-lg p-3">
          <div className="flex items-center gap-2">
            <Avatar className="bg-background size-12">
              <AvatarImage />
              <AvatarFallback>
                <UserRoundIcon />
              </AvatarFallback>
            </Avatar>
            <p className="font-inter text-primary-foreground text-sm font-semibold">
              Bienvenu(e) sur
              <br />
              Oremi
            </p>
          </div>

          <div className="bg-background flex size-12 shrink-0 items-center justify-center rounded-full">
            <BellIcon />
          </div>
        </div>
      </header>

      {children}

      <div className="h-24" />
      <footer className="bg-primary fixed inset-x-0 bottom-0 z-50 flex justify-around p-5">
        <button className="text-secondary flex flex-col items-center">
          <HouseIcon className="fill-secondary" />
          <span className="text-sm font-medium">Accueil</span>
        </button>

        <button className="text-primary-foreground flex flex-col items-center">
          <ShieldCheckIcon />
          <span className="text-sm font-medium">Assurances</span>
        </button>

        <button className="text-primary-foreground flex flex-col items-center">
          <FlagIcon />
          <span className="text-sm font-medium">Sinistres</span>
        </button>

        <button className="text-primary-foreground flex flex-col items-center">
          <CircleUserRoundIcon />
          <span className="text-sm font-medium">Compte</span>
        </button>
      </footer>
    </div>
  );
};

export default DashboardLayout;

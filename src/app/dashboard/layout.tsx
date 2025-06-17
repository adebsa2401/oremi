import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserIcon } from "lucide-react";
import { PropsWithChildren } from "react";

const DashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex h-svh flex-col">
      <header className="flex items-center justify-between gap-5 p-5">
        <div className="relative h-10 w-30">
          <Image
            fill
            src="/images/logo-app.png"
            alt="Oremi's logo"
            className="object-contain"
          />
        </div>
        <Avatar>
          <AvatarImage />
          <AvatarFallback>
            <UserIcon />
          </AvatarFallback>
        </Avatar>
      </header>

      {children}
    </div>
  );
};

export default DashboardLayout;

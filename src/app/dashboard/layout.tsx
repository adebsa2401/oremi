import { PropsWithChildren } from "react";
import { TabsNavigation } from "@/modules/shared/ui/tabs-navigation";

const DashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex h-svh flex-col overflow-auto">
      {children}

      <div className="h-24" />
      <TabsNavigation />
    </div>
  );
};

export default DashboardLayout;

import { ArrowLeftIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PropsWithChildren } from "react";

const LearningLayout = async ({ children }: PropsWithChildren) => {
  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-primary-light sticky inset-x-0 top-0 z-50 p-5">
        <div className="flex items-center justify-between gap-5">
          <div className="flex-1">
            <Button
              asChild
              size="icon"
            >
              <Link href="/dashboard">
                <ArrowLeftIcon />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="relative flex-1 px-5">
        <div className="bg-primary-light absolute inset-x-0 top-0 -z-50 h-20 shrink-0 rounded-b-4xl" />
        {children}
      </main>
    </div>
  );
};

export default LearningLayout;

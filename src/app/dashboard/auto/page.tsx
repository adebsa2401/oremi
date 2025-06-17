import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";

const Page = () => {
  return (
    <>
      <main className="flex-1 overflow-auto">
        <div className="h-[1000px] bg-red-500"></div>
      </main>
      <footer className="flex items-center justify-between gap-5 p-5">
        <Button variant="outline">
          <ArrowLeftIcon />
          Retour
        </Button>

        <Button className="flex-1">Continuer</Button>
      </footer>
    </>
  );
};

export default Page;

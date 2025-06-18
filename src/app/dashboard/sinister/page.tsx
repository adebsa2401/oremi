import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const SinisterPage = () => {
  return (
    <>
      <header className="bg-primary-light sticky inset-x-0 top-0 z-50 p-5">
        <h1 className="text-primary-foreground text-lg font-bold">
          Sinistres (0)
        </h1>
      </header>
      <main className="flex flex-1 flex-col items-center-safe justify-center-safe gap-20 overflow-auto p-5">
        <div className="flex w-full flex-col items-center gap-8">
          <div className="relative h-60 w-full">
            <Image
              fill
              src="/images/sinister-img.svg"
              alt="Sinistre"
            />
          </div>

          <p className="text-primary text-center font-medium">
            Aucun sinistre déclaré pour le moment
          </p>
        </div>

        <Button
          asChild
          size="lg"
          className="w-full rounded-full"
        >
          <Link href="/dashboard/sinister/new">Déclarer un sinistre</Link>
        </Button>
      </main>
    </>
  );
};

export default SinisterPage;

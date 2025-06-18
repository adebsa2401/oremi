import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const SinisterSentPage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center p-5">
        <div className="relative size-40">
          <Image
            fill
            src="/images/sent-icon.svg"
            alt="Sent's icon"
          />
        </div>

        <div className="mt-6 space-y-3">
          <p className="text-primary text-center text-xl font-bold">
            Envoyé avec succès !
          </p>
          <p className="text-primary text-center text-sm">
            Votre déclaration de sinistre pour le contrat 17896541236552 a été
            bien reçue
          </p>
        </div>

        <Button
          asChild
          size="lg"
          className="mt-10"
        >
          <Link href="/dashboard">Ok, j&apos;ai compris</Link>
        </Button>
      </div>
    </div>
  );
};

export default SinisterSentPage;

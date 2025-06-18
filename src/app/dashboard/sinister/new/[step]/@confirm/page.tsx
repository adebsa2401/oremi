import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type Props = {
  params: Promise<{
    step: string;
  }>;
};

const SinisterConfirmPage = async ({ params }: Props) => {
  const { step } = await params;

  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Confirmation de déclaration
        </h1>
      </div>

      <div className="flex flex-col items-center p-5">
        <div className="relative size-40">
          <Image
            fill
            src="/images/contract-icon.svg"
            alt="Contract's icon"
          />
        </div>

        <div className="mt-6 space-y-3">
          <p className="text-primary text-center text-xl font-bold">
            Confirmer votre déclaration
          </p>
          <p className="text-primary text-center text-sm">
            Etes-vous sûr de vouloir soumettre cette déclaration de sinistre ?
          </p>
        </div>

        <div className="mt-10 flex flex-wrap-reverse items-center justify-center gap-2">
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="flex-1"
          >
            <Link href="/dashboard/sinister">Annuler</Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="flex-1"
          >
            <Link href={`/dashboard/sinister/new/${Number(step) + 1}`}>
              Oui, je confirme
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SinisterConfirmPage;

import { Button } from "@/components/ui/button";
import Link from "next/link";

type Props = {
  params: Promise<{
    step: string;
  }>;
};

const AutoInvoiceStartPage = async ({ params }: Props) => {
  const { step } = await params;

  return (
    <>
      <div className="bg-card text-card-foreground flex max-h-[70svh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
        <div className="text-background aspect-square max-h-60 w-full rounded-lg bg-[url(/images/auto-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
          Assurance Automobile
        </div>

        <h1 className="text-primary text-xl font-bold">
          L&apos;assurance automobile aux multiples garanties
        </h1>

        {Array.from({ length: 3 }).map((_, index) => (
          <p
            key={index}
            className="text-lg"
          >
            L&apos;assurance Automobile de Atlantique Assurances Bénin ( AAB)
            couvre les dommages corporels et matériels que le conducteur
            d&apos;un véhicule assuré chez AAB peut causer aux autres usagers de
            la route ou aux pasaeFars à bord de son véhicule.{" "}
          </p>
        ))}
      </div>
      <Button
        asChild
        size="lg"
        className="mt-5 w-full rounded-full"
      >
        <Link href={`/dashboard/invoice/auto/${Number(step) + 1}`}>
          Faire un devis
        </Link>
      </Button>
    </>
  );
};

export default AutoInvoiceStartPage;

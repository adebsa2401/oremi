import Link from "next/link";
import { ContractCard } from "@/modules/sinister/ui/contract-card";

const contracts = [
  {
    model: "MERCEDEZ BENZ, COTONOU",
    contractNumber: "162/3100000000004",
  },
  {
    model: "GLE 350, COTONOU",
    contractNumber: "162/3100000000005",
  },
  {
    model: "RANGE ROVER, COTONOU",
    contractNumber: "162/3100000000006",
  },
];

type Props = {
  params: Promise<{
    step: string;
  }>;
};

const SinisterContractsPage = async ({ params }: Props) => {
  const { step } = await params;

  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Déclarer un sinistre Automobile
        </h1>
        <p className="text-muted-foreground text-center font-medium">
          (Sélectionnez la voiture concernée)
        </p>
      </div>

      <div className="flex w-full flex-col gap-3">
        {contracts.map(({ model, contractNumber }) => (
          <Link
            key={contractNumber}
            href={`/dashboard/sinister/new/${Number(step) + 1}`}
          >
            <ContractCard
              model={model}
              contractNumber={contractNumber}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SinisterContractsPage;

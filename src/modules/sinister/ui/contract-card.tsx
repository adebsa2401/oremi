import Image from "next/image";

type Props = {
  model: string;
  contractNumber: string;
};

export const ContractCard = ({ model, contractNumber }: Props) => {
  return (
    <div className="flex w-full flex-col justify-end gap-5 rounded-lg border px-5 py-6 shadow">
      <div className="flex items-start justify-between gap-5">
        <div className="flex items-center gap-2">
          <div className="relative size-6">
            <Image
              fill
              src="/images/car-icon.svg"
              alt="car's icon"
            />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-xs font-medium">
              Type de voiture
            </span>
            <span className="text-xs font-medium uppercase">{model}</span>
          </div>
        </div>
        <span className="border-secondary bg-secondary/10 text-secondary inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs">
          Actif
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative size-6">
          <Image
            fill
            src="/images/contract-icon.svg"
            alt="contract's icon"
          />
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-muted-foreground text-xs font-medium">
            Nº Police
          </span>
          <span className="text-xs font-medium">{contractNumber}</span>
        </div>
      </div>
    </div>
  );
};

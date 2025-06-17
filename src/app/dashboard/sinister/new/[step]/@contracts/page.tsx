import Image from "next/image";

const SinisterContractsPage = () => {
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
                <span className="text-xs font-medium uppercase">
                  MERCEDEZ BENZ, COTONOU
                </span>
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
              <span className="text-xs font-medium">162/3100000000004</span>
            </div>
          </div>
        </div>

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
                <span className="text-xs font-medium uppercase">
                  GLE 350, COTONOU
                </span>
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
              <span className="text-xs font-medium">162/3100000000004</span>
            </div>
          </div>
        </div>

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
                <span className="text-xs font-medium uppercase">
                  RANGE ROVER, COTONOU
                </span>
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
              <span className="text-xs font-medium">162/3100000000004</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SinisterContractsPage;

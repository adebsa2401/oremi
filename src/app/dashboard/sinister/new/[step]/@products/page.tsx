import Link from "next/link";

const SinisterProductsPage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Produit concerné
        </h1>
        <p className="text-muted-foreground text-center font-medium">
          Sur quel produit s&apos;est déroulé le sinistre ?
        </p>
      </div>

      <div className="flex w-full flex-col gap-3">
        <Link
          href="/dashboard/sinister/new/2"
          className="text-background flex aspect-video max-h-32 w-full flex-col justify-end rounded-lg bg-[url(/images/auto-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6"
        >
          <span className="font-medium">Voiture</span>
          <span className="text-sm">(1 Police active)</span>
        </Link>

        <div className="aspect-video max-h-32 w-full rounded-lg bg-[url(/images/moto-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
          Moto
        </div>

        <div className="aspect-video max-h-32 w-full rounded-lg bg-[url(/images/trip-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
          Voyage
        </div>

        <div className="aspect-video max-h-32 w-full rounded-lg bg-[url(/images/home-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
          Habitation
        </div>
      </div>
    </div>
  );
};

export default SinisterProductsPage;

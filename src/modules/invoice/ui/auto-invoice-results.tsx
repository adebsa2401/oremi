import { Button } from "@/components/ui/button";
import Link from "next/link";

export const AutoInvoiceResults = () => {
  return (
    <>
      <div className="bg-primary-light text-primary-foreground flex w-full flex-col justify-between gap-1 rounded-lg p-5">
        <p className="text-sm font-medium">Prime TTC</p>
        <p className="text-lg font-bold">52 718 XOF</p>
      </div>
      <div className="w-full space-y-10">
        <div className="space-y-3">
          <h2 className="text-primary font-semibold">
            Détails de l&apos;estimation
          </h2>
          <div className="space-y-1">
            <label className="text-muted-foreground text-sm leading-none">
              Valeur Prime nette RC
            </label>
            <p className="text-sm font-semibold">53 140 XOF</p>
          </div>

          <div className="space-y-1">
            <label className="text-muted-foreground text-sm leading-none">
              Valeur Prime CEDEAO
            </label>
            <p className="text-sm font-semibold">1 770 XOF</p>
          </div>

          <div className="space-y-1">
            <label className="text-muted-foreground text-sm leading-none">
              Accessoires
            </label>
            <p className="text-sm font-semibold">2 000 XOF</p>
          </div>

          <div className="space-y-1">
            <label className="text-muted-foreground text-sm leading-none">
              Taxe
            </label>
            <p className="text-sm font-semibold">4 228 XOF</p>
          </div>

          <div className="space-y-1">
            <label className="text-muted-foreground text-sm leading-none">
              Valeur Prime FGA
            </label>
            <p className="text-sm font-semibold">1 208 XOF</p>
          </div>

          <div className="space-y-1">
            <label className="text-destructive text-sm leading-none">
              Réduction
            </label>
            <p className="text-destructive text-sm font-semibold">-9 628 XOF</p>
          </div>

          <div className="space-y-1">
            <label className="text-secondary text-sm leading-none">
              Nette à payer
            </label>
            <p className="text-secondary text-sm font-semibold">52 718 XOF</p>
          </div>
        </div>

        <div className="flex flex-wrap-reverse items-center justify-center gap-2">
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="flex-1"
          >
            <Link href="/dashboard">Imprimer pour plutard</Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="flex-1"
          >
            <Link href="/dashboard">Procéder au paiement</Link>
          </Button>
        </div>
      </div>
    </>
  );
};

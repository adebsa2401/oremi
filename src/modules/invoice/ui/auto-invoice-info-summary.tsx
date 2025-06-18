import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PencilIcon } from "lucide-react";

type Props = {
  step: number;
};

export const AutoInvoiceInfoSummary = ({ step }: Props) => {
  return (
    <div className="w-full space-y-10">
      <div className="space-y-3">
        <h2 className="text-primary font-semibold">Véhicule</h2>
        <div className="space-y-1">
          <div className="text-muted-foreground flex items-center gap-2">
            <label className="text-sm leading-none">Valeur du véhicule</label>
            <PencilIcon size={14} />
          </div>
          <p className="text-sm font-semibold">7 000 000 XOF</p>
        </div>

        <div className="space-y-1">
          <div className="text-muted-foreground flex items-center gap-2">
            <label className="text-sm leading-none">
              Valeur vénale du véhicule
            </label>
            <PencilIcon size={14} />
          </div>
          <p className="text-sm font-semibold">5 500 000 XOF</p>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-primary font-semibold">Zone de résidence</h2>
        <div className="space-y-1">
          <div className="text-muted-foreground flex items-center gap-2">
            <label className="text-sm leading-none">
              Ville / commune de résidence
            </label>
            <PencilIcon size={14} />
          </div>
          <p className="text-sm font-semibold">7 000 000 XOF</p>
        </div>

        <div className="space-y-1">
          <div className="text-muted-foreground flex items-center gap-2">
            <label className="text-sm leading-none">Adresse</label>
            <PencilIcon size={14} />
          </div>
          <p className="text-sm font-semibold">5 500 000 XOF</p>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-primary font-semibold">Profession</h2>
        <div className="space-y-1">
          <div className="text-muted-foreground flex items-center gap-2">
            <label className="text-sm leading-none">
              À quelle catégorie appartenez-vous ?
            </label>
            <PencilIcon size={14} />
          </div>
          <p className="text-sm font-semibold">7 000 000 XOF</p>
        </div>

        <div className="space-y-1">
          <div className="text-muted-foreground flex items-center gap-2">
            <label className="text-sm leading-none">Adresse</label>
            <PencilIcon size={14} />
          </div>
          <p className="text-sm font-semibold">5 500 000 XOF</p>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-primary font-semibold">Contrat</h2>
        <div className="space-y-1">
          <div className="text-muted-foreground flex items-center gap-2">
            <label className="text-sm leading-none">Durée du contrat</label>
            <PencilIcon size={14} />
          </div>
          <p className="text-sm font-semibold">7 000 000 XOF</p>
        </div>

        <div className="space-y-1">
          <div className="text-muted-foreground flex items-center gap-2">
            <label className="text-sm leading-none">
              Date de début du contrat
            </label>
            <PencilIcon size={14} />
          </div>
          <p className="text-sm font-semibold">5 500 000 XOF</p>
        </div>
      </div>

      <Button
        asChild
        size="lg"
        className="w-full rounded-full"
      >
        <Link href={`/dashboard/invoice/auto/${Number(step) + 1}`}>
          Oui, je valide mes informations
        </Link>
      </Button>
    </div>
  );
};

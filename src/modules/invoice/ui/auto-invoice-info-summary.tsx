import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PencilIcon } from "lucide-react";

const summary = [
  {
    section: "Informations du vehicule",
    champs: [
      {
        label: "Immatriculation",
        value: "DE 6578 RB",
      },
      {
        label: "Numéro de chassis",
        value: "1HGBH41JXMN109186",
      },
      {
        label: "Modèle",
        value: "Toyota Corolla",
      },
      {
        label: "Puissance fiscale",
        value: "8 CV",
      },
      {
        label: "Date de mise en circulation",
        value: "01/01/2020",
      },
      {
        label: "Nombre de places",
        value: "5",
      },
      {
        label: "Carburation",
        value: "Essence",
      },
      {
        label: "Valeur du véhicule",
        value: "7 000 000 XOF",
      },
      {
        label: "Valeur vénale du véhicule",
        value: "5 500 000 XOF",
      },
    ],
  },
  {
    section: "Informations du contrat",
    champs: [
      {
        label: "Durée du contrat",
        value: "12 mois",
      },
      {
        label: "Date de début du contrat",
        value: "01/01/2024",
      },
    ],
  },
  {
    section: "Informations du bénéficiaire",
    champs: [
      {
        label: "Nom et prénom",
        value: "Doe John",
      },
      {
        label: "Date de naissance",
        value: "28/09/2000",
      },
      {
        label: "Lieu de naissance",
        value: "Cotonou, Bénin",
      },
      {
        label: "Adresse",
        value: "Rue des Fleurs, Cotonou",
      },
      {
        label: "Téléphone",
        value: "+229 61 23 45 67",
      },
    ],
  },
];

type Props = {
  step: number;
};

export const AutoInvoiceInfoSummary = ({ step }: Props) => {
  return (
    <div className="w-full space-y-10">
      {summary.map((item) => (
        <div
          key={item.section}
          className="space-y-3"
        >
          <h2 className="text-primary font-semibold">{item.section}</h2>
          {item.champs.map((champ) => (
            <div
              key={champ.label}
              className="space-y-1"
            >
              <div className="text-muted-foreground flex items-center gap-2">
                <label className="text-sm leading-none">{champ.label}</label>
                <PencilIcon size={14} />
              </div>
              <p className="text-sm font-semibold">{champ.value}</p>
            </div>
          ))}
        </div>
      ))}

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

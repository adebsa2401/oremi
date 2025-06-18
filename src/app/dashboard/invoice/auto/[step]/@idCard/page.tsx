import { IdCardForm } from "@/modules/invoice/forms/id-card-form";

const AutoInvoiceIdCardPage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Importer votre pièce d&apos;identité
        </h1>
        <p className="text-muted-foreground text-center font-medium">
          (Assurez-vous que la pièce d&apos;identité est lisible et au format
          PDF)
        </p>
      </div>

      <IdCardForm />
    </div>
  );
};

export default AutoInvoiceIdCardPage;

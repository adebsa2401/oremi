import { AutoInvoiceForm } from "@/modules/invoice/forms/auto-invoice-form";

const AutoInvoiceFormPage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Informations complémentaires
        </h1>
        <p className="text-muted-foreground text-center font-medium">
          (Veuillez fournir les informations nécessaires pour le devis)
        </p>
      </div>

      <AutoInvoiceForm />
    </div>
  );
};

export default AutoInvoiceFormPage;

import { AutoInvoiceInfoSummary } from "@/modules/invoice/ui/auto-invoice-info-summary";

const AutoInvoiceSummaryPage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Résumé de vos informations
        </h1>
        <p className="text-muted-foreground text-center font-medium">
          (Vérifiez que toutes les informations sont correctes avant de
          continuer)
        </p>
      </div>

      <AutoInvoiceInfoSummary />
    </div>
  );
};

export default AutoInvoiceSummaryPage;

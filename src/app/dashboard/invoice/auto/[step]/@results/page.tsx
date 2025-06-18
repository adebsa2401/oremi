import { AutoInvoiceResults } from "@/modules/invoice/ui/auto-invoice-results";

const AutoInvoiceResultsPage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Devis de l&apos;assurance auto
        </h1>
      </div>

      <AutoInvoiceResults />
    </div>
  );
};

export default AutoInvoiceResultsPage;

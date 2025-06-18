import { VehicleCardForm } from "@/modules/invoice/forms/vehicle-card-form";

const AutoInvoiceVehicleCardPage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Importez votre carte grise
        </h1>
        <p className="text-muted-foreground text-center font-medium">
          (Assurez-vous que la carte grise est lisible et au format PDF ou
          image)
        </p>
      </div>

      <VehicleCardForm />
    </div>
  );
};

export default AutoInvoiceVehicleCardPage;

import { SinisterForm } from "@/modules/sinister/forms/sinister-form";

const SinisterFormPage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Information du sinistre Automobile
        </h1>
        <p className="text-muted-foreground text-center font-medium">
          (Décrivez le sinistre en détail)
        </p>
      </div>

      <SinisterForm />
    </div>
  );
};

export default SinisterFormPage;

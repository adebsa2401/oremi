import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  start: React.ReactNode;
  vehicleCard: React.ReactNode;
  idCard: React.ReactNode;
  form: React.ReactNode;
  summary: React.ReactNode;
  confirm: React.ReactNode;
  results: React.ReactNode;
  params: Promise<{
    step: string;
  }>;
};

const AutoInvoiceLayout = async ({
  start,
  vehicleCard,
  idCard,
  form,
  summary,
  confirm,
  results,
  params,
}: Props) => {
  const { step } = await params;

  const stepIndex = Number(step);

  const stepsNodes = [
    start,
    vehicleCard,
    idCard,
    form,
    summary,
    confirm,
    results,
  ];

  const numSteps = stepsNodes.length;

  if (isNaN(stepIndex) || stepIndex < 1 || stepIndex > numSteps) {
    notFound();
  }

  const isFirstStep = stepIndex === 1;

  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-primary-light sticky inset-x-0 top-0 z-50 p-5">
        <div className="flex items-center justify-between gap-5">
          <div className="flex-1">
            <Button
              asChild
              size="icon"
            >
              <Link
                href={
                  isFirstStep
                    ? "/dashboard"
                    : `/dashboard/invoice/auto/${stepIndex - 1}`
                }
              >
                <ArrowLeftIcon />
              </Link>
            </Button>
          </div>

          <div className="flex flex-1 items-center gap-2">
            {Array.from({ length: numSteps }).map((_, index) => (
              <span
                key={index}
                className={cn("bg-primary h-1 flex-1 rounded-full", {
                  "bg-primary-foreground": index < stepIndex,
                })}
              />
            ))}
          </div>

          <div className="flex-1" />
        </div>
      </header>

      <main className="relative flex-1 px-5">
        <div className="bg-primary-light absolute inset-x-0 top-0 -z-50 h-20 shrink-0 rounded-b-4xl" />
        {stepsNodes[stepIndex - 1]}
      </main>
    </div>
  );
};

export default AutoInvoiceLayout;

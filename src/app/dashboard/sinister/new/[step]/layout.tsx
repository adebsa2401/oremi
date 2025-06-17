import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  products: React.ReactNode;
  contracts: React.ReactNode;
  form: React.ReactNode;
  confirm: React.ReactNode;
  params: Promise<{
    step: string;
  }>;
};

const NUM_STEPS = 5;

const NewSinisterLayout = async ({
  products,
  contracts,
  form,
  confirm,
  params,
}: Props) => {
  const { step } = await params;

  const stepIndex = Number(step);

  if (isNaN(stepIndex) || stepIndex < 1 || stepIndex > NUM_STEPS) {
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
                    ? "/dashboard/sinister"
                    : `/dashboard/sinister/new/${stepIndex - 1}`
                }
              >
                <ArrowLeftIcon />
              </Link>
            </Button>
          </div>

          <div className="flex flex-1 items-center gap-2">
            {Array.from({ length: NUM_STEPS }).map((_, index) => (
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
        {stepIndex === 1 && products}
        {stepIndex === 2 && contracts}
        {stepIndex === 3 && form}
        {stepIndex === 4 && confirm}
      </main>
    </div>
  );
};

export default NewSinisterLayout;

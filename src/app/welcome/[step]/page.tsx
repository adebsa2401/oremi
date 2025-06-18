import Image from "next/image";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import Link from "next/link";

type Props = {
  params: Promise<{
    step: string;
  }>;
};

const stepsContent = [
  {
    banner: "/images/welcome-1.jpeg",
    title: "Simplifiez votre souscription",
    description:
      "Souscrivez en quelques clics à nos différents produits d’assurance, sans charabia ni mots techniques.",
  },
  {
    banner: "/images/welcome-2.jpeg",
    title: "Ne Ratez Plus Aucune Echéance",
    description:
      "Soyez alerté à l’approche des échéances de vos polices d’assurance chez nous.",
  },
  {
    banner: "/images/welcome-3.jpeg",
    title: "Gérez vos Sinistres en Toute Simplicité",
    description:
      "Déclarez vos sinistres et suivez vos remboursements sans vous déplacer.",
  },
];

const WelcomePage = async ({ params }: Props) => {
  const { step } = await params;

  const stepIndex = Number(step);

  if (
    !step ||
    isNaN(stepIndex) ||
    stepIndex < 1 ||
    stepIndex > stepsContent.length
  ) {
    notFound();
  }

  const content = stepsContent[stepIndex - 1];

  const isLastStep = stepIndex === stepsContent.length;

  return (
    <main className="flex h-svh flex-col items-center justify-between gap-8 overflow-auto px-10 py-10">
      <div className="flex w-full flex-col items-center gap-8">
        <div className="relative size-24">
          <Image
            fill
            src="/images/logo-app.png"
            alt="Oremi's logo"
            className="object-contain"
          />
        </div>

        <div className="flex w-full flex-col items-center gap-5">
          <div className="bg-primary relative aspect-square max-h-96 w-full overflow-hidden rounded-xl">
            <Image
              fill
              src={content.banner}
              alt="Banner"
            />
          </div>
          <div className="flex items-center gap-2">
            {Array.from(stepsContent).map(({ title }, index) => (
              <span
                key={title}
                className={cn("bg-muted-foreground h-1 w-5 rounded-full", {
                  "bg-primary": index < stepIndex,
                })}
              />
            ))}
          </div>
        </div>

        <h1 className="text-center text-2xl font-bold">{content.title}</h1>
        <p className="text-center text-lg text-balance">
          {content.description}
        </p>
      </div>

      <Button
        asChild
        size="lg"
        className="w-full rounded-full"
      >
        <Link href={isLastStep ? "/auth" : `/welcome/${stepIndex + 1}`}>
          {isLastStep ? "Commencer" : "Continuer"}
        </Link>
      </Button>
    </main>
  );
};

export default WelcomePage;

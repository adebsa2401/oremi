import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Fragment } from "react";

type Props = {
  params: Promise<{
    step: string;
  }>;
};

const AutoInvoiceConfirmPage = async ({ params }: Props) => {
  const { step } = await params;

  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Déclaration sur l&apos;honneur
        </h1>
      </div>

      <p className="text-lg">
        Je soussigné(e) Doe John et Journalisme , né le 28/09/2000 atteste que
        les informations fournies ci-haut sont correctes et m&apos;engage
        personnellement.
      </p>

      <p className="text-lg">
        J&apos;atteste également être conscient qu&apos;en cas de fausses
        déclarations, des dispositions légales seront prises conformément aux
        articles du code de la CIMA ci-contre:
      </p>

      {Array.from({ length: 3 }).map((_, index) => (
        <Fragment key={index}>
          <h2 className="text-primary text-xl font-bold">
            Article Nº 18 : Fausse déclaration intentionnelle : sanctions
          </h2>
          <p className="text-lg">
            Indépendamment des causes ordinaires de nullité, et sous réserve des
            dispositions de l’article 80, le contrat d’assurance est nul en cas
            de réticence ou de fausse déclaration intentionnelle de la part de
            l’assuré, quand cette réticence ou cette fausse déclaration change
            l’objet du risque ou en diminue l’opinion pour l’assureur, alors
            même que le risque omis ou dénaturé par l’assuré a été sans
            influence sur le sinistre. Les primes payées demeurent alors
            acquises à l’assureur, qui a droit au paiement de toutes les primes
            échues à titre de dommages et intérêts. Les dispositions du second
            alinéa du présent article ne sont pas applicables aux assurances sur
            la vie.
          </p>
        </Fragment>
      ))}

      <div className="flex flex-wrap-reverse items-center justify-center gap-2">
        <Button
          asChild
          variant="ghost"
          size="lg"
          className="flex-1"
        >
          <Link href="/dashboard">Annuler</Link>
        </Button>
        <Button
          asChild
          size="lg"
          className="flex-1"
        >
          <Link href={`/dashboard/invoice/auto/${Number(step) + 1}`}>
            Oui, j&apos;approuve
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default AutoInvoiceConfirmPage;

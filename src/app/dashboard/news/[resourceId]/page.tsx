import Image from "next/image";

const LearningResourcePage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-5">
        <h1 className="text-primary text-center text-lg font-bold">
          Nouvelle fonctionnalité
        </h1>

        <div className="relative aspect-square max-h-60 w-full overflow-hidden rounded-lg">
          <Image
            fill
            src="/images/news-1.jpg"
            alt="Resource's image"
          />
        </div>

        <p>
          Lors d&apos;un sinistre, plusieurs nouvelles fonctionnalités peuvent
          faciliter les démarches et l&apos;indemnisation. Ces fonctionnalités
          incluent la possibilité de déclarer le sinistre en ligne, de joindre
          des photos et vidéos des dommages, de suivre l&apos;évolution du
          dossier en temps réel, et de communiquer directement avec
          l&apos;assureur via une plateforme dédiée.
        </p>

        <p className="w-full">
          Voici plus de détails sur ces fonctionnalités :
        </p>

        <p>
          Déclaration de sinistre en ligne: De nombreuses compagnies
          d&apos;assurance proposent désormais la possibilité de déclarer un
          sinistre directement sur leur site web ou via une application mobile.
          Cette option permet un gain de temps et une simplification des
          démarches.
        </p>

        <p>
          Joindre des documents et médias: Les assurés peuvent joindre des
          photos et vidéos des dommages, ainsi que des factures, attestations,
          et autres documents pertinents pour justifier leur demande
          d&apos;indemnisation. Suivi de l&apos;évolution du dossier: Certaines
          compagnies d&apos;assurance offrent la possibilité de suivre
          l&apos;état d&apos;avancement de la demande d&apos;indemnisation en
          temps réel, permettant à l&apos;assuré de connaître les étapes en
          cours et les délais de traitement.
        </p>

        <p>
          Communication directe avec l&apos;assureur: Les plateformes en ligne
          et les applications mobiles permettent une communication directe et
          simplifiée avec l&apos;assureur, que ce soit pour poser des questions,
          fournir des informations complémentaires, ou obtenir des conseils.
        </p>

        <p>
          Expertise à distance: Dans certains cas, l&apos;expertise des dommages
          peut être réalisée à distance, grâce à la transmission de photos et
          vidéos, ce qui peut accélérer le processus d&apos;indemnisation.
        </p>

        <p>
          Notifications et alertes: Les assurés peuvent recevoir des
          notifications et alertes par email ou SMS concernant les étapes
          importantes de leur dossier, comme la réception de la déclaration, la
          planification de l&apos;expertise, ou la proposition
          d&apos;indemnisation.
        </p>

        <p>
          En résumé, ces nouvelles fonctionnalités permettent une gestion plus
          efficace et transparente des sinistres, offrant plus de contrôle et de
          visibilité à l&apos;assuré tout au long du processus.
        </p>
      </div>
    </div>
  );
};

export default LearningResourcePage;

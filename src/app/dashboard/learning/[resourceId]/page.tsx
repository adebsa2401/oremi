import Image from "next/image";

const LearningResourcePage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-5">
        <h1 className="text-primary text-center text-lg font-bold">
          Comment déclarer un sinistre ?
        </h1>
        <div className="relative aspect-square max-h-60 w-full overflow-hidden rounded-lg">
          <Image
            fill
            src="/images/news-2.jpg"
            alt="Resource's image"
          />
        </div>
        <p>
          Pour déclarer un sinistre à votre assurance, contactez rapidement
          votre assureur, de préférence par lettre recommandée avec accusé de
          réception, ou en utilisant les canaux en ligne ou par téléphone
          proposés par votre assureur. Il est important de respecter les délais
          de déclaration stipulés dans votre contrat.
        </p>

        <p className="w-full">Étapes à suivre :</p>

        <p>
          1. Contactez votre assureur: Prévenez votre assureur dès que vous
          constatez un sinistre. Vous pouvez le faire par téléphone, en ligne
          (si votre assureur le permet), ou par courrier. Si vous optez pour un
          courrier, privilégiez une lettre recommandée avec accusé de réception
          pour avoir une preuve de votre envoi et de la date de réception par
          l&apos;assureur.
        </p>
        <p>
          2. Rassemblez les documents nécessaires: Constituez un dossier avec
          toutes les informations relatives au sinistre : Votre contrat
          d&apos;assurance: Ayez votre numéro de contrat sous la main. La
          description détaillée du sinistre: Date, heure, lieu, circonstances,
          et nature des dommages. Des photos et vidéos: Documentez les dégâts
          avec des photos ou des vidéos, si possible. Les éventuels devis,
          factures, et procès-verbaux: Si vous avez des factures pour les biens
          endommagés ou un procès-verbal de police en cas de vol, joignez-les à
          votre déclaration.
        </p>
        <p>
          3. Respectez les délais: Consultez votre contrat pour connaître les
          délais de déclaration spécifiques à votre sinistre. En général, il
          faut déclarer un sinistre dans les 5 jours ouvrés, mais ce délai peut
          être plus court pour les vols (2 jours) ou plus long pour les
          catastrophes naturelles (10 jours après la publication de
          l&apos;arrêté).
        </p>
        <p>
          4. Suivez l&apos;évolution de votre dossier: Après la déclaration,
          vous recevrez un accusé de réception et votre assureur vous informera
          de la suite de la procédure, notamment si un expert doit être mandaté
          pour évaluer les dommages. Informations importantes à fournir: Vos
          coordonnées complètes. Le numéro de votre contrat d&apos;assurance. La
          date, l&apos;heure, le lieu et les circonstances du sinistre. La
          description des dommages matériels et/ou corporels. L&apos;état
          estimatif des biens endommagés ou détruits. Les coordonnées des
          éventuels tiers impliqués ou témoins. En cas de retard: Si vous
          dépassez les délais de déclaration, vous devrez expliquer les raisons
          de ce retard à votre assureur. Il est possible que votre assureur
          prononce une déchéance de garantie, ce qui pourrait vous priver
          d&apos;une indemnisation.
        </p>
      </div>
    </div>
  );
};

export default LearningResourcePage;

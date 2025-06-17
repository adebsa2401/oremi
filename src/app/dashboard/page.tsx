const DashboardPage = () => {
  return (
    <main className="space-y-8 p-5">
      <section className="space-y-5">
        <h2 className="text-2xl font-bold">Nos produits d&apos;assurance</h2>
        <div className="grid grid-cols-2 gap-2">
          <div className="text-background aspect-square max-h-40 rounded-lg bg-[url(/images/auto-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
            Voiture
          </div>

          <div className="aspect-square max-h-40 rounded-lg bg-[url(/images/moto-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
            Moto
          </div>

          <div className="aspect-square max-h-40 rounded-lg bg-[url(/images/trip-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
            Voyage
          </div>

          <div className="aspect-square max-h-40 rounded-lg bg-[url(/images/home-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
            Habitation
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl font-bold">Plus de découverte</h2>
        <div className="grid grid-cols-2 gap-2">
          <div className="text-background aspect-square max-h-40 rounded-lg bg-[url(/images/learning-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
            J&apos;apprends
          </div>

          <div className="aspect-square max-h-40 rounded-lg bg-[url(/images/quiz-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
            Jeux
          </div>

          <div className="text-background aspect-square max-h-40 rounded-lg bg-[url(/images/news-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
            Actualités
          </div>
        </div>
      </section>
    </main>
  );
};

export default DashboardPage;

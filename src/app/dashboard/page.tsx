import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BellIcon, UserRoundIcon } from "lucide-react";
import Link from "next/link";

const DashboardPage = () => {
  return (
    <div className="flex-1 overflow-auto">
      <div className="bg-primary-light h-10 shrink-0" />
      <header className="bg-primary-light sticky inset-x-0 top-0 z-50 rounded-b-4xl p-5">
        <div className="bg-primary-lighter flex items-center justify-between rounded-lg p-3">
          <div className="flex items-center gap-2">
            <Avatar className="bg-background size-12">
              <AvatarImage />
              <AvatarFallback>
                <UserRoundIcon />
              </AvatarFallback>
            </Avatar>
            <p className="font-inter text-primary-foreground text-sm font-semibold">
              Bienvenu(e) sur
              <br />
              Oremi Connect
            </p>
          </div>

          <div className="bg-background flex size-12 shrink-0 items-center justify-center rounded-full">
            <BellIcon />
          </div>
        </div>
      </header>
      <main className="space-y-8 p-5">
        <section className="space-y-5">
          <h2 className="text-2xl font-bold">Nos produits d&apos;assurance</h2>
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/dashboard/invoice/auto"
              className="text-background aspect-square max-h-40 w-full rounded-lg bg-[url(/images/auto-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium"
            >
              Voiture
            </Link>

            <div className="aspect-square max-h-40 w-full rounded-lg bg-[url(/images/moto-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
              Moto
            </div>

            <div className="aspect-square max-h-40 w-full rounded-lg bg-[url(/images/trip-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
              Voyage
            </div>

            <div className="aspect-square max-h-40 w-full rounded-lg bg-[url(/images/home-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium">
              Habitation
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold">Plus de découverte</h2>
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/dashboard/learning"
              className="text-background aspect-square max-h-40 w-full rounded-lg bg-[url(/images/learning-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium"
            >
              J&apos;apprends
            </Link>

            <Link
              href="/dashboard/quiz"
              className="aspect-square max-h-40 w-full rounded-lg bg-[url(/images/quiz-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium"
            >
              Jeux
            </Link>

            <Link
              href="/dashboard/news"
              className="text-background aspect-square max-h-40 w-full rounded-lg bg-[url(/images/news-bg-img.svg)] bg-cover bg-center bg-no-repeat px-5 py-6 font-medium"
            >
              Actualités
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;

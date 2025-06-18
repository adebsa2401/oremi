import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";

const news = [
  {
    id: 1,
    title: "Nouvelle fonctionnalité",
    description:
      "Découvrez notre nouvelle fonctionnalité qui facilite la gestion de vos sinistres.",
    imageUrl: "/images/news-1.jpg",
  },
  {
    id: 2,
    title: "Mise à jour de l'application",
    description:
      "Nous avons mis à jour notre application pour améliorer votre expérience utilisateur.",
    imageUrl: "/images/news-2.jpg",
  },
  {
    id: 3,
    title: "Partenariat stratégique",
    description:
      "Nous sommes heureux d'annoncer un nouveau partenariat qui nous permettra d'offrir de meilleurs services.",
    imageUrl: "/images/news-3.jpg",
  },
  {
    id: 4,
    title: "Événement à venir",
    description:
      "Rejoignez-nous pour notre prochain événement où nous présenterons nos dernières innovations.",
    imageUrl: "/images/news-1.jpg",
  },
];

const NewsPage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Actualité
        </h1>
        <p className="text-muted-foreground text-center font-medium">
          Découvrez les dernières nouvelles et mises à jour de notre compagnie
          d&apos;assurance.
        </p>
      </div>

      <div className="w-full space-y-2">
        {news.map((item) => (
          <div
            key={item.id}
            className="relative aspect-square max-h-60 w-full overflow-hidden rounded-lg bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${item.imageUrl})`,
            }}
          >
            <div className="absolute inset-0 flex flex-col justify-between gap-5 bg-black/70 p-5 text-white">
              <div className="space-y-5">
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="line-clamp-4">{item.description}</p>
              </div>
              <Button
                asChild
                variant="ghost"
                className="self-end"
              >
                <Link href={`/dashboard/news/${item.id}`}>
                  Lire la suite
                  <ArrowRightIcon />
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsPage;

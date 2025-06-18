import Link from "next/link";
import Image from "next/image";

const resources = [
  {
    id: 1,
    title: "Ressource 1",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    imageUrl: "/images/learning-1.svg",
    bgColor: "oklch(63.7% 0.237 25.331)",
  },
  {
    id: 2,
    title: "Ressource 2",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    imageUrl: "/images/learning-2.svg",
    bgColor: "oklch(72.3% 0.219 149.579)",
  },
  {
    id: 3,
    title: "Ressource 3",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    imageUrl: "/images/learning-2.svg",
    bgColor: "oklch(79.5% 0.184 86.047)",
  },
  {
    id: 4,
    title: "Ressource 4",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    imageUrl: "/images/learning-1.svg",
    bgColor: "oklch(62.7% 0.265 303.9)",
  },
];

const LearningPage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-5 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Apprentissage
        </h1>
        <p className="text-muted-foreground text-center font-medium">
          Sélectionnez une ressource à apprendre
        </p>
      </div>

      <div className="grid w-full grid-cols-2 gap-2">
        {resources.map((resource) => (
          <Link
            key={resource.id}
            href={`/dashboard/learning/${resource.id}`}
            className="flex aspect-square w-full flex-col gap-5 rounded-lg px-5 py-6"
            style={{
              backgroundColor: resource.bgColor,
            }}
          >
            <div className="relative aspect-square max-h-60 w-full">
              <Image
                fill
                src={resource.imageUrl}
                alt={`${resource.title}'s image`}
              />
            </div>
            <p className="text-center text-sm font-medium text-white">
              {resource.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LearningPage;

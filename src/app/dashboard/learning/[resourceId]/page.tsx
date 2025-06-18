import { Fragment } from "react";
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

        {Array.from({ length: 3 }).map((_, index) => (
          <Fragment key={index}>
            <p className="text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default LearningResourcePage;

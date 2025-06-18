import { QuizForm } from "@/modules/quiz/forms/quiz-form";

const QuizPage = () => {
  return (
    <div className="bg-card text-card-foreground flex max-h-[80vh] flex-col items-center gap-10 overflow-auto rounded-xl border p-5 shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-primary text-center text-lg font-bold">
          Quiz - Sécurité routière
        </h1>
        <p className="text-muted-foreground text-center text-sm font-medium">
          Cochez toutes les réponses qui vous semblent correctes
        </p>
      </div>

      <QuizForm />
    </div>
  );
};

export default QuizPage;

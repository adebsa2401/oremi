import { AuthForm } from "@/modules/auth/forms/auth-form";

const AuthPage = () => {
  return (
    <div className="bg-background fixed inset-x-0 bottom-0 flex flex-col gap-5 rounded-t-4xl p-5">
      <h1 className="text-2xl font-bold">Bienvenue !</h1>
      <p className="text-muted-foreground">
        Entrez votre numéro de téléphone et profitez de votre assurance santé
        simple
      </p>

      <AuthForm />

      <p className="text-center text-xs font-medium">
        J&apos;ai lu et j&apos;accepte les conditions d&apos;utilisations et de
        confidentialité
      </p>
    </div>
  );
};

export default AuthPage;

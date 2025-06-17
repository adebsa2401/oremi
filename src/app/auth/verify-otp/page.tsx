import { VerifyOtpForm } from "@/modules/auth/forms/verify-otp-form";

const AuthPage = () => {
  return (
    <div className="bg-background fixed inset-x-0 bottom-0 flex flex-col gap-5 rounded-t-4xl p-5">
      <h1 className="text-2xl font-bold">Entrez le code de confirmation</h1>
      <p className="text-muted-foreground">
        Nous avons envoyé un code à 6 chiffres au +22901XXXX6410
      </p>

      <VerifyOtpForm />

      <p className="text-center text-xs font-medium">
        J&apos;ai lu et j&apos;accepte les conditions d&apos;utilisations et de
        confidentialité
      </p>
    </div>
  );
};

export default AuthPage;

"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircleIcon } from "lucide-react";

const questions = [
  {
    id: "1",
    question: "Que fairez-vous si vous êtes victime d'un sinistre ?",
    options: [
      { id: "1", label: "Appeler les secours" },
      { id: "2", label: "Contacter votre assureur" },
      { id: "3", label: "Ignorer le sinistre" },
      { id: "4", label: "Prendre des photos des dégâts" },
    ],
  },

  {
    id: "2",
    question: "Comment réagiriez-vous en cas d'accident de voiture ?",
    options: [
      { id: "1", label: "Échanger les informations avec l'autre conducteur" },
      { id: "2", label: "Fuir les lieux de l'accident" },
      { id: "3", label: "Appeler la police" },
      { id: "4", label: "Faire un constat amiable" },
    ],
  },
];

export const QuizForm = () => {
  const form = useForm();

  return (
    <Form {...form}>
      <form className="w-full space-y-10">
        <h2 className="text-center text-lg font-semibold">
          {questions[0].question}
        </h2>

        <div className="space-y-5 pl-5">
          {questions[0].options.map((option) => (
            <FormField
              key={option.id}
              control={form.control}
              name={`question-${questions[0].id}-${option.id}`}
              render={({ field }) => (
                <FormItem className="flex items-center space-x-3">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={(checked) => field.onChange(checked)}
                    />
                  </FormControl>
                  <FormLabel className="text-sm">{option.label}</FormLabel>
                </FormItem>
              )}
            />
          ))}
        </div>

        <Alert className="border-secondary text-secondary">
          <CheckCircleIcon />
          <AlertDescription className="text-secondary">
            Correct ! Vous avez sélectionné les bonnes réponses.
          </AlertDescription>
        </Alert>

        <Button
          size="lg"
          className="w-full rounded-full"
        >
          Vérifier mes choix
        </Button>
      </form>
    </Form>
  );
};

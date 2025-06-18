"use client";

import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DateInput } from "@/components/ui/date-input";
import { TextAndVoiceInput } from "@/modules/shared/ui/text-and-voice-input";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export const SinisterForm = () => {
  const form = useForm();
  const { step } = useParams<{ step: string }>();

  return (
    <Form {...form}>
      <form className="w-full space-y-10">
        <div className="space-y-5">
          <h2 className="text-primary font-semibold">Détails</h2>
          <FormField
            control={form.control}
            name="eventDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Date du sinistre</FormLabel>
                <FormControl>
                  <DateInput
                    placeholderText="Date du sinistre"
                    value={field.value}
                    onChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="eventType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">
                  De quel type de sinistre s&apos;agit t&apos;il ?
                </FormLabel>
                <FormControl>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="De quel type de sinistre s’agit t’il ?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="accident">Accident</SelectItem>
                      <SelectItem value="rob">Vol</SelectItem>
                      <SelectItem value="fire">Incendie</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="space-y-5">
          <h2 className="text-primary font-semibold">
            Que s&apos;est-il passé ?
          </h2>
          <FormField
            control={form.control}
            name="eventCircumstances"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">
                  Décris les circonstances de l&apos;incident
                </FormLabel>
                <FormControl>
                  <TextAndVoiceInput
                    {...field}
                    placeholder="Décris les circonstances de l’incident"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="eventDamage"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">
                  Décris les dégats de l&apos;incident
                </FormLabel>
                <FormControl>
                  <TextAndVoiceInput
                    {...field}
                    placeholder="Décris les dégâts de l’incident"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="space-y-5">
          <h2 className="text-primary font-semibold">
            Télécharger ici les images des dégats
          </h2>
          <FormField
            control={form.control}
            name="eventImages"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">
                  Télécharger ici les images des dégats
                </FormLabel>

                <div className="flex flex-wrap items-center gap-2">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <div
                      key={index}
                      className="relative size-14"
                    >
                      <Image
                        fill
                        src="/images/img-placeholder.svg"
                        alt="Image placeholder"
                      />
                    </div>
                  ))}
                </div>

                <FormControl>
                  <label className="border-muted-foreground flex flex-col items-center gap-3 rounded-md border border-dashed p-5">
                    <div className="relative size-14">
                      <Image
                        fill
                        src="/images/img-placeholder.svg"
                        alt="Image placeholder"
                      />
                    </div>
                    <p className="text-muted-foreground text-center text-xs font-medium">
                      Ajouter les images des dégats causés
                    </p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="bg-muted text-primary text-xs"
                    >
                      Ajouter
                      <PlusIcon />
                    </Button>
                    <input
                      type="file"
                      className="sr-only"
                      onChange={field.onChange}
                    />
                  </label>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button
          asChild
          size="lg"
          className="w-full rounded-full"
        >
          <Link href={`/dashboard/sinister/new/${Number(step) + 1}`}>
            Continuer
          </Link>
        </Button>
      </form>
    </Form>
  );
};

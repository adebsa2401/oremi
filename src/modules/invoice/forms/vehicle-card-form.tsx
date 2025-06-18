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
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export const VehicleCardForm = () => {
  const form = useForm();
  const { step } = useParams<{ step: string }>();

  return (
    <Form {...form}>
      <form className="space-y-10">
        <FormField
          control={form.control}
          name="registrationCard"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">
                Ajouter une photo de votre carte grise
              </FormLabel>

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
                    Ajouter une photo de votre carte grise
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

        <Button
          asChild
          size="lg"
          className="w-full rounded-full"
        >
          <Link href={`/dashboard/invoice/auto/${Number(step) + 1}`}>
            Continuer
          </Link>
        </Button>
      </form>
    </Form>
  );
};

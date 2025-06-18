"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { useCallback } from "react";
import { useRouter } from "next/navigation";

export const AuthForm = () => {
  const form = useForm();
  const router = useRouter();

  const handleSubmit = useCallback(() => {
    router.push("/auth/verify-otp");
  }, [router]);

  return (
    <Form {...form}>
      <form
        className="space-y-5"
        onSubmit={form.handleSubmit(handleSubmit)}
      >
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Votre numéro de téléphone</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          size="lg"
          className="w-full rounded-full"
        >
          Continuer
        </Button>
      </form>
    </Form>
  );
};

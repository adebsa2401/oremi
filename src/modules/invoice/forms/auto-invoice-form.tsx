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
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Input } from "@/components/ui/input";

export const AutoInvoiceForm = () => {
  const form = useForm();
  const { step } = useParams<{ step: string }>();

  return (
    <Form {...form}>
      <form className="w-full space-y-10">
        <div className="space-y-5">
          <h2 className="text-primary font-semibold">Véhicule</h2>
          <FormField
            control={form.control}
            name="initialValue"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Valeur du véhicule (XOF)</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Valeur du véhicule (XOF)"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="space-y-5">
          <h2 className="text-primary font-semibold">Zone de résidence</h2>
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ville / commune de résidence</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Ville / commune de résidence"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Adresse</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Adresse"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="space-y-5">
          <h2 className="text-primary font-semibold">Profession</h2>
          <FormField
            control={form.control}
            name="work"
            render={({ field }) => (
              <FormItem>
                <FormLabel>À quelle catégorie appartenez-vous ?</FormLabel>
                <FormControl>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="jobless">Sans emploi</SelectItem>
                      <SelectItem value="spouse">Conjoint au foyer</SelectItem>
                      <SelectItem value="retired">Retraité</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="space-y-5">
          <h2 className="text-primary font-semibold">Contrat</h2>
          <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Durée du contrat</FormLabel>
                <FormControl>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="semestrial">6 mois</SelectItem>
                      <SelectItem value="annual">1 an</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="startDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date de début du contrat</FormLabel>
                <FormControl>
                  <DateInput
                    placeholderText="Date de début du contrat"
                    value={field.value}
                    onChange={field.onChange}
                  />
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
          <Link href={`/dashboard/invoice/auto/${Number(step) + 1}`}>
            Continuer
          </Link>
        </Button>
      </form>
    </Form>
  );
};

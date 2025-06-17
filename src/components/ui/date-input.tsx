import React from "react";
import { cn } from "@/lib/utils";
import DatePicker, { DatePickerProps, registerLocale } from "react-datepicker";
import { enUS } from "date-fns/locale/en-US";
import "react-datepicker/dist/react-datepicker.css";

registerLocale("en", enUS);

type DateInputProps = Omit<DatePickerProps, "value"> & {
  value?: DatePickerProps["selected"];
};

const DateInput = ({
  className,
  wrapperClassName,
  value,
  ...props
}: DateInputProps) => {
  return (
    // @ts-expect-error - types mismatch
    <DatePicker
      selected={value}
      dateFormat="dd/MM/yyyy"
      wrapperClassName={cn("!flex", wrapperClassName)}
      className={cn(
        "border-input placeholder:text-muted-foreground focus-visible:ring-ring bg-background ring-offset-background flex h-12 w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
};

export { DateInput, type DateInputProps };

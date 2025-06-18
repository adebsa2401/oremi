import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { MicIcon, TrashIcon } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";

export const TextAndVoiceInput = ({
  className,
  ...props
}: React.ComponentProps<"textarea">) => {
  return (
    <div>
      <Textarea
        rows={5}
        {...props}
        className={cn("resize-none rounded-t-md rounded-b-none", className)}
      />
      <div className="bg-primary flex flex-col gap-5 rounded-b-md p-5">
        <div className="flex items-center justify-between gap-5 rounded-full border px-3 py-2">
          <div className="h-10 flex-1 bg-[url(/images/audio-waves.svg)]" />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="size-8 rounded-full"
          >
            <TrashIcon />
          </Button>
        </div>
        <div className="flex items-center justify-between gap-5">
          <div className="h-10 flex-1 bg-[url(/images/audio-waves.svg)]" />
          <button
            type="button"
            className="bg-secondary text-secondary-foreground active:after:bg-secondary relative inline-flex size-8 items-center justify-center rounded-full p-2 transition after:absolute after:inset-0 after:rounded-full active:scale-125 active:after:animate-ping"
          >
            <MicIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

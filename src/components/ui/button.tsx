import * as React from "react";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

function Button({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(
        "border-ink hover:border-deep-green hover:bg-deep-green hover:text-cream focus-visible:outline-gold inline-flex shrink-0 cursor-pointer items-center justify-center border px-7 py-3.5 text-[14px] font-semibold tracking-[0.08em] whitespace-nowrap uppercase transition-colors duration-300 select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Button };

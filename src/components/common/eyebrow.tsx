import { cn } from "@/lib/utils";

export function Eyebrow({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("text-gold font-serif text-[15px] tracking-[0.2em]", className)}
      {...props}
    />
  );
}

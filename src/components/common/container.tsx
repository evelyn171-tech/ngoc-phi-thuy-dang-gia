import { cn } from "@/lib/utils";

const MAX_WIDTHS = {
  wide: "max-w-[1280px]",
  contact: "max-w-[1100px]",
  narrow: "max-w-[900px]",
  prose: "max-w-[640px]",
} as const;

interface ContainerProps extends React.ComponentProps<"div"> {
  size?: keyof typeof MAX_WIDTHS;
}

export function Container({ size = "wide", className, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-6 md:px-10", MAX_WIDTHS[size], className)}
      {...props}
    />
  );
}

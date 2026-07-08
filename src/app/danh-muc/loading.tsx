import { Container } from "@/components/common/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function ListingLoading() {
  return (
    <Container className="pt-16 pb-[140px]">
      <div className="mb-14 flex justify-center">
        <Skeleton className="h-9 w-64" />
      </div>

      <div className="mb-16 flex justify-center gap-8">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-5 w-20" />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-3.5">
            <Skeleton className="aspect-[4/5] w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        ))}
      </div>
    </Container>
  );
}

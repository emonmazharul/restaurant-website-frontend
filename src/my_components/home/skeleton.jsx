import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonItem(serial) {
  return (
    <div className="flex space-x-4">
      <div className="space-y-2">
        <Skeleton className="h-[100px] bg-gray-200 w-[250px]" />
        <Skeleton className="h-4 bg-gray-200 w-[200px]" />
        <Skeleton className="h-4 hidden md:block bg-gray-200 w-[200px]" />
        <Skeleton className="h-4 hidden md:block bg-gray-200 w-[200px]" />
      </div>
    </div>
  );
}

export function MenuSkeleton() {
  return (
    <div className="md:w-[1200px] md:mx-auto my-10 md:mt-20">
      <div className="flex flex-col md:flex-row gap-4 items-center  justify-center">
        <SkeletonItem />
        <SkeletonItem />
        <SkeletonItem />
      </div>
    </div>
  );
}

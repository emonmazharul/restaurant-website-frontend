import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function LoginSkeleton() {
  return (
    <div className="flex items-center justify-center min-h-[80vh] md:min-h-screen bg-gray-50 px-4 sm:px-6 md:px-8">
      <Card className="w-full max-w-sm sm:max-w-md shadow-xl rounded-2xl">
        <CardContent className="px-6 sm:px-8 space-y-2 py-4">
          <Skeleton className="h-[100px] bg-gray-200 w-full" />
          <Skeleton className="h-[60px] bg-gray-200 w-full" />
          <Skeleton className="h-[40px] bg-gray-200 w-full" />
        </CardContent>
      </Card>
    </div>
  );
}

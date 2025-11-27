import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { miniumOrder } from "../../lib/info";

export function MinimumOrderAlert() {
  return (
    <Alert id="minimumOrderAlert" className="my-3">
      <Info className="h-4 w-4" />
      <AlertTitle>Note</AlertTitle>
      <AlertDescription>
        Minimum order should be £{miniumOrder}.
      </AlertDescription>
    </Alert>
  );
}

import { AlertCircleIcon, CheckCircle2Icon, PopcornIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function ErrorAlert({ errorMessage }) {
  return (
    <>
      <Alert className="text-left" variant="destructive">
        <AlertCircleIcon />
        <AlertTitle>{errorMessage}</AlertTitle>
      </Alert>
    </>
  );
}

export function SuccessAlert({ successMessage }) {
  return (
    <Alert className="text-left">
      <CheckCircle2Icon />
      <AlertTitle>{successMessage}</AlertTitle>
    </Alert>
  );
}

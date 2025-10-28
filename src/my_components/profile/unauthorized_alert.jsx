import { Link } from "react-router-dom";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export function UnauthorizedAlert() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <Alert className="max-w-md w-full border-red-500/50 bg-red-50 dark:bg-red-950">
        <ShieldAlert className="h-5 w-5 text-red-500" />
        <AlertTitle className="text-red-600 font-semibold mt-2">
          Unauthorized Access
        </AlertTitle>
        <AlertDescription className="text-sm text-gray-700 dark:text-gray-300 mt-1">
          You are not authorized to view this page. Please log in or contact the
          administrator for access.
        </AlertDescription>
      </Alert>

      <Button className="mt-6" variant="default">
        <Link to="/login">Go to Login</Link>
      </Button>
    </div>
  );
}

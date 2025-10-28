import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-orange-50 to-yellow-100 px-4">
      <Card className="w-full max-w-md shadow-lg rounded-2xl text-center">
        <CardContent className="py-10">
          <h1 className="text-6xl font-bold text-orange-600 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Page Not Found
          </h2>
          <p className="text-gray-500 mb-6">
            Oops! The page you’re looking for doesn’t exist. Maybe you want to
            check out our delicious menu instead?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              onClick={() => navigate("/")}
              className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white"
            >
              Go to Homepage
            </Button>
            <Button
              onClick={() => navigate("/menu")}
              variant="outline"
              className="w-full sm:w-auto border-orange-600 text-orange-600 hover:bg-orange-50"
            >
              View Menu
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

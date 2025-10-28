import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function OrderFailed() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-50 to-rose-100 px-4">
      <Card className="w-full max-w-md shadow-lg rounded-2xl text-center">
        <CardContent className="py-10">
          <div className="flex justify-center mb-4">
            <XCircle className="w-20 h-20 text-red-600" />
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Order Failed
          </h1>

          <p className="text-gray-600 mb-6">
            Sorry 😔 Something went wrong while placing your order. Please try
            again or contact our support team if the issue persists.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              onClick={() => navigate("/menu")}
              className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white"
            >
              Try Again
            </Button>

            <Button
              onClick={() => navigate("/#contacts")}
              variant="outline"
              className="w-full sm:w-auto border-red-600 text-red-600 hover:bg-red-50"
            >
              Contact Support
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

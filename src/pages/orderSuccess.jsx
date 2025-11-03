import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 px-4">
      <Card className="w-full max-w-md shadow-lg rounded-2xl text-center">
        <CardContent className="py-10">
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="w-20 h-20 text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-500 mb-2">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-600 mb-6">
            Congratulations! 🎉 Your order has been received and is now being
            prepared. We’ll notify you once it’s ready for pickup or delivery.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              onClick={() => navigate("/")}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white"
            >
              Back to Home
            </Button>

            <Button
              onClick={() => navigate("/menu")}
              variant="outline"
              className="w-full sm:w-auto border-green-600 text-green-600 hover:bg-green-50"
            >
              View Menu
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

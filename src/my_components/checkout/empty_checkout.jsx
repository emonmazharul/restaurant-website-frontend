import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function EmptyCart() {
  const navigate = useNavigate();

  return (
    <Card id="checkout-empty-card" className="shadow-md flex-1">
      <CardHeader>
        <CardTitle>You have empty cart</CardTitle>
      </CardHeader>
      <CardContent>
        <Button
          onClick={() => navigate("/menu")}
          className="hover:bg-gray-200"
          variant="secondary"
          style={{ cursor: "pointer" }}
        >
          Visit Menu Page
        </Button>
      </CardContent>
    </Card>
  );
}

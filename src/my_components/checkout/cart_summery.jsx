import { useNavigate } from "react-router-dom";
import { ArrowBigLeft } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function CartSummery({ cart, totalPrice, orderType }) {
  const navigate = useNavigate();
  return (
    <Card className="shadow-md flex-1">
      <CardHeader>
        <div className="my-3 md:my-4">
          <Button
            onClick={() => navigate("/menu")}
            className="hover:bg-gray-200 dark:hover:bg-gray-700"
            variant="secondary"
            style={{ cursor: "pointer" }}
          >
            <ArrowBigLeft />
            Back to Cart
          </Button>
        </div>
        <CardTitle>Your Order</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {cart.length === 0 ? (
          <p id="empty-cart-notice" className="text-sm text-gray-500">Your cart is empty.</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="flex justify-between border-b pb-2">
              <div>
                <p className="font-medium">
                  {item.quantity} × {item.name}
                </p>
              </div>
              <p>£{(item.quantity * item.price).toFixed(2)}</p>
            </div>
          ))
        )}
      </CardContent>
      <CardFooter className="flex justify-between items-center border-t pt-4">
        <div className="text-left">
          { orderType === "delivery" && cart.length > 0 ? (
            <span id="delivery-charge-notice" className="text-foreground text-sm">
              Including delivery charge
            </span>
          ): null}
        <p className="font-semibold">Total</p>
        </div>
        {
          cart.length && <p className="text-lg font-bold"> {totalPrice.toFixed(2)} </p>
        }
      </CardFooter>
    </Card>
  );
}

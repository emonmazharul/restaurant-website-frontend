import { Button } from "@/components/ui/button";
import { useContext, useState, useEffect } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Card, CardContent } from "@/components/ui/card";
import { printOrder } from "../../lib/print_order";
import { AdminContext } from "../../context/adminContext";
import { ErrorAlert } from "../login_alert";
export function ActionDialog({ order }) {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [btnText, setBtnText] = useState("Print");
  const { adminActions } = useContext(AdminContext);

  const handleConfirmation = async () => {
    if (order.checkedByAdmin) {
      printOrder(order);
      return;
    }
    setBtnText("Loading...");
    const response = await adminActions.confirmOrder(order.orderId);
    printOrder(order);
    setBtnText("Print");
    if (response.error) return setError(response.message);
    if (response.success) return setSuccess(response.message);
  };

  useEffect(() => {
    let timer = setTimeout(() => {
      setError("");
      setSuccess("");
    }, 5000);
    return () => clearTimeout(timer);
  }, [success, error]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Update the order/print it and mark as checked
          </DialogDescription>
        </DialogHeader>
        <Card className="border-none shadow-none">
          <CardContent className="space-y-4">
            {/* Customer Info */}
            <div>
              <h3 className="font-semibold text-lg mb-2">
                Customer Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                <p>
                  <span className="font-medium">Name:</span> {order.fullName}
                </p>
                <p>
                  <span className="font-medium">Email:</span> {order.email}
                </p>
                <p>
                  <span className="font-medium">Email:</span> {order.phone}
                </p>
                <p className="sm:col-span-2">
                  <span className="font-medium">Address:</span>{" "}
                  {order.fullAddress}
                </p>
                <p className="sm:col-span-2">
                  <span className="font-medium">post code:</span>{" "}
                  {order.postCode}
                </p>
              </div>
            </div>

            {/* Dishes */}
            <div>
              <h3 className="font-semibold text-lg mb-2">Ordered Dishes</h3>
              <div className="bg-muted rounded-lg p-3">
                {JSON.parse(order.cart).map((dish, index) => (
                  <div
                    key={index}
                    className="flex justify-between py-2 border-b last:border-none text-sm"
                  >
                    <div>
                      <p className="font-medium">{dish.name}</p>
                      <p className="text-muted-foreground">x{dish.quantity}</p>
                    </div>
                    <p>£{(dish.price * dish.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="border-t pt-3 space-y-3 text-sm">
              <p>
                <span className="font-medium">Order Date:</span>{" "}
                {new Date(order.createdAt).toLocaleString()}
              </p>
              <p>
                <span className="font-medium">Order Type:</span>{" "}
                {order.orderType}
              </p>
              <p className="text-lg font-semibold">
                {" "}
                Payment: {order.paymentMethod === "cash" ? "Cash" : "Paid"}
              </p>
              <p className="text-lg font-semibold mt-2">
                Delivery Time: {order.deliveryTime}
              </p>
              <p className="text-lg font-semibold mt-2">
                Total: £{(100).toFixed(2)}
              </p>
            </div>
          </CardContent>
        </Card>
        {error && <ErrorAlert errorMessage={error} />}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button
            disabled={btnText === "Printing..."}
            onClick={handleConfirmation}
            type="submit"
          >
            {btnText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

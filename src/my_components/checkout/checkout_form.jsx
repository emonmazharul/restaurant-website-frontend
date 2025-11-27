import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { DELIVERY_FEE } from "../../lib/info";

export function CheckoutForm({
  user,
  cart,
  placeOrder,
  totalPrice,
  orderType,
  setOrderType,
}) {
  const [customerInformation, setCustomerInformation] = useState({
    fullName: "",
    email: "",
    phone: "",
    fullAddress: "",
    postCode: "",
    specialRequest: "",
    deliveryTime: "",
  });

  const [isDeliveryASAP, setDeliveryASAP] = useState(false);
  const [checked, setChecked] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(null);

  const [btnTextForOnlinePayment, setBtnTextForOnlinePayment] =
    useState("Pay Now");
  const paymentText = orderType === "collection" ? "Collection" : "Delivery";
  const [btnTextForCashPayment, setBtnTextForCashPayment] =
    useState(`Pay On Delivery`);

  useEffect(() => {
    const paymentText = orderType === "collection" ? "Collection" : "Delivery";
    setBtnTextForCashPayment(`Pay on ${paymentText}`);
  }, [orderType]);

  const handleCustomerInput = (e) => {
    const { id, value } = e.target;
    setCustomerInformation({ ...customerInformation, [id]: value });
  };

  const useProfileInformation = (value) => {
    if (value && user.isAuthenticated) {
      setCustomerInformation({
        ...customerInformation,
        fullName: user.data.fullName,
        email: user.data.email,
        phone: user.data.phone,
        fullAddress: user.data.fullAddress,
        postCode: user.data.postCode,
      });
    } else {
      setCustomerInformation({
        ...customerInformation,
        fullName: "",
        email: "",
        phone: "",
        postCode: "",
        fullAddress: "",
      });
    }
  };

  const handleCheckoutData = async (paymentMethod) => {
    const orderInformation = {
      cart,
      ...customerInformation,
      fullAddress: customerInformation.fullAddress || "nothing",
      postCode: customerInformation.postCode || "nothing",
      deliveryTime: customerInformation.deliveryTime || "ASAP",
      orderType,
      paymentMethod,
      totalPrice,
    };
    await placeOrder(orderInformation);
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    //let both show loading as i dont want to keep other visible and user click on other accidentllay create duplicate order
    setBtnTextForOnlinePayment("Loading...");
    setBtnTextForCashPayment("Loading...");
    // this line will never invoked but keep it if there any mis event happen
    if (!paymentMethod) return alert("Please select a payment method");
    await handleCheckoutData(paymentMethod);
    setBtnTextForOnlinePayment("Pay Now");
    const paymentText = orderType === "collection" ? "Collection" : "Delivery";
    setBtnTextForCashPayment("Pay on " + paymentText);
  };

  return (
    <Card className="shadow-md flex-1">
      <CardHeader>
        <CardTitle>Customer Details</CardTitle>
      </CardHeader>
      <CardContent>
        {user.isAuthenticated && (
          <div className="flex items-center gap-3 my-5">
            <Checkbox
              checked={checked}
              onCheckedChange={(value) => {
                setChecked(value === true);
                useProfileInformation(value);
              }}
              id="user_data"
            />
            <Label htmlFor="user_data">Use Profile Information</Label>
          </div>
        )}
        <form onSubmit={handleCheckout} className="space-y-4">
          {/* Order Type */}
          <div className="space-y-2">
            <Label>Order Type</Label>
            <RadioGroup
              defaultValue="delivery"
              onValueChange={(value) => setOrderType(value)}
              className="flex mt-3 space-x-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="collection" id="collection" />
                <Label htmlFor="collection">Collection</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="delivery" id="delivery" />
                <Label htmlFor="delivery">Delivery</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Common Fields */}
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              onChange={handleCustomerInput}
              value={customerInformation.fullName}
              placeholder="John Doe"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              onChange={handleCustomerInput}
              value={customerInformation.email}
              type="email"
              placeholder="john@example.com"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              onChange={handleCustomerInput}
              value={customerInformation.phone}
              type="tel"
              placeholder="07123 456789"
              required
            />
          </div>
          <div className="flex items-center gap-3 my-5">
            <Checkbox
              checked={isDeliveryASAP}
              onCheckedChange={(value) => {
                handleCustomerInput({
                  target: { id: "deliveryTime", value: "" },
                });
                setDeliveryASAP(value === true);
              }}
              id="deliveryASAP"
            />
            <Label htmlFor="deliveryASAP">{orderType} ASAP</Label>
          </div>
          {isDeliveryASAP == false && (
            <div className="space-y-2">
              <Label htmlFor="deliveryTime">{orderType} time</Label>
              <Input
                id="deliveryTime"
                onChange={handleCustomerInput}
                value={customerInformation.deliveryTime}
                type="time"
                required
              />
            </div>
          )}

          {/* Conditional Delivery Fields */}
          {orderType === "delivery" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="fullAddress">Full Address</Label>
                <Input
                  id="fullAddress"
                  onChange={handleCustomerInput}
                  value={customerInformation.fullAddress}
                  placeholder="123 High Street, Hertfordshire"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="postCode">Postcode</Label>
                <Input
                  id="postCode"
                  onChange={handleCustomerInput}
                  value={customerInformation.postCode}
                  placeholder="AL1 2AB"
                  required
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                🚚 Delivery charge:{" "}
                <span className="font-medium">£{DELIVERY_FEE.toFixed(2)}</span>
              </p>
            </>
          )}

          <div className="space-y-2">
            <Label htmlFor="specialRequest">Any request/note</Label>
            <Textarea
              id="specialRequest"
              onChange={handleCustomerInput}
              value={customerInformation.specialRequest}
              placeholder="Type your message here"
            />
          </div>
          <Separator className="my-4" />

          {/* Payment Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              id="button-online"
              disabled={btnTextForOnlinePayment === "Loading..."} // if it is loading... then it will be disabled,
              type="submit"
              className="w-full sm:w-1/2"
              onClick={() => setPaymentMethod("online")}
            >
              {btnTextForOnlinePayment}
            </Button>
            <Button
              id="button-cash"
              disabled={btnTextForCashPayment === "Loading..."} // if it is loading... then it will be disabled,
              type="submit"
              variant="outline"
              className="w-full sm:w-1/2"
              onClick={() => setPaymentMethod("cash")}
            >
              {btnTextForCashPayment}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

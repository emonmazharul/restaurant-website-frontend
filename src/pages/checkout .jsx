import { useState, useContext, useMemo } from "react";
import { DataContext } from "../context/context";
import { CartSummery } from "../my_components/checkout/cart_summery";
import { CheckoutForm } from "../my_components/checkout/checkout_form";
import { DELIVERY_FEE } from "../lib/info";

export default function CheckoutPage() {
  const {
    cart,
    user,
    actions: { placeOrder },
  } = useContext(DataContext);

  const [orderType, setOrderType] = useState("delivery");

  const totalPrice = useMemo(() => {
    const cartTotal = (cart ?? []).reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
    return orderType === "delivery" ? cartTotal + DELIVERY_FEE : cartTotal;
  }, [cart, orderType]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 md:px-8">
      <div className="flex flex-col lg:flex-row lg:space-x-6 gap-6 max-w-5xl mx-auto">
        {/* Cart Summary */}
        <CartSummery
          cart={cart}
          totalPrice={totalPrice}
          orderType={orderType}
        />

        {/* Checkout Form */}
        {cart.length > 0 ? (
          <CheckoutForm
            user={user}
            cart={cart}
            placeOrder={placeOrder}
            totalPrice={totalPrice}
            orderType={orderType}
            setOrderType={setOrderType}
          />
        ) : null}
      </div>
    </div>
  );
}

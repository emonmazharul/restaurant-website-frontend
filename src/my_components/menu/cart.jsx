import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { MinimumOrderAlert } from "./orderAlert";
import { miniumOrder } from "../../lib/info";
export function Cart({
  cart,
  increaseOrDecreseCartItem,
  deleteItemFromCart,
  cartTotal,
}) {
  return (
    <div className="lg:w-2/6 border rounded-2xl shadow-lg p-4 mt-4 lg:mt-0 lg:sticky lg:top-6 bg-white">
      <h2 className="text-2xl font-bold pb-2">Your Cart</h2>
      <div className="space-y-3 max-h-[70vh] overflow-y-auto">
        {cart.length === 0 ? (
          <p className="text-gray-500">Cart is empty</p>
        ) : (
          cart.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b pb-2"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full text-sm"
                    onClick={() => increaseOrDecreseCartItem(item, "dec")}
                  >
                    –
                  </Button>
                  <span className="w-5 text-center font-semibold">
                    {item.quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full text-sm"
                    onClick={() => increaseOrDecreseCartItem(item, "inc")}
                  >
                    +
                  </Button>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-cyan-800 font-semibold">
                  £{(item.quantity * item.price).toFixed(2)}
                </span>
                <Button
                  onClick={() => deleteItemFromCart(item.id)}
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full text-red-600 border-red-500 hover:bg-red-50 mt-1"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
      {cartTotal < miniumOrder && <MinimumOrderAlert />}
      <Link
        to="/checkout"
        className="border border-orange-100 shadow-sm bg-orange-50 rounded-lg p-4 mt-4 flex items-center justify-between"
      >
        <p className="font-semibold text-lg text-orange-900">
          Total: £{cartTotal.toFixed(2)}
        </p>
        <Button
          disabled={cartTotal < miniumOrder}
          className="rounded-full px-5 bg-orange-700 hover:bg-orange-900 text-white"
        >
          Checkout
        </Button>
      </Link>
    </div>
  );
}

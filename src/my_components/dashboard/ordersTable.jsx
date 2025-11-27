import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "../../components/ui/button";
import { ActionDialog } from "./dialog";

const OrdersTable = ({ orders }) => {
  console.log(orders);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b text-left">
              {/* <th className="p-2">Order ID</th> */}
              <th className="p-2">Customer</th>
              <th className="p-2">Date</th>
              <th className="p-2">Type</th>
              <th className="p-2">Payment</th>
              <th className="p-2">Checked</th>
              <th className="p-2">Admin</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className={`border-b hover:bg-gray-50 dark:hover:bg-gray-800 ${
                  !order.checkedByAdmin ? "border-r-4 border-green-500" : ""
                }`}
              >
                {/* <td className="p-2">{order.orderId}</td> */}
                <td className="p-2">{order.fullName}</td>
                <td
                  className="p-2"
                  style={{
                    borderBottom:
                      new Date(order.created_at).toDateString() ===
                      new Date().toDateString()
                        ? "2px solid yellogreen"
                        : "",
                  }}
                >
                  {new Date(order.created_at).toDateString()}
                </td>
                <td className="p-2">{order.orderType}</td>
                <td className="p-2">{order.paymentMethod}</td>
                <td className="p-2">{order.checkedByAdmin ? "✅" : "❌"}</td>
                <td className="p-2">
                  <ActionDialog order={order} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
};

export default OrdersTable;

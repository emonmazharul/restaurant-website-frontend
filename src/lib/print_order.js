export function printOrder(order) {
  const orderDate = new Date(order.createdAt).toLocaleString();
  const cart = JSON.parse(order.cart);

  const itemsHTML = cart
    .map(
      (item) => `
        <tr>
          <td>${item.name}</td>
          <td>${item.quantity}</td>
          <td>£${item.price.toFixed(2)}</td>
        </tr>
      `,
    )
    .join("");

  const total = cart
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Order ${order.orderId}</title>
        <style>
          body {
            font-family: "Courier New", monospace;
            margin: 20px;
            color: #222;
          }
          h1, h2 {
            text-align: center;
            margin: 0;
          }
          h1 { font-size: 20px; }
          h2 { font-size: 16px; margin-top: 10px; }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
          }
          td {
            padding: 6px;
            border-bottom: 1px dashed #aaa;
          }
          .total {
            text-align: right;
            font-weight: bold;
          }
          .section {
            margin-top: 10px;
          }
          .special {
            background: #f7f7f7;
            padding: 8px;
            margin-top: 10px;
            border-radius: 5px;
          }
          @media print {
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <h1>🍛 RESTAURANT ORDER TICKET</h1>
        <h2>Order #${order.orderId}</h2>
        <p><strong>Date:</strong> ${orderDate}</p>
        <p><strong>Order Type:</strong> ${order.orderType}</p>
        <p><strong>Payment:</strong> ${order.paymentMethod}</p>
        ${
          order.fullAddress
            ? `<p><strong>Address:</strong> ${order.fullAddress}, ${order.postCode || ""}</p>`
            : ""
        }
        ${
          order.orderType === "delivery"
            ? `<p><strong>Delivery Time:</strong> ASAP</p>`
            : ""
        }
        <p><strong>Customer:</strong> ${order.fullName}</p>

        <div class="section">
          <table>
            <thead>
              <tr><td><strong>Item</strong></td><td><strong>Qty</strong></td><td><strong>Price</strong></td></tr>
            </thead>
            <tbody>${itemsHTML}</tbody>
          </table>
          <p class="total">Total: £${total}</p>
        </div>

        ${
          order.specialRequest
            ? `<div class="special"><strong>Special Request:</strong> ${order.specialRequest}</div>`
            : ""
        }
      </body>
    </html>
  `;
  // Create a Blob for the new document
  const blob = new Blob([htmlContent], { type: "text/html" });
  const url = URL.createObjectURL(blob);

  // Open a new window and load the Blob as its content
  const printWindow = window.open(url, "_blank", "width=600,height=800");

  if (printWindow) {
    // Wait until it finishes loading before printing
    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();

      // Cleanup
      URL.revokeObjectURL(url);
    };
  }
}

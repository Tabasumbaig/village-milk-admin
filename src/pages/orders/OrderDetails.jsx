// src/pages/orders/OrderDetails.jsx
import { useNavigate, useParams } from "react-router-dom";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";

// Dummy orders
const MOCK_ORDERS = [
  {
    id: 1,
    userName: "Rahul Sharma",
    userPhone: "9876543210",
    totalAmount: 250.5,
    deliveryDate: "2025-12-06",
    deliverySlot: "MORNING",
    status: "PENDING",
    createdAt: "2025-12-05 10:30",
  },
  {
    id: 2,
    userName: "Ayesha Khan",
    userPhone: "9998887776",
    totalAmount: 400,
    deliveryDate: "2025-12-06",
    deliverySlot: "EVENING",
    status: "DELIVERED",
    createdAt: "2025-12-04 09:10",
  },
];

// Dummy items for each order
const MOCK_ITEMS = [
  {
    id: 1,
    orderId: 1,
    productName: "Cow Milk 1L",
    quantity: 2,
    unitPrice: 50,
  },
  {
    id: 2,
    orderId: 1,
    productName: "Buffalo Milk 1L",
    quantity: 3,
    unitPrice: 50.5,
  },
  {
    id: 3,
    orderId: 2,
    productName: "Cow Milk 1L",
    quantity: 4,
    unitPrice: 50,
  },
];

const statusVariant = (status) => {
  switch (status) {
    case "PENDING":
      return "warning";
    case "DELIVERED":
      return "success";
    case "CANCELLED":
      return "danger";
    default:
      return "default";
  }
};

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const orderId = Number(id);
  const order = MOCK_ORDERS.find((o) => o.id === orderId);

  if (!order) {
    return (
      <div className="space-y-4">
        <Button variant="ghost" onClick={() => navigate(-1)}>
          ← Back
        </Button>
        <Card className="p-4">
          <p className="text-sm text-rose-600 font-medium">
            Order not found.
          </p>
        </Card>
      </div>
    );
  }

  const items = MOCK_ITEMS.filter((i) => i.orderId === order.id);

  return (
    <div className="space-y-4">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-slate-800">
            Order Details
          </h2>
          <p className="text-sm text-slate-500">Order ID: #{order.id}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => navigate(-1)}>
            ← Back
          </Button>
          {/* future: status change / cancel actions */}
          {/* <Button>Mark as Delivered</Button> */}
        </div>
      </div>

      {/* Grid: Order info + Customer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Order info */}
        <Card className="p-4 lg:col-span-2">
          <h3 className="text-sm font-semibold text-slate-700 mb-3">
            Order Info
          </h3>
          <div className="space-y-3 text-sm">
            <Row label="Order ID">#{order.id}</Row>
            <Row label="Status">
              <Badge variant={statusVariant(order.status)}>
                {order.status}
              </Badge>
            </Row>
            <Row label="Total Amount">
              ₹ {order.totalAmount.toFixed(2)}
            </Row>
            <Row label="Delivery Date">{order.deliveryDate}</Row>
            <Row label="Delivery Slot">{order.deliverySlot}</Row>
            <Row label="Created At">{order.createdAt}</Row>
          </div>
        </Card>

        {/* Customer info */}
        <Card className="p-4">
          <h3 className="text-sm font-semibold text-slate-700 mb-3">
            Customer
          </h3>
          <div className="space-y-3 text-sm">
            <Row label="Name">{order.userName}</Row>
            <Row label="Phone">{order.userPhone}</Row>
            <p className="text-xs text-slate-500">
              (Yaha baad me userId se direct Users table se data aa sakta hai.)
            </p>
          </div>
        </Card>
      </div>

      {/* Items table */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">
          Order Items
        </h3>
        {items.length === 0 ? (
          <p className="text-sm text-slate-500">No items found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <Th>Item</Th>
                  <Th>Qty</Th>
                  <Th>Unit Price (₹)</Th>
                  <Th>Subtotal (₹)</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <Td>{item.productName}</Td>
                    <Td>{item.quantity}</Td>
                    <Td>{item.unitPrice.toFixed(2)}</Td>
                    <Td>
                      {(item.quantity * item.unitPrice).toFixed(2)}
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};

const Row = ({ label, children }) => (
  <div className="flex items-center justify-between gap-4">
    <span className="text-slate-500">{label}</span>
    <span className="font-medium text-slate-800 text-right">
      {children}
    </span>
  </div>
);

const Th = ({ children, className = "" }) => (
  <th
    className={`px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 ${className}`}
  >
    {children}
  </th>
);

const Td = ({ children, className = "" }) => (
  <td className={`px-4 py-2 align-middle text-slate-700 ${className}`}>
    {children}
  </td>
);

export default OrderDetails;

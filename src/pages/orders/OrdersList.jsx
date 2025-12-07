// src/pages/orders/OrdersList.jsx
import { useNavigate } from "react-router-dom"; // 👈 NEW
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import Input from "../../components/ui/Input.jsx";
import Select from "../../components/ui/Select.jsx";

// Mock data – later replace with API data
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

const OrdersList = () => {
  const navigate = useNavigate();                          // 👈 NEW

  // In future: state for filters, fetch data, etc.
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-slate-800">Orders</h2>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="text-xs font-medium text-slate-500">
              Search (Order ID / Name / Phone)
            </label>
            <Input placeholder="e.g. 101 or Rahul" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">
              Status
            </label>
            <Select defaultValue="">
              <option value="">All</option>
              <option value="PENDING">Pending</option>
              <option value="DELIVERED">Delivered</option>
              <option value="CANCELLED">Cancelled</option>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">
              Delivery Slot
            </label>
            <Select defaultValue="">
              <option value="">All</option>
              <option value="MORNING">Morning</option>
              <option value="EVENING">Evening</option>
            </Select>
          </div>
          <div className="flex items-end justify-end gap-2">
            <Button variant="outline">Reset</Button>
            <Button>Apply</Button>
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <Th>Order ID</Th>
                <Th>Customer</Th>
                <Th>Amount (₹)</Th>
                <Th>Delivery</Th>
                <Th>Slot</Th>
                <Th>Status</Th>
                <Th>Created At</Th>
                <Th className="text-right pr-6">Actions</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_ORDERS.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50">
                  <Td>#{order.id}</Td>
                  <Td>
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-800">
                        {order.userName}
                      </span>
                      <span className="text-xs text-slate-500">
                        {order.userPhone}
                      </span>
                    </div>
                  </Td>
                  <Td>{order.totalAmount.toFixed(2)}</Td>
                  <Td>{order.deliveryDate}</Td>
                  <Td>{order.deliverySlot}</Td>
                  <Td>
                    <Badge variant={statusVariant(order.status)}>
                      {order.status}
                    </Badge>
                  </Td>
                  <Td>{order.createdAt}</Td>
                  <Td className="text-right pr-6">
                    <Button
                      variant="ghost"
                      className="text-xs"
                      onClick={() => navigate(`/orders/${order.id}`)}  // 👈 NEW
                    >
                      View
                    </Button>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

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

export default OrdersList;

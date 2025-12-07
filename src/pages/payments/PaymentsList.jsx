// src/pages/payments/PaymentsList.jsx
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import Input from "../../components/ui/Input.jsx";
import Select from "../../components/ui/Select.jsx";

const MOCK_PAYMENTS = [
  {
    id: 1,
    orderId: 1,
    userName: "Rahul Sharma",
    userPhone: "9876543210",
    amount: 250.5,
    method: "UPI",
    provider: "PhonePe",
    status: "SUCCESS",
    transactionId: "TXN123456",
    createdAt: "2025-12-05 10:35",
  },
  {
    id: 2,
    orderId: 2,
    userName: "Ayesha Khan",
    userPhone: "9998887776",
    amount: 400,
    method: "CARD",
    provider: "Razorpay",
    status: "FAILED",
    transactionId: "TXN654321",
    createdAt: "2025-12-04 09:15",
  },
];

const statusVariant = (status) => {
  switch (status) {
    case "SUCCESS":
      return "success";
    case "FAILED":
      return "danger";
    case "PENDING":
      return "warning";
    default:
      return "default";
  }
};

const PaymentsList = () => {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-slate-800">
          Payments
        </h2>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="text-xs font-medium text-slate-500">
              Search (Order / Name / Phone)
            </label>
            <Input placeholder="e.g. #1 or Rahul..." />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">
              Status
            </label>
            <Select defaultValue="">
              <option value="">All</option>
              <option value="SUCCESS">Success</option>
              <option value="FAILED">Failed</option>
              <option value="PENDING">Pending</option>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">
              Method
            </label>
            <Select defaultValue="">
              <option value="">All</option>
              <option value="UPI">UPI</option>
              <option value="CARD">Card</option>
              <option value="NETBANKING">Netbanking</option>
              <option value="WALLET">Wallet</option>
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
                <Th>Payment ID</Th>
                <Th>Order ID</Th>
                <Th>User</Th>
                <Th>Amount (₹)</Th>
                <Th>Method</Th>
                <Th>Provider</Th>
                <Th>Status</Th>
                <Th>Transaction ID</Th>
                <Th>Created At</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_PAYMENTS.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <Td>#{p.id}</Td>
                  <Td>#{p.orderId}</Td>
                  <Td>
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-800">
                        {p.userName}
                      </span>
                      <span className="text-xs text-slate-500">
                        {p.userPhone}
                      </span>
                    </div>
                  </Td>
                  <Td>{p.amount.toFixed(2)}</Td>
                  <Td>{p.method}</Td>
                  <Td>{p.provider}</Td>
                  <Td>
                    <Badge variant={statusVariant(p.status)}>
                      {p.status}
                    </Badge>
                  </Td>
                  <Td>{p.transactionId}</Td>
                  <Td>{p.createdAt}</Td>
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

export default PaymentsList;

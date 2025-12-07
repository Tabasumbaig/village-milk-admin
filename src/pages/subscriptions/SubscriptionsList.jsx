// src/pages/subscriptions/SubscriptionsList.jsx
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import Input from "../../components/ui/Input.jsx";
import Select from "../../components/ui/Select.jsx";

const MOCK_SUBSCRIPTIONS = [
  {
    id: 1,
    userName: "Rahul Sharma",
    userPhone: "9876543210",
    planName: "Daily Milk Basic",
    status: "ACTIVE",
    startDate: "2025-11-20",
    endDate: "2025-12-20",
    autoRenew: true,
    nextBillingDate: "2025-12-20",
    createdAt: "2025-11-20 10:30",
  },
  {
    id: 2,
    userName: "Ayesha Khan",
    userPhone: "9998887776",
    planName: "Family Milk Pack",
    status: "EXPIRED",
    startDate: "2025-09-01",
    endDate: "2025-10-01",
    autoRenew: false,
    nextBillingDate: null,
    createdAt: "2025-09-01 09:10",
  },
];

const statusVariant = (status) => {
  switch (status) {
    case "ACTIVE":
      return "success";
    case "EXPIRED":
      return "warning";
    case "CANCELLED":
      return "danger";
    case "TRIAL":
      return "info";
    default:
      return "default";
  }
};

const SubscriptionsList = () => {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-slate-800">
          Subscriptions
        </h2>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="text-xs font-medium text-slate-500">
              Search (Name / Phone)
            </label>
            <Input placeholder="e.g. Rahul or 9876..." />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">
              Status
            </label>
            <Select defaultValue="">
              <option value="">All</option>
              <option value="ACTIVE">Active</option>
              <option value="EXPIRED">Expired</option>
              <option value="CANCELLED">Cancelled</option>
              <option value="TRIAL">Trial</option>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">
              Auto-Renew
            </label>
            <Select defaultValue="">
              <option value="">All</option>
              <option value="true">On</option>
              <option value="false">Off</option>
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
                <Th>Sub ID</Th>
                <Th>User</Th>
                <Th>Plan</Th>
                <Th>Status</Th>
                <Th>Start</Th>
                <Th>End</Th>
                <Th>Auto-Renew</Th>
                <Th>Next Billing</Th>
                <Th>Created At</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_SUBSCRIPTIONS.map((sub) => (
                <tr key={sub.id} className="hover:bg-slate-50">
                  <Td>#{sub.id}</Td>
                  <Td>
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-800">
                        {sub.userName}
                      </span>
                      <span className="text-xs text-slate-500">
                        {sub.userPhone}
                      </span>
                    </div>
                  </Td>
                  <Td>{sub.planName}</Td>
                  <Td>
                    <Badge variant={statusVariant(sub.status)}>
                      {sub.status}
                    </Badge>
                  </Td>
                  <Td>{sub.startDate}</Td>
                  <Td>{sub.endDate}</Td>
                  <Td>
                    <Badge variant={sub.autoRenew ? "success" : "default"}>
                      {sub.autoRenew ? "ON" : "OFF"}
                    </Badge>
                  </Td>
                  <Td>{sub.nextBillingDate || "-"}</Td>
                  <Td>{sub.createdAt}</Td>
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

export default SubscriptionsList;

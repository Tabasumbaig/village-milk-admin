// src/pages/plans/SubscriptionPlans.jsx
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import Input from "../../components/ui/Input.jsx";
import Select from "../../components/ui/Select.jsx";

const MOCK_PLANS = [
  {
    id: 1,
    name: "Daily Milk Basic",
    price: 499,
    billingCycle: "MONTHLY",
    durationDays: 30,
    isActive: true,
    createdAt: "2025-10-01 12:00",
  },
  {
    id: 2,
    name: "Family Milk Pack",
    price: 1299,
    billingCycle: "MONTHLY",
    durationDays: 30,
    isActive: true,
    createdAt: "2025-11-10 09:30",
  },
  {
    id: 3,
    name: "Trial Plan",
    price: 99,
    billingCycle: "WEEKLY",
    durationDays: 7,
    isActive: false,
    createdAt: "2025-09-15 08:00",
  },
];

const SubscriptionPlans = () => {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-slate-800">
          Subscription Plans
        </h2>
        {/* Future: plan create modal */}
        {/* <Button>Create Plan</Button> */}
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="text-xs font-medium text-slate-500">
              Search (Name)
            </label>
            <Input placeholder="e.g. Daily, Family..." />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">
              Billing Cycle
            </label>
            <Select defaultValue="">
              <option value="">All</option>
              <option value="DAILY">Daily</option>
              <option value="WEEKLY">Weekly</option>
              <option value="MONTHLY">Monthly</option>
              <option value="YEARLY">Yearly</option>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">
              Status
            </label>
            <Select defaultValue="">
              <option value="">All</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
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
                <Th>Plan ID</Th>
                <Th>Name</Th>
                <Th>Price (₹)</Th>
                <Th>Billing Cycle</Th>
                <Th>Duration</Th>
                <Th>Status</Th>
                <Th>Created At</Th>
                <Th className="text-right pr-6">Actions</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_PLANS.map((plan) => (
                <tr key={plan.id} className="hover:bg-slate-50">
                  <Td>#{plan.id}</Td>
                  <Td>{plan.name}</Td>
                  <Td>{plan.price.toFixed(2)}</Td>
                  <Td>{plan.billingCycle}</Td>
                  <Td>{plan.durationDays} days</Td>
                  <Td>
                    <Badge variant={plan.isActive ? "success" : "danger"}>
                      {plan.isActive ? "ACTIVE" : "INACTIVE"}
                    </Badge>
                  </Td>
                  <Td>{plan.createdAt}</Td>
                  <Td className="text-right pr-6">
                    <Button variant="ghost" className="text-xs">
                      Edit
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

export default SubscriptionPlans;

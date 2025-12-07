// src/pages/users/UserDetails.jsx
import { useNavigate, useParams } from "react-router-dom";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";

// Mock data – same user IDs jo tum UsersList me use kar rahi ho
const MOCK_USERS = [
  {
    id: 1,
    name: "Rahul Sharma",
    phone: "9876543210",
    email: "rahul@example.com",
    role: "USER",
    status: "ACTIVE",
    subscriptionStatus: "ACTIVE",
    createdAt: "2025-11-20 10:30",
    address: "Shivaji Nagar, Pune, Maharashtra",
  },
  {
    id: 2,
    name: "Ayesha Khan",
    phone: "9998887776",
    email: "ayesha@example.com",
    role: "USER",
    status: "BLOCKED",
    subscriptionStatus: "EXPIRED",
    createdAt: "2025-11-15 09:10",
    address: "Bandra West, Mumbai, Maharashtra",
  },
  {
    id: 3,
    name: "Admin User",
    phone: "9000000000",
    email: "admin@example.com",
    role: "ADMIN",
    status: "ACTIVE",
    subscriptionStatus: "NONE",
    createdAt: "2025-10-01 18:45",
    address: "Andheri East, Mumbai, Maharashtra",
  },
];

// Dummy orders for this user
const MOCK_ORDERS = [
  {
    id: 101,
    userId: 1,
    totalAmount: 250.5,
    deliveryDate: "2025-12-06",
    deliverySlot: "MORNING",
    status: "PENDING",
    createdAt: "2025-12-05 10:30",
  },
  {
    id: 102,
    userId: 1,
    totalAmount: 400,
    deliveryDate: "2025-12-04",
    deliverySlot: "EVENING",
    status: "DELIVERED",
    createdAt: "2025-12-03 09:10",
  },
  {
    id: 201,
    userId: 2,
    totalAmount: 180,
    deliveryDate: "2025-11-28",
    deliverySlot: "MORNING",
    status: "DELIVERED",
    createdAt: "2025-11-27 08:00",
  },
];

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const userId = Number(id);
  const user = MOCK_USERS.find((u) => u.id === userId);

  if (!user) {
    return (
      <div className="space-y-4">
        <Button variant="ghost" onClick={() => navigate(-1)}>
          ← Back
        </Button>
        <Card className="p-4">
          <p className="text-sm text-rose-600 font-medium">
            User not found.
          </p>
        </Card>
      </div>
    );
  }

  const userOrders = MOCK_ORDERS.filter((o) => o.userId === user.id);

  return (
    <div className="space-y-4">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-slate-800">
            User Details
          </h2>
          <p className="text-sm text-slate-500">ID: #{user.id}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => navigate(-1)}>
            ← Back
          </Button>
          {/* future: block/unblock actions here */}
          {/* <Button>Block User</Button> */}
        </div>
      </div>

      {/* Grid: Profile + Subscription */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Profile */}
        <Card className="p-4 lg:col-span-2">
          <h3 className="text-sm font-semibold text-slate-700 mb-3">
            Profile
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Name</span>
              <span className="font-medium text-slate-800">
                {user.name}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Phone</span>
              <span className="font-medium text-slate-800">
                {user.phone}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Email</span>
              <span className="font-medium text-slate-800">
                {user.email}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Address</span>
              <span className="font-medium text-slate-800 text-right">
                {user.address}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Role</span>
              <span>
                <Badge
                  variant={user.role === "ADMIN" ? "info" : "default"}
                >
                  {user.role}
                </Badge>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Status</span>
              <span>
                <Badge
                  variant={
                    user.status === "ACTIVE" ? "success" : "danger"
                  }
                >
                  {user.status}
                </Badge>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Joined</span>
              <span className="font-medium text-slate-800">
                {user.createdAt}
              </span>
            </div>
          </div>
        </Card>

        {/* Subscription summary */}
        <Card className="p-4">
          <h3 className="text-sm font-semibold text-slate-700 mb-3">
            Subscription
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Status</span>
              <span>
                <Badge
                  variant={
                    user.subscriptionStatus === "ACTIVE"
                      ? "success"
                      : user.subscriptionStatus === "EXPIRED"
                      ? "warning"
                      : "default"
                  }
                >
                  {user.subscriptionStatus}
                </Badge>
              </span>
            </div>
            <p className="text-xs text-slate-500">
              (Yaha baad me backend se current plan name, start/end date,
              auto-renew, etc. fetch kar sakte ho.)
            </p>
          </div>
        </Card>
      </div>

      {/* Orders section */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-slate-700">
            Recent Orders
          </h3>
          {/* <Button variant="ghost" className="text-xs">
            View all orders
          </Button> */}
        </div>

        {userOrders.length === 0 ? (
          <p className="text-sm text-slate-500">No orders found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <Th>Order ID</Th>
                  <Th>Amount (₹)</Th>
                  <Th>Delivery</Th>
                  <Th>Slot</Th>
                  <Th>Status</Th>
                  <Th>Created At</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {userOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50">
                    <Td>#{order.id}</Td>
                    <Td>{order.totalAmount.toFixed(2)}</Td>
                    <Td>{order.deliveryDate}</Td>
                    <Td>{order.deliverySlot}</Td>
                    <Td>
                      <Badge
                        variant={
                          order.status === "DELIVERED"
                            ? "success"
                            : order.status === "PENDING"
                            ? "warning"
                            : "default"
                        }
                      >
                        {order.status}
                      </Badge>
                    </Td>
                    <Td>{order.createdAt}</Td>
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

export default UserDetails;

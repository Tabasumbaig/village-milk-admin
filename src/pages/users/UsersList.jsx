// src/pages/users/UsersList.jsx
import { useNavigate } from "react-router-dom"; // 👈 NEW
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import Input from "../../components/ui/Input.jsx";
import Select from "../../components/ui/Select.jsx";

// Mock data – later backend se aayega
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
  },
];

const statusVariant = (status) => {
  switch (status) {
    case "ACTIVE":
      return "success";
    case "BLOCKED":
      return "danger";
    default:
      return "default";
  }
};

const subStatusVariant = (status) => {
  switch (status) {
    case "ACTIVE":
      return "success";
    case "EXPIRED":
      return "warning";
    case "NONE":
      return "default";
    default:
      return "default";
  }
};

const UsersList = () => {
  const navigate = useNavigate();               // 👈 NEW

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-slate-800">Users</h2>
        {/* Future: Add user button (optional) */}
        {/* <Button>Add User</Button> */}
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="text-xs font-medium text-slate-500">
              Search (Name / Phone / Email)
            </label>
            <Input placeholder="e.g. Rahul or 9876..." />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">
              Role
            </label>
            <Select defaultValue="">
              <option value="">All</option>
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">
              Status
            </label>
            <Select defaultValue="">
              <option value="">All</option>
              <option value="ACTIVE">Active</option>
              <option value="BLOCKED">Blocked</option>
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
                <Th>User ID</Th>
                <Th>Name</Th>
                <Th>Contact</Th>
                <Th>Role</Th>
                <Th>Status</Th>
                <Th>Subscription</Th>
                <Th>Created At</Th>
                <Th className="text-right pr-6">Actions</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_USERS.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <Td>#{user.id}</Td>
                  <Td>
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-800">
                        {user.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        {user.email}
                      </span>
                    </div>
                  </Td>
                  <Td>
                    <span className="text-slate-700">{user.phone}</span>
                  </Td>
                  <Td>
                    <Badge variant={user.role === "ADMIN" ? "info" : "default"}>
                      {user.role}
                    </Badge>
                  </Td>
                  <Td>
                    <Badge variant={statusVariant(user.status)}>
                      {user.status}
                    </Badge>
                  </Td>
                  <Td>
                    <Badge variant={subStatusVariant(user.subscriptionStatus)}>
                      {user.subscriptionStatus}
                    </Badge>
                  </Td>
                  <Td>{user.createdAt}</Td>
                  <Td className="text-right pr-6">
                    <Button
                      variant="ghost"
                      className="text-xs"
                      onClick={() => navigate(`/users/${user.id}`)}   // 👈 NEW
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

export default UsersList;

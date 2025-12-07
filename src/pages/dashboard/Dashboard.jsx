// src/pages/dashboard/Dashboard.jsx
import Card from "../../components/ui/Card.jsx";

const Dashboard = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-800">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="text-sm text-slate-500">Total Users</div>
          <div className="mt-2 text-2xl font-semibold">123</div>
          <p className="text-xs text-slate-400 mt-1">
            (Baad me backend se real count aayega)
          </p>
        </Card>

        <Card className="p-4">
          <div className="text-sm text-slate-500">Total Orders</div>
          <div className="mt-2 text-2xl font-semibold">87</div>
          <p className="text-xs text-slate-400 mt-1">
            Today + upcoming deliveries
          </p>
        </Card>

        <Card className="p-4">
          <div className="text-sm text-slate-500">Revenue (₹)</div>
          <div className="mt-2 text-2xl font-semibold">42,500</div>
          <p className="text-xs text-slate-400 mt-1">
            This month (dummy data)
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

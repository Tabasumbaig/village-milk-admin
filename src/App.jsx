import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AdminLayout from "./layout/AdminLayout.jsx";

// Dashboard
import Dashboard from "./pages/dashboard/Dashboard.jsx";

// Orders
import OrderDetails from "./pages/orders/OrderDetails.jsx";
import OrdersList from "./pages/orders/OrdersList.jsx";

// Users
import UserDetails from "./pages/users/UserDetails.jsx";
import UsersList from "./pages/users/UsersList.jsx";

// Security
import OtpLogsList from "./pages/security/OtpLogsList.jsx";

// Plans & Subscriptions
import SubscriptionPlans from "./pages/plans/SubscriptionPlans.jsx";
import SubscriptionsList from "./pages/subscriptions/SubscriptionsList.jsx";

// Payments
import PaymentsList from "./pages/payments/PaymentsList.jsx";

// Auth
import { useAuth } from "./context/AuthContext.jsx";
import Login from "./pages/auth/Login.jsx";

const App = () => {
  return (
    <Routes>
      {/* Public route */}
      <Route path="/login" element={<Login />} />

      {/* Protected admin routes */}
      <Route
        path="/"
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        {/* default redirect after login */}
        <Route index element={<Navigate to="/dashboard" replace />} />

        {/* Dashboard */}
        <Route path="dashboard" element={<Dashboard />} />

        {/* Users */}
        <Route path="users" element={<UsersList />} />
        <Route path="users/:id" element={<UserDetails />} />

        {/* Orders */}
        <Route path="orders" element={<OrdersList />} />
        <Route path="orders/:id" element={<OrderDetails />} />

        {/* Payments */}
        <Route path="payments" element={<PaymentsList />} />

        {/* Plans & Subscriptions */}
        <Route path="plans" element={<SubscriptionPlans />} />
        <Route path="subscriptions" element={<SubscriptionsList />} />

        {/* Security */}
        <Route path="security/otp-logs" element={<OtpLogsList />} />
      </Route>

      {/* Fallback: unknown URL → login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

// Route guard
const RequireAuth = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // not logged in → send to /login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default App;

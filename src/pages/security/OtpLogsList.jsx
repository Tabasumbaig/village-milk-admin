// src/pages/security/OtpLogsList.jsx
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import Input from "../../components/ui/Input.jsx";
import Select from "../../components/ui/Select.jsx";

const MOCK_OTP = [
  {
    id: 1,
    phone: "9876543210",
    code: "123456",
    createdAt: "2025-12-05 11:20",
    expiresAt: "2025-12-05 11:25",
  },
  {
    id: 2,
    phone: "9998887776",
    code: "987654",
    createdAt: "2025-12-05 11:10",
    expiresAt: "2025-12-05 11:15",
  },
];

const isExpired = (otp) => {
  // Frontend mock: normally backend se status aayega
  return true;
};

const OtpLogsList = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-slate-800">OTP Logs</h2>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="text-xs font-medium text-slate-500">
              Phone
            </label>
            <Input placeholder="e.g. 98765..." />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">
              Status
            </label>
            <Select defaultValue="">
              <option value="">All</option>
              <option value="valid">Valid</option>
              <option value="expired">Expired</option>
            </Select>
          </div>
          <div className="md:col-span-2 flex items-end justify-end gap-2">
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
                <Th>ID</Th>
                <Th>Phone</Th>
                <Th>OTP</Th>
                <Th>Created At</Th>
                <Th>Expires At</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_OTP.map((otp) => (
                <tr key={otp.id} className="hover:bg-slate-50">
                  <Td>{otp.id}</Td>
                  <Td>{otp.phone}</Td>
                  <Td>{maskCode(otp.code)}</Td>
                  <Td>{otp.createdAt}</Td>
                  <Td>{otp.expiresAt}</Td>
                  <Td>
                    <Badge variant={isExpired(otp) ? "danger" : "success"}>
                      {isExpired(otp) ? "Expired" : "Valid"}
                    </Badge>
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

const maskCode = (code = "") => {
  if (code.length <= 2) return "***";
  return code.slice(0, 2) + "***";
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

export default OtpLogsList;

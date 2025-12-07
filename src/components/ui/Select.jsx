// src/components/ui/Select.jsx

const Select = ({ className = "", children, ...props }) => {
  return (
    <select
      className={`w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
};

export default Select;

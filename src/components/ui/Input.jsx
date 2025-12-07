// src/components/ui/Input.jsx

const Input = ({ className = "", ...props }) => {
  return (
    <input
      className={`w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm outline-none placeholder:text-slate-400 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 ${className}`}
      {...props}
    />
  );
};

export default Input;

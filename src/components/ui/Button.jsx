// src/components/ui/Button.jsx

const base =
  "inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

const variants = {
  primary:
    "bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-900 focus:ring-offset-slate-100",
  outline:
    "border border-slate-300 text-slate-700 hover:bg-slate-50 focus:ring-slate-300 focus:ring-offset-slate-100",
  ghost:
    "text-slate-700 hover:bg-slate-100 focus:ring-slate-300 focus:ring-offset-slate-100",
};

const Button = ({ children, variant = "primary", className = "", ...props }) => {
  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

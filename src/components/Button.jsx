const VARIANTS = {
  primary: "bg-amber text-ink hover:bg-[#e5b674]",
  secondary: "bg-transparent text-ivory border border-dash hover:border-sage",
  ghost: "bg-transparent text-muted hover:text-ivory",
};

const Button = ({ children, onClick, variant = "primary", type = "button", className = "" }) => (
  <button
    type={type}
    onClick={onClick}
    className={`font-body hover:bg-gray-900 hover:text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors duration-150 inline-flex items-center justify-center gap-2 ${VARIANTS[variant]} ${className}`}
  >
    {children}
  </button>
);

export default Button;

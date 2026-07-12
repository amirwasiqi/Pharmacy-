export const inputClass =
  "w-full bg-surface2 border border-lineSoft rounded-md px-3 py-2.5 text-ivory font-body text-sm placeholder:text-[#5A6961] focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage transition-colors";

const Field = ({ label, required, children, hint }) => (
  <label className="block">
    <span className="font-mono text-[11px] tracking-[0.1] uppercase text-muted">
      {label} {required && <span className="text-amber">*</span>}
    </span>
    <div className="mt-1.5">{children}</div>
    {hint && <span className="block mt-1 text-xs text-faint font-body">{hint}</span>}
  </label>
);

export default Field;

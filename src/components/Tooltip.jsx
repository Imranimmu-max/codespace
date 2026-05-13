export default function Tooltip({ children, label }) {
  return (
    <span className="tooltip" data-tooltip={label}>
      {children}
    </span>
  );
}

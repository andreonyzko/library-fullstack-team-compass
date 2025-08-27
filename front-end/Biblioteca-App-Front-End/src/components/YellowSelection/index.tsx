import "./style.css";

interface Option {
  value: string;
  label: string;
}

interface YellowSelectProps {
  margin?: string;
  width?: string;
  height?: string;
  fontSize?: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  loading?: boolean;
  icon?: string;
}

export default function YellowSelection({
  margin = "10px",
  width = "150px",
  height = "44px",
  fontSize = "16px",
  options,
  value,
  onChange,
  loading = false,
  icon,
}: YellowSelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={loading}
      className={`yellow-selection ${loading ? "loading" : ""}`}
      style={{ margin, width, height, fontSize }}
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
          {icon && <img src={icon} alt="icon" className="icon-image" />}
        </option>
      ))}
    </select>
  );
}


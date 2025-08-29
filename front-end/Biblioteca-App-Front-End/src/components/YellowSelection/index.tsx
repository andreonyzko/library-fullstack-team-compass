import { useState, useRef, useEffect } from "react";
import "./style.css";
import ArrowDownIcon from "../../assets/icons/arrow-down-icon-black.svg";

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
}

export default function YellowSelection({
  width = "165px",
  height = "40px",
  fontSize = "14px",
  options,
  value,
  onChange,
  loading = false,
  margin = "0",
}: YellowSelectProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
      setOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.value === value) || options[0];

  return (
    <div 
      className="yellow-select-wrapper" 
      ref={dropdownRef}
      style={{ width, margin }}
    >
      <div 
        className={`yellow-selection-header ${loading ? "loading" : ""}`}
        style={{ height, fontSize }}
        onClick={() => !loading && setOpen(!open)}
      >
        <span>{selectedOption?.label}</span>
        <img
          src={ArrowDownIcon}
          alt="arrow"
          className={`arrow-icon-black ${open ? "open" : ""}`}
        />
      </div>

      {open && (
        <ul className="yellow-dropdown-list" style={{ width }}>
          {options.map((option) => (
            <li
              key={option.value}
              className="yellow-dropdown-item"
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
              style={{ fontSize }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
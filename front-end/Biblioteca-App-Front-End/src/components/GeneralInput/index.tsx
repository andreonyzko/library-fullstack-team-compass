import React from "react";
import "./style.css";

interface GeneralInputProps {
  type?: string;
  placeholder?: string;
  label?: string;
  margin?: string;
  width?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  align?: boolean;
  height?: string;
}

export default function GeneralInput({
  type = "text",
  placeholder,
  label,
  margin = "0px",
  width = "370px",
  value,
  onChange,
  error,
  align = false,
  height = "44px",
}: GeneralInputProps) {
  return (
    <div
      className={`input-container ${align ? "row-align" : "column-align"}`}
      style={{ width: align ? "550px" : "auto" }}
    >
      {label && (
        <label
          className="label-style"
          style={{ marginBottom: align ? "0px" : "12px" }}
        >
          {label}
        </label>
      )}

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`input-general ${error ? "error" : ""}`}
        style={{ margin, width, height }}
      />
    </div>
  );
}

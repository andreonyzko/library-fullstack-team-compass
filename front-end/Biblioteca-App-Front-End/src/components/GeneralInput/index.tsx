import React from "react";
import "./style.css";
import SearchIcon from "../../assets/icons/search-icon.svg"

interface GeneralInputProps {
  type?: string;
  placeholder?: string;
  label?: string;
  margin?: string;
  width?: string;
  value?: string;
  name?: string; // <-- Add name prop
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => void;
  error?: string;
  align?: boolean;
  height?: string;
  isSearch?: boolean; // <-- nova prop
}

export default function GeneralInput({
  type = "text",
  placeholder,
  label,
  margin = "0px",
  width = "370px",
  value,
  name, // <-- Destructure name
  onChange,
  onBlur, // <-- Destructure onBlur
  error,
  align = false,
  height = "44px",
  isSearch = false, // <-- default false
}: GeneralInputProps) {
  const isSelect = type === "role";

  return (
    <div
      className={`input-container ${align ? "row-align" : "column-align"}`}
      style={{ width: align ? "550px" : "auto", margin }}
    >
      {label && (
        <label
          className="label-style"
          style={{ marginBottom: align ? "0px" : "12px" }}
        >
          {label}
        </label>
      )}

      {isSelect ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`input-general select-general ${error ? "error" : ""}`}
          style={{ width, height }}
        >
          <option value="">Selecione uma função para o usuário</option>
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>
      ) : (
        <div className={`search-input-wrapper ${isSearch ? "with-icon" : ""}`}>
          {isSearch && <span className="search-icon"><img src={SearchIcon} alt="Search" /></span>}
          <input
            type={type}
            placeholder={placeholder}
            value={value}
            name={name}
            onChange={onChange}
            onBlur={onBlur}
            className={`input-general ${error ? "error" : ""}`}
            style={{ width, height }}
          />
        </div>
      )}
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

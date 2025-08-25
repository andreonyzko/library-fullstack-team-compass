// GeneralInput/index.tsx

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
  error?: string; // O erro é a string da mensagem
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
  error, // Recebe a mensagem de erro
  align = false,
  height = "44px",
}: GeneralInputProps) {
  return (
    // Usamos um container para agrupar label, input e erro
    <div
      className={`input-container ${align ? "row-align" : "column-align"}`}
      style={{ width: align ? "550px" : "auto", margin }} // Mova o margin para o container principal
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
        // Aplica a classe 'error' se a string de erro existir
        className={`input-general ${error ? "error" : ""}`}
        // O margin foi para o container, limpamos aqui
        style={{ width, height }}
      />
      {/* Exibe a mensagem de erro aqui dentro do componente */}
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}
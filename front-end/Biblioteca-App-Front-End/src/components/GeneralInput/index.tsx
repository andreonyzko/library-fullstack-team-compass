import React from "react";
import "./style.css";
import olhoBranco from "../../assets/icons/mostrar-senha-branco.png";
import olhoPreto from "../../assets/icons/mostrar-senha-preto.png";

interface GeneralInputProps {
  type: "text" | "email" | "password" | "number";
  value: string | number;
  onChange: (value: string) => void;
  toggleShowPassword?: () => void;
  showPassword?: boolean;
}

const GeneralInput: React.FC<GeneralInputProps> = ({
  type,
  value,
  onChange,
  toggleShowPassword,
  showPassword,
}) => {
  let placeholder = "";

  switch (type) {
    case "email":
      placeholder = "seunome@gmail.com";
      break;
    case "password":
      placeholder = "Digite sua senha";
      break;
    case "text":
    default:
      placeholder = "Digite aqui";
      break;
  }

  return (
    <div className="input-container">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {toggleShowPassword && (
        <button
          type="button"
          onClick={toggleShowPassword}
          className="show-password-btn"
        >
          <img
            src={showPassword ? olhoBranco : olhoPreto}
            alt="Mostrar senha"
            style={{ width: "20px", height: "20px" }}
          />
        </button>
      )}
    </div>
  );
};

export default GeneralInput;

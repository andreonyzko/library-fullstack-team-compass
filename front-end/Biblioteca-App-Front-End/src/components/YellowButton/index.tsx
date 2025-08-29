import React from "react";
import "./style.css";

type ButtonType = "button" | "submit" | "reset";

interface YellowButtonProps {
  children: React.ReactNode;
  margin?: string;
  width?: string;
  height?: string;
  fontSize?: string;
  type?: ButtonType;
  onClick?: () => void;
  loading?: boolean;
  icon?: string;
}

export default function YellowButton({
  children,
  margin = "0px",
  width = "370px",
  height = "44px",
  fontSize = "14px",
  type = "button",
  onClick,
  loading = false,
  icon,
}: YellowButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`yellow-button ${loading ? "loading" : ""}`}
      style={{ margin, width, height, fontSize }}
      disabled={loading}
    >
      {loading ? (
        <>
          {children}
          <div className="spinner-container">
            <div className="spinner" />
          </div>
        </>
      ) : (
        <>
          {icon && <img src={icon} alt="icon" className="yellow-icon-image" />}
          {children}
        </>
      )}
    </button>
  );
}

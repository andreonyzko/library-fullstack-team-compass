import type { ReactNode, CSSProperties } from "react";
import "./style.css";

interface ErrorMessageProps {
  children: ReactNode;
  maxWidth?: string;
  paddingLeft?: string;
}

export default function ErrorMessage({ children, maxWidth, paddingLeft }: ErrorMessageProps) {
  const style: CSSProperties = {
    maxWidth: maxWidth || "370px",
    paddingLeft: paddingLeft ? paddingLeft : undefined,
  };

  return (
    <div className="error-message" style={style}>
      {children}
    </div>
  );
}

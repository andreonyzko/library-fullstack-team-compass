import type { ReactNode } from "react";
import "./style.css";

interface AuthenticationCardProps {
  children: ReactNode;
}

export default function AuthenticationCard({ children }: AuthenticationCardProps) {
  return (
    <>
      <div className="auth-card-wrapper">{children}</div>
    </>
  );
}

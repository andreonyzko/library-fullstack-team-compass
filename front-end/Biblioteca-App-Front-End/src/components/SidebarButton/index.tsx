import "./style.css";
import type { ReactNode, MouseEventHandler } from "react";

interface SidebarButtonProps {
  children: ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  icon?: string;
  active?: boolean;
}

export default function SidebarButton({
  children,
  type = "button",
  onClick,
  icon,
  active = false,
}: SidebarButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`sidebar-button-container ${active ? "active" : "inactive"}`}
    >
      <div className="left-content">
        {icon && <img className="sidebar-icon-image" src={icon} alt="icon" />}
        {children}
      </div>
    </button>
  );
}

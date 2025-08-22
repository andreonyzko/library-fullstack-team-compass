import "./style.css"
import BookIcon from "../../assets/icons/book-icon-yellow.svg"
import EditIcon from "../../assets/icons/edit-icon-yellow.svg"
import DeleteIcon from "../../assets/icons/delete-icon-red.svg"

type ButtonType = "book" | "edit" | "delete"

interface CardButtonProps {
  type: ButtonType
  labelOverride?: string
  onClick?: () => void   // 🔹 nova prop para lidar com eventos
}

const iconConfig: Record<ButtonType, { icon: string; label: string; color: string }> = {
  book:   { icon: BookIcon,   label: "Emprestar", color: "text-yellow" },
  edit:   { icon: EditIcon,   label: "Editar",    color: "text-yellow" },
  delete: { icon: DeleteIcon, label: "Excluir",   color: "text-red" },
}

export default function CardButton({ type, labelOverride, onClick }: CardButtonProps) {
  const { icon, label, color } = iconConfig[type]

  return (
    <button className={`card-button ${color}`} onClick={onClick}>
      <img className="card-button-icon" src={icon} alt={labelOverride || label} />
      <span className="card-button-text">{labelOverride || label}</span>
    </button>
  )
}

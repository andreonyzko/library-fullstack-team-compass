import { useState } from "react";
import * as Yup from "yup";
import FormModal from "../Modals/FormModal";
import api from "../../services/axios";

interface User {
  id: number;
  name: string;
  email: string;
}

interface PopUpEditUserProps {
  user: User;
  onClose: () => void;
  onUpdate: (user: User) => void; // callback para atualizar lista no pai
}

// Schema de validação
const userSchema = Yup.object().shape({
  name: Yup.string().required("O nome é obrigatório"),
  email: Yup.string().email("E-mail inválido").required("O e-mail é obrigatório"),
});

export default function PopUpEditUser({ user, onClose, onUpdate }: PopUpEditUserProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);

  async function handleConfirm() {
    try {
      setLoading(true);
      setErrors({});

      const updatedUser = { ...user, name, email };

      // validação via Yup
      await userSchema.validate(updatedUser, { abortEarly: false });

      await api.put(`/api/users/${user.id}`, updatedUser);

      onUpdate(updatedUser);
      alert("Usuário atualizado com sucesso!");
      onClose();
    } catch (error: any) {
      if (error.name === "ValidationError") {
        const validationErrors: { [key: string]: string } = {};
        error.inner.forEach((err: any) => {
          if (err.path) validationErrors[err.path] = err.message;
        });
        setErrors(validationErrors);
      } else {
        console.error("Erro ao editar usuário:", error);
        alert("Não foi possível editar o usuário.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <FormModal
      title={`Editar Usuário: ${user.name}`}
      onConfirm={handleConfirm}
      onCancel={onClose}
    >
      <div className="form-edit">
        <label>
          Nome:
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="styled-input"
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </label>
        <label>
          E-mail:
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="styled-input"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </label>
      </div>
      {loading && <p>Salvando...</p>}
    </FormModal>
  );
}

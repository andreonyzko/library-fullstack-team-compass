import { useState } from "react";
import * as Yup from "yup";
import FormModal from "../Modals/FormModal";
import api from "../../services/axios";
import GeneralInput from "../GeneralInput";

interface User {
  id: number;
  name: string;
  email: string;
}

interface PopUpEditUserProps {
  user: User;
  closeModal: () => void;
  onUpdate: (user: User) => void;
  onResult: (result: { success: boolean; message: string }) => void;
}

const userSchema = Yup.object().shape({
  name: Yup.string().required("O nome é obrigatório"),
  email: Yup.string()
    .email("E-mail inválido")
    .required("O e-mail é obrigatório"),
});

export default function PopUpEditUser({
  user,
  closeModal,
  onUpdate,
  onResult,
}: PopUpEditUserProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);

  async function handleConfirm() {
    try {
      setLoading(true);
      setErrors({});

      const updatedUser = { ...user, name, email };

      await userSchema.validate(updatedUser, { abortEarly: false });

      await api.put(`/api/users/${user.id}`, updatedUser);

      onUpdate(updatedUser);
      closeModal();
      onResult({ success: true, message: "Usuário atualizado com sucesso!" });
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        const validationErrors: { [key: string]: string } = {};
        error.inner.forEach((err: Yup.ValidationError) => {
          if (err.path) validationErrors[err.path] = err.message;
        });
        setErrors(validationErrors);
      } else {
        console.error("Erro ao editar usuário:", error);
        onResult({
          success: false,
          message: "Não foi possível editar o usuário.",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <FormModal
      title={`Editar Usuário: ${user.name}`}
      onConfirm={handleConfirm}
      closeModal={closeModal}
      isLoading={loading}
    >
      <div className="form-edit">
        <GeneralInput
          label="Nome"
          type="text"
          placeholder="Digite o nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />

        <GeneralInput
          label="E-mail"
          type="email"
          placeholder="Digite o e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
      </div>
    </FormModal>
  );
}

import "./style.css";
import AuthCard from "../../components/AuthCard";
import GeneralInput from "../../components/GeneralInput/index";
import YellowButton from "../../components/YellowButton";
import InfoModal from "../../components/Modals/InfoModal";

import api from "../../services/axios";
import { useMemo, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

interface User {
  name: string;
  email: string;
  role: string;
  password: string;
}

export default function UserRegistration() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [isError, setIsError] = useState(false);

  const userSchema = useMemo(() => {
    return Yup.object().shape({
      name: Yup.string().required("O nome é obrigatório"),
      email: Yup.string()
        .email("Digite um email válido")
        .required("O email é obrigatório"),
      role: Yup.string().required("A função é obrigatória"),
      password: Yup.string()
        .min(6, "A senha deve ter pelo menos 6 caracteres")
        .required("A senha é obrigatória"),
    });
  }, []);

  const formik = useFormik<User>({
    initialValues: {
      name: "",
      email: "",
      role: "",
      password: "",
    },
    validationSchema: userSchema,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: async (values, { resetForm }) => {
      try {
        await api.post("/api/auth/register", values);
        setModalTitle("Sucesso");
        setModalMessage("Usuário cadastrado com sucesso!");
        setIsError(false);
        setModalOpen(true);
        resetForm();
      } catch {
        setModalTitle("Erro");
        setModalMessage("Erro ao cadastrar usuário. Verifique o console.");
        setIsError(true);
        setModalOpen(true);
      }
    },
  });

  return (
    <>
      {modalOpen && (
        <InfoModal
          title={modalTitle}
          message={modalMessage}
          isError={isError}
          duration={3000}
          onClose={() => setModalOpen(false)}
        />
      )}

      <div className="user-registration-container">
        <AuthCard>
          <h1 className="user-registration-title">Cadastrar novo usuário</h1>
          <form onSubmit={formik.handleSubmit}>
            <div className="user-registration-form">
              <GeneralInput
                label="Nome"
                type="text"
                placeholder="Digite o nome"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                error={formik.errors.name}
              />

              <GeneralInput
                label="E-mail"
                type="email"
                placeholder="Digite o e-mail"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                error={formik.errors.email}
              />

              <GeneralInput
                label="Função"
                type="text"
                placeholder="Digite a função"
                name="role"
                value={formik.values.role}
                onChange={formik.handleChange}
                error={formik.errors.role}
              />

              <GeneralInput
                label="Senha"
                type="password"
                placeholder="Digite a senha"
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                error={formik.errors.password}
              />

              <YellowButton
                type="submit"
                loading={formik.isSubmitting}
                margin="15px 0 0 0"
              >
                Cadastrar usuário
              </YellowButton>
            </div>
          </form>
        </AuthCard>
      </div>
    </>
  );
}

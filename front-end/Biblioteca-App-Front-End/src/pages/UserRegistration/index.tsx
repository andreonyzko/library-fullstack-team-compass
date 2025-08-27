import "./style.css";
import AuthCard from "../../components/AuthCard";
import GeneralInput from "../../components/GeneralInput";
import YellowButton from "../../components/YellowButton";
import YellowSelection from "../../components/YellowSelection";
import InfoModal from "../../components/Modals/InfoModal";
import api from "../../services/axios";
import { useMemo, useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useParams, useNavigate } from "react-router-dom";

interface UserFormValues {
  name: string;
  email: string;
  role: string;
  password: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function UserRegistration() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [isError, setIsError] = useState(false);

  const { userId } = useParams();
  const navigate = useNavigate();
  const isEditing = !!userId;

  const userSchema = useMemo(() => {
    return Yup.object().shape({
      name: Yup.string().required("O nome é obrigatório"),
      email: Yup.string()
        .email("Digite um email válido")
        .required("O email é obrigatório"),
      role: Yup.string().required("A função é obrigatória"),
      password: isEditing
        ? Yup.string().min(6, "A nova senha deve ter pelo menos 6 caracteres")
        : Yup.string()
            .min(6, "A senha deve ter pelo menos 6 caracteres")
            .required("A senha é obrigatória"),
    });
  }, [isEditing]);

  const formik = useFormik<UserFormValues>({
    initialValues: {
      name: "",
      email: "",
      role: "USER",
      password: "",
    },
    validationSchema: userSchema,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      const { password, ...rest } = values;
      const userData = password ? values : rest;

      try {
        if (isEditing) {
          await api.put(`/api/users/${userId}`, userData);
          setModalTitle("Sucesso");
          setModalMessage("Usuário atualizado com sucesso!");
          setTimeout(() => navigate("/usuarios-cadastrados"), 2000);
        } else {
          await api.post("/api/users", userData); //Endpoint do Gustavo era /api/auth/register
          setModalTitle("Sucesso");
          setModalMessage("Usuário cadastrado com sucesso!");
          resetForm();
        }
        setIsError(false);
        setModalOpen(true);
      } catch (error) {
        setModalTitle("Erro");
        setModalMessage("Erro ao salvar usuário.");
        setIsError(true);
        setModalOpen(true);
        console.error(error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    if (isEditing) {
      const fetchUserDetails = async () => {
        try {
          const response = await api.get<User>(`/api/users/${userId}`);
          formik.setValues({
            name: response.data.name,
            email: response.data.email,
            role: response.data.role,
            password: "",
          });
        } catch (error) {
          console.error("Erro ao buscar detalhes do usuário:", error);
          navigate("/usuarios-cadastrados");
        }
      };
      fetchUserDetails();
    }
  }, [isEditing, userId, navigate]);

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
          <h1 className="user-registration-title">
            {isEditing ? "Editar Usuário" : "Cadastrar novo usuário"}
          </h1>
          <form onSubmit={formik.handleSubmit}>
            <div className="user-registration-form">
              <GeneralInput
                label="Nome"
                type="text"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                error={formik.errors.name}
              />
              <GeneralInput
                label="E-mail"
                type="email"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                error={formik.errors.email}
              />
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <label>Função</label>
                <YellowSelection
                  options={[
                    { value: "USER", label: "Usuário" },
                    { value: "ADMIN", label: "Administrador" },
                  ]}
                  value={formik.values.role}
                  onChange={(value) => formik.setFieldValue("role", value)}
                />
              </div>
              <GeneralInput
                label="Senha"
                type="password"
                name="password"
                placeholder={
                  isEditing
                    ? "Deixe em branco para não alterar"
                    : "Digite a senha"
                }
                value={formik.values.password}
                onChange={formik.handleChange}
                error={formik.errors.password}
              />
              <YellowButton
                type="submit"
                loading={formik.isSubmitting}
                margin="15px 0 0 0"
              >
                {isEditing ? "Salvar Alterações" : "Cadastrar usuário"}
              </YellowButton>
            </div>
          </form>
        </AuthCard>
      </div>
    </>
  );
}

import "./style.css";
import { useEffect, useMemo } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

import AuthCard from "../../components/AuthCard";
import api from "../../services/axios";
import GeneralInput from "../../components/GeneralInput/index";
import YellowButton from "../../components/YellowButton";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  password?: string;
}

export default function UserRegistration() {
  const { userId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const isEditing = !!userId;
  const userToEdit: User | undefined = location.state?.user;

  const userSchema = useMemo(() => {
    return Yup.object().shape({
      name: Yup.string().required("O nome é obrigatório"),
      email: Yup.string()
        .email("Digite um email válido")
        .required("O email é obrigatório"),
      role: Yup.string().required("A função é obrigatória"),
      password: Yup.string()
        .min(6, "A senha deve ter pelo menos 6 caracteres")
        .when([], {
          is: () => !isEditing,
          then: (schema) => schema.required("A senha é obrigatória"),
          otherwise: (schema) => schema.notRequired(),
        }),
    });
  }, [isEditing]);

  const formik = useFormik<Omit<User, 'id'>>({
    initialValues: {
      name: userToEdit?.name || "",
      email: userToEdit?.email || "",
      role: userToEdit?.role || "",
      password: "",
    },
    validationSchema: userSchema,
    // --- ALTERAÇÃO AQUI ---
    // Desabilita a validação em tempo real ao digitar e ao sair do campo
    validateOnChange: false,
    validateOnBlur: false,
    // --- FIM DA ALTERAÇÃO ---
    onSubmit: async (values) => {
      try {
        const authToken =
          "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJjYWlvQGdtYWlsLmNvbSIsImV4cCI6MTc1NTkyMzY1NSwicm9sZSI6IkFETUlOIiwibmFtZSI6ImNhaW8uZ29tIn0.D90um6pG9j1pTdLJiG_p5kouBMSiz6HDYxWB5QlGOLo";
        const config = { headers: { Authorization: `Bearer ${authToken}` } };
        
        const dataToSend = { ...values };
        if (isEditing && !dataToSend.password) {
          delete dataToSend.password;
        }

        if (isEditing) {
          await api.put(`/api/users/${userId}`, dataToSend, config);
          alert("Usuário atualizado com sucesso!");
        } else {
          await api.post("/api/users", dataToSend, config);
          alert("Usuário cadastrado com sucesso!");
        }
        navigate("/gerenciamento-de-usuarios");

      } catch (err) {
        console.error("Erro ao salvar usuário:", err);
        alert("Erro ao salvar usuário. Verifique o console.");
      }
    },
    enableReinitialize: true,
  });

  return (
    <div>
      <AuthCard>
        <h1>{isEditing ? "Editar Usuário" : "Cadastro de Usuários"}</h1>
        <form className="user-registration-form" onSubmit={formik.handleSubmit}>
          <GeneralInput
            label="Nome"
            type="text"
            placeholder="Digite o nome"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.name ? formik.errors.name : undefined}
          />

          <GeneralInput
            label="Email"
            type="email"
            placeholder="Digite o email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email ? formik.errors.email : undefined}
          />

          <GeneralInput
            label="Função (Role)"
            type="text"
            placeholder="Digite a função"
            name="role"
            value={formik.values.role}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.role ? formik.errors.role : undefined}
          />

          {!isEditing && (
            <GeneralInput
              label="Senha"
              type="password"
              placeholder="Digite a senha"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.password ? formik.errors.password : undefined
              }
            />
          )}
          <YellowButton
            type="submit"
            loading={formik.isSubmitting}
            margin="15px 0 0 0"
            >
            {isEditing ? "Salvar Alterações" : "Cadastrar Usuário"}
            </YellowButton>
        </form>
      </AuthCard>
    </div>
  );
}
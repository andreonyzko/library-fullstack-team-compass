import "./style.css";
import { useState, useEffect } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import AuthCard from "../../components/AuthCard";
import api from "../../services/axios";
import * as Yup from "yup";
import GeneralInput from "../../components/GeneralInput/index"; // ajuste o path conforme seu projeto
import AuthenticationCard from "../../components/AuthCard";
import YellowButton from "../../components/YellowButton";

// Interface para definir a estrutura de um objeto de usuário
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

// Schema de validação
const userSchema = Yup.object().shape({
  name: Yup.string().required("O nome é obrigatório"),
  email: Yup.string()
    .email("Digite um email válido")
    .required("O email é obrigatório"),
  role: Yup.string().required("A função é obrigatória"),
  password: Yup.string()
    .min(6, "A senha deve ter pelo menos 6 caracteres")
    .when("$isEditing", {
      is: false, // Só valida senha se for cadastro
      then: (schema) => schema.required("A senha é obrigatória"),
    }),
});

export default function UserRegistration() {
    const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const { userId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const isEditing = !!userId;

  useEffect(() => {
    if (isEditing && location.state?.user) {
      const userToEdit: User = location.state.user;
      setName(userToEdit.name);
      setEmail(userToEdit.email);
      setRole(userToEdit.role);
    }
  }, [isEditing, location.state]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const userData: any = { name, email, role, password };

    try {
      await userSchema.validate(userData, {
        abortEarly: false,
        context: { isEditing },
      });

      const authToken =
        "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJjYWlvQGdtYWlsLmNvbSIsImV4cCI6MTc1NTkyMzY1NSwicm9sZSI6IkFETUlOIiwibmFtZSI6ImNhaW8uZ29tIn0.D90um6pG9j1pTdLJiG_p5kouBMSiz6HDYxWB5QlGOLo";
      const config = { headers: { Authorization: `Bearer ${authToken}` } };

      if (isEditing) {
        await api.put(`/api/users/${userId}`, userData, config);
        alert("Usuário atualizado com sucesso!");
      } else {
        await api.post("/api/users", userData, config);
        alert("Usuário cadastrado com sucesso!");
      }
      navigate("/gerenciamento-de-usuarios");
    } catch (err: any) {
      if (err.inner) {
        const validationErrors: { [key: string]: string } = {};
        err.inner.forEach((e: any) => {
          if (e.path) validationErrors[e.path] = e.message;
        });
        setErrors(validationErrors);
      } else {
        console.error("Erro ao salvar usuário:", err);
        alert("Erro ao salvar usuário. Verifique o console.");
      }
    }
  }

  return (
    <div>
      <AuthCard>
      <h1>{isEditing ? "Editar Usuário" : "Cadastro de Usuários"}</h1>
      <form className="user-registration-form" onSubmit={handleSubmit}>
        {/* Agora o componente exibe seu próprio erro */}
        <GeneralInput
          label="Nome"
          type="text"
          placeholder="Digite o nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name} // Apenas passamos a mensagem de erro
        />

        <GeneralInput
          label="Email"
          type="email"
          placeholder="Digite o email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />

        <GeneralInput
          label="Função (Role)"
          type="text"
          placeholder="Digite a função"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          error={errors.role}
        />

        {!isEditing && (
          <GeneralInput
            label="Senha"
            type="password"
            placeholder="Digite a senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />
        )}
        <YellowButton type="submit" loading={isEditing} margin="15px 0 0 0">
                {isEditing ? "Salvar Alterações" : "Cadastrar Usuário"}
        </YellowButton>
      </form>
      </AuthCard>
    </div>
  );
}

import "./style.css";
import LogoContainer from "../../components/LogoContainer";
import AuthCard from "../../components/AuthCard";
import GeneralInput from "../../components/GeneralInput";
import YellowButton from "../../components/YellowButton";

// import GeneralErrorMessage from "../../components/GeneralErrorMessage";
// import ErrorMessage from "../../components/ErrorMessage";
// import InfoModal from "../../components/Modals/InfoModal";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

// import { useLocation, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { login } from "../../store/slices/authSlice";
// import api from "../../services/axios";

interface Errors {
  email?: string | null;
  password?: string | null;
}

export default function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
//   const [showModal, setShowModal] = useState(false);

//   const navigate = useNavigate();
//   const location = useLocation();
//   const dispatch = useDispatch();

//   useEffect(() => {
//     if (location.state && location.state.successModal) {
//       setShowModal(true);
//       navigate(location.pathname, { replace: true, state: {} });
//     }
//   }, [location.state, location.pathname, navigate]);

//   const handleCloseModal = () => setShowModal(false);

//   async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     let formErrors: Errors = {};
//     let formIsValid = true;

//     if (!email) {
//       formErrors.email = "E-mail não pode estar vazio.";
//       formIsValid = false;
//     }

//     if (!password) {
//       formErrors.password = "Senha não pode estar vazia.";
//       formIsValid = false;
//     }

//     if (!formIsValid) {
//       setErrors(formErrors);
//       return;
//     }

//     setServerError("");
//     setIsLoading(true);

//     try {
//       const response = await api.post("/auth/login", {
//         email,
//         password,
//       });

//       if (response.status === 200) {
//         const user = response.data.user;

//         if (user.role === "admin") {
//           dispatch(
//             login({
//               user: user,
//               userId: user.user_id,
//               role: "admin",
//               token: response.data.accessToken,
//             })
//           );
//           navigate("/home", { state: { successModal: true } });
//         } else if (user.role === "teacher") {
//           dispatch(
//             login({
//               user: user,
//               userId: user.user_id,
//               role: "teacher",
//               token: response.data.accessToken,
//             })
//           );
//           navigate("/home", { state: { successModal: true } });
//         } else if (user.role === "student") {
//           dispatch(
//             login({
//               user: user,
//               userId: user.user_id,
//               role: "student",
//               token: response.data.accessToken,
//             })
//           );
//           navigate("/home", { state: { successModal: true } });
//         }
//       }
//       // eslint-disable-next-line no-unused-vars
//     } catch (error) {
//       setServerError("Credenciais inválidas. Verifique seu e-mail e senha.");
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   const handleErrorClose = () => {
//     setServerError("");
//   };

  return (
    <>
      {/* {showModal && (
        <InfoModal
          title="Cadastro realizado com sucesso!"
          text="Agora você pode acessar sua conta normalmente."
          closeModal={handleCloseModal}
          duration={1500}
        />
      )} */}

      <div className="gradient-background-wrapper">
        <LogoContainer />
        <AuthCard>
          {/* <form onSubmit={handleSubmit}> */}
          <form>
            <div className="login-form">
              <h1 className="login-title">Entre em sua conta</h1>
              <div className="input-container">
                <GeneralInput
                  value={email}
                  type="email"
                  placeholder="Digite seu e-mail"
                  label="E-mail"
                  error={errors.email || undefined}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((prev) => ({ ...prev, email: null }));
                  }}
                />
                {/* {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>} */}
              </div>

              <div className="input-container">
                <GeneralInput
                  value={password}
                  type="password"
                  placeholder="Digite sua senha"
                  label="Senha"
                  error={errors.password || undefined}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password)
                      setErrors((prev) => ({ ...prev, password: null }));
                  }}
                />
                {/* {errors.password && (
                  <ErrorMessage>{errors.password}</ErrorMessage>
                )} */}
              </div>


              <YellowButton type="submit" loading={isLoading} margin="15px 0 0 0">
                Entrar
              </YellowButton>
            </div>
          </form>
        </AuthCard>
      </div>
    </>
  );
}

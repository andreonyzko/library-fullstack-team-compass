import "./style.css";
import LogoContainer from "../../components/LogoContainer";
import AuthCard from "../../components/AuthCard";
import GeneralInput from "../../components/GeneralInput";
import YellowButton from "../../components/YellowButton";
import GeneralErrorMessage from "../../components/GeneralErrorMessage";
import WhiteEye from "../../assets/icons/mostrar-senha-branco.png";
import BlackEye from "../../assets/icons/mostrar-senha-preto.png";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginUser } from "../../store/slices/authSlice";
import type { AppDispatch } from "../../store";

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
   const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formErrors: Errors = {};
    let formIsValid = true;

    if (!email) {
      formErrors.email = "E-mail não pode estar vazio.";
      formIsValid = false;
    }

    if (!password) {
      formErrors.password = "Senha não pode estar vazia.";
      formIsValid = false;
    }

    if (!formIsValid) {
      setErrors(formErrors);
      return;
    }

    setServerError("");
    setIsLoading(true);

    try {
      const resultAction = await dispatch(loginUser({ email, password }));

      if (loginUser.fulfilled.match(resultAction)) {
        const user = resultAction.payload;
        if (user.role === "ADMIN")
          navigate("/pagina-inicial", { state: { successModal: true } });
        else if (user.role === "USER")
          navigate("/pagina-inicial", { state: { successModal: true } });
      } else {
        setServerError(resultAction.payload || "Erro desconhecido");
      }
    } catch {
      setServerError("Erro ao efetuar login.");
    } finally {
      setIsLoading(false);
    }
  }

  const handleErrorClose = () => {
    setServerError("");
  };

  return (
    <>
      <div className="gradient-background-wrapper">
        <LogoContainer />
        <AuthCard>
          <form onSubmit={handleSubmit}>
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
              </div>

             <div className="input-container">
                  <div className="password-wrapper">
                    <GeneralInput
                      value={password}
                      type={showPassword ? "text" : "password"}
                      placeholder="Digite sua senha"
                      label="Senha"
                      error={errors.password || undefined}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password)
                          setErrors((prev) => ({ ...prev, password: null }));
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="password-toggle-button"
                    >
                      <img
                        src={showPassword ? WhiteEye : BlackEye}
                        className="password-toggle-icon"
                        alt="mostrar senha"
                      />
                    </button>
                  </div>
                </div>
              {serverError && (
                <GeneralErrorMessage onClose={handleErrorClose}>
                  {serverError}
                </GeneralErrorMessage>
              )}

              <YellowButton
                type="submit"
                loading={isLoading}
                margin="15px 0 0 0"
              >
                Entrar
              </YellowButton>
            </div>
          </form>
        </AuthCard>
      </div>
    </>
  );
}

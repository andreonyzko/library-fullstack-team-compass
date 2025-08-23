import { useState } from "react";
import "./style.css";
import AuthLayout from "../../layouts/AuthLayout";
import GradientBackgroundWrapper from "../../components/GradientBackgroundWrapper/GradientBackgroundWrapper";
import LoginForm from "../../components/LoginForm/LoginForm";
// import { useNavigate } from "react-router-dom"; // Será usado no futuro
// import { useDispatch } from "react-redux"; // Será usado no futuro

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // const navigate = useNavigate();
  // const dispatch = useDispatch();
  // const [isLoading, setIsLoading] = useState(false);
  // const [serverError, setServerError] = useState("");

  return (
    <GradientBackgroundWrapper>
      <AuthLayout>
        <LoginForm
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
        >
          {/* O children do form pode ser usado para links como "Esqueci minha senha" */}
          <></>
        </LoginForm>
      </AuthLayout>
    </GradientBackgroundWrapper>
  );
}

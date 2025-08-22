import { useEffect, useState } from "react";
import "./style.css"
import AuthLayout from "../../layouts/AuthLayout";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import GradientBackgroundWrapper from "../../components/GradientBackgroundWrapper/GradientBackgroundWrapper";
import LoginForm from "../../components/LoginForm/LoginForm";


export default function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [loading,setLoading] = useState(false);


  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  return (
    <GradientBackgroundWrapper >
      <AuthLayout>
        <LoginForm 
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        >
          <></>
        </LoginForm>
      </AuthLayout>
    </GradientBackgroundWrapper>
  );
}





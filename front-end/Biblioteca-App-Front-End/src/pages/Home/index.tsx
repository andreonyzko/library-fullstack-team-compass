import "./style.css";
import InfoModal from "../../components/Modals/InfoModal";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Home() {
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.successModal) {
      setShowModal(true);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  return (
    <>
      {showModal && (
        <InfoModal
          title="Login realizado com sucesso!"
          message="Agora você pode acessar sua conta normalmente."
          duration={1500}
        />
      )}
    </>
  );
}

import "./style.css";
import LogoBlack from "../../assets/images/logo-air-black.svg";

export default function LogoContainer() {
  return (
    <>
      <div className="logo-container-wrapper">
        <img className="logo-container-image" src={LogoBlack} alt="Logo AiR" />
      </div>
    </>
  );
}

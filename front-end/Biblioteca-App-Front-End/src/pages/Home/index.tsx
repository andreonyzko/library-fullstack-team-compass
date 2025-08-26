import "./style.css";

// import InfoModal from "../../components/Modals/InfoModal";
// import ConfirmModal from "../../components/Modals/ConfirmModal";

// import PopUpBorrowedBooks from "../../components/PopUpBorrowedBooks";
// import PopUpEditBook from "../../components/PopUpEditBook";

// import { useState } from "react";

export default function Home() {
  // const [showModal, setShowModal] = useState(false);
  return (
    <>
      <h1>Home Page</h1>

      {/* <InfoModal
      title="Sucesso"
      message="Operação realizada com sucesso!"
      isError
      duration={3000}
    /> */}

      {/* {isModalOpen && (
        <ConfirmModal
          title="Confirmação"
          text="Você tem certeza que deseja continuar?"
          onConfirm={() => setIsModalOpen(false)}
          onCancel={() => setIsModalOpen(false)}
        />
      )} */}

      {/* <button onClick={() => setOpenPopup(true)}>Abrir popup</button>

      <PopUpBorrowedBooks
        isOpen={openPopup}
        onClose={() => setOpenPopup(false)}
      /> */}

      {/* <button
        style={{
          width: "200px",
          height: "100px",
          backgroundColor: "blue",
          color: "white",
        }}
        onClick={() => setShowModal(true)}
      >
        Abrir Modal
      </button>

      {showModal && <PopUpEditBook onClose={() => setShowModal(false)} />} */}
    </>
  );
}

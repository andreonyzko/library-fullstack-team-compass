import FormModal from "../Modals/FormModal";

interface PopUpEditBookProps {
  onClose: () => void;
}

export default function PopUpEditBook({ onClose }: PopUpEditBookProps) {
  return (
    <FormModal
      title="Editar Livro"
      onConfirm={() => {
        console.log("Livro editado");
        onClose();
      }}
      onCancel={() => {
        console.log("Edição cancelada");
        onClose();
      }}
    >
      <div>Conteúdo do formulário de edição</div>
    </FormModal>
  );
}

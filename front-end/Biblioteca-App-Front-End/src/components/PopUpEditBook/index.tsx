import { useState } from "react";
import * as Yup from "yup";
import FormModal from "../Modals/FormModal";
import api from "../../services/axios";
import GeneralInput from "../GeneralInput";
import "./style.css";

interface Book {
  id: number;
  title: string;
  author: string;
  yearPublication: number;
  status?: string;
  userId?: number;
}

interface PopUpEditBookProps {
  book: Book;
  closeModal: () => void;
  onUpdate: (book: Book) => void;
  onResult: (result: { success: boolean; message: string }) => void;
}

const bookSchema = Yup.object().shape({
  title: Yup.string().required("O título é obrigatório"),
  author: Yup.string().required("O autor é obrigatório"),
  yearPublication: Yup.number()
    .typeError("Ano deve ser um número válido")
    .required("O ano é obrigatório")
    .min(1000, "Ano inválido")
    .max(new Date().getFullYear(), "Ano não pode ser no futuro"),
});

export default function PopUpEditBook({
  book,
  closeModal,
  onUpdate,
  onResult,
}: PopUpEditBookProps) {
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [yearPublication, setYearPublication] = useState<string>(
    book.yearPublication.toString()
  );
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  async function handleConfirm() {
    try {
      setLoading(true);
      setErrors({});

      const updatedBook: Book = {
        ...book,
        title,
        author,
        yearPublication: Number(yearPublication) || 0,
      };

      await bookSchema.validate(updatedBook, { abortEarly: false });

      await api.put(`/api/books/${book.id}`, updatedBook);

      onUpdate(updatedBook);
      closeModal();
      onResult({ success: true, message: "Livro atualizado com sucesso!" });
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        const validationErrors: { [key: string]: string } = {};
        error.inner.forEach((err: Yup.ValidationError) => {
          if (err.path) validationErrors[err.path] = err.message;
        });
        setErrors(validationErrors);
      } else {
        console.error("Erro ao editar livro:", error);
        onResult({
          success: false,
          message: "Não foi possível editar o livro.",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <FormModal
      title={`Editar Livro: ${book.title}`}
      onConfirm={handleConfirm}
      closeModal={closeModal}
      isLoading={loading}
    >
      <div className="form-edit">
        <GeneralInput
          label="Título"
          type="text"
          placeholder="Digite o título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
        />

        <GeneralInput
          label="Autor"
          type="text"
          placeholder="Digite o autor"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          error={errors.author}
        />

        <GeneralInput
          label="Ano de Publicação"
          type="number"
          placeholder="Digite o ano"
          value={yearPublication}
          onChange={(e) => setYearPublication(e.target.value)}
          error={errors.yearPublication}
        />
      </div>
    </FormModal>
  );
}

import { useState } from "react";
import * as Yup from "yup";
import FormModal from "../Modals/FormModal";
import api from "../../services/axios";
import "./style.css"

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
  onClose: () => void;
  onUpdate: (book: Book) => void; // callback para atualizar a lista no pai
}

// schema de validação
const bookSchema = Yup.object().shape({
  title: Yup.string().required("O título é obrigatório"),
  author: Yup.string().required("O autor é obrigatório"),
  yearPublication: Yup.number()
    .typeError("Ano deve ser um número válido")
    .required("O ano é obrigatório")
    .min(1000, "Ano inválido") // opcional, evita números curtos tipo "1"
    .max(new Date().getFullYear(), "Ano não pode ser no futuro"),
});

export default function PopUpEditBook({ book, onClose, onUpdate }: PopUpEditBookProps) {
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [yearPublication, setYearPublication] = useState<string>(book.yearPublication.toString());
  const [loading, setLoading] = useState(false);

  async function handleConfirm() {
    try {
      setLoading(true);

      const updatedBook = {
        ...book,
        title,
        author,
        yearPublication: Number(yearPublication) || 0,
      };

      // valida com Yup antes de mandar
      await bookSchema.validate(updatedBook, { abortEarly: false });

      await api.put(`/api/books/${book.id}`, updatedBook);

      onUpdate(updatedBook);
      alert("Livro atualizado com sucesso!");
      onClose();
    } catch (error: any) {
      if (error.name === "ValidationError") {
        alert(error.errors.join("\n")); // mostra todas as mensagens
      } else {
        console.error("Erro ao editar livro:", error);
        alert("Não foi possível editar o livro.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <FormModal
      title={`Editar Livro: ${book.title}`}
      onConfirm={handleConfirm}
      onCancel={onClose}
    >
      <div className="form-edit">
        <label>
          Título:
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="styled-input"
          />
        </label>
        <label>
          Autor:
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="styled-input"
          />
        </label>
        <label>
          Ano:
          <input
            type="number"
            value={yearPublication}
            onChange={(e) => setYearPublication(e.target.value)}
            className="styled-input"
          />
        </label>
      </div>
      {loading && <p>Salvando...</p>}
    </FormModal>
  );
}

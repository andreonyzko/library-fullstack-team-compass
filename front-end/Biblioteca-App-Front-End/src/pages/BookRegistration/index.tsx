import "./style.css";
import { useState, useEffect } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import api from "../../services/axios";

interface Book {
  id: number;
  title: string;
  author: string;
  yearPublication: number;
  isbn: string;
}

export default function BookRegistration() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [yearPublication, setYearPublication] = useState("");
  const [isbn, setIsbn] = useState("");

  const { bookId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const isEditing = !!bookId;

  useEffect(() => {
    if (isEditing && location.state?.book) {
      const bookToEdit: Book = location.state.book;
      setTitle(bookToEdit.title);
      setAuthor(bookToEdit.author);
      setYearPublication(String(bookToEdit.yearPublication));
      setIsbn(bookToEdit.isbn); // <-- A LINHA QUE FALTAVA
    }
  }, [isEditing, location.state]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const bookData = {
      title,
      author,
      yearPublication: Number(yearPublication),
      isbn,
    };

    // TODO: Usar token do estado global
    const authToken =
      "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJjYWlvQGdtYWlsLmNvbSIsImV4cCI6MTc1NTkyMzY1NSwicm9sZSI6IkFETUlOIiwibmFtZSI6ImNhaW9AZ21haWwuY29tIn0.D90um6pG9j1pTdLJiG_p5kouBMSiz6HDYxWB5QlGOLo";
    const config = { headers: { Authorization: `Bearer ${authToken}` } };

    try {
      if (isEditing) {
        await api.put(`/api/books/${bookId}`, bookData, config);
        alert("Livro atualizado com sucesso!");
      } else {
        await api.post("/api/books", bookData, config);
        alert("Livro cadastrado com sucesso!");
      }
      navigate("/acervo-de-livros");
    } catch (error) {
      console.error("Erro ao salvar livro:", error);
      alert("Erro ao salvar livro. Verifique o console.");
    }
  }

  return (
    <div>
      <h1>{isEditing ? "Editar Livro" : "Cadastro de Livros"}</h1>

      <form className="book-registration-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Título:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="author">Autor:</label>
          <input
            type="text"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="year">Ano de Publicação:</label>
          <input
            type="number"
            id="year"
            value={yearPublication}
            onChange={(e) => setYearPublication(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="isbn">ISBN:</label>
          <input
            type="text"
            id="isbn"
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
            required
          />
        </div>
        <button type="submit">
          {isEditing ? "Salvar Alterações" : "Cadastrar Livro"}
        </button>
      </form>
    </div>
  );
}

import "./style.css";
import { useState } from "react";
import api from "../../services/axios";

export default function BookRegistration() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [yearPublication, setYearPublication] = useState("");
  const [isbn, setIsbn] = useState("");

  // TODO: Replace this with a token from global state (Redux/Context)
  const authToken =
    "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ2aXRvcmlhQGVtYWlsLmNvbSIsImV4cCI6MTc1NTg3NTEyOCwicm9sZSI6IkFETUlOIiwibmFtZSI6InZpdG9yaWFAZW1haWwuY29tIn0.eHIXJy5vpxD4tG6lTPJtIOvCg1r4GrABjNb94B5551c";

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const newBook = {
      title,
      author,
      yearPublication: Number(yearPublication),
      isbn,
    };

    try {
      await api.post("/api/books", newBook, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      alert("Livro cadastrado com sucesso!");

      setTitle("");
      setAuthor("");
      setYearPublication("");
      setIsbn("");
    } catch (error) {
      console.error("Erro ao cadastrar livro:", error);
      alert("Erro ao cadastrar livro. Verifique o console.");
    }
  }

  return (
    <div>
      <h1>Cadastro de livros</h1>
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
        <button type="submit">Cadastrar Livro</button>
      </form>
    </div>
  );
}

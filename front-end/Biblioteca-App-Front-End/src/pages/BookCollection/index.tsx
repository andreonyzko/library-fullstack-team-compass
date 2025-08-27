import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";
import api from "../../services/axios";
import Card from "../../components/Card";
import SearchBar from "../../components/SearchBar"; // Importando a nova SearchBar

interface Book {
  id: number;
  title: string;
  author: string;
  yearPublication: number;
  isbn: string;
  status?: string;
}

export default function BookCollection() {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState(""); // Estado para a busca
  const navigate = useNavigate();

  // Função para buscar os livros da API
  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await api.get("/api/books");
        setBooks(response.data);
      } catch (error) {
        console.error("Erro ao buscar livros:", error);
        alert("Erro ao buscar livros. Verifique se você está logado.");
      }
    }
    fetchBooks();
  }, []);

  // Função para deletar um livro
  async function handleDelete(bookId: number) {
    if (!window.confirm("Tem certeza que deseja excluir este livro?")) return;
    try {
      await api.delete(`/api/books/${bookId}`);
      setBooks((currentBooks) =>
        currentBooks.filter((book) => book.id !== bookId)
      );
      alert("Livro deletado com sucesso!");
    } catch (error) {
      console.error("Erro ao deletar livro:", error);
      alert("Erro ao deletar livro. Pode ser que ele esteja emprestado.");
    }
  }

  // Função para navegar para a página de edição
  function handleEdit(bookToEdit: Book) {
    navigate(`/editar-livro/${bookToEdit.id}`, { state: { book: bookToEdit } });
  }

  // Filtra os livros com base no termo de busca
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="collection-page-container">
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="book-list-container">
        {filteredBooks.map((book) => (
          <Card
            key={book.id}
            title={book.title}
            author={book.author}
            publicationYear={book.yearPublication}
            status={book.status || "DISPONÍVEL"}
            onEdit={() => handleEdit(book)}
            onDelete={() => handleDelete(book.id)}
          />
        ))}
      </div>
    </div>
  );
}

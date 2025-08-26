import { useState, useEffect } from "react";
import "./style.css";
import api from "../../services/axios";
import Card from "../../components/Card";
import UserBooksModal from "../../components/UserBooksModal";

interface BorrowedBook {
  id: number;
  title: string;
}

interface User {
  id: number;
  name: string;
  email: string;
}

export default function RegisteredUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUserBooks, setSelectedUserBooks] = useState<BorrowedBook[]>(
    []
  );
  const [selectedUserName, setSelectedUserName] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const authToken =
          "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbi5maW5hbEBlbWFpbC5jb20iLCJleHAiOjE3NTYyMjc2OTIsInJvbGUiOiJBRE1JTiIsIm5hbWUiOiJhZG1pbi5maW5hbEBlbWFpbC5jb20ifQ.Go2orvJu-Ozk0q9N8G-i1FQh7Z4g7W4BcrxyGB8xBp4";
        const response = await api.get("/api/users", {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        setUsers(response.data);
      } catch (error) {
        console.error("Erro ao buscar usuários:", error);
      }
    }
    fetchUsers();
  }, []);

  async function handleViewBooks(user: User) {
    setSelectedUserName(user.name);
    try {
      const authToken =
        "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbi5maW5hbEBlbWFpbC5jb20iLCJleHAiOjE3NTYyMjc2OTIsInJvbGUiOiJBRE1JTiIsIm5hbWUiOiJhZG1pbi5maW5hbEBlbWFpbC5jb20ifQ.Go2orvJu-Ozk0q9N8G-i1FQh7Z4g7W4BcrxyGB8xBp4";
      const response = await api.get(`/api/users/${user.id}/borrowed-books`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      setSelectedUserBooks(response.data);
      setIsModalOpen(true);
    } catch (error) {
      console.error(`Erro ao buscar livros do usuário ${user.id}:`, error);
      alert("Não foi possível buscar os livros deste usuário.");
    }
  }

  return (
    <div className="user-list-container">
      {users.map((user) => (
        <Card
          key={user.id}
          name={user.name}
          email={user.email}
          onViewBooks={() => handleViewBooks(user)}
        />
      ))}

      <UserBooksModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Livros com ${selectedUserName}`}
      >
        {selectedUserBooks.length > 0 ? (
          <ul>
            {selectedUserBooks.map((book) => (
              <li key={book.id}>{book.title}</li>
            ))}
          </ul>
        ) : (
          <p>Este usuário não possui livros emprestados no momento.</p>
        )}
      </UserBooksModal>
    </div>
  );
}

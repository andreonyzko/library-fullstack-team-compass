import { useState, useEffect } from "react";
import "./style.css";
import api from "../../services/axios";
import Card from "../../components/Card";
import PopUpBorrowedBooks from "../../components/PopUpBorrowedBooks";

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

  // Estados para controlar o pop-up
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedUserBooks, setSelectedUserBooks] = useState<BorrowedBook[]>(
    []
  );
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const authToken =
          "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbi5maW5hbEBlbWFpbC5jb20iLCJleHAiOjE3NTYyMzg2MzcsInJvbGUiOiJBRE1JTiIsIm5hbWUiOiJhZG1pbi5maW5hbEBlbWFpbC5jb20ifQ.88dUYMwn32aDMRRwVIi9u6wIsYrgJNAv2KQT5X4DNOk";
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

  // Função chamada quando o botão "Ver Livros" é clicado
  async function handleViewBooks(user: User) {
    setSelectedUser(user); // Guarda o usuário inteiro
    try {
      const authToken =
        "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbi5maW5hbEBlbWFpbC5jb20iLCJleHAiOjE3NTYyMzg2MzcsInJvbGUiOiJBRE1JTiIsIm5hbWUiOiJhZG1pbi5maW5hbEBlbWFpbC5jb20ifQ.88dUYMwn32aDMRRwVIi9u6wIsYrgJNAv2KQT5X4DNOk";
      const response = await api.get(`/api/users/${user.id}/borrowed-books`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      setSelectedUserBooks(response.data);
      setIsPopupOpen(true); // Abre o pop-up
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

      {/* Nosso pop-up agora é chamado aqui */}
      {selectedUser && (
        <PopUpBorrowedBooks
          isOpen={isPopupOpen}
          onClose={() => setIsPopupOpen(false)}
          books={selectedUserBooks}
          userName={selectedUser.name}
        />
      )}
    </div>
  );
}

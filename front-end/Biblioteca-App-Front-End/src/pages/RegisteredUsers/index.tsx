import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // IMPORTAMOS O NAVIGATE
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
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedUserBooks, setSelectedUserBooks] = useState<BorrowedBook[]>(
    []
  );
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const navigate = useNavigate(); // INICIALIZAMOS O NAVIGATE

  async function fetchUsers() {
    try {
      const response = await api.get("/api/users");
      setUsers(response.data);
    } catch (error) {
      console.error("Erro ao buscar usuários:", error);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  async function handleViewBooks(user: User) {
    setSelectedUser(user);
    try {
      const response = await api.get(`/api/users/${user.id}/borrowed-books`);
      setSelectedUserBooks(response.data);
      setIsPopupOpen(true);
    } catch (error) {
      console.error(`Erro ao buscar livros do usuário ${user.id}:`, error);
      alert("Não foi possível buscar os livros deste usuário.");
    }
  }

  async function handleDeleteUser(userId: number) {
    if (!window.confirm("Tem certeza que deseja excluir este usuário?")) return;
    try {
      await api.delete(`/api/users/${userId}`);
      setUsers((currentUsers) =>
        currentUsers.filter((user) => user.id !== userId)
      );
      alert("Usuário excluído com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir usuário:", error);
      alert(
        "Erro ao excluir usuário. Verifique se ele não possui livros emprestados."
      );
    }
  }

  // ADICIONAMOS A LÓGICA DE NAVEGAÇÃO PARA A EDIÇÃO
  function handleEditUser(userToEdit: User) {
    navigate(`/editar-usuario/${userToEdit.id}`);
  }

  return (
    <div className="user-list-container">
      {users.map((user) => (
        <Card
          key={user.id}
          name={user.name}
          email={user.email}
          onViewBooks={() => handleViewBooks(user)}
          onDelete={() => handleDeleteUser(user.id)}
          onEdit={() => handleEditUser(user)} // E CONECTAMOS AQUI
        />
      ))}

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

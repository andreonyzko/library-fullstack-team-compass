import { useState, useEffect } from "react";
import "./style.css";
import api from "../../services/axios";
import Card from "../../components/Card";
import PopUpBorrowedBooks from "../../components/PopUpBorrowedBooks";
import SearchBar from "../../components/SearchBar";
import { useAppSelector } from "../../store/hooks";
import PopUpEditUser from "../../components/PopUpEditUser";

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
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUserBooks, setSelectedUserBooks] = useState<BorrowedBook[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [filterValue, setFilterValue] = useState("todos");
  const role = useAppSelector((state) => state.auth.role);

  async function fetchUsers() {
    if (role === "ADMIN") {
      try {
        const response = await api.get("/api/users");
        setUsers(response.data);
      } catch (error) {
        console.error("Erro ao buscar usuários:", error);
      }
    }
    else if (role === "USER") {
      try {
        const response = await api.get("/api/auth/me");
        setUsers([response.data]);
      } catch (error) {
        console.error("Erro ao buscar usuário:", error);
      }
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
    if (!window.confirm("Tem certeza que deseja excluir este usuário?")) {
      return;
    }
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

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      user.email.toLowerCase().includes(searchValue.toLowerCase());
    const status = filterValue;
    const hasBooks = selectedUserBooks.length > 0;

    const matchesStatus =
      status === "todos" ||
      (status === "disponivel" && hasBooks) ||
      (status === "emprestados" && !hasBooks);

    return matchesSearch && matchesStatus;
  });

  function handleSearchSubmit(event: React.FormEvent) {
    event.preventDefault();
  }

  const statusOptions = [
    { value: "todos", label: "Todos" },
    { value: "disponivel", label: "Possui Livros" },
    { value: "emprestados", label: "Não Possui" },
  ];

  return (
    <div className="collection-page-container">
      {role === "ADMIN" && (
        <SearchBar
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          onSubmit={handleSearchSubmit}
          filterValue={filterValue}
          onFilterChange={setFilterValue}
          filterOptions={statusOptions}
        />
      )}
      <div className="user-list-container">
        {filteredUsers.map((user) => (
          <Card
  key={user.id}
  name={user.name}
  email={user.email}
  onViewBooks={() => handleViewBooks(user)}
  onDelete={() => handleDeleteUser(user.id)}
  onEdit={() => {
    setSelectedUser(user);
    setIsEditModalOpen(true);
  }}
/>
        ))}
        {selectedUser && isEditModalOpen && (
  <PopUpEditUser
    user={selectedUser}
    onClose={() => setIsEditModalOpen(false)}
    onUpdate={(updatedUser) => {
      setUsers((prev) =>
        prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
      );
    }}
  />
)}

        {selectedUser && (
          <PopUpBorrowedBooks
            isOpen={isPopupOpen}
            onClose={() => setIsPopupOpen(false)}
            books={selectedUserBooks}
            userName={selectedUser.name}
          />
        )}
      </div>
    </div>
  );
}

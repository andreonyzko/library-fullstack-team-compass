import { useState, useEffect } from "react";
import "./style.css";
import api from "../../services/axios";
import Card from "../../components/Card";
import PopUpBorrowedBooks from "../../components/PopUpBorrowedBooks";
import SearchBar from "../../components/SearchBar";
import { useAppSelector } from "../../store/hooks";
import PopUpEditUser from "../../components/PopUpEditUser";
import ConfirmModal from "../../components/Modals/ConfirmModal";
import InfoModal from "../../components/Modals/InfoModal";

interface BorrowedBook {
  id: number;
  title: string;
  author: string;
  yearPublication: number;
}

// Interface atualizada para guardar o status dos livros
interface UserWithBookStatus {
  id: number;
  name: string;
  email: string;
  hasBorrowedBooks: boolean; // Novo campo
}

export default function RegisteredUsers() {
  // Estado principal agora usa a nova interface
  const [users, setUsers] = useState<UserWithBookStatus[]>([]);
  
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUserBooks, setSelectedUserBooks] = useState<BorrowedBook[]>([]);
  const [selectedUser, setSelectedUser] = useState<UserWithBookStatus | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [filterValue, setFilterValue] = useState("todos");
  const role = useAppSelector((state) => state.auth.role);

  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<UserWithBookStatus | null>(null);

  const [infoModal, setInfoModal] = useState<{
    open: boolean;
    title: string;
    message: string;
    isError?: boolean;
  }>({ open: false, title: "", message: "", isError: false });

  // Função fetchUsers foi atualizada
  async function fetchUsers() {
    try {
      if (role === "ADMIN") {
        const response = await api.get("/api/users");
        const usersData = response.data;

        // Para cada usuário, verifica se ele tem livros emprestados
        const usersWithStatus = await Promise.all(
          usersData.map(async (user: { id: number; name: string; email: string }) => {
            try {
              const booksResponse = await api.get(`/api/users/${user.id}/borrowed-books`);
              return { ...user, hasBorrowedBooks: booksResponse.data.length > 0 };
            } catch {
              // Assume que não tem livros se a chamada falhar
              return { ...user, hasBorrowedBooks: false };
            }
          })
        );
        setUsers(usersWithStatus);
      } else if (role === "USER") {
        const response = await api.get("/api/auth/me");
        const user = response.data;
        const booksResponse = await api.get(`/api/users/${user.id}/borrowed-books`);
        setUsers([{ ...user, hasBorrowedBooks: booksResponse.data.length > 0 }]);
      }
    } catch {
      setInfoModal({
        open: true,
        title: "Erro",
        message: "Erro ao buscar usuários. Verifique sua conexão.",
        isError: true,
      });
    }
  }

  useEffect(() => {
    fetchUsers();
  }, [role]); // Adicionado 'role' como dependência

  async function handleViewBooks(user: UserWithBookStatus) {
    setSelectedUser(user);
    try {
      const response = await api.get(`/api/users/${user.id}/borrowed-books`);
      setSelectedUserBooks(response.data);
      setIsPopupOpen(true);
    } catch {
      setInfoModal({
        open: true,
        title: "Erro",
        message: "Não foi possível buscar os livros deste usuário.",
        isError: true,
      });
    }
  }

  function handleDeleteClick(user: UserWithBookStatus) {
    setUserToDelete(user);
    setIsConfirmModalOpen(true);
  }

  async function confirmDelete() {
    if (!userToDelete) return;
    try {
      await api.delete(`/api/users/${userToDelete.id}`);
      setUsers((currentUsers) =>
        currentUsers.filter((user) => user.id !== userToDelete.id)
      );
      setInfoModal({
        open: true,
        title: "Sucesso",
        message: "Usuário excluído com sucesso!",
        isError: false,
      });
    } catch {
      setInfoModal({
        open: true,
        title: "Erro",
        message: "Erro ao excluir usuário. Verifique se ele não possui livros emprestados.",
        isError: true,
      });
    } finally {
      setIsConfirmModalOpen(false);
      setUserToDelete(null);
    }
  }

  // Lógica de filtro corrigida
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      user.email.toLowerCase().includes(searchValue.toLowerCase());
    
    const status = filterValue;

    const matchesStatus =
      status === "todos" ||
      (status === "disponivel" && user.hasBorrowedBooks) || // Label: "Possui Livros"
      (status === "emprestados" && !user.hasBorrowedBooks); // Label: "Não Possui"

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
      {isConfirmModalOpen && userToDelete && (
        <ConfirmModal
          title="Confirmação"
          text={`Tem certeza que deseja excluir o usuário ${userToDelete.name}?`}
          onConfirm={confirmDelete}
          onCancel={() => {
            setIsConfirmModalOpen(false);
            setUserToDelete(null);
          }}
        />
      )}

      {infoModal.open && (
        <InfoModal
          title={infoModal.title}
          message={infoModal.message}
          isError={infoModal.isError}
          duration={3000}
          onClose={() => setInfoModal((prev) => ({ ...prev, open: false }))}
        />
      )}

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
            onDelete={() => handleDeleteClick(user)}
            onEdit={() => {
              setSelectedUser(user);
              setIsEditModalOpen(true);
            }}
          />
        ))}
        {selectedUser && isEditModalOpen && (
          <PopUpEditUser
            user={selectedUser}
            closeModal={() => setIsEditModalOpen(false)}
            onUpdate={(updatedUser) => {
              setUsers((prev) =>
                prev.map((u) =>
                  u.id === updatedUser.id ? { ...u, ...updatedUser } : u
                )
              );
            }}
            onResult={({ success, message }) => {
              setInfoModal({
                open: true,
                title: success ? "Sucesso" : "Erro",
                message,
                isError: !success,
              });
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
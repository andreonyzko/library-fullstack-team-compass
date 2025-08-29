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

interface User {
  id: number;
  name: string;
  email: string;
}

export default function RegisteredUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUserBooks, setSelectedUserBooks] = useState<BorrowedBook[]>(
    []
  );
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [filterValue, setFilterValue] = useState("todos");
  const role = useAppSelector((state) => state.auth.role);

  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const [infoModal, setInfoModal] = useState<{
    open: boolean;
    title: string;
    message: string;
    isError?: boolean;
  }>({ open: false, title: "", message: "", isError: false });

  async function fetchUsers() {
    if (role === "ADMIN") {
      try {
        const response = await api.get("/api/users");
        setUsers(response.data);
      } catch {
        setInfoModal({
          open: true,
          title: "Erro",
          message:
            "Erro ao buscar usuários. Verifique sua conexão com a internet.",
          isError: true,
        });
      }
    } else if (role === "USER") {
      try {
        const response = await api.get("/api/auth/me");
        setUsers([response.data]);
      } catch {
        setInfoModal({
          open: true,
          title: "Erro",
          message:
            "Erro ao buscar usuário.",
          isError: true,
        });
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
    } catch {

      setInfoModal({
        open: true,
        title: "Erro",
        message: "Não foi possível buscar os livros deste usuário.",
        isError: true,
      });
    }
  }

  function handleDeleteClick(user: User) {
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
        message:
          "Erro ao excluir usuário. Verifique se ele não possui livros emprestados.",
        isError: true,
      });
    } finally {
      setIsConfirmModalOpen(false);
      setUserToDelete(null);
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
                prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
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

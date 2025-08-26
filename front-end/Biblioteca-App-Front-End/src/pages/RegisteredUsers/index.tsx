import { useState, useEffect } from "react";
import "./style.css";
import api from "../../services/axios";
import Card from "../../components/Card";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function RegisteredUsers() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const authToken =
          "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbi5maW5hbEBlbWFpbC5jb20iLCJleHAiOjE3NTYyMjE4MzEsInJvbGUiOiJBRE1JTiIsIm5hbWUiOiJhZG1pbi5maW5hbEBlbWFpbC5jb20ifQ.xrgwrILb0q-DjvsqKWRh6-9YXu6U5NJ3nN4T0Jxpgm8";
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

  return (
    <div className="user-list-container">
      {users.map((user) => (
        <Card key={user.id} name={user.name} email={user.email} />
      ))}
    </div>
  );
}

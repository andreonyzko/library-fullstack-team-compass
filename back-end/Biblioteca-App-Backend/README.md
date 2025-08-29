## Coleção de Requisições no Postman

Acesse a coleção pronta para importar no Postman e testar rapidamente:

[Postman Collection - Biblioteca API](https://andreonyszko-3925945.postman.co/workspace/Andre-Onyszko's-Workspace~e68cf487-d6ef-47e2-8209-5cae3fb6aeaf/collection/46133040-7042aad2-df4f-4bc4-b9c2-79557aacaf41?action=share&creator=46133040)

## REQUISIÇÕES:
Deixei a baixo uma coleção de requisões para facilitar, bodys das requisições destacadas com alguns comentários explicativos e instruitivos.
Para rodar a aplicação, baixe a aplicação, use o JDK 24, e crie o banco de dados library e o usuário springapplication com senha springapplication123.

---

### 1. POST http://localhost:8080/api/auth/register
```
// FALHA (401): sem token / token inválido
// FALHA (403): sem ROLE_ADMIN
// FALHA (400): "name" vazio
// FALHA (400): "email" vazio
// FALHA (400): "password" vazio
// FALHA (400): "role" vazio | diferente de ADMIN/USER
// FALHA (409): email já cadastrado
// CREATED (201)

{
    "name" : "admin",
    "email" : "admin@gmail.com",
    "password": "admin",
    "role": "ADMIN"
}
```

---

### 2. POST http://localhost:8080/api/auth/login
```
// FALHA (400): campos vazios
// FALHA (401): credenciais inválidas
// OK (200)

{
    "email": "admin@gmail.com",
    "password": "admin"
}
```

---

### 3. GET http://localhost:8080/api/auth/me
```
// FALHA (401): sem token / token inválido
// OK (200)
```

---

### 4. GET http://localhost:8080/api/books
```
// FALHA (401): sem token / token inválido
// OK (200)
```

---

### 5. GET http://localhost:8080/api/books/id
```
// FALHA (401): sem token / token inválido
// FALHA (404): livro não encontrado
// OK (200)
```

---

### 6. POST http://localhost:8080/api/books
```
// FALHA (401): sem token / token inválido
// FALHA (403): autenticado sem ROLE_ADMIN
// FALHA (400): title/author vazios | yearPublication futuro
// CREATED (201)
{
    "title" : "Diário de um Banana",
    "author" : "Jeff Kinney",
    "yearPublication" : 2007
}
```

---

### 7. PUT http://localhost:8080/api/books/id
```
// FALHA (401): sem token / token inválido
// FALHA (403): sem ROLE_ADMIN
// FALHA (404): livro não encontrado
// FALHA (409): livro EMPRESTADO (edição bloqueada)
// FALHA (400): validações
// OK (200)

{
    "title" : "Diário de um Banana: Dias de cao",
    "author" : "Jeff Kinney",
    "yearPublication" : 2007
}
```

---

### 8. GET http://localhost:8080/api/users
```
// FALHA (401): sem token / inválido
// FALHA (403): sem ROLE_ADMIN
// OK (200)
```

---

### 9. GET http://localhost:8080/api/users/id
```
// FALHA (401): sem token / inválido
// FALHA (403): sem ROLE_ADMIN
// FALHA (404): usuário não encontrado
// OK (200)
```

---

### 10. PUT http://localhost:8080/api/users/id
```
// Política atual: se "password" vier informado, ele é atualizado;
// se "password" não vier, senha permanece.
// FALHA (401): sem token / inválido
// FALHA (403): sem ROLE_ADMIN
// FALHA (404): usuário não encontrado
// FALHA (400): "name" | "email" | "role" vazios | role inválida
// FALHA (409): (se houver checagem de e-mail único) email já em uso
// OK (200)

{
    "name" : "Andre Onyszko",
    "email": "andre@gmail.com",
    "password": "123",
    "role" : "USER"
}
```

---

### 11. GET http://localhost:8080/api/users/id/borrowed-books
```
// FALHA (401): sem token / inválido
// FALHA (404): usuário não encontrado
// FALHA (403): ROLE_USER tentando consultar livros emprestados de OUTRO usuário
// OK (200)
```

---

### 12. POST http://localhost:8080/api/books/bookId/loan/userId
```
// FALHA (401): sem token / inválido
// FALHA (404): livro não encontrado | usuário não encontrado
// FALHA (409): livro indisponível (já emprestado)
// FALHA (403): ROLE_USER tentando emprestar para OUTRO usuário (apenas ADMIN pode)
// OK (200)
```

---

### 13. POST http://localhost:8080/api/books/id/return
```
// FALHA (401): sem token / inválido
// FALHA (404): livro não encontrado
// FALHA (409): livro NÃO está emprestado (não há devolução)
// FALHA (403): ROLE_USER tentando devolver livro emprestado por OUTRO usuário
// OK (200)
```

---

### 14. DELETE http://localhost:8080/api/books/id
```
// FALHA (401): sem token / inválido
// FALHA (403): sem ROLE_ADMIN
// FALHA (404): livro não encontrado
// FALHA (409): livro com empréstimo pendente (não pode deletar)
// NO CONTENT (2004)
```

### 15. DELETE http://localhost:8080/api/users/id
```
// FALHA (401): sem token / inválido
// FALHA (403): sem ROLE_ADMIN
// FALHA (404): usuário não encontrado
// FALHA (409): usuário com empréstimos pendentes (mensagem lista os livros)
// NO CONTENT (2004)
```

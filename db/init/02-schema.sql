USE `library`;

-- Usuário admin (senha: 123456)
INSERT INTO `user` (id, email, name, password, role)
VALUES (1,'admin@local','Admin','$2a$10$cadhEcl/VpVuddQh7AZwcuvkzUrj2ZIsmRosYLC8yjDsBvNb.WBHW',0)
ON DUPLICATE KEY UPDATE email=VALUES(email);

-- Exemplo de 1 livro
INSERT INTO `book` (id, author, status, title, year_publication, isbn)
VALUES (1,'George R. R. Martin',0,'A guerra dos tronos',1996,NULL)
ON DUPLICATE KEY UPDATE title=VALUES(title);

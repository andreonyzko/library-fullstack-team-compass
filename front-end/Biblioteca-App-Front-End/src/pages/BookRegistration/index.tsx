import "./style.css";
import { useMemo } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

import api from "../../services/axios";
import AuthCard from "../../components/AuthCard";
import GeneralInput from "../../components/GeneralInput/index";
import YellowButton from "../../components/YellowButton";

interface Book {
  id: number;
  title: string;
  author: string;
  yearPublication: number;
  isbn: string;
}

interface BookFormValues {
  title: string;
  author: string;
  yearPublication: string;
  isbn: string;
}

export default function BookRegistration() {
  const { bookId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const isEditing = !!bookId;
  const bookToEdit: Book | undefined = location.state?.book;

  const bookSchema = useMemo(() => {
    return Yup.object().shape({
      title: Yup.string().required("O título é obrigatório"),
      author: Yup.string().required("O autor é obrigatório"),
      yearPublication: Yup.number()
        .typeError("O ano deve ser um número válido")
        .required("O ano de publicação é obrigatório")
        .integer("O ano deve ser um número inteiro")
        .min(1, "O ano de publicação é inválido")
        .max(
          new Date().getFullYear(),
          "O ano de publicação não pode ser no futuro"
        ),
      isbn: Yup.string().required("O ISBN é obrigatório"),
    });
  }, []);

  const formik = useFormik<BookFormValues>({
    initialValues: {
      title: bookToEdit?.title || "",
      author: bookToEdit?.author || "",
      yearPublication: bookToEdit ? String(bookToEdit.yearPublication) : "",
      isbn: bookToEdit?.isbn || "",
    },
    validationSchema: bookSchema,
    // Estas duas linhas garantem que a validação SÓ acontece no SUBMIT
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: async (values) => {
      // Este código só é executado se a validação passar
      const bookData = {
        ...values,
        yearPublication: Number(values.yearPublication),
      };

      const authToken =
        "eyJhbGciOiJIUzI uncooked_text ...";
      const config = { headers: { Authorization: `Bearer ${authToken}` } };

      try {
  // O token é adicionado automaticamente pelo interceptor do Axios
  if (isEditing) {
    await api.put(`/api/books/${bookId}`, bookData); // Não precisa mais do 'config'
    alert("Livro atualizado com sucesso!");
  } else {
    await api.post("/api/books", bookData); // Não precisa mais do 'config'
    alert("Livro cadastrado com sucesso!");
  }
    navigate("/acervo-de-livros");
  } catch (error) {
    console.error("Erro ao salvar livro:", error);
    alert("Erro ao salvar livro. Verifique o console.");
    }
    },
    enableReinitialize: true,
  });

  return (
    <div>
      <AuthCard>
        <h1>{isEditing ? "Editar Livro" : "Cadastro de Livros"}</h1>
        <form className="book-registration-form" onSubmit={formik.handleSubmit}>
          <GeneralInput
            label="Título"
            type="text"
            placeholder="Digite o título"
            name="title"
            value={formik.values.title}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.title ? formik.errors.title : undefined}
          />

          <GeneralInput
            label="Autor"
            type="text"
            placeholder="Digite o autor"
            name="author"
            value={formik.values.author}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.author ? formik.errors.author : undefined}
          />
          
          <GeneralInput
            label="Ano de Publicação"
            type="number"
            placeholder="Digite o ano"
            name="yearPublication"
            value={formik.values.yearPublication}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.yearPublication
                ? formik.errors.yearPublication
                : undefined
            }
          />

          <GeneralInput
            label="ISBN"
            type="text"
            placeholder="Digite o ISBN"
            name="isbn"
            value={formik.values.isbn}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.isbn ? formik.errors.isbn : undefined}
          />

          <YellowButton
            type="submit"
            loading={formik.isSubmitting}
            margin="15px 0 0 0"
          >
            {isEditing ? "Salvar Alterações" : "Cadastrar Livro"}
          </YellowButton>
        </form>
      </AuthCard>
    </div>
  );
}
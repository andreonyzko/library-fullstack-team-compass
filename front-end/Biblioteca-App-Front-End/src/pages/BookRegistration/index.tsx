import "./style.css";
import AuthCard from "../../components/AuthCard";
import GeneralInput from "../../components/GeneralInput";
import YellowButton from "../../components/YellowButton";
import InfoModal from "../../components/Modals/InfoModal";
import api from "../../services/axios";
import { useMemo, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

interface BookFormValues {
  title: string;
  author: string;
  yearPublication: string;
}

export default function BookRegistration() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [isError, setIsError] = useState(false);

  const bookSchema = useMemo(() => {
    return Yup.object().shape({
      title: Yup.string().required("O título é obrigatório"),
      author: Yup.string().required("O autor é obrigatório"),
      yearPublication: Yup.number()
        .typeError("O ano deve ser um número válido")
        .required("O ano de publicação é obrigatório")
        .integer("O ano deve ser um número inteiro")
        .min(1000, "O ano é inválido")
        .max(new Date().getFullYear(), "O ano não pode ser no futuro"),
    });
  }, []);

  const formik = useFormik<BookFormValues>({
    initialValues: {
      title: "",
      author: "",
      yearPublication: "",
    },
    validationSchema: bookSchema,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      const bookData = {
        ...values,
        yearPublication: Number(values.yearPublication),
      };

      try {
        await api.post("/api/books", bookData);
        setModalTitle("Sucesso");
        setModalMessage("Livro cadastrado com sucesso!");
        setIsError(false);
        setModalOpen(true);
        resetForm();
      } catch (error) {
        setModalTitle("Erro");
        setModalMessage("Erro ao cadastrar livro.");
        setIsError(true);
        setModalOpen(true);
        console.error(error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <>
      {modalOpen && (
        <InfoModal
          title={modalTitle}
          message={modalMessage}
          isError={isError}
          duration={3000}
          onClose={() => setModalOpen(false)}
        />
      )}
      <div className="book-registration-container">
        <AuthCard>
          <h1 className="book-registration-title">Cadastrar novo livro</h1>
          <form onSubmit={formik.handleSubmit}>
            <div className="book-registration-form">
              <GeneralInput
                label="Título"
                type="text"
                placeholder="Digite o título"
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                error={formik.errors.title}
              />
              <GeneralInput
                label="Autor"
                type="text"
                placeholder="Digite o autor"
                name="author"
                value={formik.values.author}
                onChange={formik.handleChange}
                error={formik.errors.author}
              />
              <GeneralInput
                label="Ano de Publicação"
                type="number"
                placeholder="Digite o ano"
                name="yearPublication"
                value={formik.values.yearPublication}
                onChange={formik.handleChange}
                error={formik.errors.yearPublication}
              />
              <YellowButton
                type="submit"
                loading={formik.isSubmitting}
                margin="15px 0 0 0"
              >
                Cadastrar Livro
              </YellowButton>
            </div>
          </form>
        </AuthCard>
      </div>
    </>
  );
}

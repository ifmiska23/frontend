import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate, useParams } from "react-router-dom";
import BookForm from "../components/BookForm";

export default function BookEdit() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/books/${id}`).then((res) => setBook(res.data));
  }, [id]);

  const handleSubmit = async (data) => {
    await api.put(`/books/${id}`, data);
    navigate("/");
  };

  if (!book) return <p>Betöltés...</p>;

  return (
    <div>
      <h1>Szerkesztés</h1>
      <BookForm initialData={book} onSubmit={handleSubmit} />
    </div>
  );
}
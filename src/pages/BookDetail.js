import { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams } from "react-router-dom";

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/books/${id}`)
      .then((res) => setBook(res.data))
      .catch(() => setError("Nincs ilyen könyv"));
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!book) return <p>Betöltés...</p>;

  return (
    <div>
      <h1>{book.title}</h1>
      <p>{book.author}</p>
      <p>{book.published_year}</p>
      <p>{book.created_at}</p>
    </div>
  );
}
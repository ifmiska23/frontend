import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const fetchBooks = async () => {
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch (err) {
      setError("Hiba történt");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const deleteBook = async (id) => {
    await api.delete(`/books/${id}`);
    fetchBooks();
  };

  if (loading) return <p>Betöltés...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Könyvek</h1>

      <button
        className="btn btn-primary mb-3"
        onClick={() => navigate("/new")}
      >
        Új könyv
      </button>

      {books.map((b) => (
        <div key={b.id} className="card mb-2 p-3">
          <h5>{b.title}</h5>
          <p>{b.author}</p>
          <p>{b.published_year}</p>

          <div className="d-flex gap-2 flex-wrap">
            <button
              className="btn btn-info"
              onClick={() => navigate(`/books/${b.id}`)}
            >
              Részletek
            </button>

            <button
              className="btn btn-warning"
              onClick={() => navigate(`/books/${b.id}/edit`)}
            >
              Szerkesztés
            </button>

            <button
              className="btn btn-danger"
              onClick={() => deleteBook(b.id)}
            >
              Törlés
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
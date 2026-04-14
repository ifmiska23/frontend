import BookForm from "../components/BookForm";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function BookCreate() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await api.post("/books", data);
      navigate("/");
    } catch (err) {
      alert("Hiba!");
    }
  };

  return (
    <div>
      <h1>Új könyv</h1>
      <BookForm onSubmit={handleSubmit} />
    </div>
  );
}
import { useState } from "react";

export default function BookForm({ onSubmit, initialData }) {
  const [form, setForm] = useState(
    initialData || {
      title: "",
      author: "",
      published_year: "",
    }
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={submit} className="d-flex flex-column gap-2">
      <input
        name="title"
        placeholder="Cím"
        value={form.title}
        onChange={handleChange}
        className="form-control"
      />

      <input
        name="author"
        placeholder="Szerző"
        value={form.author}
        onChange={handleChange}
        className="form-control"
      />

      <input
        name="published_year"
        placeholder="Év"
        value={form.published_year}
        onChange={handleChange}
        className="form-control"
      />

      <button className="btn btn-success">Mentés</button>
    </form>
  );
}
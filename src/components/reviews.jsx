import { useEffect, useState } from "react";
import API from "../api";

export default function Reviews({ gameId }) {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({
    username: "",
    rating: 10,
    comment: ""
  });

  useEffect(() => {
    API.get(`/reviews/${gameId}`).then(res => setReviews(res.data));
  }, [gameId]);

  const submitReview = async (e) => {
    e.preventDefault();
    const newReview = { ...form, gameId };
    const res = await API.post("/reviews", newReview);
    setReviews([res.data, ...reviews]);
    setForm({ username: "", rating: 10, comment: "" });
  };

  return (
    <div style={{ marginTop: 30 }}>
      <h2 style={{ color: "#fff" }}>Reseñas</h2>

      {/* Formulario */}
      <form onSubmit={submitReview} style={{ marginBottom: 20 }}>
        <input
          placeholder="Tu nombre"
          name="username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          type="number"
          min="1"
          max="10"
          name="rating"
          value={form.rating}
          onChange={(e) => setForm({ ...form, rating: e.target.value })}
        />

        <input
          placeholder="Escribe tu reseña"
          name="comment"
          value={form.comment}
          onChange={(e) => setForm({ ...form, comment: e.target.value })}
        />

        <button type="submit">Publicar</button>
      </form>

      {/* Lista de reseñas */}
      <div>
        {reviews.map(r => (
          <div
            key={r._id}
            style={{
              background: "#2a475e",
              padding: 15,
              borderRadius: 6,
              marginBottom: 10
            }}
          >
            <strong style={{ color: "#66c0f4" }}>{r.username}</strong>
            <p style={{ margin: "5px 0", color: "#fff" }}>{r.comment}</p>
            <small style={{ color: "#c7d5e0" }}>Puntuación: {r.rating}/10</small>
          </div>
        ))}
      </div>
    </div>
  );
}

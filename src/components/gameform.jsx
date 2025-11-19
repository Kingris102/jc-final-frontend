import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

function GameForm() {
  const [game, setGame] = useState({ title: "", genre: "", releaseYear: "", platform: "" });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      API.get(`/${id}`).then(res => setGame(res.data));
    }
  }, [id]);

  const handleChange = (e) => {
    setGame({ ...game, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (id) await API.put(`/${id}`, game);
    else await API.post("/", game);

    navigate("/");
  };

  return (
    <div>
      <h1>{id ? "Editar Juego" : "Agregar Juego"}</h1>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Título" value={game.title} onChange={handleChange} required />
        <br/>
        <input name="genre" placeholder="Género" value={game.genre} onChange={handleChange} />
        <br/>
        <input name="releaseYear" type="number" placeholder="Año" value={game.releaseYear} onChange={handleChange} />
        <br/>
        <input name="platform" placeholder="Plataforma" value={game.platform} onChange={handleChange} />
        <br/>
        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}

export default GameForm;

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";

import Reviews from "./reviews";


function GameDetail() {
  const { id } = useParams();
  const [game, setGame] = useState(null);

  useEffect(() => {
    API.get(`/${id}`).then(res => setGame(res.data));
  }, [id]);

  if (!game) return <p>Cargando...</p>;

  return (
    <div style={{ background: "#2a475e", padding: 20, borderRadius: 6 }}>
      <h1 style={{ color: "#ffffff" }}>{game.title}</h1>
      <p><strong>Género:</strong> {game.genre}</p>
      <p><strong>Año:</strong> {game.releaseYear}</p>
      <p><strong>Plataforma:</strong> {game.platform}</p>

      {/* Reseñas del juego */}
      <Reviews gameId={id} />

      <br />
      <Link to="/">
        <button>Volver</button>
      </Link>
    </div>

  );
}



export default GameDetail;

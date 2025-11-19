import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function GameList() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    API.get("/").then(res => setGames(res.data));
  }, []);

  return (
    <div>
      <h1 style={{ color: "#ffffff" }}>Tienda de Juegos</h1>

      <div className="games-grid">
        {games.map(game => (
          <Link to={`/game/${game._id}`} key={game._id}>
            <div className="game-card">
              <h3>{game.title}</h3>
              <p>{game.genre}</p>
              <p>{game.releaseYear}</p>
              <p>{game.platform}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default GameList;

// src/pages/Home.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchRandomCard } from "../services/yugiohApi";

function Home() {
  const [randomCard, setRandomCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadRandomCard() {
    try {
      setLoading(true);
      setError("");

      const card = await fetchRandomCard();
      console.log("CARTA ALEATÓRIA:", card); 
      setRandomCard(card);
    } catch (err) {
      console.error("ERRO AO BUSCAR CARTA ALEATÓRIA:", err);
      setError("Não foi possível carregar uma carta aleatória.");
      setRandomCard(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRandomCard();
  }, []);

  return (
    <div>
      <h1 className="mb-3">Yu-Gi-Oh! Card Explorer</h1>
      <p>
        Procura as tuas cartas favoritas de Yu-Gi-Oh!, explora diferentes tipos,
      </p>

      <div className="d-flex flex-wrap gap-2 mb-4">
        <Link to="/cards" className="btn btn-primary">
          Ir para a listagem de cartas
        </Link>
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={loadRandomCard}
        >
          Nova carta aleatória
        </button>
      </div>

      <h2 className="h4 mb-3">Carta aleatória</h2>

      {loading && <p>A carregar carta...</p>}
      {error && <p className="text-danger">{error}</p>}

            {!loading && !error && randomCard && (
        <div className="d-flex justify-content-center mt-3">
          <div className="card mb-3 random-card-card">
            <div className="row g-0">
              {/* imagem */}
              <div className="col-md-4 d-flex justify-content-center">
                {randomCard.card_images?.[0]?.image_url && (
                  <img
                    src={randomCard.card_images[0].image_url}
                    className="img-fluid rounded-start"
                    alt={randomCard.name}
                    style={{ maxWidth: "260px" }} 
                  />
                )}
              </div>

              {/* texto */}
              <div className="col-md-8 d-flex align-items-center">
                <div className="card-body">
                  <h5 className="card-title mb-2">{randomCard.name}</h5>

                  <p className="card-text small mb-1">
                    <strong>Tipo:</strong> {randomCard.type}
                  </p>

                  {randomCard.atk != null && (
                    <p className="card-text small mb-2">
                      <strong>ATK/DEF:</strong> {randomCard.atk}/{randomCard.def}
                    </p>
                  )}

                  {randomCard.desc && (
                    <p className="card-text small mb-3">
                      {randomCard.desc.length > 160
                        ? randomCard.desc.slice(0, 160) + "..."
                        : randomCard.desc}
                    </p>
                  )}

                  <div className="d-flex gap-2">
                    <Link
                      className="btn btn-sm btn-primary"
                      to={`/cards/${randomCard.id}`}
                    >
                      Ver detalhes
                    </Link>
                    <Link
                      className="btn btn-sm btn-outline-secondary"
                      to="/cards"
                    >
                      Ver mais cartas
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Home;

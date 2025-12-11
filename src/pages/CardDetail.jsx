// src/pages/CardDetail.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchCardById } from "../services/yugiohApi";

function CardDetail() {
  const { id } = useParams();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCard() {
      try {
        setLoading(true);
        setError("");
        const data = await fetchCardById(id);
        setCard(data);
      } catch (err) {
        console.error(err);
        setError("Não foi possível carregar os detalhes da carta.");
      } finally {
        setLoading(false);
      }
    }

    loadCard();
  }, [id]);

  if (loading) return <p>A carregar detalhes...</p>;
  if (error) return <p className="text-danger">{error}</p>;
  if (!card) return <p>Carta não encontrada.</p>;

  const img = card.card_images?.[0];

  return (
    <div>
      <div className="mb-3">
        <Link to="/cards" className="btn btn-outline-light btn-sm">
          ← Voltar à lista
        </Link>
      </div>

      <div className="card p-3">
        <div className="row g-4">
          {/* Imagem da carta */}
          <div className="col-md-4 d-flex justify-content-center">
            {img?.image_url && (
              <img
                src={img.image_url}
                alt={card.name}
                className="img-fluid rounded"
                style={{ maxHeight: "460px", objectFit: "contain" }}
              />
            )}
          </div>

          {/* Info principal */}
          <div className="col-md-8">
            <h1 className="page-title mb-2">{card.name}</h1>

            <div className="d-flex flex-wrap gap-2 mb-3">
              <span className="badge badge-type">{card.type}</span>
              {card.attribute && (
                <span className="badge badge-attribute text-uppercase">
                  {card.attribute}
                </span>
              )}
              {card.race && (
                <span className="badge bg-secondary">
                  {card.race}
                </span>
              )}
            </div>

            <div className="row mb-3">
              {card.level && (
                <div className="col-sm-4">
                  <p className="mb-1 text-muted-soft">Nível</p>
                  <p className="mb-0 fw-semibold">{card.level}</p>
                </div>
              )}
              {card.atk != null && (
                <div className="col-sm-4">
                  <p className="mb-1 text-muted-soft">ATK / DEF</p>
                  <p className="mb-0 fw-semibold">
                    {card.atk} / {card.def}
                  </p>
                </div>
              )}
              {card.linkval != null && (
                <div className="col-sm-4">
                  <p className="mb-1 text-muted-soft">Link</p>
                  <p className="mb-0 fw-semibold">{card.linkval}</p>
                </div>
              )}
            </div>

            {card.desc && (
              <>
                <h2 className="h5 mt-3 mb-2 card-section-title">Descrição</h2>
                <p className="card-description" style={{ whiteSpace: "pre-line" }}>
                  {card.desc}
                </p>
              </>
            )}

            {card.card_sets && (
              <>
                <h2 className="h5 mt-4 mb-2">Sets onde aparece</h2>
                <div
                  className="border rounded p-2"
                  style={{ maxHeight: "200px", overflowY: "auto" }}
                >
                  <ul className="list-unstyled mb-0 small">
                    {card.card_sets.map((set) => (
                      <li
                        key={set.set_code}
                        className="d-flex justify-content-between align-items-center py-1 border-bottom border-secondary-subtle"
                      >
                        <div>
                          <strong>{set.set_name}</strong>{" "}
                          <span className="text-muted-soft">
                            ({set.set_code})
                          </span>
                        </div>
                        <span className="text-muted-soft">
                          {set.set_rarity}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardDetail;

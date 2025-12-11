// src/pages/Cards.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCards, fetchArchetypes } from "../services/yugiohApi";

function Cards() {
  const [allCards, setAllCards] = useState([]); // todas as cartas carregadas
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // filtros
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [attribute, setAttribute] = useState("");
  const [archetypes, setArchetypes] = useState([]); // lista de archetypes
  const [archetype, setArchetype] = useState("");   // archetype selecionado

  
  const [page, setPage] = useState(0);
  const [pageInput, setPageInput] = useState(1); // controla o input
  const pageSize = 20;

  const totalPages =
    allCards.length === 0 ? 0 : Math.ceil(allCards.length / pageSize);

  const currentCards = allCards.slice(
    page * pageSize,
    page * pageSize + pageSize
  );

  async function loadCards() {
    try {
      setLoading(true);
      setError("");

      const params = {};
      if (search.trim() !== "") params.name = search.trim();
      if (type !== "") params.type = type;
      if (attribute !== "") params.attribute = attribute;
      if (archetype !== "") params.archetype = archetype;

      const data = await fetchCards(params);
      setAllCards(data);
      setPage(0);
      setPageInput(1); 
    } catch (err) {
      console.error(err);
      setError("Erro ao carregar cartas.");
      setAllCards([]);
      setPage(0);
      setPageInput(1);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    
    loadCards();

    
    async function loadArchetypes() {
      try {
        const data = await fetchArchetypes();
        setArchetypes(data);
      } catch (err) {
        console.error("Erro ao carregar archetypes:", err);
        
      }
    }

    loadArchetypes();
    
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    loadCards();
  }

  function handlePrevPage() {
    if (page === 0) return;
    setPage((prev) => {
      const newPage = prev - 1;
      setPageInput(newPage + 1);
      return newPage;
    });
  }

  function handleNextPage() {
    if (page + 1 >= totalPages) return;
    setPage((prev) => {
      const newPage = prev + 1;
      setPageInput(newPage + 1);
      return newPage;
    });
  }

  function handleJumpToPage(e) {
    const value = e.target.value;
    setPageInput(value); 

    if (value === "") return;

    const num = parseInt(value, 10);
    if (isNaN(num)) return;

    const targetIndex = num - 1; 
    if (targetIndex < 0 || targetIndex >= totalPages) return;

    setPage(targetIndex);
  }

  return (
    <div>
    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
      <div>
        <h1 className="page-title mb-1">Explorar Cartas</h1>
        <p className="text-muted-soft mb-0">
          Podes procurar tudo aqui: cartas de monstro, magias e armadilhas!
        </p>
      </div>
    </div>

    {}
    <form className="row g-2 mb-4" onSubmit={handleSubmit}>
      {}
        {}
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Pesquisar por nome..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {}
        <div className="col-md-3">
          <select
            className="form-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Tipo (todos)</option>
            <option value="Normal Monster">Normal Monster</option>
            <option value="Effect Monster">Effect Monster</option>
            <option value="Spell Card">Spell Card</option>
            <option value="Trap Card">Trap Card</option>
          </select>
        </div>

        {}
        <div className="col-md-3">
          <select
            className="form-select"
            value={attribute}
            onChange={(e) => setAttribute(e.target.value)}
          >
            <option value="">Atributo (todos)</option>
            <option value="dark">DARK</option>
            <option value="light">LIGHT</option>
            <option value="earth">EARTH</option>
            <option value="fire">FIRE</option>
            <option value="water">WATER</option>
            <option value="wind">WIND</option>
            <option value="divine">DIVINE</option>
          </select>
        </div>

        {}
        <div className="col-md-3">
          <select
            className="form-select"
            value={archetype}
            onChange={(e) => setArchetype(e.target.value)}
          >
            <option value="">Archetype (todos)</option>
            {archetypes.map((a) => (
              <option key={a.archetype_name} value={a.archetype_name}>
                {a.archetype_name}
              </option>
            ))}
          </select>
        </div>

        {/* Botões */}
        <div className="col-12 col-md-3 mt-2 d-flex gap-2">
          <button className="btn btn-primary flex-grow-1" type="submit">
            Aplicar filtros
          </button>
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={() => {
              setSearch("");
              setType("");
              setAttribute("");
              setArchetype("");
              loadCards();
            }}
          >
            Limpar
          </button>
        </div>
      </form>

      {loading && <p>A carregar cartas...</p>}
      {error && <p className="text-danger">{error}</p>}

      {}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
  {currentCards.map((card) => {
    const attribute = card.attribute || "";
    return (
      <div className="col" key={card.id}>
        <div className="card h-100 d-flex flex-column">
          {card.card_images?.[0]?.image_url_small && (
            <img
              src={card.card_images[0].image_url_small}
              alt={card.name}
              className="card-img-top"
            />
          )}
          <div className="card-body d-flex flex-column">
            <h5 className="card-title mb-2">{card.name}</h5>

            <div className="d-flex flex-wrap gap-1 mb-2">
              <span className="badge badge-type text-light">
                {card.type}
              </span>
              {attribute && (
                <span className="badge badge-attribute text-light text-uppercase">
                  {attribute}
                </span>
              )}
            </div>

            {card.atk != null && (
              <p className="card-text small mb-2 text-muted-soft">
                ATK / DEF: <strong>{card.atk}</strong> /{" "}
                <strong>{card.def}</strong>
              </p>
            )}

            {}
            <div className="mt-auto">
              <Link
                to={`/cards/${card.id}`}
                className="btn btn-sm btn-primary w-100"
              >
                Ver detalhes
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  })}
</div>

      {!loading && !error && allCards.length === 0 && (
        <p>Não foram encontradas cartas com estes critérios.</p>
      )}

      {!loading && totalPages > 0 && (
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mt-3 gap-3">
          <div className="d-flex align-items-center gap-2">
            <button
              className="btn btn-outline-secondary"
              type="button"
              onClick={handlePrevPage}
              disabled={page === 0}
            >
              ← Anterior
            </button>

            <button
              className="btn btn-outline-secondary"
              type="button"
              onClick={handleNextPage}
              disabled={page + 1 >= totalPages}
            >
              Seguinte →
            </button>
          </div>

          <div className="d-flex align-items-center gap-2">
            <span>
              Página <strong>{page + 1}</strong> de{" "}
              <strong>{totalPages}</strong>
            </span>

            <input
              type="number"
              className="form-control"
              style={{ width: "90px" }}
              min={1}
              max={totalPages}
              value={pageInput}
              onChange={handleJumpToPage}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Cards;

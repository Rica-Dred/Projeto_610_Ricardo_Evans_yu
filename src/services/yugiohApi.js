// src/services/yugiohApi.js
const BASE_URL = "https://db.ygoprodeck.com/api/v7";

async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`Erro da API: ${response.status}`);
  }
  const data = await response.json();
  return data.data ?? data;
}

export async function fetchCards({
  name,
  type,
  attribute,
  archetype,   
  num,
  offset,
} = {}) {
  const params = new URLSearchParams();

  if (name) params.append("fname", name);
  if (type) params.append("type", type);
  if (attribute) params.append("attribute", attribute);
  if (archetype) params.append("archetype", archetype); 

  if (num != null && offset != null) {
    params.append("num", String(num));
    params.append("offset", String(offset));
  }

  const query = params.toString();
  const url = `${BASE_URL}/cardinfo.php${query ? `?${query}` : ""}`;

  const res = await fetch(url);
  return handleResponse(res);
}

export async function fetchCardById(id) {
  const url = `${BASE_URL}/cardinfo.php?id=${id}`;
  const res = await fetch(url);
  const data = await handleResponse(res);
  return Array.isArray(data) ? data[0] : data;
}

export async function fetchRandomCard() {
  
  const cards = await fetchCards({ num: 100, offset: 0 });

  if (!Array.isArray(cards) || cards.length === 0) {
    throw new Error("Não foi possível obter cartas para escolher aleatória.");
  }

  const randomIndex = Math.floor(Math.random() * cards.length);
  return cards[randomIndex];
}

export async function fetchArchetypes() {
  const url = `${BASE_URL}/archetypes.php`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Erro da API (archetypes): ${res.status}`);
  }

  const data = await res.json(); 
  return data; 
}




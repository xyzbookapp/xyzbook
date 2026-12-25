const markets = new Map();

function requireText(value, name) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(`Market ${name} must be a non-empty string`);
  }
}

function createMarket(id, question) {
  requireText(id, "id");
  requireText(question, "question");

  if (markets.has(id)) {
    throw new Error(`Market already exists: ${id}`);
  }

  // Frozen so callers cannot change status or outcomes directly.
  const market = Object.freeze({
    id,
    question,
    status: "OPEN",
    outcomes: Object.freeze(["YES", "NO"]),
    createdAt: Date.now()
  });

  markets.set(id, market);
  return market;
}

function getMarket(id) {
  return markets.get(id);
}

function listMarkets() {
  return Array.from(markets.values());
}

module.exports = {
  createMarket,
  getMarket,
  listMarkets
};
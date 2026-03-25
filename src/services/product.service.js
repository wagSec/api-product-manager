const { v4: uuid } = require("uuid");
const { readJson, writeJson } = require("../utils/json-db");
const { badRequest, notFound } = require("../utils/http-errors");

const PRODUCTS_FILE = "products.json";

function validateProduct(payload) {
  const { name, price, stock } = payload;

  if (!name || price === undefined || stock === undefined) {
    throw badRequest("name, price e stock são obrigatórios");
  }

  if (Number(price) < 0) {
    throw badRequest("price não pode ser negativo");
  }

  if (Number(stock) < 0) {
    throw badRequest("stock não pode ser negativo");
  }
}

async function list() {
  return readJson(PRODUCTS_FILE, []);
}

async function getById(id) {
  const products = await readJson(PRODUCTS_FILE, []);
  const product = products.find((item) => item.id === id);

  if (!product) {
    throw notFound("produto não encontrado");
  }

  return product;
}

async function create(payload, user) {
  validateProduct(payload);

  const products = await readJson(PRODUCTS_FILE, []);

  const newProduct = {
    id: uuid(),
    name: payload.name,
    description: payload.description || "",
    price: Number(payload.price),
    stock: Number(payload.stock),
    category: payload.category || "Geral",
    createdBy: user.sub,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  products.push(newProduct);
  await writeJson(PRODUCTS_FILE, products);

  return newProduct;
}

async function update(id, payload) {
  const products = await readJson(PRODUCTS_FILE, []);
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    throw notFound("produto não encontrado");
  }

  const current = products[index];
  const next = {
    ...current,
    ...payload,
    price: payload.price !== undefined ? Number(payload.price) : current.price,
    stock: payload.stock !== undefined ? Number(payload.stock) : current.stock,
    updatedAt: new Date().toISOString(),
  };

  validateProduct(next);

  products[index] = next;
  await writeJson(PRODUCTS_FILE, products);

  return next;
}

async function remove(id) {
  const products = await readJson(PRODUCTS_FILE, []);
  const exists = products.some((item) => item.id === id);

  if (!exists) {
    throw notFound("produto não encontrado");
  }

  const filtered = products.filter((item) => item.id !== id);
  await writeJson(PRODUCTS_FILE, filtered);

  return {
    message: "produto removido com sucesso",
  };
}

module.exports = {
  list,
  getById,
  create,
  update,
  remove,
};

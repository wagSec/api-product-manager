const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { readJson, writeJson } = require("../utils/json-db");
const { badRequest, unauthorized } = require("../utils/http-errors");
const { v4: uuid } = require("uuid");

const USERS_FILE = "users.json";

async function register(payload) {
  const { name, email, password } = payload;

  if (!name || !email || !password) {
    throw badRequest("name, email e password são obrigatórios");
  }

  const users = await readJson(USERS_FILE, []);
  const existing = users.find((user) => user.email.toLowerCase() === email.toLowerCase());

  if (existing) {
    throw badRequest("email já cadastrado");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const newUser = {
    id: uuid(),
    name,
    email,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  await writeJson(USERS_FILE, users);

  const token = jwt.sign(
    { sub: newUser.id, email: newUser.email, name: newUser.name },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    },
    token,
  };
}

async function login(payload) {
  const { email, password } = payload;

  if (!email || !password) {
    throw badRequest("email e password são obrigatórios");
  }

  const users = await readJson(USERS_FILE, []);
  const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    throw unauthorized("credenciais inválidas");
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw unauthorized("credenciais inválidas");
  }

  const token = jwt.sign(
    { sub: user.id, email: user.email, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    token,
  };
}

module.exports = {
  register,
  login,
};

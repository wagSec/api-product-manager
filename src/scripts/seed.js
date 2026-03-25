require("dotenv").config();
const bcrypt = require("bcryptjs");
const { writeJson } = require("../utils/json-db");
const { v4: uuid } = require("uuid");

async function seed() {
  const passwordHash = await bcrypt.hash("123456", 10);

  const users = [
    {
      id: uuid(),
      name: "Admin Demo",
      email: "admin@demo.com",
      passwordHash,
      createdAt: new Date().toISOString(),
    },
  ];

  const products = [
    {
      id: uuid(),
      name: "Mouse Gamer",
      description: "Mouse óptico com RGB",
      price: 149.9,
      stock: 20,
      category: "Periféricos",
      createdBy: users[0].id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: uuid(),
      name: "Monitor 24",
      description: "Monitor Full HD IPS",
      price: 899.9,
      stock: 8,
      category: "Monitores",
      createdBy: users[0].id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  ];

  await writeJson("users.json", users);
  await writeJson("products.json", products);

  console.log("Seed executado com sucesso.");
  console.log("Usuário demo: admin@demo.com | senha: 123456");
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});

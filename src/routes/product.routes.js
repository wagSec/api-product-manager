const { Router } = require("express");
const {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  removeProduct,
} = require("../controllers/product.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");

const router = Router();

router.get("/", listProducts);
router.get("/:id", getProduct);
router.post("/", authMiddleware, createProduct);
router.put("/:id", authMiddleware, updateProduct);
router.delete("/:id", authMiddleware, removeProduct);

module.exports = router;

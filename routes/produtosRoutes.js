import express from "express";
import produtosController from "../controllers/produtosController.js";

const router = express.Router();

router.get("/", produtosController.index);
router.put("/:produto_id", produtosController.update)

export default router;
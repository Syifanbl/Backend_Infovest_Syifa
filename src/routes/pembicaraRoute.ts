import express from "express";
import { getPembicara, createPembicara, deletePembicara, updatePembicara } from "../controllers/pembicaraController";

const router = express.Router();

router.get("/", getPembicara);
router.post("/", createPembicara);
router.delete("/:id", deletePembicara); 
router.put("/:id", updatePembicara);

export default router;





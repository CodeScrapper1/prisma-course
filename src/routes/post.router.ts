import { Router } from "express";
import { transaction, updateManyPosts } from "../controllers/post.controller";

const router = Router();

router.put("/posts/update/many", updateManyPosts);
router.post("/posts/transactions", transaction);

export default router;

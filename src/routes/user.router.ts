import { Router } from "express";
import {
  aggregateUser,
  createMany,
  createUser,
  createUserWithPost,
  deleteUser,
  getUserByEmail,
  getUserFirst,
  getUsers,
  rawQuery,
  updateUser,
  upsertUser,
} from "../controllers/user.controller";

const router = Router();

router.get("/users", getUsers);
router.post("/users", createUser);
router.post("/users/many", createMany);
router.post("/users/withpost", createUserWithPost);
router.get("/users/get/:email", getUserByEmail);
router.get("/users/first/:role", getUserFirst);
router.put("/users/update/:id", updateUser);
router.post("/users/upsert/myuser", upsertUser);
router.delete("/users/:id", deleteUser);
router.get("/users/aggregation", aggregateUser);
router.get("/users/query", rawQuery);

export default router;

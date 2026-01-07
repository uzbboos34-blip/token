import { Router } from "express";
import userCantroller from "../controllers/users.js";
import validation from "../middleware/validation.js";

const router = Router();

router
    .post("/api/register", validation, userCantroller.register)
    .post("/api/login", validation, userCantroller.login)

export default router;    
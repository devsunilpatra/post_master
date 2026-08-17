import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { addAccount, disconnectAccount, getAccounts } from "../controllers/accountControllers.js";

const accountRouter = express.Router();

accountRouter.get('/', authMiddleware, getAccounts);
accountRouter.post('/', authMiddleware, addAccount);
accountRouter.delete('/:id', authMiddleware, disconnectAccount);

export default accountRouter;
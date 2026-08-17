import express from "express";
import { generateAuthUrl, syncAccounts } from "../controllers/socialAuthController.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";

const socialAuthRouter = express.Router();

socialAuthRouter.get('/:platform/url', authMiddleware, generateAuthUrl)
socialAuthRouter.get('/sync',authMiddleware, syncAccounts)

export default socialAuthRouter;
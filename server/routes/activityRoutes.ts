import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { getActivity } from "../controllers/activityController.js";

const activityRouter = express.Router();

activityRouter.get('/', authMiddleware, getActivity)

export default activityRouter;
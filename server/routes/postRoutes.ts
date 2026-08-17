import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { generatePost, getGenerations, getPosts, schedulePost } from "../controllers/postController.js";
import { upload } from "../config/multer.js";

const postRouter = express.Router();

postRouter.get('/', authMiddleware, getPosts);
postRouter.get('/generations', authMiddleware, getGenerations);
postRouter.post('/', authMiddleware, upload.single("media"), schedulePost);
postRouter.post('/generate', authMiddleware, generatePost);

export default postRouter;
import "dotenv/config";
import express, { NextFunction, Request, Response } from 'express';
import cors from "cors";
import {connectDB} from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import socialAuthRouter from "./routes/socialAuthRoutes.js";
import accountRouter from "./routes/accountRoutes.js";
import postRouter from "./routes/postRoutes.js";
import activityRouter from "./routes/activityRoutes.js";
import { initScheduler } from "./services/schedulerService.js";
import golbalErrorHandlers from "./middlewares/error.middleware.js"


const app = express();


// Middleware
app.use(cors())
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/', (_req: Request, res: Response) => {
    res.send('Server is Live!');
});

app.use("/api/auth", authRouter)
app.use("/api/oauth", socialAuthRouter)
app.use("/api/accounts", accountRouter)
app.use("/api/posts", postRouter)
app.use("/api/activity", activityRouter)

// Initialize Scheduler
initScheduler()

// Global Error Handler
// app.use((err: any, _req: Request, res: Response, _next: NextFunction)=>{
//     console.error(err);
//     res.status(500).send(err?.response?.data?.message || err?.message)
// })

app.use(golbalErrorHandlers)

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
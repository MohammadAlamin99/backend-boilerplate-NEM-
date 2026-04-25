import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
import { notFound } from "./app/middlewares/notFound";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(helmet());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));


app.get("/", (req, res) => {
  res.send(" EEEEE dalal🚀");
});

app.get("/test-error", (req, res) => {
  throw new Error("Test error from route");
});


app.use(notFound);
app.use(globalErrorHandler);
export default app;
import express from "express";
import cors from "cors";
import { AppDataSource } from "./config/data-source.js";
import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

AppDataSource.initialize().then(() => {
  console.log("Database connected");
  app.use("/api/auth", authRoutes);
  app.use("/api/posts", postRoutes);

  app.listen(5000, () => console.log("Server running on http://localhost:5000"));
});

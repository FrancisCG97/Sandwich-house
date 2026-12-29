import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.routes.js";
import categoriaRoutes from "./routes/categoria.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", healthRoutes);
app.use("/api/categorias", categoriaRoutes);

export default app;

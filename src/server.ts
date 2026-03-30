// src/server.ts
import express from "express";
import fileRoutes from "./routes/file"
import path from "path";

const app = express();

app.use(express.json());

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/api", fileRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
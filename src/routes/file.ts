// src/routes/file.ts
import express from "express";
import upload from '../middleware/multer'
import { saveFile, deleteFile } from "../services/storage";
import { v4 as uuid } from "uuid";
import fs from "fs";
import path from "path";

const router = express.Router();

// 📤 Upload
router.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const id = uuid();
  const file = saveFile(id, req.file.filename);

  res.json(file);
});

// 📥 Get all files
router.get("/files", (req, res) => {
  res.json({ files: require("../db").files });
});

// ❌ Delete file
router.delete("/file/:id", (req, res) => {
  const file = deleteFile(req.params.id);

  if (!file) {
    return res.status(404).json({ error: "File not found" });
  }

  const filePath = path.join("uploads", file.filename);

  fs.unlink(filePath, err => {
    if (err) console.error(err);
  });

  res.json({ success: true });
});

export default router;
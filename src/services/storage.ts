// src/services/storage.ts
import { files } from "../db";


export const saveFile = (id: string, filename: string) => {
  const url = `http://localhost:3000/uploads/${filename}`;

  const file = { id, filename, url };
  files.push(file);

  return file;
};

export const deleteFile = (id: string) => {
  const index = files.findIndex(f => f.id === id);
  if (index === -1) return null;

  const file = files[index];
  files.splice(index, 1);

  return file;
};
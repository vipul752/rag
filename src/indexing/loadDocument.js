import { readFile } from "node:fs/promises";

export default async function loadDocument(filePath) {
  const data = await readFile(filePath, "utf8");
  return data;
}

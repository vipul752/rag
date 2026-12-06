import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";
import loadDocument from "./indexing/loadDocument.js";
import { chunkDocument } from "./indexing/chunkDocument.js";
import { createEmbedding } from "./indexing/createEmbedding.js";
import { storeEmbeddings } from "./indexing/storeEmbedding.js";

for (const filePath of DOCUMENT_PATHS) {
  await indexDocuments(filePath);
}

async function indexDocuments(filePath) {
  const data = await loadDocument(filePath);

  const chunks = chunkDocument(data);

  const embeddings = await createEmbedding(chunks);

  await storeEmbeddings(filePath, chunks, embeddings);
}

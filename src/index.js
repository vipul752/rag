import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";
import loadDocument from "./indexing/loadDocument.js";
import { chunkDocument } from "./indexing/chunkDocument.js";
import { createEmbedding } from "./indexing/createEmbedding.js";
import { storeEmbeddings } from "./indexing/storeEmbedding.js";

const filePath = "src/docs/elon.txt";

const data = await loadDocument(filePath);

const chunks = chunkDocument(data);



const embeddings = [];

for (const chunk of chunks) {
  const embedding = await createEmbedding(chunk);
  embeddings.push(embedding);
}

await storeEmbeddings(filePath, embeddings, chunks);


import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";
import { randomUUID } from "node:crypto";

const client = new QdrantClient({
  apiKey: process.env.QDRANT_API,
  url: process.env.QDRANT_ENDPOINT,
});

const exists = await client.collectionExists("doc");

if (!exists.exists) {
  await client.createCollection("doc", {
    vectors: { size: 768, distance: "Cosine" },
  });
}

export async function storeEmbeddings(filePath, embeddings, chunks) {
  const points = chunks.map((chunk, index) => ({
    id: randomUUID(),
    vector: embeddings[index],
    payload: {
      text: chunk,
      filePath,
      paragraphIndex: index + 1,
    },
  }));

  await client.upsert("doc", {
    points,
  });

  console.log("Successfully stored:", points.length);
}

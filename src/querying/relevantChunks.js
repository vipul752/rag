import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const client = new QdrantClient({
  apiKey: process.env.QDRANT_API,
  url: process.env.QDRANT_ENDPOINT,
});

export async function relevantChunks(embedding) {
  const response = await client.query("doc", {
    query: embedding,
    with_payload: true,
    limit: 3,
  });

  return response.points;
}

import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const client = new QdrantClient({
  apiKey: process.env.QDRANT_API,
  url: process.env.QDRANT_ENDPOINT,
});

await client.createCollection("test_collection", {
  vectors: { size: 4, distance: "Cosine" },
});


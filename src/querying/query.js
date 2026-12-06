import { createEmbedding } from "../indexing/createEmbedding.js";
import { buildContexts } from "./buildContext.js";
import { relevantChunks } from "./relevantChunks.js";
import { generateResponse } from "./generateResponse.js";
import { retrieveBM25 } from "./retrieveBM25.js";
import { rrf } from "./rrf.js";

const query = "Who studied at Bryanston High School?";

const [bm25Chunks, vectorChunks] = await Promise.all([
  retrieveBM25(query),
  createEmbedding(query).then((embedding) => relevantChunks(embedding)),
]);

const relevantChunk = rrf([vectorChunks, bm25Chunks], 3);

const context = buildContexts(relevantChunk);

const response = await generateResponse(query, context);

console.log("RESPONSE:", response);

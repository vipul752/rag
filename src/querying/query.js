import { createEmbedding } from "../indexing/createEmbedding.js";
import { relevantChunks } from "./relevantChunks.js";

const query = "when was elon born?";

const embedding = await createEmbedding([query]);

const releventChunk = await relevantChunks(embedding);

console.log(releventChunk);

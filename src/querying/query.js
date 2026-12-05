import { createEmbedding } from "../indexing/createEmbedding.js";
import { buildContexts } from "./buildContext.js";
import { relevantChunks } from "./relevantChunks.js";
import { generateResponse } from "./generateResponse.js";

const query = "when and where was elon and sam and sundar pichai born?";

const embedding = await createEmbedding([query]);

const relevantChunk = await relevantChunks(embedding);

const context = buildContexts(relevantChunk);

const response = await generateResponse(query, context);

console.log(response);

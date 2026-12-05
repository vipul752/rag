import ollama from "ollama";

export async function createEmbedding(chunk) {
    const response = await ollama.embed({
        model: "nomic-embed-text",
        input: chunk,
    });
    return response.embeddings[0];
}
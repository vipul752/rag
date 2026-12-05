import ollama from "ollama";

export async function generateResponse(userQuery, context) {
  const response = await ollama.chat({
    model: "llama3.2",
    messages: [
      {
        role: "system",
        content: `
You are a question-answering assistant.

Answer using ONLY the provided context.
Answer every part of the user's question separately.
If information about a person is missing, explicitly say it is not available.
Never invent facts or repeat the same missing-information statement.
and give also data grounding like paragraph 4
Context:
${context}
        `,
      },
      {
        role: "user",
        content: userQuery,
      },
    ],
  });

  return response.message.content;
}

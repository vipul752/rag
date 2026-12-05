export function buildContexts(chunks) {
  return chunks
    .map((chunk, index) => {
      const { filePath, text, paragraphIndex } = chunk.payload;

      return `file: ${filePath} - paragraph: ${paragraphIndex} - ${text}`;
    })
    .join("\n\n");
}

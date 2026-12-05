export function chunkDocument(text) {
  const chunks = text.split(/\r?\n\s*\r?\n/);

  return chunks.filter((chunk) => chunk.trim().length > 0);
}

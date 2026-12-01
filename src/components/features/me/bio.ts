/** Splits the bio at sentence boundaries into short paragraphs, wording untouched. */
export function splitBio(bio: string, sentencesPerParagraph = 2): string[] {
  const sentences = bio.split(/(?<=[.!?])\s+(?=[A-Z])/);
  const paragraphs: string[] = [];
  for (let i = 0; i < sentences.length; i += sentencesPerParagraph) {
    paragraphs.push(sentences.slice(i, i + sentencesPerParagraph).join(' '));
  }
  return paragraphs;
}

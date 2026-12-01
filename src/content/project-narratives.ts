/** One headed section of a project's story, written in the first person. */
export interface NarrativeSection {
  /** Heading, e.g. "The Challenge" or "Training Epochs". */
  title: string;
  /** One paragraph per entry. */
  paragraphs: string[];
}

/** The long-form write-up shown on a project's case study page. */
export interface ProjectNarrative {
  /** One verb-first sentence shown under the title. */
  summary: string;
  sections: NarrativeSection[];
}

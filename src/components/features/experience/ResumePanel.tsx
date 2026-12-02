import Image from 'next/image';

interface ResumePanelProps {
  /** The resume PDF; clicking the sheet opens it in the browser's PDF viewer. */
  pdfUrl: string;
  /** The rendered first page (see `npm run resume:image`). */
  imageSrc: string;
}

const linkClass =
  'rounded underline decoration-line underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

/** The resume page as a sheet of paper; the whole sheet links to the PDF. */
function Sheet({ pdfUrl, imageSrc, className }: ResumePanelProps & { className: string }) {
  return (
    <a
      href={pdfUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open my resume as a PDF in a new tab"
      className={`group relative block aspect-[612/792] shadow-[0_2px_6px_rgba(0,0,0,0.08),0_12px_32px_rgba(0,0,0,0.12)] transition-shadow duration-500 hover:shadow-[0_4px_10px_rgba(0,0,0,0.1),0_18px_44px_rgba(0,0,0,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`}
    >
      <Image
        src={imageSrc}
        alt="Jossue Sarango's one-page resume: education, experience, projects, and skills. Open the PDF for the full text."
        fill
        sizes="(min-width: 1024px) 520px, 90vw"
        className="bg-white object-contain"
      />
      <span
        aria-hidden="true"
        className="bg-ink/85 absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full px-4 py-1.5 text-xs text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        click to open the pdf ↗
      </span>
    </a>
  );
}

function Links({ pdfUrl }: { pdfUrl: string }) {
  return (
    <div className="flex gap-4 text-sm text-ink">
      <a href={pdfUrl} download className={linkClass}>
        download pdf
      </a>
      <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
        open in new tab ↗
      </a>
    </div>
  );
}

/** The pinned resume beside the experience list on wide screens. */
export function ResumeViewer({ pdfUrl, imageSrc }: ResumePanelProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-4 pb-4 text-sm">
        <h2 className="font-semibold text-ink">Resume</h2>
        <Links pdfUrl={pdfUrl} />
      </div>
      <div className="flex min-h-0 flex-1 items-start justify-center">
        <Sheet
          pdfUrl={pdfUrl}
          imageSrc={imageSrc}
          className="h-fit w-[min(100%,calc((100dvh-11rem)*612/792))]"
        />
      </div>
    </div>
  );
}

/** The same sheet above the list on small screens. */
export function ResumeCard({ pdfUrl, imageSrc }: ResumePanelProps) {
  return (
    <section aria-label="Resume" className="mx-auto mb-10 w-[min(22rem,80vw)] text-center">
      <Sheet pdfUrl={pdfUrl} imageSrc={imageSrc} className="w-full" />
      <div className="mt-4 flex justify-center">
        <Links pdfUrl={pdfUrl} />
      </div>
    </section>
  );
}

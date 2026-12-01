interface ResumePanelProps {
  pdfUrl: string;
}

const linkClass =
  'rounded underline decoration-line underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

/** The resume, embedded beside the experience list on wide screens. */
export function ResumeViewer({ pdfUrl }: ResumePanelProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-4 pb-3 text-sm">
        <h2 className="font-semibold text-ink">resume</h2>
        <div className="flex gap-4 text-ink">
          <a href={pdfUrl} download className={linkClass}>
            download pdf
          </a>
          <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            open in new tab ↗
          </a>
        </div>
      </div>
      <object
        data={`${pdfUrl}#toolbar=0&navpanes=0&view=FitH`}
        type="application/pdf"
        aria-label="Resume PDF"
        className="min-h-0 w-full flex-1 bg-white shadow-[0_2px_20px_rgba(0,0,0,0.1)]"
      >
        <p className="p-8 text-center text-sm text-ink">
          Your browser can&apos;t show the PDF here.{' '}
          <a href={pdfUrl} download className={linkClass}>
            Download the resume
          </a>
          .
        </p>
      </object>
    </div>
  );
}

/** A compact stand-in on small screens, where an embedded PDF is clumsy. */
export function ResumeCard({ pdfUrl }: ResumePanelProps) {
  return (
    <div className="mx-5 mb-8 flex items-center justify-between gap-4 border border-line p-4 text-sm sm:mx-8">
      <p className="font-semibold text-ink">resume</p>
      <div className="flex gap-4 text-ink">
        <a href={pdfUrl} download className={linkClass}>
          download pdf
        </a>
        <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          open ↗
        </a>
      </div>
    </div>
  );
}

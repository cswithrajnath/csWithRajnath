/**
 * Quiet dotted notebook canvas for the global page background.
 */
export default function NotebookPattern() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <div className="cwr-notebook-dots absolute inset-0" />
    </div>
  )
}

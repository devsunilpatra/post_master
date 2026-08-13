export default function PageLoader() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div
        className="h-8 w-8 animate-spin rounded-full border-4
                   border-gray-300 border-t-black"
        aria-hidden="true"
      />

      <span className="sr-only">
        Loading page...
      </span>
    </div>
  );
}
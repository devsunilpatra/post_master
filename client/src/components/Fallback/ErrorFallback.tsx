interface ErrorFallbackProps {
  onRetry: () => void;
}

const ErrorFallback = ({ onRetry }: ErrorFallbackProps)=> {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-4"
      aria-labelledby="error-title"
      aria-describedby="error-description"
    >
      <section className="text-center max-w-md" role="alert">
        <h1 id="error-title" className="text-4xl font-bold mb-3">
          Something went wrong
        </h1>

        <p id="error-description" className="text-gray-500 mb-6">
          We couldn't load this page. Please try again.
        </p>

        <button
          type="button"
          onClick={onRetry}
          className="px-5 py-2 rounded-lg bg-black text-white focus:outline-none focus:ring-2
                     focus:ring-offset-2 focus:ring-black"
        >
          Try Again
        </button>
      </section>
    </main>
  );
}

export default ErrorFallback;
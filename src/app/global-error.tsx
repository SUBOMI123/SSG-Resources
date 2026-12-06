"use client";

/** Last-resort page when the site itself can't load, e.g. the database is unreachable. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-NG">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#E2E1DC", color: "#201E1B" }}>
        <main style={{ maxWidth: 560, margin: "15vh auto", padding: "0 24px" }}>
          <h1 style={{ fontSize: 32, lineHeight: 1.1, margin: "0 0 12px" }}>The shop couldn&apos;t load</h1>
          <p style={{ fontSize: 17, lineHeight: 1.55, margin: "0 0 24px" }}>
            Something went wrong on our side. Try again in a moment.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              minHeight: 44,
              padding: "0 20px",
              border: 0,
              borderRadius: 4,
              background: "#1F4FC4",
              color: "#fff",
              fontSize: 17,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}

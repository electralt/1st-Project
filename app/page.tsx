export const dynamic = 'force-dynamic';

export default async function BaselineSSRPage() {
  // Simulate a slow standard Node.js database fetch (e.g., Postgres)
  // This guarantees this route will fail the 50ms TTFB SLA.
  await new Promise((resolve) => setTimeout(resolve, 250));

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Standard SSR A/B Test</h1>
      <p>
        This page simulates a standard Node.js server fetching A/B test weights
        from a single-region database. It is too slow for the edge.
      </p>
    </main>
  );
}
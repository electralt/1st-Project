"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ClientSideABTest() {
  const router = useRouter();

  useEffect(() => {
    // Simulate fetching A/B weights on the client side
    const determineVariant = async () => {
      await new Promise((resolve) => setTimeout(resolve, 400));
      const isVariantA = Math.random() > 0.5;

      if (isVariantA) {
        router.push('/variant-a');
      } else {
        router.push('/variant-b');
      }
    };

    determineVariant();
  }, [router]);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h2>Loading A/B Test...</h2>
      <p>Notice this layout shift? This ruins Core Web Vitals.</p>
    </div>
  );
}

import Link from "next/link";

import { Container, EmptyState } from "@/components/site-chrome";

export default function NotFound() {
  return (
    <Container className="py-24">
      <EmptyState
        title="Page not found"
        description="This AI tools page does not exist yet. Head back to the directory and continue exploring."
      />
      <div className="mt-6 flex justify-center">
        <Link
          href="/"
          className="inline-flex rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
        >
          Back to homepage
        </Link>
      </div>
    </Container>
  );
}

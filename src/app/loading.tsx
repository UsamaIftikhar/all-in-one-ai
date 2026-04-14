import { Container, SkeletonCard } from "@/components/site-chrome";

export default function Loading() {
  return (
    <Container className="py-16">
      <div className="mb-8 h-10 w-72 animate-pulse rounded-full bg-stone-200" />
      <div className="mb-12 h-5 w-[32rem] max-w-full animate-pulse rounded-full bg-stone-100" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    </Container>
  );
}

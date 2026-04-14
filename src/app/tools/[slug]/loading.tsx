import { Container } from "@/components/site-chrome";

export default function Loading() {
  return (
    <Container className="py-16">
      <div className="h-5 w-40 animate-pulse rounded-full bg-stone-200" />
      <div className="mt-6 h-12 w-96 max-w-full animate-pulse rounded-full bg-stone-200" />
      <div className="mt-4 h-5 w-[48rem] max-w-full animate-pulse rounded-full bg-stone-100" />
      <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4">
          <div className="h-44 animate-pulse rounded-[2rem] border border-stone-200 bg-white" />
          <div className="h-44 animate-pulse rounded-[2rem] border border-stone-200 bg-white" />
        </div>
        <div className="h-72 animate-pulse rounded-[2rem] border border-stone-200 bg-white" />
      </div>
    </Container>
  );
}

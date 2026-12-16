import { Container } from "@/components/ui/container";

export default function CareerRoleLoading() {
  return (
    <div className="studio min-h-screen bg-cream">
      <Container className="pb-20 pt-28 sm:pb-28 sm:pt-36">
        <div className="h-5 w-24 animate-pulse rounded-full bg-ink/10" />
        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="space-y-5">
            <div className="h-12 w-3/4 animate-pulse rounded-2xl bg-ink/10" />
            <div className="flex gap-2">
              <div className="h-7 w-24 animate-pulse rounded-full bg-ink/10" />
              <div className="h-7 w-28 animate-pulse rounded-full bg-ink/10" />
              <div className="h-7 w-28 animate-pulse rounded-full bg-ink/10" />
            </div>
            <div className="h-20 w-full animate-pulse rounded-2xl bg-ink/5" />
          </div>
          <div className="h-[32rem] animate-pulse rounded-[2rem] border border-line bg-paper" />
        </div>
      </Container>
    </div>
  );
}

import { Container } from "@/components/layout/Container";

const stats = [
  { value: "65+", label: "countries" },
  { value: "5000+", label: "students" },
  { value: "100+", label: "hours of content" },
  { value: "Retreats", label: "university & corporate" },
] as const;

function StatsStrip() {
  return (
    <section className="relative bg-[#0a0a0a] py-10 sm:py-14">
      <Container>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-6 py-8 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur sm:px-10">
          <ul className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {stats.map((s) => (
              <li key={s.label} className="flex flex-col items-center">
                <p className="font-display text-2xl font-semibold tracking-tight text-gray-100 sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-sm font-medium uppercase tracking-[0.18em] text-gray-400">
                  {s.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export default StatsStrip;


import { BookOpen, Headphones, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";

const offerings = [
  {
    title: "Study & courses",
    description:
      "Structured learning from foundational texts to deeper themes—paced for real life.",
    icon: BookOpen,
  },
  {
    title: "Community",
    description:
      "Gatherings, discussion, and shared practice with like-minded seekers.",
    icon: Users,
  },
  {
    title: "Talks & media",
    description:
      "Teachings and reflections you can revisit anytime, wherever you are.",
    icon: Headphones,
  },
] as const;

function ServicesSection() {
  return (
    <Section id="services" className="border-y border-white/10 bg-[#0a0a0a]">
      <Container>
        <SectionHeader
          title="Offerings"
          description="Ways to engage—whether you are beginning or deepening your journey."
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {offerings.map(({ title, description, icon: Icon }) => (
            <li
              key={title}
              className="group flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur transition-colors hover:border-white/20"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-gray-100 shadow-sm ring-1 ring-white/10">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-gray-100">
                {title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400 sm:text-base">
                {description}
              </p>
              <div className="mt-6 h-px w-full bg-white/10" />
              <a
                href="#contact"
                className="mt-6 inline-flex w-fit items-center text-sm font-semibold text-gray-100 transition-colors hover:text-brand"
              >
                Get updates
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export default ServicesSection;

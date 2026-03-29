import portrait from "@/assets/Prabhuji.png";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";

const aboutNav = [
  { id: "biography" as const, label: "Biography" },
  { id: "inspiration" as const, label: "Inspiration" },
  { id: "philosophy" as const, label: "Philosophy" },
] as const;

function AboutSection() {
  return (
    <Section id="about" className="bg-[#0a0a0a]">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <SectionHeader
              align="left"
              title="About our teacher"
              eyebrow="Guidance with clarity and heart"
              className="mx-0 max-w-none"
            />
            <p className="mt-6 text-base leading-relaxed text-gray-400 sm:text-lg">
              H.G. Jai Narayan Prabhuji is a spiritual author, mentor, and
              teacher whose work bridges classical wisdom and modern life. Through
              writing, teaching, and community, he invites seekers into a steady
              path of devotion and understanding.
            </p>
            <p className="mt-4 text-base leading-relaxed text-gray-400 sm:text-lg">
              Bhakti Circle gathers those who wish to learn, reflect, and grow
              together—online and in person—with sincerity and respect.
            </p>

            <nav
              className="mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-10"
              aria-label="About topics"
            >
              {aboutNav.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="inline-flex items-center justify-center rounded-md border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-gray-100 shadow-sm transition-colors hover:border-white/20 hover:bg-white/10"
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="mt-12 space-y-12 border-t border-white/10 pt-12">
              <article
                id="biography"
                className="scroll-mt-28"
              >
                <h3 className="font-display text-xl font-semibold text-gray-100">
                  Biography
                </h3>
                <p className="mt-3 text-base leading-relaxed text-gray-400">
                  A life shaped by study, travel, and service—sharing timeless
                  teachings in a way that meets people where they are.
                </p>
              </article>
              <article
                id="inspiration"
                className="scroll-mt-28"
              >
                <h3 className="font-display text-xl font-semibold text-gray-100">
                  Inspiration
                </h3>
                <p className="mt-3 text-base leading-relaxed text-gray-400">
                  Talks, writings, and community gatherings meant to uplift daily
                  practice and deepen clarity.
                </p>
              </article>
              <article
                id="philosophy"
                className="scroll-mt-28"
              >
                <h3 className="font-display text-xl font-semibold text-gray-100">
                  Philosophy
                </h3>
                <p className="mt-3 text-base leading-relaxed text-gray-400">
                  Rooted in bhakti and classical texts—presented with reason,
                  warmth, and relevance to modern life.
                </p>
              </article>
            </div>
          </div>
          <div className="order-1 flex justify-center lg:sticky lg:top-28 lg:order-2 lg:justify-end">
            <div className="relative w-full max-w-md overflow-hidden rounded-xl bg-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
              <img
                src={portrait}
                alt="H.G. Jai Narayan Prabhuji"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default AboutSection;

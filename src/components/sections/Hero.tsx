import heroImage from "@/assets/hero.png";
import { Container } from "@/components/layout/Container";

function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0a0a0a] py-16 sm:py-20 lg:py-28"
    >
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt=""
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_10%_10%,rgba(255,255,255,0.12),transparent_55%)]" />
      </div>

      <Container className="relative">
        <div className="max-w-3xl">
          <p className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-stone-100/90">
            Spiritual community
          </p>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Wisdom that{" "}
            <span className="mt-3 block italic text-white/95">
              <span className="inline-block bg-white/10 px-3 py-1.5 tracking-[0.35em]">
                breathes
              </span>
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-200 sm:text-xl">
            Welcome to the official website of{" "}
            <strong className="font-semibold text-white">
              H.G. Jai Narayan Prabhuji
            </strong>
            , a spiritual author, community mentor, and teacher—inspired to share{" "}
            <em className="italic text-gray-100">wisdom that breathes</em>.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
            >
              Find out more
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:border-white/25 hover:bg-white/10"
            >
              Join the newsletter
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;

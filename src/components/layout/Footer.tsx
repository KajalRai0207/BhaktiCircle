import { Container } from "./Container";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a]">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-display text-xl font-semibold tracking-tight text-gray-100">
              Bhakti Circle
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-400">
              Get new reflections and updates delivered straight to your mailbox.
              Join our subscriber community.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
              >
                Join newsletter
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-md border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-gray-100 shadow-sm transition-colors hover:border-white/20 hover:bg-white/10"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gray-400">
                  Explore
                </p>
                <div className="mt-4 flex flex-col gap-3 text-sm font-medium text-gray-300">
                  <a className="transition-colors hover:text-gray-100" href="#about">
                    About
                  </a>
                  <a className="transition-colors hover:text-gray-100" href="#services">
                    Offerings
                  </a>
                  <a className="transition-colors hover:text-gray-100" href="#contact">
                    Connect
                  </a>
                </div>
              </div>

              <div className="sm:text-right">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gray-400">
                  Contact
                </p>
                <div className="mt-4 space-y-3 text-sm text-gray-300">
                  <a
                    className="font-medium transition-colors hover:text-gray-100"
                    href="mailto:contact@bhakticircle.com"
                  >
                    contact@bhakticircle.com
                  </a>
                  <div className="pt-1">
                    <a
                      href="#"
                      className="inline-flex items-center justify-center rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-gray-100 shadow-sm transition-colors hover:border-white/20 hover:bg-white/10"
                    >
                      Donate
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-center text-sm text-gray-400 sm:text-left">
            © {new Date().getFullYear()} Bhakti Circle. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";

function ContactFormSection() {
  return (
    <Section id="contact" className="bg-[#0a0a0a]">
      <Container>
        <SectionHeader
          title="Connect"
          description="Join the mailing list or send a message. A Google Form will be embedded here."
        />

        <div className="mx-auto mt-12 max-w-3xl rounded-xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-20 text-center shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur">
          <p className="text-sm font-medium uppercase tracking-wider text-gray-400">
            Form placeholder
          </p>
          <p className="mt-3 text-base text-gray-400">
            Replace this block with your embedded Google Form when ready.
          </p>
        </div>
      </Container>
    </Section>
  );
}

export default ContactFormSection;

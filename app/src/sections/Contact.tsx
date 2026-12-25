import { contacts } from "@/content";
import { CopyControl } from "@/components/CopyControl";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { container } from "@/components/styles";

const contactIcons = { email: MailIcon, phone: PhoneIcon, venue: PinIcon };

export function Contact() {
  return (
    <section
      id="contact"
      className={`${container} scroll-mt-24 border-t border-line py-16 sm:py-24`}
    >
      <SectionHeading
        index="03"
        eyebrow="Contact"
        title="Talk to the organisers."
      />

      <Reveal delay={80}>
        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {contacts.map((contact) => {
            const Icon = contactIcons[contact.kind];
            const isPlaceholder = contact.value.startsWith("[");
            return (
              <div key={contact.label} className="bg-surface p-6">
                <dt className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.04em] text-faint uppercase">
                  <Icon className="h-4 w-4" />
                  {contact.label}
                </dt>
                <dd className="mt-3 text-[17px] font-semibold tracking-tight break-words">
                  {contact.value}
                </dd>
                {contact.kind === "email" && !isPlaceholder ? (
                  <div className="mt-4">
                    <CopyControl value={contact.value} />
                  </div>
                ) : null}
              </div>
            );
          })}
        </dl>
      </Reveal>
    </section>
  );
}

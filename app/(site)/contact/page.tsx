import { Facebook, Instagram, MessageCircle } from "lucide-react";

import { CONTACT_COPY } from "@/app/(site)/contact/copy";
import ContactForm from "@/app/(site)/contact/form";
import { PageIntro, PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { resolveLocale } from "@/lib/locale";
import { SITE_EMAIL, SOCIAL_LINKS } from "@/lib/seo";

const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Altigo%20Himalayan%20Treks%2C%20Thamel%20Area%20-%20Yapikhya%20Marg%2C%20Kathmandu&z=15&output=embed";

const SOCIALS = [
  { label: "Facebook", Icon: Facebook },
  { label: "Instagram", Icon: Instagram },
  { label: "WhatsApp", Icon: MessageCircle },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const locale = resolveLocale((await searchParams).lang);
  const copy = CONTACT_COPY[locale];

  return (
    <PageShell>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <PageIntro
            title={
              <>
                {copy.header.titleLine1}{" "}
                <span className="bg-linear-to-r from-white to-zinc-500 bg-clip-text text-transparent sm:block">
                  {copy.header.titleLine2}
                </span>
              </>
            }
            description={copy.header.description}
          />

          <dl className="mt-10 space-y-5">
            <div>
              <dt className="text-sm text-muted-foreground">{copy.details.visitLabel}</dt>
              <dd className="mt-1">{copy.details.address}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">{copy.details.callLabel}</dt>
              <dd className="mt-1">
                <a href="tel:+9779707921000" className="hover:text-brand">
                  +977 9707921000
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">{copy.details.emailLabel}</dt>
              <dd className="mt-1">
                <a href={`mailto:${SITE_EMAIL}`} className="break-all hover:text-brand">
                  {SITE_EMAIL}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex gap-2">
            {SOCIALS.map(({ label, Icon }, index) => (
              <Button key={label} asChild variant="outline" size="icon">
                <a
                  href={SOCIAL_LINKS[index]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon />
                </a>
              </Button>
            ))}
          </div>
        </div>

        <ContactForm copy={copy.form} />
      </div>

      <iframe
        title={copy.details.mapTitle}
        src={MAP_EMBED_URL}
        loading="lazy"
        allowFullScreen
        className="mt-16 h-80 w-full rounded-2xl border border-white/10 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.5)]"
      />

      <section className="mt-16 grid gap-8 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-3xl font-semibold tracking-tight">{copy.faq.title}</h2>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {copy.faq.items.map((item, index) => (
            <details key={item.q} open={index === 0} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="text-xl leading-none text-muted-foreground transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

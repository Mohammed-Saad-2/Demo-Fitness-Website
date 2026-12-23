import { MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "../config/siteConfig";

export function Footer() {
  const { address, hours, phone, instagram, mapsEmbedUrl } = SITE_CONFIG.contact;
  const hasContactDetails = Boolean(address || hours || phone || instagram);
  const defaultWhatsapp = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.brand.name}, I would like to know more about memberships and booking a free trial.`
  );

  return (
    <>
      <footer className="border-t brass-rule bg-pine pb-12 pt-16 md:pt-20">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div
            className={`grid grid-cols-1 gap-12 ${
              mapsEmbedUrl ? "lg:grid-cols-12" : "md:grid-cols-12"
            }`}
          >
            {/* Brand column */}
            <div className={mapsEmbedUrl ? "lg:col-span-4" : "md:col-span-5"}>
              <a
                href="#top"
                className="font-headline text-[2.4rem] tracking-[0.04em] text-beige transition-colors hover:text-brass-lit"
              >
                {SITE_CONFIG.brand.name}
              </a>
              <p className="mt-3 max-w-[34ch] text-[15px] leading-[1.6] text-sage">
                {SITE_CONFIG.brand.fullLocationLine}. Strength, conditioning, and
                personal training built for steady progress.
              </p>
            </div>

            {/* Navigation column */}
            <div className={mapsEmbedUrl ? "lg:col-span-2" : "md:col-span-3"}>
              <p className="label-caps text-brass">Explore</p>
              <ul className="mt-4 space-y-2.5">
                {SITE_CONFIG.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[15px] text-sage transition-colors hover:text-beige"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Conditional contact details — bracketed items omitted */}
            <div className={mapsEmbedUrl ? "lg:col-span-3" : "md:col-span-4"}>
              <p className="label-caps text-brass">Connect</p>
              <div className="mt-4 space-y-3 text-[15px] text-sage">
                {address && (
                  <p>
                    <span className="block text-xs uppercase tracking-[0.12em] text-beige/80">
                      Address
                    </span>
                    <span className="mt-0.5 block">{address}</span>
                  </p>
                )}
                {hours && (
                  <p>
                    <span className="block text-xs uppercase tracking-[0.12em] text-beige/80">
                      Hours
                    </span>
                    <span className="mt-0.5 block">{hours}</span>
                  </p>
                )}
                {phone && (
                  <p>
                    <span className="block text-xs uppercase tracking-[0.12em] text-beige/80">
                      Phone / WhatsApp
                    </span>
                    <a
                      href={defaultWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-beige transition-colors hover:text-brass-lit"
                    >
                      {phone}
                    </a>
                  </p>
                )}
                {instagram && (
                  <p>
                    <span className="block text-xs uppercase tracking-[0.12em] text-beige/80">
                      Instagram
                    </span>
                    <a
                      href={instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-beige transition-colors hover:text-brass-lit"
                    >
                      Follow on Instagram
                    </a>
                  </p>
                )}
                {!hasContactDetails && (
                  <p>
                    <a
                      href={defaultWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-beige transition-colors hover:text-brass-lit"
                    >
                      Message on WhatsApp
                    </a>
                  </p>
                )}
              </div>
            </div>

            {/* Google Maps embed renders only when an address is provided */}
            {mapsEmbedUrl && (
              <div className="lg:col-span-3">
                <p className="label-caps text-brass">Location</p>
                <div className="mt-4 overflow-hidden rounded-[4px] border brass-rule bg-moss">
                  <iframe
                    title={`${SITE_CONFIG.brand.name} location map`}
                    src={mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-44 w-full border-0"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="mt-14 flex flex-col justify-between gap-3 border-t brass-rule pt-7 text-xs text-sage sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.brand.name}.{" "}
              {SITE_CONFIG.brand.fullLocationLine}.
            </p>
            <a href="#top" className="transition-colors hover:text-beige">
              Back to top
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <a
        href={defaultWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message us on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2.5 rounded-[4px] border border-brass-lit/60 bg-brass px-4 text-xs font-semibold uppercase tracking-[0.12em] text-pine transition-colors hover:bg-brass-lit md:bottom-7 md:right-7"
      >
        <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}

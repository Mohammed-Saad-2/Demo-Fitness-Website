import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "../config/siteConfig";
import { FadeUp } from "./MotionPrimitives";

export function FirstWeekAndTrial() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState(SITE_CONFIG.trialForm.goals[0]);
  const [preferredTime, setPreferredTime] = useState(
    SITE_CONFIG.trialForm.times[0]
  );
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    const phoneDigits = cleanPhone.replace(/\D/g, "");
    if (phoneDigits.length < 7) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }

    setError(null);
    const message = [
      `Hi ${SITE_CONFIG.brand.name}, I would like to book a free trial session.`,
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Goal: ${goal}`,
      `Preferred Time: ${preferredTime}`,
    ].join("\n");

    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);

    // Programmatic anchor navigation avoids window.open
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <>
      {/* Section 10: Your First Week */}
      <section
        id="first-week"
        className="border-t brass-rule bg-pine py-20 md:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <FadeUp className="max-w-[660px]">
            <p className="label-caps text-brass">{SITE_CONFIG.firstWeek.kicker}</p>
            <h2 className="font-headline section-title mt-3 text-beige">
              {SITE_CONFIG.firstWeek.heading}
            </h2>
            <p className="prose-measure mt-4 text-[17px] leading-[1.65] text-sage">
              {SITE_CONFIG.firstWeek.intro}
            </p>
          </FadeUp>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {SITE_CONFIG.firstWeek.steps.map((item, idx) => (
              <FadeUp
                key={item.step}
                delay={idx * 0.08}
                className="flex flex-col border-t border-brass pt-6"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-headline tabular-nums text-[3rem] leading-none text-brass">
                    {item.step}
                  </span>
                  <span className="label-caps text-sage">{item.timing}</span>
                </div>
                <h3 className="font-editorial mt-5 text-[1.45rem] leading-[1.3] text-beige">
                  {item.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-sage">
                  {item.description}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: Free Trial Form */}
      <section
        id="trial"
        className="border-t brass-rule bg-moss py-20 md:py-28 lg:py-32"
      >
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:items-start">
          <FadeUp className="lg:col-span-5">
            <p className="label-caps text-brass">{SITE_CONFIG.trialForm.kicker}</p>
            <h2 className="font-headline section-title mt-3 text-beige">
              {SITE_CONFIG.trialForm.heading}
            </h2>
            <p className="prose-measure mt-4 text-[17px] leading-[1.65] text-sage">
              {SITE_CONFIG.trialForm.intro}
            </p>
            <p className="mt-6 text-sm text-sage">
              {SITE_CONFIG.brand.fullLocationLine}
            </p>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[4px] border brass-rule bg-pine p-6 md:p-9"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="trial-name" className="label-caps block text-sage">
                    Full Name
                  </label>
                  <input
                    id="trial-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (submittedUrl) setSubmittedUrl(null);
                    }}
                    className="mt-2.5 min-h-12 w-full rounded-[4px] border brass-rule bg-moss px-4 text-base text-beige placeholder:text-sage/55 focus:border-brass-lit"
                  />
                </div>

                <div>
                  <label htmlFor="trial-phone" className="label-caps block text-sage">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="trial-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Your phone number"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (submittedUrl) setSubmittedUrl(null);
                    }}
                    className="mt-2.5 min-h-12 w-full rounded-[4px] border brass-rule bg-moss px-4 text-base text-beige placeholder:text-sage/55 focus:border-brass-lit"
                  />
                </div>

                <div>
                  <label htmlFor="trial-goal" className="label-caps block text-sage">
                    Primary Goal
                  </label>
                  <select
                    id="trial-goal"
                    value={goal}
                    onChange={(e) => {
                      setGoal(e.target.value);
                      if (submittedUrl) setSubmittedUrl(null);
                    }}
                    className="mt-2.5 min-h-12 w-full rounded-[4px] border brass-rule bg-moss px-4 text-base text-beige focus:border-brass-lit"
                  >
                    {SITE_CONFIG.trialForm.goals.map((option) => (
                      <option key={option} value={option} className="bg-pine text-beige">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="trial-time" className="label-caps block text-sage">
                    Preferred Time
                  </label>
                  <select
                    id="trial-time"
                    value={preferredTime}
                    onChange={(e) => {
                      setPreferredTime(e.target.value);
                      if (submittedUrl) setSubmittedUrl(null);
                    }}
                    className="mt-2.5 min-h-12 w-full rounded-[4px] border brass-rule bg-moss px-4 text-base text-beige focus:border-brass-lit"
                  >
                    {SITE_CONFIG.trialForm.times.map((option) => (
                      <option key={option} value={option} className="bg-pine text-beige">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-5 text-sm text-brass-lit">
                  {error}
                </p>
              )}

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] bg-brass px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-pine transition-colors hover:bg-brass-lit"
                >
                  <span>Send via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </button>
                <span className="text-xs text-sage">
                  No payment required for your trial session.
                </span>
              </div>

              {submittedUrl && (
                <div className="mt-6 flex flex-col gap-3 rounded-[4px] border brass-rule bg-moss p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2.5 text-sm text-beige">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-lit" />
                    <span>
                      Your trial request is ready in WhatsApp. If it did not open
                      automatically, use the button.
                    </span>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-brass-lit hover:underline"
                  >
                    Open WhatsApp
                  </a>
                </div>
              )}
            </form>
          </FadeUp>
        </div>
      </section>
    </>
  );
}

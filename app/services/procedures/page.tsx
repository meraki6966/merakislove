import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Panel, { PageStack } from "@/components/Panel";
import ScrollReveal from "@/components/ScrollReveal";
import Breadcrumb from "@/components/Breadcrumb";
import PackageActions from "@/components/PackageActions";
import Faq, { type FaqItem } from "@/components/Faq";
import { calendly, ogBase } from "@/lib/site";

const path = "/services/procedures";
const url = `https://merakislove.com${path}`;
const title = "Written Procedures for Small Businesses";
const description =
  "Record the job on your phone and get back a clear, step-by-step procedure your staff can follow. Sets from $950, with a private staff assistant to follow. Remote anywhere in the US.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    ...ogBase,
    title: `${title} · Soulful Tech`,
    description,
    url,
  },
};

const forWho = [
  "New hires learn by interrupting your best person",
  "The same job comes out differently depending on who runs it",
  "You're opening a second location and need both to work the same way",
  "You've started writing procedures three times and never finished",
];

// Prices live here once. The cards and the Offer schema both read them.
const sets = [
  {
    name: "Starter set",
    amount: 950,
    count: "5 procedures",
    body: "The five jobs that cost you the most when they go wrong. A good first step for one station or one role.",
  },
  {
    name: "Full set",
    amount: 2400,
    count: "12 procedures",
    body: "Enough to cover a whole area of the business, from opening up to the work itself to closing down.",
  },
];
const extraAmount = 200;
const dollars = (amount: number) => `$${amount.toLocaleString("en-US")}`;

const included = [
  "A one-page guide on what to film and how",
  "A written procedure for each job, with photos from your own video",
  "A short list of questions about anything the video didn't show",
  "One round of changes on each procedure",
  "Everything filed in a folder your business owns",
];

const steps = [
  {
    name: "Pick",
    body: "We choose the jobs worth writing down first, on a short call.",
  },
  {
    name: "Record",
    body: "You film each one on your phone, 5 to 15 minutes, talking as you work.",
  },
  {
    name: "Write",
    body: "I draft the procedure from your video and send you my questions.",
  },
  {
    name: "Approve",
    body: "You correct it and sign off. Your staff only see what you've approved.",
  },
];

const sampleSteps = [
  "Turn on the lights at the panel by the back door. Leave the sign switch off.",
  "Check the front door and the bay door. Both should still be locked from last night.",
  "Power on the front desk computer and sign in with the Front Desk account.",
  "Read the job board. Move anything due today to the top.",
  "Turn on the sign and unlock the front door at 8:00 AM.",
];

const rules = [
  {
    lead: "An owner or lead approves every procedure",
    rest: "before anyone else sees it.",
  },
  {
    lead: "Safety steps come from you and the equipment maker's manual.",
    rest: "I mark anything I can't confirm, so it gets answered before it gets used.",
  },
  {
    lead: "Your videos stay in your account.",
    rest: "Procedures live in your own Google Drive or Microsoft folder. If we stop working together, you keep all of it.",
  },
  {
    lead: "No passwords on camera.",
    rest: "If one shows up in a video, I tell you so you can change it, and it never goes in the procedure.",
  },
];

const assistantPoints = [
  "Answers only from the procedures you've approved, and points to the step it used",
  "Says so when your procedures don't cover the question, and sends it to a person",
  "Labeled as AI, with an off switch and a way for staff to report a wrong answer",
];

const faqs: FaqItem[] = [
  {
    question: "Do the videos have to be good?",
    answer:
      "No. A phone held steady and you talking through the job is enough. If I can't hear or see something, it goes on my list of questions.",
  },
  {
    question: "What if we do the same job two different ways?",
    answer:
      "That's one of the most useful things to find. I'll show you where the two versions differ, and you decide which one becomes the procedure.",
  },
  {
    question: "Can you write a procedure without a video?",
    answer:
      "Yes, for simple office tasks. We can do it over a screen share while you walk me through it. For anything hands-on, video works better.",
  },
  {
    question: "What happens when a procedure changes?",
    answer:
      "The document is yours to edit any time. If you'd like me to do it, updates run at $80 an hour.",
  },
  {
    question: "What don't you cover?",
    answer:
      "Safety certification, legal or HR policy advice, and equipment training. Your manufacturer, attorney, or safety consultant should handle those.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${url}/#service`,
  name: "Written procedures for small businesses",
  serviceType: "Standard operating procedure writing",
  description,
  url,
  areaServed: { "@type": "Country", name: "United States" },
  provider: { "@id": "https://merakislove.com/#organization" },
  offers: sets.map((set) => ({
    "@type": "Offer",
    name: `${set.name}, ${set.count}`,
    price: String(set.amount),
    priceCurrency: "USD",
    description: set.body,
    url,
  })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${url}/#faq`,
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

const label = "font-sans font-semibold text-sm text-amber";
const h2 = "type-heading text-3xl text-smoke sm:text-4xl";
const body = "font-body text-base leading-relaxed text-smoke-dim";

export default function ProceduresPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "Packages", path: "/packages" },
          { name: "Procedures", path },
        ]}
      />
      {[serviceSchema, faqSchema].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <PageStack>
        <PageHero
          art={{
            src: "/art/practice.jpg",
            alt: "Engraving of a small corner shop lit from inside at dusk, with an open book, a lamp and rows of binders in the window.",
          }}
          kicker="Procedures"
          title="Get the job out of one person's head"
          subtitle="You record the work on your phone. I turn it into clear, step-by-step procedures your staff can follow without stopping to ask."
        >
          <ScrollReveal delay={0.1}>
            <a
              href={calendly.newProject}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-amber! px-7 py-3.5 font-sans font-semibold text-sm text-void transition-transform duration-300 hover:scale-[1.02]"
            >
              Book a free call
            </a>
          </ScrollReveal>
        </PageHero>

        <Panel tone="paper" width="6xl">
          <section className="grid gap-12 md:grid-cols-[1fr_1.15fr] md:items-start">
            <ScrollReveal className="flex flex-col gap-5">
              <p className={label}>Who it&apos;s for</p>
              <h2 className={h2}>One or two people know how everything works</h2>
              <p className={body}>
                When one of them is out, the shop slows down. When one of them
                leaves, years of know-how can leave too. Writing it down fixes
                both, and it usually waits because the person who knows the job
                is busy doing it.
              </p>
              <ul className="flex flex-col gap-3">
                {forWho.map((item) => (
                  <li key={item} className={`${body} border-l border-amber pl-4`}>
                    {item}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* A made-up procedure, labeled as one, so a visitor sees the
                finished thing before reading how it gets made. */}
            <ScrollReveal delay={0.08}>
              <figure className="overflow-hidden rounded-xl border border-border-mid bg-navy/40">
                <div className="flex items-baseline justify-between gap-4 border-b border-border-mid px-6 py-5 sm:px-8">
                  <p className="type-heading text-2xl text-smoke">Opening the shop</p>
                  <p className="whitespace-nowrap font-sans text-sm font-semibold text-amber">
                    10 minutes
                  </p>
                </div>
                <ol className="flex flex-col">
                  {sampleSteps.map((step, i) => (
                    <li
                      key={step}
                      className="grid grid-cols-[2rem_1fr] gap-3 border-b border-border px-6 py-4 sm:px-8"
                    >
                      <span className="type-heading text-xl text-amber">{i + 1}</span>
                      <span className="font-body text-base leading-relaxed text-smoke-dim">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="px-6 py-4 font-sans text-sm text-smoke-dim sm:px-8">
                  If a door is unlocked when you arrive, stay outside and call the
                  owner.
                </p>
                <figcaption className="border-t border-border-mid px-6 py-4 font-sans text-sm text-muted sm:px-8">
                  An example I wrote for this page. Yours come from your own videos.
                </figcaption>
              </figure>
            </ScrollReveal>
          </section>
        </Panel>

        <Panel tone="ink" width="6xl">
          <section id="pricing" className="scroll-mt-28">
            <ScrollReveal className="mb-12 flex flex-col gap-4">
              <p className={label}>Pricing</p>
              <h2 className={h2}>Two sets, fixed prices</h2>
            </ScrollReveal>
            <div className="grid gap-6 md:grid-cols-2">
              {sets.map((set, i) => (
                <ScrollReveal key={set.name} delay={i * 0.06} className="h-full">
                  <div className="flex h-full flex-col gap-4 rounded-xl border border-border-mid bg-navy/40 p-7 sm:p-9">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="type-heading text-2xl text-smoke">{set.name}</h3>
                      <span className="whitespace-nowrap font-sans text-sm font-semibold text-amber">
                        {set.count}
                      </span>
                    </div>
                    <p className="type-heading text-5xl text-amber">{dollars(set.amount)}</p>
                    <p className={body}>{set.body}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal className="mt-10 grid gap-8 rounded-xl border border-border p-7 sm:p-9 md:grid-cols-[1fr_1.6fr]">
              <h3 className="type-heading text-xl text-smoke">What comes with both</h3>
              <div className="flex flex-col gap-3">
                <ul className="flex flex-col gap-3">
                  {included.map((item) => (
                    <li key={item} className={`${body} border-l border-amber pl-4`}>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className={`${body} mt-3`}>
                  Extra procedures are {dollars(extraAmount)} each.
                </p>
              </div>
            </ScrollReveal>
          </section>
        </Panel>

        <Panel tone="paper" width="6xl">
          <section>
            <ScrollReveal className="mb-10 flex flex-col gap-4">
              <p className={label}>How it works</p>
              <h2 className={h2}>You talk, I write, you approve</h2>
            </ScrollReveal>
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, i) => (
                <ScrollReveal key={step.name} as="li" delay={i * 0.05} className="h-full">
                  <div className="flex h-full flex-col gap-3 rounded-xl border border-border-mid bg-navy/40 p-6">
                    <span className="type-heading text-3xl text-amber">{i + 1}</span>
                    <h3 className="font-sans text-lg font-semibold text-smoke">{step.name}</h3>
                    <p className="font-body text-sm leading-relaxed text-smoke-dim">{step.body}</p>
                  </div>
                </ScrollReveal>
              ))}
            </ol>
          </section>
        </Panel>

        <Panel tone="dusk" width="6xl">
          <section id="assistant" className="grid scroll-mt-28 gap-12 md:grid-cols-[1fr_1.15fr]">
            <ScrollReveal className="flex flex-col gap-5">
              <p className={label}>In development</p>
              <h2 className={h2}>Then let your staff ask</h2>
              <p className={body}>
                Approved procedures can also power a private assistant for your
                team. Someone types a question at the workbench and gets the
                approved step back. I&apos;m building the first one now, and it
                gets priced after a call.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <ul className="flex flex-col overflow-hidden rounded-xl ring-1 ring-border-mid">
                {assistantPoints.map((point) => (
                  <li
                    key={point}
                    className="border-b border-border-mid px-6 py-5 font-body text-base leading-relaxed text-smoke-dim last:border-b-0 sm:px-8"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </section>
        </Panel>

        <Panel tone="paper" width="6xl">
          <section className="grid gap-12 md:grid-cols-2">
            <ScrollReveal className="flex flex-col gap-5">
              <p className={label}>How I handle your know-how</p>
              <ul className="flex flex-col gap-4">
                {rules.map((item) => (
                  <li key={item.lead} className={body}>
                    <span className="font-semibold text-smoke">{item.lead}</span>{" "}
                    {item.rest}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal delay={0.08} className="flex flex-col gap-5">
              <p className={label}>Questions owners ask</p>
              <Faq items={faqs} />
            </ScrollReveal>
          </section>
        </Panel>

        <Panel tone="dusk" width="6xl">
          <ScrollReveal className="flex flex-col items-start">
            <h2 className={`max-w-2xl ${h2}`}>
              Start with the job you&apos;d hate to explain again
            </h2>
            <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-smoke-dim">
              Tell me what it is and who does it today. That&apos;s your first
              video. If you need something bigger, my{" "}
              <Link
                href="/packages"
                className="text-amber underline underline-offset-4 hover:text-smoke"
              >
                other packages
              </Link>{" "}
              are laid out in one place.
            </p>
            <PackageActions label="Tell me about the job" bookCall />
          </ScrollReveal>
        </Panel>
      </PageStack>
    </>
  );
}

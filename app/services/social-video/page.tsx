import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Panel, { PageStack } from "@/components/Panel";
import ScrollReveal from "@/components/ScrollReveal";
import Breadcrumb from "@/components/Breadcrumb";
import PackageActions from "@/components/PackageActions";
import Faq, { type FaqItem } from "@/components/Faq";
import { calendly, ogBase } from "@/lib/site";

const path = "/services/social-video";
const url = `https://merakislove.com${path}`;
const title = "Social Media and Short Video for Small Businesses";
const description =
  "Send the clips from your phone and get back finished vertical videos and posts in your own voice. One batch for $750, or monthly from $750. Remote anywhere in the US.";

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
  "Your camera roll is full of work nobody has seen",
  "Your last post went up months ago",
  "You want to sound like yourself, and you don't have hours to write",
  "A season, a launch or an event is coming and you need videos for it",
];

// Prices live here once. The cards and the Offer schema both read them.
const plans = [
  {
    name: "One batch",
    amount: 750,
    unit: "one time",
    setup: null,
    body: "Good for an event, a season or a first try. You post them.",
    points: [
      "Up to 6 finished vertical videos",
      "Captions and an end card on each",
      "A shorter cut of one, ready to use as an ad",
    ],
  },
  {
    name: "Ready to post",
    amount: 750,
    unit: "a month",
    setup: 350,
    body: "Fresh videos and words every month. You post them when it suits you.",
    points: [
      "Up to 8 finished vertical videos a month",
      "Post copy for each, in your voice",
      "Captions and an end card on each",
    ],
  },
  {
    name: "Posted for you",
    amount: 1200,
    unit: "a month",
    setup: 500,
    body: "You approve the week in one sitting. I take care of the schedule.",
    points: [
      "Everything in Ready to post",
      "About 3 posts a week on two platforms you choose",
      "A monthly note on what people watched and what to film next",
    ],
  },
];
const dollars = (amount: number) => `$${amount.toLocaleString("en-US")}`;

const steps = [
  {
    name: "Film",
    body: "Hold the phone upright and drop the clips in a shared folder. I give you a one-page guide on what to shoot.",
  },
  {
    name: "Edit",
    body: "I pull the strongest seconds, cut them for Reels, Shorts and TikTok, and add captions.",
  },
  {
    name: "Approve",
    body: "You see everything first. Say yes, ask for a change, or pull it.",
  },
  {
    name: "Post",
    body: "You post it, or I put it on the schedule for you.",
  },
];

const sampleWeek = [
  {
    day: "Tuesday",
    clip: "Dough going into the oven, 14 seconds",
    copy: "First loaves go in at 4:30. The rye is usually gone by nine.",
    status: "Approved",
  },
  {
    day: "Thursday",
    clip: "Owner boxing a birthday cake, 22 seconds",
    copy: "Need a cake for the weekend? Call by noon today and we can make it.",
    status: "Change the time to 2 PM",
  },
  {
    day: "Saturday",
    clip: "Line out the door, 9 seconds",
    copy: "Saturday morning. Come say hello.",
    status: "Pulled, a customer's face shows",
  },
];

const rules = [
  {
    lead: "The words come from you and your own website.",
    rest: "I don't invent stories, reviews or numbers.",
  },
  {
    lead: "People appear with their okay.",
    rest: "Faces and license plates get blurred when we don't have it.",
  },
  {
    lead: "I never need your password.",
    rest: "I work through each platform's own team access, and it comes off when we finish.",
  },
  {
    lead: "Music is licensed for business use,",
    rest: "so a post doesn't get muted or taken down over a song.",
  },
  {
    lead: "AI is labeled.",
    rest: "If a post uses AI-made video or voice, it says so.",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Do I have to be on camera?",
    answer:
      "No. Hands, the work, the finished job and the place itself all make good video. If you're comfortable on camera, people do like to see who they'd be hiring.",
  },
  {
    question: "Will you run my ads?",
    answer:
      "I make ad versions of your videos. Running and paying for the ads stays with you or your ad manager.",
  },
  {
    question: "Do you answer comments and messages?",
    answer:
      "No. Your customers should hear from you. I can flag questions that come up often, so we can answer them in a post.",
  },
  {
    question: "Can you promise more followers or sales?",
    answer:
      "No, and I'd be careful of anyone who does. I can promise steady, finished work that looks and sounds like your business.",
  },
  {
    question: "How do changes and cancelling work?",
    answer:
      "Each video comes with one round of changes. Monthly plans run month to month, with 30 days' notice to stop. Your footage and finished videos are yours to keep.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${url}/#service`,
  name: "Social media and short video for small businesses",
  serviceType: "Social media content and short video editing",
  description,
  url,
  areaServed: { "@type": "Country", name: "United States" },
  provider: { "@id": "https://merakislove.com/#organization" },
  offers: plans.map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    price: String(plan.amount),
    priceCurrency: "USD",
    description: `${dollars(plan.amount)} ${plan.unit}${
      plan.setup ? `, plus ${dollars(plan.setup)} one-time setup` : ""
    }. ${plan.body}`,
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

export default function SocialVideoPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { name: "Packages", path: "/packages" },
          { name: "Social media and short video", path },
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
            src: "/art/demos.jpg",
            alt: "Engraving of a main street with a row of small brick storefronts, striped awnings and a lamp post.",
          }}
          kicker="Social media and short video"
          title="You film it. I turn it into posts."
          subtitle="For small businesses, ministries and local attractions with good footage sitting on a phone and no time to edit it."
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
          <section className="grid gap-12 md:grid-cols-2">
            <ScrollReveal className="flex flex-col gap-5">
              <p className={label}>Who it&apos;s for</p>
              <h2 className={h2}>The work is good. Few people see it.</h2>
              <p className={body}>
                Most owners already film the good parts of the day. The clips
                stay on the phone because editing takes an evening and writing
                the post takes another. That&apos;s the part I do. I plan and
                publish my own brand&apos;s posts every week the same way.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.08} className="md:pt-9">
              <ul className="flex flex-col gap-3">
                {forWho.map((item) => (
                  <li key={item} className={`${body} border-l border-amber pl-4`}>
                    {item}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </section>
        </Panel>

        <Panel tone="ink" width="6xl">
          <section id="pricing" className="scroll-mt-28">
            <ScrollReveal className="mb-12 flex flex-col gap-4">
              <p className={label}>Pricing</p>
              <h2 className={h2}>Three ways to work together</h2>
            </ScrollReveal>
            <div className="grid gap-6 lg:grid-cols-3">
              {plans.map((plan, i) => (
                <ScrollReveal key={plan.name} delay={i * 0.06} className="h-full">
                  <div className="flex h-full flex-col gap-5 rounded-xl border border-border-mid bg-navy/40 p-7 sm:p-8">
                    <h3 className="type-heading text-2xl text-smoke">{plan.name}</h3>
                    <div className="flex flex-col gap-2">
                      <p className="flex flex-wrap items-baseline gap-x-3">
                        <span className="type-heading text-5xl text-amber">
                          {dollars(plan.amount)}
                        </span>
                        <span className="font-sans text-sm font-semibold text-smoke-dim">
                          {plan.unit}
                        </span>
                      </p>
                      <p className="font-sans text-sm text-smoke-dim">
                        {plan.setup
                          ? `Plus ${dollars(plan.setup)} one-time setup`
                          : "No setup fee"}
                      </p>
                    </div>
                    <p className={body}>{plan.body}</p>
                    <ul className="flex flex-col gap-3">
                      {plan.points.map((point) => (
                        <li
                          key={point}
                          className="border-l border-amber pl-4 font-body text-base leading-relaxed text-smoke-dim"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>
        </Panel>

        <Panel tone="paper" width="6xl">
          <section>
            <ScrollReveal className="mb-10 flex flex-col gap-4">
              <p className={label}>How it works</p>
              <h2 className={h2}>Nothing goes out until you say yes</h2>
            </ScrollReveal>
            <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, i) => (
                <ScrollReveal key={step.name} as="li" delay={i * 0.05}>
                  <div className="flex flex-col gap-3 border-t-2 border-amber pt-5">
                    <h3 className="font-sans text-lg font-semibold text-smoke">
                      {i + 1}. {step.name}
                    </h3>
                    <p className={body}>{step.body}</p>
                  </div>
                </ScrollReveal>
              ))}
            </ol>

            {/* A made-up week, labeled as one, so a visitor sees what
                approving looks like. */}
            <ScrollReveal className="mt-14">
              <figure className="overflow-hidden rounded-xl border border-border-mid bg-navy/40">
                <p className="type-heading border-b border-border-mid px-6 py-5 text-2xl text-smoke sm:px-8">
                  Your week, for approval
                </p>
                <ul>
                  {sampleWeek.map((post) => (
                    <li
                      key={post.day}
                      className="grid gap-2 border-b border-border px-6 py-5 sm:px-8 md:grid-cols-[7rem_1fr_13rem] md:gap-8"
                    >
                      <p className="font-sans text-base font-semibold text-smoke">{post.day}</p>
                      <div className="flex flex-col gap-1">
                        <p className={`${body} text-smoke`}>{post.copy}</p>
                        <p className="font-sans text-sm text-muted">{post.clip}</p>
                      </div>
                      <p className="font-sans text-sm font-semibold text-amber md:pt-1 md:text-right">
                        {post.status}
                      </p>
                    </li>
                  ))}
                </ul>
                <figcaption className="px-6 py-4 font-sans text-sm text-muted sm:px-8">
                  An example I wrote for this page, for a bakery that doesn&apos;t exist.
                </figcaption>
              </figure>
            </ScrollReveal>
          </section>
        </Panel>

        <Panel tone="ink" width="6xl">
          <section className="grid gap-12 md:grid-cols-2">
            <ScrollReveal className="flex flex-col gap-5">
              <p className={label}>My rules for your content</p>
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
            <h2 className={`max-w-2xl ${h2}`}>Pick three clips from your phone</h2>
            <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-smoke-dim">
              Tell me what they show and who you want to reach. We can plan the
              first batch on a short call.
            </p>
            <PackageActions label="Tell me about your clips" bookCall />
          </ScrollReveal>
        </Panel>
      </PageStack>
    </>
  );
}

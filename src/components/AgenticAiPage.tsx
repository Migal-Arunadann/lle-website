import { useEffect } from "react";
import { Reveal, SectionHeading } from "../lib/motion";
import { AGENTIC_BG_CANDIDATES } from "../lib/theme";
import {
  EditorialRow,
  GlyphIcon,
  ReasonList,
  ServiceCta,
  ServiceFaq,
  ServiceHero,
  Snapshot,
  StepStrip,
} from "./ServiceBlocks";

const PILLAR_ROWS = [
  {
    icon: "cpu" as const,
    title: "Multi-Agent Workflow Automation: Tasks Finished End to End",
    tag: "Plan · Execute · Verify",
    body: "Instead of single-turn prompts, we orchestrate specialized agents that plan steps, call APIs, update records and verify outputs automatically, freeing your team from repetitive coordination across operations.",
  },
  {
    icon: "share" as const,
    title: "Autonomous Sales & Support Agents: Instant 24×7 Resolution",
    tag: "WhatsApp · Web · CRM",
    body: "Qualify inbound leads, answer complex catalog or clinic questions, handle order lookups and book calendar slots straight into your CRM, escalating edge cases cleanly to a human teammate.",
  },
  {
    icon: "layers" as const,
    title: "Custom RAG & Knowledge Copilots: Grounded in Your Data",
    tag: "SOPs · Catalogs · Docs",
    body: "Give your team and customers instant, citation-backed answers pulled strictly from your approved SOPs, medical protocols, pricing sheets and product catalogs, never open-internet guesswork.",
  },
  {
    icon: "globe" as const,
    title: "System Integrations & Content Ops: Connected to Your Stack",
    tag: "CRM · Shopify · Clinics · Marketing",
    body: "Wire agents directly into WhatsApp Business, WooCommerce, Shopify, Google Workspace, clinic intake systems and content pipelines, automating follow-ups, cart recovery, patient scheduling and SEO research.",
  },
];

const STEPS = [
  {
    title: "Audit",
    body: "We map your bottlenecks, manual handoffs and existing tools to pinpoint workflows with clear ROI.",
  },
  {
    title: "Architect",
    body: "Agent roles, tool permissions, data sources and escalation paths are designed before a single prompt runs.",
  },
  {
    title: "Ground & Guard",
    body: "RAG knowledge bases, strict schemas and human-in-the-loop approval gates keep actions predictable and safe.",
  },
  {
    title: "Integrate",
    body: "We connect your agents to WhatsApp, CRMs, Shopify, WooCommerce, calendars and internal databases via clean APIs.",
  },
  {
    title: "Deploy & Monitor",
    body: "Your MVP goes live in 2–6 weeks with trace logging, evaluation checks and continuous tuning from real usage.",
  },
];

const BLUEPRINTS = [
  {
    num: "01",
    sector: "Sales & Lead Ops",
    title: "WhatsApp Lead & CRM Concierge",
    summary:
      "Responds to inbound inquiries in seconds, qualifies budget and requirements, books discovery calls and syncs structured lead notes directly into your CRM.",
    flow: [
      { label: "Trigger", text: "New inquiry on WhatsApp or website form" },
      { label: "Agent Action", text: "Qualifies intent, answers FAQs, proposes slots" },
      { label: "Guardrail", text: "Flags high-value or custom quotes for human approval" },
    ],
    stack: ["WhatsApp API", "CRM Sync", "Calendar"],
  },
  {
    num: "02",
    sector: "Healthcare & Clinics",
    title: "Patient Intake & Appointment Coordinator",
    summary:
      "Streamlines pre-visit intake, answers non-diagnostic clinic logistics, sends post-session reminders and routes clinical questions directly to staff.",
    flow: [
      { label: "Trigger", text: "Patient message or appointment booking request" },
      { label: "Agent Action", text: "Collects intake details & schedules clinic slot" },
      { label: "Guardrail", text: "Zero medical diagnosis; clinical queries escalate immediately" },
    ],
    stack: ["Clinic Intake", "Reminders", "Strict Escalation"],
  },
  {
    num: "03",
    sector: "E-Commerce & DTC",
    title: "Order Support & Cart Recovery Agent",
    summary:
      "Resolves live order-tracking and return questions, recommends products from your catalog and triggers personalized cart recovery nudges.",
    flow: [
      { label: "Trigger", text: "Abandoned cart or customer support inquiry" },
      { label: "Agent Action", text: "Fetches live order status & answers sizing/SKU specs" },
      { label: "Guardrail", text: "Refunds and policy exceptions require team sign-off" },
    ],
    stack: ["Shopify / Woo", "Order API", "Catalog RAG"],
  },
  {
    num: "04",
    sector: "Marketing & Ops",
    title: "Content Research & Internal SOP Copilot",
    summary:
      "Turns approved brand guidelines, topic clusters and internal SOPs into structured content briefs, campaign drafts and instant team answers.",
    flow: [
      { label: "Trigger", text: "New campaign request or team policy lookup" },
      { label: "Agent Action", text: "Researches keywords, drafts briefs & cites SOPs" },
      { label: "Guardrail", text: "Human editors review and approve before publishing" },
    ],
    stack: ["Private RAG", "SEO Briefs", "Human Review"],
  },
];

const SNAPSHOT = [
  {
    lead: "Multi-Agent Workflow Automation",
    body: "Goal-driven pipelines replacing manual back-office handoffs.",
  },
  {
    lead: "WhatsApp & Web Concierges",
    body: "24×7 lead qualification, booking and customer support.",
  },
  {
    lead: "Private Knowledge & RAG Systems",
    body: "Citation-backed answers over your SOPs, docs and catalogs.",
  },
  {
    lead: "Clinic & Patient Ops Agents",
    body: "Intake, scheduling and follow-up workflows built with strict guardrails.",
  },
  {
    lead: "E-Commerce Store Agents",
    body: "Live order lookup, product guidance and cart recovery flows.",
  },
  {
    lead: "Human-in-the-Loop Controls",
    body: "Approval gates, audit logs and fallback routing built in from day one.",
  },
];

const FAQS = [
  {
    q: "How is an AI agent different from a standard chatbot?",
    a: "Standard chatbots follow rigid decision trees or only answer generic text questions. Agentic AI can reason through multi-step tasks, look up live data from your CRM or store, trigger actions like booking calls or updating tickets, and hand off cleanly to your team when human judgment is needed.",
  },
  {
    q: "How long does it take to launch a working Agentic AI solution?",
    a: "Focused single-workflow MVPs — such as a WhatsApp lead concierge, order-support agent, or internal SOP copilot — typically go live in 2 to 6 weeks. Larger multi-system integrations roll out in iterative weekly milestones.",
  },
  {
    q: "How do you prevent hallucinations or off-brand replies?",
    a: "We ground agents with Retrieval-Augmented Generation (RAG) tied strictly to your verified documents and live database APIs, enforce structured schemas on tool calls, and add human-in-the-loop approval checkpoints before sensitive actions (like refunds, pricing changes, or clinical advice) ever execute.",
  },
  {
    q: "Can these agents integrate with our existing WhatsApp, CRM, Shopify, or WooCommerce setup?",
    a: "Yes. Because we already engineer websites, Shopify/WooCommerce stores, apps and clinic workflows, we integrate directly with WhatsApp Business APIs, WordPress, Shopify, payment/order systems, CRMs and Google Workspace without forcing you to replace your existing software.",
  },
  {
    q: "Who owns the workflows, prompts and data?",
    a: "You do. Your business data stays scoped to your private environment and is not used to train public models, and you retain full ownership and visibility over the workflows, logs and integrations we deploy.",
  },
];

const WHY = [
  {
    icon: "rocket" as const,
    title: "Built Around Measurable Business ROI",
    body: "We start with workflows that save real hours or capture lost leads — never AI gimmicks looking for a problem.",
  },
  {
    icon: "shield" as const,
    title: "Human-in-the-Loop Guardrails",
    body: "Strict tool permissions, scoped data access and clear escalation rules ensure your brand stays safe and reliable.",
  },
  {
    icon: "code" as const,
    title: "Full-Stack Implementation, Not Slide Decks",
    body: "We already build websites, Shopify/WooCommerce stores and mobile apps, so your agents plug straight into production.",
  },
  {
    icon: "spark" as const,
    title: "Fast 2–6 Week MVPs",
    body: "Weekly staging demos let your team test real conversations and refine accuracy before going live to customers.",
  },
];

export default function AgenticAiPage() {
  useEffect(() => {
    document.title = "Agentic AI Solutions | LLE Social Media";
  }, []);

  return (
    <>
      <ServiceHero
        bgCandidates={AGENTIC_BG_CANDIDATES}
        kicker="Agentic AI Solutions"
        segments={[
          { text: "Agents", cls: "text-paper" },
          { text: "That", cls: "text-paper" },
          { text: "Execute", cls: "text-aqua" },
        ]}
        tagline="Autonomous Workflows. Human Guardrails. Measurable ROI."
        meta="Multi-Agent Systems · RAG · WhatsApp & CRM Automation"
        accent="aqua"
      />

      {/* Why it matters */}
      <section className="relative bg-ink py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            index="01"
            kicker="Why Agentic AI Matters"
            title={
              <>
                Chatbots Answer Questions.
                <br />
                Agents <span className="text-aqua">Get Work Done.</span>
              </>
            }
            note="Move beyond scripted chat widgets to systems that connect directly with your tools and team."
          />
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="font-display text-2xl font-medium leading-snug tracking-tight text-paper md:text-[1.7rem]">
                Every growing business leaks time and revenue in the gaps
                between inquiries, spreadsheets, follow-ups and disconnected
                software.
              </p>
            </Reveal>
            <Reveal delay={0.12} className="lg:col-span-7">
              <p className="text-base leading-relaxed text-mist">
                Agentic AI bridges those gaps. Equipped with clear goals,
                verified business knowledge and direct API access to your tools,
                an agent can qualify leads on WhatsApp, coordinate clinic
                bookings, resolve e-commerce order lookups or prepare internal
                research in seconds.
              </p>
              <p className="mt-5 text-base leading-relaxed text-mist">
                We engineer practical, reliable agent systems with strict
                guardrails and human approval where it counts — built to earn
                their keep from week one.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="relative bg-ink-2 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            index="02"
            kicker="What We Build"
            title={
              <>
                Four Core Pillars of
                <br />
                <span className="text-aqua">Practical Autonomy.</span>
              </>
            }
          />
          <div className="space-y-6">
            {PILLAR_ROWS.map((r, i) => (
              <EditorialRow
                key={r.title}
                num={`0${i + 1}`}
                icon={r.icon}
                title={r.title}
                tag={r.tag}
                body={r.body}
                accent="aqua"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative bg-ink py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            index="03"
            kicker="From Audit to Production"
            title={
              <>
                The Build,
                <br />
                <span className="text-aqua">End to End.</span>
              </>
            }
            note="Focused 2–6 week MVPs with weekly testing, trace logging and clear fallback rules."
          />
          <StepStrip steps={STEPS} accent="aqua" />
        </div>
      </section>

      {/* Solution Blueprints (instead of fake client case studies) */}
      <section className="relative bg-ink-2 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            index="04"
            kicker="Solution Blueprints"
            title={
              <>
                Workflows Ready to
                <br />
                <span className="text-aqua">Architect for You.</span>
              </>
            }
            note="Deployable architectures tailored to your industry — built custom around your tools, rules and customer journey."
          />
          <div className="grid gap-8 md:grid-cols-2">
            {BLUEPRINTS.map((bp, i) => (
              <Reveal key={bp.num} delay={(i % 2) * 0.08} className="h-full">
                <article className="group flex h-full flex-col rounded-lg border border-line bg-ink p-7 transition-colors duration-300 hover:border-aqua/50 md:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-aqua">
                      Blueprint {bp.num} · {bp.sector}
                    </span>
                    <GlyphIcon
                      kind="spark"
                      className="h-5 w-5 text-aqua/70 transition-transform duration-300 group-hover:scale-110 group-hover:text-aqua"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-paper md:text-[1.65rem]">
                    {bp.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist md:text-base">
                    {bp.summary}
                  </p>

                  <div className="mt-6 space-y-2.5 border-t border-line pt-5">
                    {bp.flow.map((step) => (
                      <div
                        key={step.label}
                        className="flex items-start gap-3 text-xs leading-relaxed md:text-sm"
                      >
                        <span className="min-w-[5.5rem] shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-aqua pt-0.5">
                          {step.label}
                        </span>
                        <span className="text-paper/85">{step.text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap gap-2">
                      {bp.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mist"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why LLE */}
      <section className="relative bg-ink py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            index="05"
            kicker="Why LLE Social Media"
            title={
              <>
                Agents Built for
                <br />
                <span className="text-aqua">Real Operations.</span>
              </>
            }
          />
          <ReasonList items={WHY} accent="aqua" />
        </div>
      </section>

      {/* Snapshot */}
      <section className="relative bg-ink-2 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            index="06"
            kicker="Our Agentic AI Services"
            title={
              <>
                A Quick
                <br />
                <span className="text-aqua">Snapshot.</span>
              </>
            }
            note="All agent workflows are scoped around your business tools, privacy rules and operational goals."
          />
          <Snapshot items={SNAPSHOT} accent="aqua" />
        </div>
      </section>

      {/* FAQ */}
      <section className="relative bg-ink py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <SectionHeading
            index="07"
            kicker="Frequently Asked Questions"
            title={
              <>
                Straight
                <br />
                <span className="text-aqua">Answers.</span>
              </>
            }
          />
          <ServiceFaq faqs={FAQS} accent="aqua" />
        </div>
      </section>

      {/* CTA */}
      <ServiceCta
        title="Ready to Automate"
        highlight="Your Business Workflows?"
        body="Tell us where your team spends hours on manual follow-ups, support tickets or disconnected tools. We will scope a practical Agentic AI MVP with clear guardrails and measurable ROI."
        buttonLabel="Scope Your AI Agent"
        accent="aqua"
      />
    </>
  );
}

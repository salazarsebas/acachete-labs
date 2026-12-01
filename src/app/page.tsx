import Motion from "@/components/Motion";
import ParticleField from "@/components/ParticleField";
import { chapters, figures, founder, indexWork, record, type Work } from "@/data/site";

const MANIFESTO =
  "Open-source infrastructure for the problems that don’t have good tooling yet. Built where blockchain, zero-knowledge cryptography, and AI meet, and written for other developers to build on.";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#record", label: "Record" },
  { href: "#lab", label: "The lab" },
  { href: "#contact", label: "Contact" },
];

function Arrow() {
  return (
    <svg aria-hidden width="9" height="9" viewBox="0 0 9 9" className="ml-1.5 inline-block translate-y-[-1px]">
      <path d="M1 8 8 1M3 1h5v5" fill="none" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

function Links({ work }: { work: Work }) {
  return (
    <p className="flex gap-6 text-[13px] font-medium">
      {work.live ? (
        <a className="link" href={work.live} target="_blank" rel="noreferrer">
          Visit<Arrow />
        </a>
      ) : null}
      {work.source ? (
        <a className="link" href={work.source} target="_blank" rel="noreferrer">
          Source<Arrow />
        </a>
      ) : null}
    </p>
  );
}

function Mask({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <span data-rise className="block">
        {children}
      </span>
    </span>
  );
}

function SectionHead({ n, title, children }: { n: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-5 border-t border-rule pt-6 pb-12 md:pb-16">
      <p className="eyebrow col-span-12 md:col-span-2">§ {n}</p>
      <h2 className="col-span-12 font-serif text-[2.2rem] leading-[1.02] tracking-[-0.015em] md:col-span-5 md:text-[3.25rem]">
        <Mask>{title}</Mask>
      </h2>
      {children ? (
        <div data-fade className="col-span-12 max-w-[34rem] text-[15px] leading-relaxed text-ink-2 md:col-span-5">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <ParticleField />
      <Motion />

      <header className="fixed inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-5 md:px-10">
          <a href="#top" className="inline-flex items-baseline gap-2.5" aria-label="Acachete Labs, home">
            <span aria-hidden className="inline-block size-[8px] translate-y-[-1px] bg-mark" />
            <span className="font-serif text-[1.3rem] leading-none tracking-[-0.01em]">Acachete Labs</span>
          </a>
          <nav aria-label="Sections" className="hidden gap-8 text-[13px] text-ink-2 sm:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="link hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="link text-[13px] sm:hidden">
            Contact
          </a>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* Hero: the particle field spells the lab's name. */}
        <section data-scene="hero" className="relative h-[100svh]">
          <div className="mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-8 md:px-10 md:pb-10">
            <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
              <h1 data-hero className="col-span-12 max-w-[26rem] text-[15px] leading-[1.55] text-ink-2 md:col-span-4">
                <span className="text-ink">Acachete Labs</span> is an open-source software laboratory in Cartago,
                Costa Rica.
              </h1>
              <p data-hero className="eyebrow col-span-6 md:col-span-4 md:text-center">
                Blockchain · Zero-knowledge · AI
              </p>
              <p data-hero className="eyebrow col-span-6 flex items-center justify-end gap-3 md:col-span-4">
                Scroll
                <span aria-hidden className="scroll-cue relative inline-block h-8 w-px overflow-hidden bg-rule" />
              </p>
            </div>
          </div>
        </section>

        {/* Manifesto: words brighten as you read down. */}
        <section data-scene="dust" className="relative h-[230vh]">
          <div className="sticky top-0 mx-auto flex h-[100svh] max-w-[1440px] items-center px-5 md:px-10">
            <p
              data-words
              className="max-w-[72rem] font-serif text-[clamp(2.1rem,5.4vw,5.6rem)] leading-[1.04] tracking-[-0.022em]"
            >
              {MANIFESTO.split(" ").map((w, i) => (
                <span key={i} data-word className="inline-block pr-[0.24em]">
                  {w}
                </span>
              ))}
            </p>
          </div>
        </section>

        <section data-scene="dust" className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid grid-cols-2 border-t border-rule md:grid-cols-4">
            {figures.map((f, i) => (
              <div
                key={f.label}
                className={`py-10 pr-6 md:py-14 ${i % 2 ? "border-l border-rule pl-5 md:pl-8" : ""} ${
                  i === 2 ? "border-t border-rule md:border-t-0 md:border-l md:pl-8" : ""
                } ${i === 3 ? "border-t border-rule md:border-t-0" : ""}`}
              >
                <p className="tabular font-serif text-[3rem] leading-none tracking-[-0.02em] md:text-[5.25rem]">
                  <span data-count={f.n}>{f.n.toLocaleString("en-US")}</span>
                  {f.suffix}
                </p>
                <p className="mt-4 max-w-[14rem] text-[13px] leading-snug text-ink-3">{f.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Chapters: one screen per flagship project; the particles spell its name. */}
        <div id="work" className="pt-32 md:pt-48">
          <div data-scene="dust" className="mx-auto max-w-[1440px] px-5 md:px-10">
            <SectionHead n="01" title="Selected work">
              Five projects, each with its source in the open. Numbers come from the public repositories.
            </SectionHead>
          </div>
          {chapters.map((c, i) => (
            <section key={c.name} data-scene={c.word} className="relative h-[170vh]">
              <div className="sticky top-0 mx-auto flex h-[100svh] max-w-[1440px] items-end px-5 pb-12 md:items-center md:px-10 md:pb-0">
                <div className="w-full md:w-[46%]">
                  <p className="eyebrow tabular">
                    {String(i + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")} · {c.work.domain}
                  </p>
                  <h3 className="mt-5 font-serif text-[clamp(3rem,7.4vw,7.5rem)] leading-[0.95] tracking-[-0.03em]">
                    <Mask>{c.work.name}</Mask>
                  </h3>
                  {c.work.recognition ? (
                    <p data-fade className="mt-6 flex items-start gap-2.5 font-serif text-[1.15rem] italic leading-snug">
                      <span aria-hidden className="mt-[0.55em] inline-block size-[5px] shrink-0 bg-mark" />
                      {c.work.recognition}
                    </p>
                  ) : null}
                  <p data-fade="0.1" className="mt-6 max-w-[34rem] text-[15.5px] leading-[1.65] text-ink-2">
                    {c.work.summary}
                  </p>
                  {c.work.note ? (
                    <p data-fade="0.15" className="tabular mt-4 font-mono text-[12px] text-ink">
                      {c.work.note}
                    </p>
                  ) : null}
                  <div data-fade="0.2" className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
                    <Links work={c.work} />
                    <p className="font-mono text-[11.5px] text-ink-3">{c.work.stack.join(" / ")}</p>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <section data-scene="dust" className="mx-auto max-w-[1440px] px-5 pt-24 md:px-10 md:pt-40">
          <SectionHead n="02" title="Also from the lab">
            Tools, experiments, and work built with partner teams.
          </SectionHead>
          <ol className="border-b border-rule">
            {indexWork.map((w, i) => (
              <li key={w.name} className="row grid grid-cols-12 gap-x-6 gap-y-3 border-t border-rule py-7 md:py-8">
                <p className="eyebrow tabular col-span-2 pt-2">{String(i + 1).padStart(2, "0")}</p>
                <div className="col-span-10 md:col-span-3">
                  <h3 className="font-serif text-[1.6rem] leading-[1.1] md:text-[1.85rem]">{w.name}</h3>
                  <p className="eyebrow mt-2">{w.domain}</p>
                </div>
                <div className="col-span-12 md:col-span-4">
                  <p className="text-[14.5px] leading-[1.65] text-ink-2">{w.summary}</p>
                </div>
                <div className="col-span-12 flex flex-col gap-3 md:col-span-3 md:items-end md:text-right">
                  {w.recognition ? (
                    <p className="font-serif text-[1rem] italic leading-snug text-ink">{w.recognition}</p>
                  ) : null}
                  <Links work={w} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="record" data-scene="dust" className="mx-auto max-w-[1440px] px-5 pt-32 md:px-10 md:pt-48">
          <SectionHead n="03" title="Record">
            Awards, placements, and selections.
          </SectionHead>
          <ul className="border-b border-rule">
            {record.map((r) => (
              <li key={r.title} className="row grid grid-cols-12 gap-x-6 gap-y-1 border-t border-rule py-5 md:py-6">
                <p className="eyebrow tabular col-span-12 md:col-span-2 md:pt-2">{r.year}</p>
                <p className="col-span-12 font-serif text-[1.35rem] leading-snug md:col-span-6 md:text-[1.6rem]">
                  {r.title}
                </p>
                <p className="col-span-12 text-[14px] text-ink-3 md:col-span-4 md:pt-2 md:text-right">{r.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="lab" data-scene="dust" className="mx-auto max-w-[1440px] px-5 pt-32 md:px-10 md:pt-48">
          <SectionHead n="04" title="How the lab works" />
          <ol className="grid grid-cols-12 gap-x-6 gap-y-12">
            {[
              [
                "Open by default.",
                "Every project ships with its source. Forks and outside contributors are how the work gets tested, and more than 380 people have contributed so far.",
              ],
              [
                "Funded in public.",
                "Support comes through open, merit-based programs: the Stellar Community Fund, Drips, and Stellar Instawards.",
              ],
              [
                "Built to be handed over.",
                "Tools are documented and maintained so another developer can pick them up without asking for help.",
              ],
            ].map(([lead, body], i) => (
              <li key={lead} data-fade={String(i * 0.08)} className="col-span-12 md:col-span-4">
                <p className="eyebrow tabular">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-4 font-serif text-[1.5rem] leading-[1.3] md:text-[1.75rem]">
                  {lead} <span className="text-ink-2">{body}</span>
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-24 grid grid-cols-12 gap-x-6 border-t border-rule pt-10">
            <p className="eyebrow col-span-12 mb-4 md:col-span-2 md:mb-0">Founder</p>
            <div data-fade className="col-span-12 max-w-[40rem] text-[15.5px] leading-[1.7] text-ink-2 md:col-span-7">
              <p>
                The lab is run by <span className="text-ink">{founder.name}</span>, a software engineer in Cartago,
                Costa Rica. He co-founded Writz Protocol, LumenWipe, and Revolutionary Farmers, is a Stellar
                Ambassador (Tier 4), and was selected as a Stellar Fellow for the quality of his open-source work.
              </p>
              <p className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-[13px] font-medium text-ink">
                <a className="link" href={founder.github} target="_blank" rel="noreferrer">
                  GitHub<Arrow />
                </a>
                <a className="link" href={founder.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn<Arrow />
                </a>
                <a className="link" href={founder.x} target="_blank" rel="noreferrer">
                  X<Arrow />
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* Contact: the field closes on a local sign-off. */}
        <section id="contact" data-scene="contact" className="relative mt-32 h-[100svh] md:mt-48">
          <div className="mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-10 md:px-10">
            <div className="grid grid-cols-12 gap-x-6 border-t border-rule pt-6">
              <p className="eyebrow col-span-12 mb-8 md:col-span-2">§ 05</p>
              <div className="col-span-12 md:col-span-10">
                <h2 className="font-serif text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[1.02] tracking-[-0.02em]">
                  <Mask>Building something that needs</Mask>
                  <Mask>this kind of work?</Mask>
                </h2>
                <a
                  href={`mailto:${founder.email}`}
                  className="link mt-8 inline-block font-serif text-[1.3rem] italic text-mark md:text-[1.7rem]"
                >
                  {founder.email}
                </a>
              </div>
            </div>
            <footer className="mt-16 flex flex-col gap-3 text-[12px] text-ink-3 sm:flex-row sm:justify-between">
              <p>© {new Date().getFullYear()} Acachete Labs · {founder.location}</p>
              <p className="flex gap-5">
                <a className="link" href="/llms.txt">
                  llms.txt
                </a>
                <a className="link" href={founder.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </p>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}

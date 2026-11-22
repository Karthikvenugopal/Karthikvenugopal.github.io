import SectionHeader from "./SectionHeader";

type Contribution = {
  project: string;
  prNumber: number;
  url: string;
  mergedAt: string;
  mergedLabel: string;
  tags: string;
  description: string;
};

const contributions: Contribution[] = [
  {
    project: "SGLang",
    prNumber: 48746,
    url: "https://github.com/sgl-project/sglang/pull/48746",
    mergedAt: "2026-11-22T11:07:56Z",
    mergedLabel: "Nov 22, 2026",
    tags: "Python · LLM Inference",
    description:
      "Contributed to SGLang, a high-performance serving framework for large language models, by letting externally registered models opt into Multi-head Latent Attention (MLA) KV caching through a validated use_mla config flag. Previously such models silently fell back to standard MHA caching. Added CPU regression tests covering KV pool selection and compressed latent cache allocation, and documented the opt-in.",
  },
  {
    project: "Mozilla Bugbug",
    prNumber: 6268,
    url: "https://github.com/mozilla/bugbug/pull/6268",
    mergedAt: "2026-10-16T01:36:59Z",
    mergedLabel: "Oct 15, 2026",
    tags: "Python · Machine Learning Tooling",
    description:
      "Contributed to Mozilla’s machine learning platform for software engineering by refactoring the landings risk report generator. Moved its Bugzilla lookup map into a shared cached property, simplifying four method interfaces while preserving existing bug filtering.",
  },
];

export default function OpenSource() {
  return (
    <section id="open-source">
      <SectionHeader index="03" total="05" label="Open Source" />
      <div className="border-t border-line">
        {contributions.map((c) => (
          <article
            key={c.url}
            className="grid grid-cols-12 gap-x-4 md:gap-x-8 gap-y-4 py-8 md:py-10 border-b border-line"
          >
            <div className="col-span-12 md:col-span-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
              <p className="text-accent">Merged</p>
              <time dateTime={c.mergedAt} className="mt-1 block">
                {c.mergedLabel}
              </time>
            </div>

            <div className="col-span-12 md:col-span-9">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
                <h3 className="text-2xl md:text-4xl font-semibold tracking-[-0.02em] leading-[1.05]">
                  {c.project}
                </h3>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-rule pb-1 inline-block font-mono text-[0.7rem] uppercase tracking-[0.18em] whitespace-nowrap"
                >
                  PR #{c.prNumber} ↗
                </a>
              </div>
              <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted leading-relaxed">
                {c.tags}
              </p>
              <p className="mt-5 max-w-3xl text-sm md:text-base leading-relaxed text-ink/85">
                {c.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

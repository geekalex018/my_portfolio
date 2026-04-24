import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";

const experiences = [
  {
    title: "Software Engineer",
    company: "Bold Technologies",
    location: "Noida, India",
    period: "Sep 2024 — Present",
    highlights: [
      "Led development of Expert Apply and Resume Builder features, directly improving user engagement and conversion metrics.",
      "Implemented A/B testing strategies that drove data-backed product decisions and measurable UX improvements.",
      "Reduced page load times through performance tuning and front-end optimizations across devices.",
      "Built reusable component library that cut development time across multiple product teams.",
    ],
  },
  {
    title: "Software Developer",
    company: "Revinfotech",
    location: "Gurugram, India",
    period: "May 2024 — Aug 2024",
    highlights: [
      "Built a decentralized exchange (dApp) enabling token swaps on Ethereum using Ethers.js, React, and MetaMask integration.",
      "Designed and shipped an internal resource allocation system, improving project staffing and bench visibility across departments.",
    ],
  },
  {
    title: "Software Developer",
    company: "Alltrak Technologies",
    location: "Delhi, India",
    period: "Aug 2021 — Apr 2024",
    highlights: [
      "Led cross-functional teams using Scrum and Kanban, shipping projects on time across a 2.5-year tenure.",
      "Managed project scope and client relationships, preventing scope creep while maintaining satisfaction.",
      "Built and shipped 8+ client projects end-to-end, from requirements to deployment.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-surface/50">
      <div className="max-w-4xl mx-auto">
        <SectionHeading label="Experience" title="Where I&apos;ve worked" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-4 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <AnimateOnScroll key={index} delay={index * 0.1}>
                <div className="relative pl-8 md:pl-14">
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-4 top-1 w-px h-px">
                    <div className="absolute -left-[5px] -top-[5px] w-[11px] h-[11px] rounded-full bg-accent border-2 border-background" />
                  </div>

                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary">
                        {exp.title}
                      </h3>
                      <p className="text-accent text-sm font-medium">
                        {exp.company}{" "}
                        <span className="text-text-muted font-normal">
                          · {exp.location}
                        </span>
                      </p>
                    </div>
                    <p className="text-sm text-text-muted whitespace-nowrap">
                      {exp.period}
                    </p>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.highlights.map((highlight, hIndex) => (
                      <li
                        key={hIndex}
                        className="flex items-start gap-3 text-sm text-text-secondary leading-relaxed"
                      >
                        <span className="text-border mt-2 shrink-0">
                          <svg className="w-1.5 h-1.5" fill="currentColor" viewBox="0 0 6 6">
                            <circle cx="3" cy="3" r="3" />
                          </svg>
                        </span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

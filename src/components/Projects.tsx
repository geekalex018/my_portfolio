import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    title: "AI Consultation Summary Generator",
    problem:
      "Doctors spend hours manually writing consultation notes, follow-up plans, and prescriptions after patient visits, leading to burnout and delayed records.",
    solution:
      "Built an AI-powered system that converts doctor voice notes into structured consultation summaries, follow-up schedules, and actionable treatment plans using LLM APIs.",
    impact: [
      "Reduced documentation time by ~70%",
      "Improved accuracy of medical records",
      "Enabled real-time summary generation during consultations",
    ],
    tech: ["Next.js", "TypeScript", "LLM APIs", "Node.js", "Prompt Engineering"],
    tag: "AI / LLM",
  },
  {
    title: "Resource Allocation System",
    problem:
      "Teams across departments had zero visibility into who was available, leading to project delays and overloaded developers while others sat on the bench.",
    solution:
      "Designed and built an internal platform for real-time employee availability tracking, project staffing, and workload distribution with role-based dashboards.",
    impact: [
      "Streamlined project staffing across 5+ departments",
      "Reduced bench time and improved resource utilization",
      "Gave leadership real-time visibility into team capacity",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MySQL", "REST APIs"],
    tag: "Full Stack",
  },
  {
    title: "Decentralized Exchange (DEX)",
    problem:
      "Users needed a trustless way to swap ERC-20 tokens without relying on centralized exchanges that hold custody of their funds.",
    solution:
      "Developed a decentralized application enabling peer-to-peer token swaps on the Ethereum blockchain with MetaMask wallet integration and real-time transaction tracking.",
    impact: [
      "Enabled secure, non-custodial token trading",
      "Integrated seamless MetaMask wallet connectivity",
      "Built real-time transaction status and confirmation UI",
    ],
    tech: ["React.js", "Ethers.js", "MetaMask", "Solidity", "Web3"],
    tag: "Web3",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading label="Projects" title="Things I&apos;ve built" />

        <div className="space-y-8">
          {projects.map((project, index) => (
            <AnimateOnScroll key={project.title} delay={index * 0.1}>
              <div className="gradient-border p-8 group">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <h3 className="text-xl font-semibold text-text-primary group-hover:text-accent transition-colors duration-200">
                    {project.title}
                  </h3>
                  <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20">
                    {project.tag}
                  </span>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                      Problem
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                      Solution
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                      Impact
                    </p>
                    <ul className="space-y-1.5">
                      {project.impact.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-text-secondary flex items-start gap-2"
                        >
                          <span className="text-accent mt-1 shrink-0">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 12 12">
                              <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs text-text-muted bg-background rounded-md border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";

const highlights = [
  { value: "4.5+", label: "Years Experience" },
  { value: "3+", label: "Companies" },
  { value: "10+", label: "Projects Shipped" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading label="About" title="A bit about me" />

        <div className="grid md:grid-cols-5 gap-12">
          <AnimateOnScroll className="md:col-span-3 space-y-5">
            <p className="text-text-secondary leading-relaxed">
              I&apos;m a software engineer who loves turning complex problems into
              clean, elegant solutions. Over the past{" "}
              <span className="text-text-primary font-medium">4.5+ years</span>,
              I&apos;ve built everything from enterprise platforms to decentralized
              apps on the Ethereum blockchain.
            </p>
            <p className="text-text-secondary leading-relaxed">
              My core stack revolves around{" "}
              <span className="text-text-primary font-medium">
                React, Next.js, TypeScript, and Node.js
              </span>
              . I&apos;ve led A/B testing strategies, optimized performance across
              devices, and architected systems that scale. I also have hands-on
              experience building{" "}
              <span className="text-text-primary font-medium">Web3 applications</span>{" "}
              with smart contract integration.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Now I&apos;m channeling that experience into{" "}
              <span className="text-accent font-medium">Generative AI</span> &mdash;
              building AI-powered products that augment human capability. I&apos;m
              especially interested in LLM integrations, prompt engineering, and
              creating systems where AI meets great UX.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.2} className="md:col-span-2">
            <div className="grid grid-cols-1 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="bg-surface border border-border rounded-xl p-5 text-center hover:border-border-hover transition-colors"
                >
                  <p className="text-3xl font-bold bg-gradient-to-r from-accent to-purple-400 bg-clip-text text-transparent">
                    {item.value}
                  </p>
                  <p className="text-sm text-text-muted mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}

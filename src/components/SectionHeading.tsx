import AnimateOnScroll from "./AnimateOnScroll";

interface SectionHeadingProps {
  label: string;
  title: string;
}

export default function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <AnimateOnScroll>
      <div className="mb-12">
        <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
          {label}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
          {title}
        </h2>
      </div>
    </AnimateOnScroll>
  );
}

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <span
      className={`inline-block text-3xl md:text-4xl font-bold uppercase text-blue-400 mb-3 ${className}`}
    >
      {children}
    </span>
  );
}

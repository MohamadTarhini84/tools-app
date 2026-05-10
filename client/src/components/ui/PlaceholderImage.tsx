interface PlaceholderImageProps {
  className?: string;
}

export default function PlaceholderImage({ className = "" }: PlaceholderImageProps) {
  return (
    <div
      className={`bg-[#111827] rounded-2xl flex items-center justify-center ${className}`}
    >
      <svg
        width="120"
        height="80"
        viewBox="0 0 120 80"
        fill="none"
        className="opacity-20"
      >
        <circle cx="36" cy="40" r="20" fill="#94a3b8" />
        <path d="M56 20 L90 20 L90 60 L56 60 Z" fill="#94a3b8" />
        <rect x="62" y="26" width="22" height="28" fill="#0d1117" rx="2" />
      </svg>
    </div>
  );
}

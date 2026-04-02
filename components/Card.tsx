export default function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
  <div
    className={`
      bg-[var(--background)]
      text-[var(--foreground)]
      rounded-2xl
      shadow-md
      hover:shadow-lg hover:-translate-y-1
      border border-gray-200/50 dark:border-gray-700
      p-6
      transition-all
      ${className}
    `}
  >
    {children}
  </div>
);
}
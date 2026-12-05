// Text that rolls up to a duplicate on hover. The hover target must carry `group`.
export default function RollText({ children, className = '' }) {
  const inner = 'block transition-transform duration-500 ease-in-out-quart group-hover:-translate-y-full';

  return (
    <span className={`relative inline-flex overflow-hidden leading-[1.15] ${className}`}>
      <span className={inner}>{children}</span>
      <span aria-hidden className={`${inner} absolute left-0 top-full`}>
        {children}
      </span>
    </span>
  );
}

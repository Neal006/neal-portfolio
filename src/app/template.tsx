/** Remounts on every navigation: a short burst of static, like changing channel. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <div className="zap" aria-hidden="true" />
    </>
  );
}

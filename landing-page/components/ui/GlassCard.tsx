export default function GlassCard({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`
      bg-white/5 backdrop-blur-md border border-white/10
      rounded-2xl p-8 shadow-2xl
      transition-all duration-300 hover:bg-white/10
      hover:border-white/20
      ${className}
    `}>
      {children}
    </div>
  );
}

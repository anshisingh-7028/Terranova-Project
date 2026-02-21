export default function Card({ children, className = "" }) {
  return (
    <div className={`bg-gradient-to-br from-white/60 to-slate-50/60 backdrop-blur-md shadow-lg rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  );
}

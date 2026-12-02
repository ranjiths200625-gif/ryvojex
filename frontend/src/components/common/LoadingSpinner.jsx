export const LoadingSpinner = ({ label = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-16 gap-3">
    <div className="w-10 h-10 rounded-full border-2 border-[#6C3BFF]/25 border-t-[#9B72FF] animate-spin" />
    <span className="text-sm text-[#9292A3]">{label}</span>
  </div>
);

export const SkeletonGrid = ({ count = 3 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className="rounded-2xl bg-[#11111A] border border-white/5 p-6 animate-pulse"
      >
        <div className="h-44 rounded-xl bg-white/5 mb-5" />
        <div className="h-5 w-2/3 rounded bg-white/10 mb-3" />
        <div className="h-3.5 w-full rounded bg-white/5 mb-2" />
        <div className="h-3.5 w-4/5 rounded bg-white/5" />
      </div>
    ))}
  </div>
);

export default LoadingSpinner;

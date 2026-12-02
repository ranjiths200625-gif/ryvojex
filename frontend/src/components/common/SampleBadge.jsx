export const SampleBadge = ({ label = 'Sample Work', className = '' }) => {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium tracking-wide uppercase bg-[#11111A]/90 text-[#C5C5D0] border border-[#9B72FF]/40 backdrop-blur-md ${className}`}
    >
      {label}
    </span>
  );
};

export default SampleBadge;

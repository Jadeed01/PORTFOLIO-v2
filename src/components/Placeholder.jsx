import { FaImage } from 'react-icons/fa';

// Clean branded cover for projects without a real screenshot.
export default function Placeholder({ label, className = '' }) {
  return (
    <div
      role="img"
      aria-label={label || 'Project cover'}
      className={`flex h-full w-full items-center justify-center rounded-xl bg-picture text-muted ${className}`}
    >
      <FaImage size={24} stroke={1.5} />
      <span className="mt-3 text-[12px] font-medium">{label || 'Cover'}</span>
    </div>
  );
}

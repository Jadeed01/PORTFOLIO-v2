import { FaImage } from 'react-icons/fa';

// Neat placeholder for any missing screenshot or photo.
export default function Placeholder({ label, className = '' }) {
  return (
    <div
      role="img"
      aria-label={label || 'Image placeholder'}
      className={`flex h-full w-full items-center justify-center rounded-xl bg-picture text-muted ${className}`}
    >
      <FaImage size={24} stroke={1.5} />
      <span className="mt-2 text-[12px] font-medium">{label || 'Image'}</span>
    </div>
  );
}

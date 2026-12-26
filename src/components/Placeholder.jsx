import { FaImage } from 'react-icons/fa';

// Neat placeholder for any missing screenshot or photo.
export default function Placeholder({ label, className = '', size = 60 }) {
  return (
    <div
      role="img"
      aria-label={label || 'Image placeholder'}
      className={`flex h-${size} w-full items-center justify-center rounded-xl bg-picture text-muted ${className}`}
    >
      <FaImage size={Math.min(size / 3, 28)} stroke={1.5} />
      <span className="mt-2 text-[12px] font-medium">{label || 'Image'}</span>
    </div>
  );
}

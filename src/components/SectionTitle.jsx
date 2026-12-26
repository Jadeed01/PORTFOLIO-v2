// No longer used inline — headings are written directly in App.jsx.
// Kept as a reusable component for future sections.
export default function SectionTitle({ children }) {
  return <h2 className="text-[32px] md:text-[42px] font-medium tracking-tight text-text">{children}</h2>;
}

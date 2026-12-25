export default function SantaHat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 76" className={className} aria-hidden>
      <path d="M14 60C18 26 40 6 62 8c18 2 28 18 30 38-8-10-16-14-22-12 6 8 10 16 12 26Z" fill="#c8202f" />
      <path d="M44 60C46 44 54 34 70 34c6 8 10 16 12 26Z" fill="#8f1522" opacity=".55" />
      <circle cx="91" cy="48" r="8.5" fill="#f2eee4" />
      <rect x="6" y="54" width="82" height="18" rx="9" fill="#f2eee4" />
    </svg>
  );
}

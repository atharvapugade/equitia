export default function EquitiaMark({ className = "w-9 h-9" }) {
  return (
    <div
      className={`${className} rounded-full bg-olive text-ivory flex items-center justify-center shrink-0 border border-olive-hover`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4"
      >
        <path
          d="M22.5 8.5H10.5L17.5 16L10.5 23.5H22.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/** お守り袋と音の波を組み合わせたマーク。favicon.svg と同じ形 */
export function OmamoriMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M32 18c-9-2-12-13-5-14 5-.6 5 7 5 14Zm0 0c9-2 12-13 5-14-5-.6-5 7-5 14Z"
        className="stroke-approach-500"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M20 16h24l8 10v30a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V26l8-10Z" className="fill-key-900" />
      <circle cx="32" cy="41" r="4" fill="#fff" />
      <path
        d="M24.5 33.5a10.6 10.6 0 0 0 0 15M39.5 33.5a10.6 10.6 0 0 1 0 15"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

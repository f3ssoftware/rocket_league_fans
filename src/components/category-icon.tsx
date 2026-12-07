import type { Category } from "@/data/types";

export function CategoryIcon({ category }: { category: Category }) {
  const common = {
    viewBox: "0 0 48 48",
    className: "size-8",
    fill: "none",
    "aria-hidden": true as const,
  };

  if (category === "bodies") {
    return (
      <svg {...common}>
        <path d="M6 30h36M10 30l4-8h16l6 8" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="30" r="3" stroke="#ff7a18" strokeWidth="2" />
        <circle cx="34" cy="30" r="3" stroke="#3d8bfd" strokeWidth="2" />
      </svg>
    );
  }

  if (category === "decals") {
    return (
      <svg {...common}>
        <path d="M10 34 24 8l14 26H10Z" stroke="currentColor" strokeWidth="2" />
        <path d="M18 28h12" stroke="#ff7a18" strokeWidth="2" />
      </svg>
    );
  }

  if (category === "wheels") {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="12" stroke="currentColor" strokeWidth="2" />
        <circle cx="24" cy="24" r="3" fill="#ff7a18" />
        <path d="M24 12v6M24 30v6M12 24h6M30 24h6" stroke="#3d8bfd" strokeWidth="2" />
      </svg>
    );
  }

  if (category === "boosts") {
    return (
      <svg {...common}>
        <path d="M28 10 14 26h10L18 40l18-18H24l4-12Z" stroke="#ff7a18" strokeWidth="2" />
      </svg>
    );
  }

  if (category === "trails") {
    return (
      <svg {...common}>
        <path d="M8 16h22M12 24h20M16 32h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M30 16h8M32 24h8M32 32h8" stroke="#3d8bfd" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="24" cy="24" r="4" fill="#ff7a18" />
      <path
        d="M24 8v6M24 34v6M8 24h6M34 24h6M12 12l4 4M32 32l4 4M36 12l-4 4M16 32l-4 4"
        stroke="#3d8bfd"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

import Link from "next/link";

interface BrandLogoProps {
  href?: string;
  size?: "sm" | "md";
}

export default function BrandLogo({ href = "/", size = "md" }: BrandLogoProps) {
  const iconSize = size === "sm" ? 26 : 30;
  const textClass = size === "sm" ? "text-sm" : "text-base";

  const content = (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="learnexa-logo-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="32" height="32" rx="9" fill="rgba(99,102,241,0.14)" stroke="url(#learnexa-logo-grad)" strokeWidth="1.6" />
        <path
          d="M18 9L27 14L18 19L9 14L18 9Z"
          stroke="url(#learnexa-logo-grad)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 16.5V22.2C12.5 23.8 15 25.5 18 25.5C21 25.5 23.5 23.8 23.5 22.2V16.5"
          stroke="#E2E8F0"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path d="M27 14V21.5" stroke="#22D3EE" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
      <span className={`font-extrabold tracking-tight text-slate-100 ${textClass}`}>
        Learnexa
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-lg">
      {content}
    </Link>
  );
}

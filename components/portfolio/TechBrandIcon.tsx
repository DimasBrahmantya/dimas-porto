import { Code2, Layers, RefreshCw } from "lucide-react";

interface TechBrandIconProps {
  name: string;
  className?: string;
}

export function TechBrandIcon({
  name,
  className = "w-5 h-5",
}: TechBrandIconProps) {
  switch (name) {
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#111216" />
          <path
            d="M8.5 16.5V7.8l8.8 11.2"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M15.5 7.8v5.5"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case "React":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0EA5E9" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#0EA5E9"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#0EA5E9"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#2563EB" />
          <text
            x="12"
            y="16.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            TS
          </text>
        </svg>
      );

    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C13.38 10.85 14.5 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.5 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C8.38 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.5 12 7 12Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case "Framer Motion":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M5 3h14v6H12L5 3Z" fill="#111216" />
          <path d="M5 9h7l7 6H5V9Z" fill="#2563EB" />
          <path d="M5 15h7v6l-7-6Z" fill="#DB2777" />
        </svg>
      );

    case "Laravel":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M4 6.5 8 4l4 2.5v5L8 14l-4-2.5v-5Z"
            stroke="#EF4444"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M12 11.5 16 9l4 2.5v5L16 19l-4-2.5v-5Z"
            stroke="#EF4444"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8 14v4.5l4 2.5 4-2"
            stroke="#EF4444"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "NestJS":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 3C7.2 3 3.5 6.8 3.5 11.8c0 4.4 3.2 8.2 7.5 9.1-.8-1.5-.8-3.4.3-4.9 1.1-1.4 3.1-1.9 4.7-1.1 1.3.6 2.1 2 2 3.5 1.6-1.6 2.5-3.9 2.5-6.6C20.5 6.8 16.8 3 12 3Z"
            fill="#E11D48"
          />
          <circle cx="10.2" cy="10.5" r="1.3" fill="#FFFFFF" />
        </svg>
      );

    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"
            fill="#16A34A"
          />
          <text
            x="12"
            y="14.6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.5"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "Python":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M11.8 3C8.5 3 8.8 4.4 8.8 4.4l.01 1.5H12v.5H6.5S4 6.1 4 9.5s2.2 3.3 2.2 3.3h1.3v-1.6s-.1-2.2 2.1-2.2h3.7s2 .03 2-2V5.1S15.6 3 11.8 3Zm-1.9 1.4a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
            fill="#2563EB"
          />
          <path
            d="M12.2 21c3.3 0 3-1.4 3-1.4l-.01-1.5H12v-.5h5.5s2.5.3 2.5-3.1-2.2-3.3-2.2-3.3h-1.3v1.6s.1 2.2-2.1 2.2h-3.7s-2-.03-2 2v1.9S8.4 21 12.2 21Zm1.9-1.4a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
            fill="#F59E0B"
          />
        </svg>
      );

    case "PostgreSQL RLS":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#2563EB" strokeWidth="1.8" />
          <path
            d="M5 6.5v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5"
            stroke="#2563EB"
            strokeWidth="1.8"
          />
          <path
            d="M5 11.5v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5"
            stroke="#2563EB"
            strokeWidth="1.8"
          />
        </svg>
      );

    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="7" rx="7" ry="2.8" fill="#0284C7" fillOpacity="0.18" stroke="#0284C7" strokeWidth="1.7" />
          <path
            d="M5 7v10c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V7"
            fill="none"
            stroke="#0284C7"
            strokeWidth="1.7"
          />
          <path
            d="M9 13.8c1-.9 2.3-1.4 3.8-1.4 1.3 0 2.3.5 3.1 1.4"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2.5s5.2 4.9 5.2 10.6c0 4.2-2.6 6.8-4.7 7.9l-.5 1.5-.5-1.5c-2.1-1.1-4.7-3.7-4.7-7.9C6.8 7.4 12 2.5 12 2.5Z"
            fill="#16A34A"
          />
          <path
            d="M12 6.5v13.5"
            stroke="#DCFCE7"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Supabase":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M13.3 21.1c-.55.7-1.67.32-1.68-.56l-.19-8.54h7.56c1.37 0 2.13 1.58 1.28 2.65l-6.97 6.45Z"
            fill="#10B981"
          />
          <path
            d="M10.7 2.9c.55-.7 1.67-.32 1.68.56l.19 8.54H5.01c-1.37 0-2.13-1.58-1.28-2.65L10.7 2.9Z"
            fill="#34D399"
          />
        </svg>
      );

    case "Git":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="4.5"
            y="4.5"
            width="15"
            height="15"
            rx="3"
            transform="rotate(45 12 12)"
            fill="#F97316"
          />
          <circle cx="10" cy="10" r="1.4" fill="#FFFFFF" />
          <circle cx="14.5" cy="10" r="1.4" fill="#FFFFFF" />
          <circle cx="10" cy="14.8" r="1.4" fill="#FFFFFF" />
          <path
            d="M10 10v4.8M10 10l4.5 0"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.5a9.5 9.5 0 0 0-3 18.51c.48.09.65-.2.65-.46v-1.6c-2.65.58-3.21-1.27-3.21-1.27-.43-1.1-1.06-1.4-1.06-1.4-.87-.59.07-.58.07-.58.96.07 1.47.99 1.47.99.85 1.46 2.24 1.04 2.78.79.09-.62.33-1.04.6-1.28-2.11-.24-4.34-1.06-4.34-4.71 0-1.04.37-1.89.98-2.56-.1-.24-.43-1.21.09-2.52 0 0 .8-.26 2.62.98a9.1 9.1 0 0 1 4.78 0c1.82-1.24 2.62-.98 2.62-.98.52 1.31.19 2.28.09 2.52.61.67.98 1.52.98 2.56 0 3.66-2.23 4.47-4.36 4.7.34.3.65.88.65 1.78v2.64c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5Z"
            fill="#111216"
          />
        </svg>
      );

    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 4 21 19.5H3L12 4Z" fill="#111216" />
        </svg>
      );

    case "Solo Scrum":
      return <RefreshCw className={`${className} text-[#2563EB]`} aria-hidden="true" />;

    case "Figma":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6Z" fill="#F24E1E" />
          <path d="M12 3h3.5a3 3 0 0 1 0 6H12V3Z" fill="#FF7262" />
          <path d="M12 9h3.5a3 3 0 0 1 0 6H12V9Z" fill="#1ABCFE" />
          <path d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6Z" fill="#A259FF" />
          <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" fill="#0ACF83" />
        </svg>
      );

    case "Design Systems":
      return <Layers className={`${className} text-[#DB2777]`} aria-hidden="true" />;

    default:
      return <Code2 className={`${className} text-[#111216]`} aria-hidden="true" />;
  }
}

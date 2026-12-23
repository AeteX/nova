import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "back"
  | "forward"
  | "reload"
  | "search"
  | "star"
  | "star-filled"
  | "command"
  | "history"
  | "bookmarks"
  | "extensions"
  | "assistant"
  | "download"
  | "plus"
  | "settings"
  | "close"
  | "more"
  | "arrow-right"
  | "arrow-up"
  | "arrow-down"
  | "send"
  | "stop"
  | "clear"
  | "eye"
  | "eye-off"
  | "lock"
  | "tabs"
  | "page"
  | "home"
  | "list"
  | "palette"
  | "external";

/**
 * One consistent line-icon family: 16px grid, 1.5 stroke, round caps.
 * Icons inherit colour from the parent via currentColor.
 */
const PATHS: Record<IconName, ReactNode> = {
  back: <path d="M9.5 3.5 5 8l4.5 4.5" />,
  forward: <path d="M6.5 3.5 11 8l-4.5 4.5" />,
  reload: (
    <>
      <path d="M13 8a5 5 0 1 1-1.6-3.67" />
      <path d="M13 2.5v2.8h-2.8" />
    </>
  ),
  search: (
    <>
      <circle cx="7" cy="7" r="4.25" />
      <path d="m10.3 10.3 3 3" />
    </>
  ),
  star: (
    <path d="M8 2.2l1.78 3.78 4.02.5-2.96 2.8.77 4.02L8 11.3l-3.6 1.99.77-4.02L2.2 6.48l4.02-.5L8 2.2Z" />
  ),
  "star-filled": (
    <path
      d="M8 2.2l1.78 3.78 4.02.5-2.96 2.8.77 4.02L8 11.3l-3.6 1.99.77-4.02L2.2 6.48l4.02-.5L8 2.2Z"
      fill="currentColor"
    />
  ),
  command: (
    <path d="M6 6h4v4H6V6Zm0 0V4.25A1.75 1.75 0 1 0 4.25 6H6Zm4 0V4.25A1.75 1.75 0 1 1 11.75 6H10Zm-4 4v1.75A1.75 1.75 0 1 1 4.25 10H6Zm4 0v1.75A1.75 1.75 0 1 0 11.75 10H10Z" />
  ),
  history: (
    <>
      <path d="M2.5 8a5.5 5.5 0 1 0 1.7-3.97" />
      <path d="M2.4 2.6v2.7h2.7" />
      <path d="M8 5.2V8l1.9 1.2" />
    </>
  ),
  bookmarks: (
    <path d="M4.5 2.5h7a.5.5 0 0 1 .5.5v10.2a.3.3 0 0 1-.48.24L8 10.9l-3.52 2.54A.3.3 0 0 1 4 13.2V3a.5.5 0 0 1 .5-.5Z" />
  ),
  extensions: (
    <path d="M6.2 2.5h3.6v2h2.7v3.1h-1.3a1.2 1.2 0 1 0 0 2.4h1.3v3.5H9.8v-1.3a1.2 1.2 0 1 0-2.4 0v1.3H3.5V9.8h1.3a1.2 1.2 0 1 0 0-2.4H3.5V4.5h2.7v-2Z" />
  ),
  assistant: (
    <>
      <path d="M8 2.2c.4 2.9 1.9 4.4 4.8 4.8-2.9.4-4.4 1.9-4.8 4.8C7.6 8.9 6.1 7.4 3.2 7 6.1 6.6 7.6 5.1 8 2.2Z" />
      <path d="M12.6 10.8c.15 1 .65 1.5 1.6 1.65-.95.15-1.45.65-1.6 1.6-.15-.95-.65-1.45-1.6-1.6.95-.15 1.45-.65 1.6-1.65Z" />
    </>
  ),
  download: (
    <>
      <path d="M8 2.5v7.6" />
      <path d="m4.8 7.2 3.2 3.2 3.2-3.2" />
      <path d="M3 13h10" />
    </>
  ),
  plus: <path d="M8 3.2v9.6M3.2 8h9.6" />,
  settings: (
    <>
      <circle cx="8" cy="8" r="2" />
      <path d="M8 1.9v1.5M8 12.6v1.5M1.9 8h1.5M12.6 8h1.5M3.7 3.7l1.05 1.05M11.25 11.25l1.05 1.05M3.7 12.3l1.05-1.05M11.25 4.75l1.05-1.05" />
    </>
  ),
  close: <path d="m4 4 8 8M12 4l-8 8" />,
  more: (
    <>
      <circle cx="3.6" cy="8" r=".6" fill="currentColor" />
      <circle cx="8" cy="8" r=".6" fill="currentColor" />
      <circle cx="12.4" cy="8" r=".6" fill="currentColor" />
    </>
  ),
  "arrow-right": <path d="M3 8h10M9 4l4 4-4 4" />,
  "arrow-up": <path d="M8 13V3M4 7l4-4 4 4" />,
  "arrow-down": <path d="M8 3v10M4 9l4 4 4-4" />,
  send: <path d="M8 13V3.5M4 7.2 8 3.2l4 4" />,
  stop: <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" fill="currentColor" />,
  clear: (
    <>
      <path d="M3 4.5h10" />
      <path d="M6.3 4.5V3h3.4v1.5" />
      <path d="m4.3 4.5.6 8a.8.8 0 0 0 .8.7h4.6a.8.8 0 0 0 .8-.7l.6-8" />
    </>
  ),
  eye: (
    <>
      <path d="M1.8 8S4 3.8 8 3.8 14.2 8 14.2 8 12 12.2 8 12.2 1.8 8 1.8 8Z" />
      <circle cx="8" cy="8" r="1.8" />
    </>
  ),
  "eye-off": (
    <>
      <path d="M6.2 4.1A6.4 6.4 0 0 1 8 3.8C12 3.8 14.2 8 14.2 8a10 10 0 0 1-1.6 2.1M3.8 5.6A10 10 0 0 0 1.8 8S4 12.2 8 12.2c.9 0 1.7-.2 2.4-.5" />
      <path d="M2.5 2.5l11 11" />
    </>
  ),
  lock: (
    <>
      <rect x="3.5" y="7" width="9" height="6.3" rx="1.4" />
      <path d="M5.5 7V5.4a2.5 2.5 0 0 1 5 0V7" />
    </>
  ),
  tabs: (
    <>
      <rect x="2.5" y="4.5" width="11" height="8.5" rx="1.6" />
      <path d="M2.5 7.2h11" />
    </>
  ),
  page: (
    <>
      <path d="M4 2.5h5.2L12 5.3V13a.5.5 0 0 1-.5.5h-7A.5.5 0 0 1 4 13V3a.5.5 0 0 1 .5-.5Z" />
      <path d="M9 2.7V5.5h2.8" />
    </>
  ),
  home: <path d="M2.5 7.6 8 3l5.5 4.6M4 6.7v6.1a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5V6.7" />,
  list: <path d="M3 4.5h10M3 8h10M3 11.5h10" />,
  palette: (
    <>
      <path d="M8 2.5a5.5 5.5 0 1 0 0 11c.9 0 1.3-.6 1.1-1.3-.2-.7.1-1.4 1-1.4h1.2A2.2 2.2 0 0 0 13.5 8.6 5.5 5.5 0 0 0 8 2.5Z" />
      <circle cx="5.3" cy="7.6" r=".55" fill="currentColor" />
      <circle cx="8" cy="5.4" r=".55" fill="currentColor" />
      <circle cx="10.7" cy="7.2" r=".55" fill="currentColor" />
    </>
  ),
  external: <path d="M9 3h4v4M13 3 7.5 8.5M11 9.5V12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2.5" />,
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
}

export default function Icon({ name, size = 16, ...rest }: IconProps) {
  return (
    <svg
      className="nova-icon"
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
}

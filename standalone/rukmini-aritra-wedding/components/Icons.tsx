import type { ReactNode, SVGProps } from 'react';

export type IconName =
  | 'calendar'
  | 'clock'
  | 'pin'
  | 'download'
  | 'check'
  | 'heart'
  | 'menu'
  | 'close'
  | 'arrowRight'
  | 'arrowUp'
  | 'arrowDown'
  | 'plane'
  | 'train'
  | 'home'
  | 'sun'
  | 'flame'
  | 'diya'
  | 'book'
  | 'rain'
  | 'temple'
  | 'sparkle'
  | 'alert'
  | 'edit'
  | 'map'
  | 'external'
  | 'users';

const paths: Record<IconName, ReactNode> = {
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
      <path d="M8 14h2M14 14h2M8 17.2h2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 7.2V12l3.2 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6.8-6.1 6.8-11A6.8 6.8 0 1 0 5.2 10c0 4.9 6.8 11 6.8 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  download: (
    <>
      <path d="M12 3.5v11.5M7.5 10.8 12 15.3l4.5-4.5M4.5 20h15" />
    </>
  ),
  check: <path d="m4.5 12.5 4.8 4.8L19.5 6.8" />,
  heart: (
    <path d="M12 20.2s-7.8-4.7-7.8-10.4A4.4 4.4 0 0 1 12 7.2a4.4 4.4 0 0 1 7.8 2.6c0 5.7-7.8 10.4-7.8 10.4Z" />
  ),
  menu: <path d="M4 7.5h16M4 12h16M4 16.5h11" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  arrowRight: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  arrowUp: <path d="M12 19.5v-15M6 10.5l6-6 6 6" />,
  arrowDown: <path d="M12 4.5v15M6 13.5l6 6 6-6" />,
  plane: (
    <path d="M21 3.5 3.5 10.6l5.8 2.6 2.4 6.1 2.5-4.6 5.2-1.4L21 3.5ZM9.3 13.2l5.9-4.4" />
  ),
  train: (
    <>
      <rect x="5.5" y="3.5" width="13" height="13.5" rx="3" />
      <path d="M5.5 10h13M9.5 20l1.2-3M14.5 20l-1.2-3M9 14.2h.01M15 14.2h.01M7.8 17 6 20.5M16.2 17l1.8 3.5" />
    </>
  ),
  home: <path d="M3.5 11.2 12 3.8l8.5 7.4M5.8 9.8v10.4h12.4V9.8M10 20.2v-5.6h4v5.6" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" />
    </>
  ),
  flame: (
    <path d="M12 21c3.5 0 6-2.4 6-5.7 0-2.4-1.4-4.3-3-6.1-.5 1.1-1.2 1.9-2.2 2.5.2-2.9-1-5.6-3.8-8.2.2 3-1.2 4.8-2.4 6.6-1 1.5-1.6 3.1-1.6 5.2C5 18.6 8.1 21 12 21Z" />
  ),
  diya: (
    <>
      <path d="M3.5 14.5h17c-.4 3.2-3.7 5.3-8.5 5.3s-8.1-2.1-8.5-5.3Z" />
      <path d="M12 13.2c-2.2-1.8-1.8-4.2.3-6.7 1.8 2.3 2.2 4.8-.3 6.7ZM12 2.8v1.5" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.8C10 5.3 7.2 5 4 5.5v13c3.2-.5 6-.2 8 1.3 2-1.5 4.8-1.8 8-1.3v-13c-3.2-.5-6-.2-8 1.3ZM12 6.8v13" />
    </>
  ),
  rain: (
    <>
      <path d="M7.2 15.2a4.2 4.2 0 0 1-.6-8.3 5.6 5.6 0 0 1 10.6 1.3 3.5 3.5 0 0 1 .2 7H7.2Z" />
      <path d="m8.5 18.2-.8 2M12.3 18.2l-.8 2M16.1 18.2l-.8 2" />
    </>
  ),
  temple: (
    <>
      <path d="M4 20.5h16M5.5 20.5v-7.8h13v7.8M7 12.7c0-3.2 2.1-4.9 5-6.9 2.9 2 5 3.7 5 6.9M12 5.8V3.2M9.5 20.5v-4.2a2.5 2.5 0 0 1 5 0v4.2" />
    </>
  ),
  sparkle: (
    <path d="M12 3.2c.7 4.8 2.8 6.9 7.6 7.6-4.8.7-6.9 2.8-7.6 7.6-.7-4.8-2.8-6.9-7.6-7.6 4.8-.7 6.9-2.8 7.6-7.6ZM18.5 16.2c.3 1.9 1.1 2.7 3 3-1.9.3-2.7 1.1-3 3-.3-1.9-1.1-2.7-3-3 1.9-.3 2.7-1.1 3-3Z" />
  ),
  alert: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 7.5v5.2M12 16.2h.01" />
    </>
  ),
  edit: <path d="M4 20l1-4.2L16.4 4.4a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.2 19 4 20ZM14.8 6l3.2 3.2" />,
  map: (
    <>
      <path d="M3.5 6.2 9 4l6 2.2 5.5-2.2v13.8L15 20l-6-2.2L3.5 20V6.2ZM9 4v13.8M15 6.2V20" />
    </>
  ),
  external: <path d="M13.5 5H19v5.5M19 5l-8.5 8.5M9 6.5H5.5v12h12V15" />,
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.2 19.5c.5-3.2 2.6-5 5.8-5s5.3 1.8 5.8 5M16 5.6a3 3 0 0 1 0 5.8M17 14.8c2 .4 3.4 1.9 3.8 4.2" />
    </>
  ),
};

export function Icon({
  name,
  size = 20,
  ...props
}: { name: IconName; size?: number } & Omit<SVGProps<SVGSVGElement>, 'name'>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

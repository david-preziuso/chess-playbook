import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      {children}
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
    </Icon>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="6" y="4.5" width="4" height="15" rx="1" />
      <rect x="14" y="4.5" width="4" height="15" rx="1" />
    </Icon>
  );
}

export function ReplayIcon(props: IconProps) {
  return (
    <Icon {...props} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12a8 8 0 1 0 2.34-5.66" />
      <path d="M4 4.5v4.5h4.5" />
    </Icon>
  );
}

export function PrevMoveIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4.5" y="5" width="2.5" height="14" rx="1" />
      <path d="M19 6.13v11.74a1 1 0 0 1-1.53.85L9.08 13.5a1.77 1.77 0 0 1 0-3l8.39-5.22a1 1 0 0 1 1.53.85Z" />
    </Icon>
  );
}

export function NextMoveIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="17" y="5" width="2.5" height="14" rx="1" />
      <path d="M5 6.13v11.74a1 1 0 0 0 1.53.85l8.39-5.22a1.77 1.77 0 0 0 0-3L6.53 5.28A1 1 0 0 0 5 6.13Z" />
    </Icon>
  );
}

export function CaptionsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        fillRule="evenodd"
        d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm6.6 4.4a3 3 0 1 0 0 5.2l-.9-1.6a1.2 1.2 0 1 1 0-2l.9-1.6Zm7 0a3 3 0 1 0 0 5.2l-.9-1.6a1.2 1.2 0 1 1 0-2l.9-1.6Z"
      />
    </Icon>
  );
}

export function SpeedIcon(props: IconProps) {
  return (
    <Icon {...props} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <path d="M4.5 17a8 8 0 1 1 15 0" />
      <path d="m12 13 4-4.5" />
      <circle cx="12" cy="13" r="1.2" fill="currentColor" />
    </Icon>
  );
}

export function EpisodesIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="4" width="13" height="3" rx="1" />
      <rect x="3" y="10.5" width="13" height="3" rx="1" />
      <rect x="3" y="17" width="13" height="3" rx="1" />
      <path d="M18.5 9.2v5.6a.6.6 0 0 0 .92.5l3.3-2.8a.6.6 0 0 0 0-1l-3.3-2.8a.6.6 0 0 0-.92.5Z" />
    </Icon>
  );
}

export function FlipIcon(props: IconProps) {
  return (
    <Icon {...props} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 4v14" />
      <path d="m3.5 7.5 3.5-3.5 3.5 3.5" />
      <path d="M17 20V6" />
      <path d="m20.5 16.5-3.5 3.5-3.5-3.5" />
    </Icon>
  );
}

export function FullscreenIcon(props: IconProps) {
  return (
    <Icon {...props} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9V4h5" />
      <path d="M20 9V4h-5" />
      <path d="M4 15v5h5" />
      <path d="M20 15v5h-5" />
    </Icon>
  );
}

export function ExitFullscreenIcon(props: IconProps) {
  return (
    <Icon {...props} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 4v5H4" />
      <path d="M15 4v5h5" />
      <path d="M9 20v-5H4" />
      <path d="M15 20v-5h5" />
    </Icon>
  );
}

export function KeyboardIcon(props: IconProps) {
  return (
    <Icon {...props} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4" />
      <circle cx="12" cy="17" r="0.6" fill="currentColor" />
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </Icon>
  );
}

export function SlowerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 6.13v11.74a1 1 0 0 1-1.53.85L2.08 13.5a1.77 1.77 0 0 1 0-3l8.39-5.22A1 1 0 0 1 12 6.13Z" />
      <path d="M22 6.13v11.74a1 1 0 0 1-1.53.85l-8.39-5.22a1.77 1.77 0 0 1 0-3l8.39-5.22a1 1 0 0 1 1.53.85Z" />
    </Icon>
  );
}

export function FasterIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 6.13v11.74a1 1 0 0 0 1.53.85l8.39-5.22a1.77 1.77 0 0 0 0-3L3.53 5.28A1 1 0 0 0 2 6.13Z" />
      <path d="M12 6.13v11.74a1 1 0 0 0 1.53.85l8.39-5.22a1.77 1.77 0 0 0 0-3l-8.39-5.22A1 1 0 0 0 12 6.13Z" />
    </Icon>
  );
}

export function CardsIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.3} {...props}>
      <rect x="2" y="2.5" width="5" height="5" rx="1" />
      <rect x="9" y="2.5" width="5" height="5" rx="1" />
      <rect x="2" y="9.5" width="5" height="5" rx="1" />
      <rect x="9" y="9.5" width="5" height="5" rx="1" />
    </Icon>
  );
}

export function SheetIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3.5 1.5h6l3 3v10h-9z" />
      <path d="M5.5 7.5h5M5.5 10h5M5.5 12.5h3" />
    </Icon>
  );
}

export function PrintIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" {...props}>
      <path d="M4.5 6V2.5h7V6M4.5 11.5h-2v-5h11v5h-2M4.5 9.5h7v4h-7z" />
    </Icon>
  );
}

import type { ComponentType, ReactNode, SVGProps } from 'react';
import { Icon } from '@iconify/react';
import { FaLinkedinIn } from 'react-icons/fa6';
import { SiDiscord, SiGmail, SiWhatsapp } from 'react-icons/si';
import type { ContactChannel } from '../data/profile';

type ReactIconComponent = ComponentType<SVGProps<SVGSVGElement> & { size?: number | string }>;

export function FolderHeaderIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 28 22" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M3 0h6.6c.8 0 1.5.35 2 .95L13.1 2.8c.28.34.7.54 1.15.54H25a3 3 0 0 1 3 3V19a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3Z" />
    </svg>
  );
}

function RemotionLogo() {
  return (
    <svg viewBox="0 0 256 256" width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id="remotion-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4290F5" />
          <stop offset="100%" stopColor="#0B84F3" />
        </linearGradient>
      </defs>
      <path
        d="M52 34c0-13.5 14.8-21.8 26.3-14.8l136 82.5c11.1 6.7 11.1 22.9 0 29.6l-136 82.5C66.8 220.8 52 212.5 52 199V34Z"
        fill="url(#remotion-grad)"
        opacity="0.28"
      />
      <path
        d="M78 62c0-10.8 11.8-17.4 21-11.8l108 65.5c8.9 5.4 8.9 18.2 0 23.6l-108 65.5c-9.2 5.6-21-1-21-11.8V62Z"
        fill="url(#remotion-grad)"
      />
    </svg>
  );
}

const TOOL_ICON_MAP: Record<string, { icon?: string; color?: string; custom?: () => ReactNode }> = {
  // Creative & Productivity Tools
  photoshop: { icon: 'logos:adobe-photoshop' },
  figma: { icon: 'logos:figma' },
  vscode: { icon: 'logos:visual-studio-code' },
  canva: { icon: 'devicon:canva' },
  capcut: { icon: 'hugeicons:capcut', color: '#111111' },
  github: { icon: 'logos:github-icon' },
  git: { icon: 'logos:git-icon' },
  postman: { icon: 'logos:postman-icon' },
  obs: { icon: 'simple-icons:obsstudio', color: '#302E31' },
  excel: { icon: 'vscode-icons:file-type-excel' },
  word: { icon: 'vscode-icons:file-type-word' },

  // Technologies & Development
  html: { icon: 'logos:html-5' },
  css: { icon: 'logos:css-3' },
  javascript: { icon: 'logos:javascript' },
  react: { icon: 'logos:react' },
  tailwind: { icon: 'logos:tailwindcss-icon' },
  laravel: { icon: 'logos:laravel' },
  php: { icon: 'logos:php' },
  nextjs: { icon: 'logos:nextjs-icon' },
  typescript: { icon: 'logos:typescript-icon' },
  remotion: { custom: RemotionLogo },
  railway: { icon: 'simple-icons:railway', color: '#18181B' },
  vercel: { icon: 'logos:vercel-icon' },
  netlify: { icon: 'logos:netlify-icon' },
  mysql: { icon: 'logos:mysql-icon' },
  supabase: { icon: 'logos:supabase-icon' },
};

const CONTACT_ICON_MAP: Record<ContactChannel['id'], { icon: ReactIconComponent; accent: string }> = {
  whatsapp: { icon: SiWhatsapp, accent: '#25D366' },
  gmail: { icon: SiGmail, accent: '#EA4335' },
  discord: { icon: SiDiscord, accent: '#5865F2' },
  linkedin: { icon: FaLinkedinIn, accent: '#0A66C2' },
};

export function ToolIcon({ id, className }: { id: string; className?: string }) {
  const meta = TOOL_ICON_MAP[id];
  if (!meta) return null;

  return (
    <span className={className} style={meta.color ? { color: meta.color } : undefined} aria-hidden="true">
      {meta.custom ? meta.custom() : meta.icon ? <Icon icon={meta.icon} width="100%" height="100%" /> : null}
    </span>
  );
}

export function ContactIcon({
  id,
  className,
}: {
  id: ContactChannel['id'];
  className?: string;
}) {
  const meta = CONTACT_ICON_MAP[id];
  const ContactSvg = meta.icon;
  return (
    <span className={className} style={{ color: meta.accent }} aria-hidden="true">
      <ContactSvg />
    </span>
  );
}
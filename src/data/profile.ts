export interface NavItem { id: string; label: string }
export interface Social { id: 'github' | 'instagram'; label: string; href: string }
export interface Project { title: string; description: string; tags: string[]; href?: string }
export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year: string;
  image: string;
  number?: string;
  lines?: readonly [string, string, string];
  category?: string;
  tone?: 'pink' | 'dark' | 'light' | 'metrics' | 'watermark' | 'mint';
  accentWord?: string;
  href?: string;
}

export interface ToolItem {
  id: string;
  name: string;
  category: 'creative' | 'dev';
}

export interface ContactChannel {
  id: 'whatsapp' | 'gmail' | 'discord' | 'linkedin';
  name: string;
  handle: string;
  href: string;
}

export const profile = {
  name: 'Putri Salsabila',
  firstName: 'Putri',
  lastName: 'Salsabila',
  age: 18,
  searchText: 'hey who’s putri salsabila?',
  greeting: ['hi!', 'it’s me salsa :D'],
  nicknames: ['putri', 'salsa', 'acha'],
  bio:
    'Software and Game Development student at SMKN 1 Ciomas with a strong interest in web development and digital solutions. Experienced in building web applications using Laravel, React, JavaScript, and MySQL. Passionate about learning new technologies, solving problems, and creating impactful projects while continuously growing as a Full-Stack Developer.',
  platformLabel: 'platform salsa',
} as const;

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export const socials = [
  {
    id: 'github',
    label: 'GitHub (@dearalsa)',
    href: 'https://github.com/dearalsa',
  },
  {
    id: 'instagram',
    label: 'Instagram (@heyalsa_)',
    href: 'https://www.instagram.com/heyalsa_',
  },
] as const;

export const toolsRow1: readonly ToolItem[] = [
  { id: 'photoshop', name: 'Adobe Photoshop 2026', category: 'creative' },
  { id: 'figma', name: 'Figma', category: 'creative' },
  { id: 'vscode', name: 'Visual Studio Code', category: 'creative' },
  { id: 'canva', name: 'Canva', category: 'creative' },
  { id: 'capcut', name: 'CapCut', category: 'creative' },
  { id: 'github', name: 'GitHub', category: 'creative' },
  { id: 'git', name: 'Git', category: 'creative' },
  { id: 'postman', name: 'Postman', category: 'creative' },
  { id: 'obs', name: 'OBS Studio', category: 'creative' },
  { id: 'excel', name: 'Microsoft Excel', category: 'creative' },
  { id: 'word', name: 'Microsoft Word', category: 'creative' },
];

export const toolsRow2: readonly ToolItem[] = [
  { id: 'html', name: 'HTML', category: 'dev' },
  { id: 'css', name: 'CSS', category: 'dev' },
  { id: 'javascript', name: 'JavaScript', category: 'dev' },
  { id: 'react', name: 'React', category: 'dev' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'dev' },
  { id: 'laravel', name: 'Laravel', category: 'dev' },
  { id: 'php', name: 'PHP', category: 'dev' },
  { id: 'nextjs', name: 'Next.js', category: 'dev' },
  { id: 'typescript', name: 'TypeScript', category: 'dev' },
  { id: 'remotion', name: 'Remotion', category: 'dev' },
  { id: 'railway', name: 'Railway', category: 'dev' },
  { id: 'vercel', name: 'Vercel', category: 'dev' },
  { id: 'netlify', name: 'Netlify', category: 'dev' },
  { id: 'mysql', name: 'MySQL', category: 'dev' },
  { id: 'supabase', name: 'Supabase', category: 'dev' },
];

export const contactChannels: readonly ContactChannel[] = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: 'Chat directly on WhatsApp',
    href: 'https://api.whatsapp.com/send?text=Hi%20Putri%20Salsabila!%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20work%20together.',
  },
  {
    id: 'gmail',
    name: 'Gmail',
    handle: 'putrisalsabila@gmail.com',
    href: 'mailto:putrisalsabila@gmail.com?subject=Project%20Collaboration%20with%20Putri%20Salsabila',
  },
  {
    id: 'discord',
    name: 'Discord',
    handle: '@dearalsa',
    href: 'https://discord.com/users/dearalsa',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Putri Salsabila',
    href: 'https://www.linkedin.com/in/putrisalsabila',
  },
];

export const projects: Project[] = [];

export const certificates: Certificate[] = [
  { id: 'cert-1', title: 'Sertifikat 1', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-1.jpg' },
  { id: 'cert-2', title: 'Sertifikat 2', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-2.png' },
  { id: 'cert-3', title: 'Sertifikat 3', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-3.png' },
  { id: 'cert-4', title: 'Sertifikat 4', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-4.png' },
  { id: 'cert-5', title: 'Sertifikat 5', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-5.png' },
  { id: 'cert-6', title: 'Sertifikat 6', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-6.png' },
  { id: 'cert-7', title: 'Sertifikat 7', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-7.png' },
  { id: 'cert-8', title: 'Sertifikat 8', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-8.png' },
  { id: 'cert-9', title: 'Sertifikat 9', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-9.png' },
  { id: 'cert-10', title: 'Sertifikat 10', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-10.png' },
  { id: 'cert-11', title: 'Sertifikat 11', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-11.png' },
  { id: 'cert-12', title: 'Sertifikat 12', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-12.png' },
  { id: 'cert-13', title: 'Sertifikat 13', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-13.png' },
  { id: 'cert-14', title: 'Sertifikat 14', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-14.png' },
  { id: 'cert-15', title: 'Sertifikat 15', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-15.png' },
  { id: 'cert-16', title: 'Sertifikat 16', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-16.png' },
  { id: 'cert-17', title: 'Sertifikat 17', issuer: 'Putri Salsabila', year: '', image: '/certificates/Sertifikat-17.png' },
];
'use client';

import { Separator } from '@/components/ui/separator';
import { Twitter, Linkedin, Github } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  tagline: 'Designed in San Francisco',
  copyright: '© 2024 Paper. All rights reserved.',
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/features' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Integrations', href: '/integrations' },
        { label: 'Changelog', href: '/changelog' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Careers', href: '/careers' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', href: '/docs' },
        { label: 'Help Center', href: '/help' },
        { label: 'API Reference', href: '/api' },
        { label: 'Status', href: '/status' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
        { label: 'Security', href: '/security' },
        { label: 'Cookies', href: '/cookies' },
      ],
    },
  ],
  socialLinks: [
    { platform: 'twitter', href: 'https://twitter.com/paper' },
    { platform: 'linkedin', href: 'https://linkedin.com/company/paper' },
    { platform: 'github', href: 'https://github.com/paper' },
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

const socialIcons: Record<string, React.ElementType> = {
  twitter: Twitter,
  linkedin: Linkedin,
  github: Github,
};

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  return (
    <footer id="footer" className="bg-foreground text-background relative overflow-hidden">
      {/* Subtle grid texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                           linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main footer content */}
        <div className="py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-5">
            {/* Brand column */}
            <div className="col-span-2 sm:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
              <div className="text-xl font-semibold tracking-tight mb-4">Paper</div>
              <p className="text-background/60 text-sm" data-editable="tagline">
                {config.tagline}
              </p>
            </div>

            {/* Link columns */}
            {config.columns.map((column, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-4">
                <h3
                  className="text-xs font-medium uppercase tracking-[0.05em] text-background/40"
                  data-editable={`columns[${colIdx}].title`}
                >
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <button
                        onClick={() => navigate(link.href)}
                        className="text-sm text-background/60 hover:text-background transition-colors duration-200"
                        data-editable-href={`columns[${colIdx}].links[${linkIdx}].href`}
                        data-href={link.href}
                      >
                        <span data-editable={`columns[${colIdx}].links[${linkIdx}].label`}>
                          {link.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-background/10" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/40" data-editable="copyright">
            {config.copyright}
          </p>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {config.socialLinks.map((social, idx) => {
              const IconComponent = socialIcons[social.platform] || Twitter;
              return (
                <button
                  key={idx}
                  onClick={() => navigate(social.href)}
                  className="text-background/40 hover:text-background transition-colors duration-200"
                  aria-label={`Follow us on ${social.platform}`}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                >
                  <IconComponent className="w-4 h-4" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}

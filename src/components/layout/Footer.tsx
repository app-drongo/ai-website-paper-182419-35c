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

const SocialIcon = ({ platform }: { platform: string }) => {
  const iconClass = 'h-4 w-4';
  switch (platform) {
    case 'twitter':
      return <Twitter className={iconClass} />;
    case 'linkedin':
      return <Linkedin className={iconClass} />;
    case 'github':
      return <Github className={iconClass} />;
    default:
      return null;
  }
};

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  return (
    <footer id="footer" className="bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-5">
            {/* Brand Column */}
            <div className="col-span-2 sm:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
              <div className="flex flex-col gap-4">
                <span className="text-xl font-semibold tracking-tight" data-editable="brandName">
                  Paper
                </span>
                <span className="text-sm text-background/60" data-editable="tagline">
                  {config.tagline}
                </span>
              </div>
            </div>

            {/* Navigation Columns */}
            {config.columns.map((column, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-4">
                <span
                  className="text-xs font-medium uppercase tracking-widest text-background/40"
                  data-editable={`columns[${colIdx}].title`}
                >
                  {column.title}
                </span>
                <nav className="flex flex-col gap-3">
                  {column.links.map((link, linkIdx) => (
                    <button
                      key={linkIdx}
                      onClick={() => navigate(link.href)}
                      className="text-sm text-background/60 hover:text-background transition-colors duration-200 text-left"
                      data-editable-href={`columns[${colIdx}].links[${linkIdx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`columns[${colIdx}].links[${linkIdx}].label`}>
                        {link.label}
                      </span>
                    </button>
                  ))}
                </nav>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-background/10" />

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-background/40" data-editable="copyright">
            {config.copyright}
          </span>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {config.socialLinks.map((social, idx) => (
              <button
                key={idx}
                onClick={() => navigate(social.href)}
                className="p-2 text-background/40 hover:text-background transition-colors duration-200"
                aria-label={`Follow us on ${social.platform}`}
                data-editable-href={`socialLinks[${idx}].href`}
                data-href={social.href}
              >
                <SocialIcon platform={social.platform} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

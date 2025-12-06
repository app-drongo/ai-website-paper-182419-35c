'use client';

import { Button } from '@/components/ui/button';
import { X, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_ANNOUNCEMENT_BAR = {
  message: 'Paper 2.0 is live — Introducing Smart Queues and the Universal API',
  ctaText: 'Learn more',
  ctaHref: '/changelog',
  dismissible: true,
  ariaLabel: 'Announcement',
} as const;

type AnnouncementBarProps = Partial<typeof DEFAULT_ANNOUNCEMENT_BAR>;

export default function Announcementbar(props: AnnouncementBarProps) {
  const config = { ...DEFAULT_ANNOUNCEMENT_BAR, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(true);

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const handleDismiss = () => {
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <section
      id="announcement-bar"
      role="banner"
      aria-label={config.ariaLabel}
      className="relative bg-foreground text-background"
    >
      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 py-2.5 sm:py-3">
          {/* Pulsing indicator dot */}
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-background opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-background" />
          </span>

          {/* Message */}
          <p className="text-xs sm:text-sm font-medium tracking-tight text-center">
            <span data-editable="message">{config.message}</span>
          </p>

          {/* CTA Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCtaClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="hidden sm:inline-flex items-center gap-1.5 h-7 px-3 text-xs font-medium 
                       bg-background/10 text-background hover:bg-background/20 
                       border border-background/20 rounded-md
                       transition-all duration-200 ease-out
                       hover:gap-2.5"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="h-3 w-3 transition-transform duration-200" />
          </Button>

          {/* Mobile CTA - Icon only */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCtaClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="sm:hidden inline-flex items-center justify-center h-7 w-7
                       bg-background/10 text-background hover:bg-background/20 
                       border border-background/20 rounded-md
                       transition-all duration-200 ease-out"
            aria-label={config.ctaText}
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>

          {/* Dismiss button */}
          {config.dismissible && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDismiss}
              className="absolute right-2 sm:right-4 h-7 w-7 p-0
                         text-background/60 hover:text-background hover:bg-background/10
                         transition-colors duration-200"
              aria-label="Dismiss announcement"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>

      {/* Bottom border accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-border opacity-10" />
    </section>
  );
}

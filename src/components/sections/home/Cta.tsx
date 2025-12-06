'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CTA = {
  label: 'Ready to ship',
  headline: 'Reclaim your time.',
  subheadline: 'Automated publishing for the modern web.',
  primaryCtaText: 'Start for free',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Talk to sales',
  secondaryCtaHref: '/contact',
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="cta"
      className="relative bg-foreground text-background py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle grid texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Micro label */}
          <div className="mb-6">
            <span
              className="inline-block text-[11px] font-medium uppercase tracking-[0.05em] text-background/60 border border-background/10 rounded-full px-4 py-1.5"
              data-editable="label"
            >
              {config.label}
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.02em] mb-6">
            <span data-editable="headline">{config.headline}</span>
          </h2>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-background/60 leading-relaxed mb-10 max-w-xl mx-auto">
            <span data-editable="subheadline">{config.subheadline}</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={handlePrimaryClick}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
              className="bg-background text-foreground hover:bg-background/90 h-12 px-8 text-sm font-medium rounded-md transition-all duration-200 group"
            >
              <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>

            <Button
              variant="outline"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="bg-transparent text-background border-background/20 hover:bg-background/5 hover:border-background/40 h-12 px-8 text-sm font-medium rounded-md transition-all duration-200"
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-background/10 to-transparent" />
    </section>
  );
}

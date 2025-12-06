'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useEffect, useState } from 'react';

const DEFAULT_HERO = {
  headline: 'The social infrastructure for modern teams.',
  subheadline:
    'Schedule, synchronize, and analyze across 12 platforms. Experience the calmness of Paper.',
  primaryCtaText: 'Start for free',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Talk to sales',
  secondaryCtaHref: '/contact',
  platformLabels: ['Twitter', 'LinkedIn', 'Instagram'] as readonly string[],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-background text-foreground overflow-hidden"
    >
      {/* Subtle dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center min-h-screen py-20 lg:py-32">
          {/* Main content */}
          <div
            className={`max-w-3xl mx-auto text-center transition-all duration-700 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground leading-[1.1]">
              <span data-editable="headline">{config.headline}</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              <span data-editable="subheadline">{config.subheadline}</span>
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 rounded-md px-6 h-12 text-base font-medium transition-all duration-200"
                onClick={() => navigate(config.primaryCtaHref)}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
              >
                <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-border bg-transparent hover:bg-accent text-foreground rounded-md px-6 h-12 text-base font-medium transition-all duration-200"
                onClick={() => navigate(config.secondaryCtaHref)}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Floating UI Visualization */}
          <div
            className={`mt-16 lg:mt-24 w-full max-w-4xl transition-all duration-1000 delay-300 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative">
              {/* Main card */}
              <div className="bg-card border border-border rounded-xl p-6 sm:p-8 shadow-sm">
                {/* Composer header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-3 w-3 rounded-full bg-destructive/60" />
                  <div className="h-3 w-3 rounded-full bg-chart-4/60" />
                  <div className="h-3 w-3 rounded-full bg-chart-2/60" />
                  <span className="ml-4 text-sm text-muted-foreground font-medium">New Post</span>
                </div>

                {/* Text input area */}
                <div className="bg-muted/50 border border-border rounded-lg p-4 mb-6">
                  <p className="text-foreground text-base sm:text-lg">
                    Launching V2 today. The future of social scheduling is here.
                  </p>
                  <div className="mt-3 h-px bg-border animate-pulse w-16" />
                </div>

                {/* Platform selection */}
                <div className="flex flex-wrap items-center gap-3">
                  {config.platformLabels.map((platform, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 px-3 py-1.5 bg-accent/50 border border-border rounded-md text-sm text-foreground transition-colors hover:bg-accent"
                    >
                      <div className="h-2 w-2 rounded-full bg-chart-2" />
                      <span data-editable={`platformLabels[${idx}]`}>{platform}</span>
                    </div>
                  ))}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Play className="h-3 w-3 mr-1" />
                    Schedule
                  </Button>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 h-24 w-24 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 h-32 w-32 bg-muted/40 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

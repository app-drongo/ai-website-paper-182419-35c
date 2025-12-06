'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_INTEGRATIONS = {
  label: 'Integrations',
  title: 'The Universal API for Content.',
  description:
    "Connect your brand to the entire internet. From short-form video on TikTok to professional threads on LinkedIn. Paper handles the API handshakes so you don't have to.",
  ctaText: 'View all integrations',
  ctaHref: '/integrations',
  platforms: [
    { name: 'X', icon: '𝕏' },
    { name: 'LinkedIn', icon: 'in' },
    { name: 'Meta', icon: 'f' },
    { name: 'TikTok', icon: '♪' },
    { name: 'Pinterest', icon: 'P' },
    { name: 'YouTube', icon: '▶' },
    { name: 'Threads', icon: '@' },
    { name: 'Instagram', icon: '◎' },
    { name: 'Bluesky', icon: '☁' },
    { name: 'Mastodon', icon: 'M' },
    { name: 'Slack', icon: '#' },
    { name: 'Discord', icon: '◆' },
  ],
} as const;

type IntegrationsProps = Partial<typeof DEFAULT_INTEGRATIONS>;

export default function Integrations(props: IntegrationsProps) {
  const config = { ...DEFAULT_INTEGRATIONS, ...props };
  const navigate = useSmartNavigation();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * config.platforms.length);
      setActiveIndex(randomIndex);
      setTimeout(() => setActiveIndex(null), 600);
    }, 1500);

    return () => clearInterval(interval);
  }, [config.platforms.length]);

  return (
    <section
      id="integrations"
      className="relative bg-background py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Left: Copy */}
          <div className="max-w-xl">
            <span
              className="inline-block text-xs font-medium uppercase tracking-[0.05em] text-muted-foreground mb-4"
              data-editable="label"
            >
              {config.label}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground mb-6">
              <span data-editable="title">{config.title}</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              <span data-editable="description">{config.description}</span>
            </p>
            <Button
              variant="outline"
              className="rounded-md border-border hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
              onClick={() => navigate(config.ctaHref)}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Right: Integration Mesh */}
          <div ref={containerRef} className="relative aspect-square max-w-md mx-auto lg:max-w-none">
            {/* Center Paper logo */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-foreground flex items-center justify-center shadow-lg">
                <span className="text-2xl sm:text-3xl font-semibold text-background">P</span>
                {/* Pulse ring */}
                <div className="absolute inset-0 rounded-xl bg-foreground/20 animate-ping" />
              </div>
            </div>

            {/* Platform nodes in a circle */}
            {config.platforms.map((platform, idx) => {
              const angle = (idx / config.platforms.length) * 2 * Math.PI - Math.PI / 2;
              const radius = 42;
              const x = 50 + radius * Math.cos(angle);
              const y = 50 + radius * Math.sin(angle);
              const isActive = activeIndex === idx;

              return (
                <div
                  key={platform.name}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                  }}
                >
                  {/* Connection line */}
                  <svg
                    className="absolute pointer-events-none"
                    style={{
                      width: '200px',
                      height: '200px',
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <line
                      x1="100"
                      y1="100"
                      x2={100 + (50 - x) * 2}
                      y2={100 + (50 - y) * 2}
                      className={`stroke-border transition-all duration-300 ${isActive ? 'stroke-foreground/40' : ''}`}
                      strokeWidth="1"
                      strokeDasharray={isActive ? '0' : '4 4'}
                    />
                  </svg>

                  {/* Platform node */}
                  <div
                    className={`
                      relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl border bg-card 
                      flex items-center justify-center transition-all duration-300
                      ${
                        isActive
                          ? 'border-foreground/30 shadow-lg scale-110'
                          : 'border-border hover:border-foreground/20 hover:scale-105'
                      }
                    `}
                  >
                    <span
                      className={`
                        text-lg sm:text-xl font-medium transition-colors duration-300
                        ${isActive ? 'text-foreground' : 'text-muted-foreground'}
                      `}
                      data-editable={`platforms[${idx}].icon`}
                    >
                      {platform.icon}
                    </span>

                    {/* Glow effect when active */}
                    {isActive && (
                      <div className="absolute inset-0 rounded-xl bg-foreground/5 animate-pulse" />
                    )}
                  </div>

                  {/* Platform name tooltip */}
                  <span
                    className={`
                      absolute left-1/2 -translate-x-1/2 mt-2 text-xs font-medium 
                      whitespace-nowrap transition-opacity duration-200
                      ${isActive ? 'text-foreground opacity-100' : 'text-muted-foreground opacity-0'}
                    `}
                    data-editable={`platforms[${idx}].name`}
                  >
                    {platform.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

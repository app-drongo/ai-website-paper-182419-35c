'use client';

import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Users, Zap } from 'lucide-react';

const DEFAULT_STATS = {
  label: 'By the numbers',
  headline: 'Infrastructure at scale',
  description: 'Paper powers content distribution for teams who demand reliability and precision.',
  stats: [
    {
      value: '12+',
      label: 'Platforms',
      description: 'Connected channels',
      icon: 'zap',
    },
    {
      value: '99.9%',
      label: 'Uptime',
      description: 'Guaranteed reliability',
      icon: 'trending',
    },
    {
      value: '50K+',
      label: 'Teams',
      description: 'Trust Paper daily',
      icon: 'users',
    },
  ],
} as const;

type StatsProps = Partial<typeof DEFAULT_STATS>;

const iconMap = {
  zap: Zap,
  trending: TrendingUp,
  users: Users,
} as const;

export default function Stats(props: StatsProps) {
  const config = { ...DEFAULT_STATS, ...props };

  return (
    <section id="stats" className="bg-background text-foreground py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span
            className="inline-block text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4"
            data-editable="label"
          >
            {config.label}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground mb-4">
            <span data-editable="headline">{config.headline}</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {config.stats.map((stat, idx) => {
            const IconComponent = iconMap[stat.icon as keyof typeof iconMap] || Zap;

            return (
              <Card
                key={idx}
                className="bg-card border border-border/50 hover:border-border transition-colors duration-300 group"
              >
                <CardContent className="p-8 sm:p-10 text-center">
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-muted mb-6 group-hover:bg-accent transition-colors duration-300">
                    <IconComponent
                      className="w-5 h-5 text-muted-foreground group-hover:text-accent-foreground transition-colors duration-300"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Value */}
                  <div className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-2">
                    <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                  </div>

                  {/* Label */}
                  <div className="text-sm font-medium text-foreground mb-1">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </div>

                  {/* Description */}
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">
                    <span data-editable={`stats[${idx}].description`}>{stat.description}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Layers, Users, Clock } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  label: 'Capabilities',
  title: 'Engineered for output',
  description:
    'Infrastructure-grade tools for teams who ship content at scale. No noise, just precision.',
  features: [
    {
      icon: 'layers',
      title: 'Omnichannel Composer',
      description:
        'Adaptive composition that formats your media and text to fit the native constraints of every platform automatically.',
    },
    {
      icon: 'users',
      title: 'Approval Workflows',
      description:
        'Frictionless collaboration with built-in review cycles. Comments, approvals, and scheduling in one unified thread.',
    },
    {
      icon: 'clock',
      title: 'Algorithmic Timing',
      description:
        'Smart queues that analyze audience activity patterns. We post when the world is watching.',
    },
  ],
  ctaText: 'Explore all features',
  ctaHref: '/features',
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  layers: Layers,
  users: Users,
  clock: Clock,
} as const;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  return (
    <section id="features" className="bg-muted/30 text-foreground py-24 sm:py-32 lg:py-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span
            className="inline-block text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4"
            data-editable="label"
          >
            {config.label}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap] || Layers;

            return (
              <Card
                key={idx}
                className="group bg-card border border-border/50 hover:border-border transition-all duration-300 rounded-xl overflow-hidden"
              >
                <CardContent className="p-6 sm:p-8">
                  {/* Icon Container */}
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/5 transition-colors duration-300">
                    <IconComponent className="w-5 h-5 text-foreground/70" strokeWidth={1.5} />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-medium text-foreground mb-3 tracking-tight">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 sm:mt-16">
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate(config.ctaHref)}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="border-border/50 hover:border-border hover:bg-secondary/50 text-foreground font-medium px-8 transition-all duration-300"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}

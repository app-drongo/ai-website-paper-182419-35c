'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  label: 'Pricing',
  title: 'Transparent infrastructure pricing',
  subtitle: 'No hidden fees. No surprises. Scale with confidence.',
  billingToggleMonthly: 'Monthly',
  billingToggleYearly: 'Yearly',
  yearlyDiscount: 'Save 20%',
  plans: [
    {
      name: 'Starter',
      description: 'For individuals',
      priceMonthly: '$0',
      priceYearly: '$0',
      period: '/month',
      ctaText: 'Start for free',
      ctaHref: '/signup',
      highlighted: false,
      features: ['3 social accounts', '30 scheduled posts', 'Basic analytics'],
    },
    {
      name: 'Growth',
      description: 'For growing teams',
      priceMonthly: '$29',
      priceYearly: '$23',
      period: '/month',
      ctaText: 'Start free trial',
      ctaHref: '/signup?plan=growth',
      highlighted: true,
      features: ['15 social accounts', 'Unlimited posts', 'Advanced analytics'],
    },
    {
      name: 'Agency',
      description: 'For organizations',
      priceMonthly: '$99',
      priceYearly: '$79',
      period: '/month',
      ctaText: 'Talk to sales',
      ctaHref: '/contact',
      highlighted: false,
      features: ['Unlimited accounts', 'White-label reports', 'Dedicated support'],
    },
  ],
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="bg-background text-foreground py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-16">
          <span
            className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4 block"
            data-editable="label"
          >
            {config.label}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                !isYearly
                  ? 'bg-foreground text-background'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              data-editable="billingToggleMonthly"
            >
              {config.billingToggleMonthly}
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-2 ${
                isYearly
                  ? 'bg-foreground text-background'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span data-editable="billingToggleYearly">{config.billingToggleYearly}</span>
              <span
                className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded"
                data-editable="yearlyDiscount"
              >
                {config.yearlyDiscount}
              </span>
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {config.plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative border transition-all duration-300 ${
                plan.highlighted
                  ? 'border-foreground/20 shadow-[0_0_60px_-15px_rgba(0,0,0,0.1)]'
                  : 'border-border hover:border-border/80'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -inset-px bg-gradient-to-b from-foreground/5 to-transparent rounded-xl pointer-events-none" />
              )}
              <CardHeader className="pb-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">
                    <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                  </p>
                </div>
                <div className="pt-4">
                  <span
                    className="text-4xl font-medium tracking-tight"
                    data-editable={`plans[${idx}].${isYearly ? 'priceYearly' : 'priceMonthly'}`}
                  >
                    {isYearly ? plan.priceYearly : plan.priceMonthly}
                  </span>
                  <span
                    className="text-muted-foreground ml-1"
                    data-editable={`plans[${idx}].period`}
                  >
                    {plan.period}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <Button
                  onClick={() => navigate(plan.ctaHref)}
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                  className={`w-full ${
                    plan.highlighted
                      ? 'bg-foreground text-background hover:bg-foreground/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                  variant={plan.highlighted ? 'default' : 'secondary'}
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                </Button>
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3 text-sm">
                      <Check className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                      <span data-editable={`plans[${idx}].features[${featureIdx}]`}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

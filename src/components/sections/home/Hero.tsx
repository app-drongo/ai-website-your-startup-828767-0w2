'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Shield, Zap, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState, useEffect } from 'react';

const DEFAULT_HERO = {
  headline: 'Build the Future with Your Startup',
  subheadline:
    'Cutting-edge technology solutions designed for forward-thinking teams and early adopters who demand excellence.',
  description:
    'Join thousands of innovators who trust our platform to accelerate their digital transformation and unlock new possibilities.',
  ctaText: 'Get Started',
  ctaHref: '/signup',
  secondaryCtaText: 'Learn More',
  secondaryCtaHref: '/about',
  trustIndicators: [
    'Trusted by 10,000+ developers',
    '99.9% uptime guarantee',
    'Enterprise-grade security',
  ],
  features: [
    { icon: 'Users', text: '10,000+ developers' },
    { icon: 'Zap', text: '99.9% uptime' },
    { icon: 'Shield', text: 'Enterprise security' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="h-5 w-5" />;
      case 'Zap':
        return <Zap className="h-5 w-5" />;
      case 'Shield':
        return <Shield className="h-5 w-5" />;
      default:
        return <Zap className="h-5 w-5" />;
    }
  };

  return (
    <section id="hero" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span data-editable="headline">{config.headline}</span>
            </h1>

            <p className="text-xl sm:text-2xl text-muted-foreground mb-6 max-w-3xl mx-auto">
              <span data-editable="subheadline">{config.subheadline}</span>
            </p>

            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="px-8 py-3 text-lg"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Trust Indicators */}
          <div
            className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {config.features.map((feature, idx) => (
                <Card key={idx} className="bg-card text-card-foreground border-border">
                  <CardContent className="p-6 text-center">
                    <div className="flex justify-center mb-3 text-primary">
                      {getIcon(feature.icon)}
                    </div>
                    <p className="text-sm font-medium">
                      <span data-editable={`features[${idx}].text`}>{feature.text}</span>
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Trust Badges */}
          <div
            className={`mt-12 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="flex flex-wrap justify-center gap-4">
              {config.trustIndicators.map((indicator, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="bg-secondary text-secondary-foreground px-4 py-2 text-sm"
                >
                  <span data-editable={`trustIndicators[${idx}]`}>{indicator}</span>
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

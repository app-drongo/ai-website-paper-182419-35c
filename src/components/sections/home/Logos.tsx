'use client';

const DEFAULT_LOGOS = {
  label: 'Trusted by forward-thinking teams',
  logos: [
    { name: 'Linear', svg: 'M3 3l18 18M3 21L21 3' },
    { name: 'Vercel', svg: 'M12 2L2 19.5h20L12 2z' },
    {
      name: 'Stripe',
      svg: 'M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z',
    },
    { name: 'Notion', svg: 'M4 4h10l6 6v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z' },
    {
      name: 'Figma',
      svg: 'M12 2H8.5A3.5 3.5 0 005 5.5v0A3.5 3.5 0 008.5 9H12V2zM12 9H8.5A3.5 3.5 0 005 12.5v0A3.5 3.5 0 008.5 16H12V9zM12 16H8.5a3.5 3.5 0 100 7H12v-7zM12 2h3.5A3.5 3.5 0 0119 5.5v0A3.5 3.5 0 0115.5 9H12V2zM19 12.5a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0z',
    },
    {
      name: 'Slack',
      svg: 'M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5zM20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5zM3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z',
    },
  ],
} as const;

type LogosProps = Partial<typeof DEFAULT_LOGOS>;

export default function Logos(props: LogosProps) {
  const config = { ...DEFAULT_LOGOS, ...props };

  return (
    <section
      id="logos"
      className="bg-background py-16 sm:py-20 border-y border-border overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-widest text-muted-foreground mb-12">
          <span data-editable="label">{config.label}</span>
        </p>
      </div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Scrolling track */}
        <div className="flex animate-marquee">
          {/* First set */}
          <div className="flex shrink-0 items-center gap-16 sm:gap-24 px-8">
            {config.logos.map((logo, idx) => (
              <div
                key={`first-${idx}`}
                className="group flex items-center justify-center w-28 sm:w-32"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 sm:h-7 w-auto fill-none stroke-foreground/40 group-hover:stroke-foreground transition-all duration-300"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-label={logo.name}
                >
                  <path d={logo.svg} data-editable={`logos[${idx}].svg`} />
                </svg>
                <span className="sr-only" data-editable={`logos[${idx}].name`}>
                  {logo.name}
                </span>
              </div>
            ))}
          </div>

          {/* Duplicate set for seamless loop */}
          <div className="flex shrink-0 items-center gap-16 sm:gap-24 px-8">
            {config.logos.map((logo, idx) => (
              <div
                key={`second-${idx}`}
                className="group flex items-center justify-center w-28 sm:w-32"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 sm:h-7 w-auto fill-none stroke-foreground/40 group-hover:stroke-foreground transition-all duration-300"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-label={logo.name}
                >
                  <path d={logo.svg} />
                </svg>
                <span className="sr-only">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Inline keyframes for marquee animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}

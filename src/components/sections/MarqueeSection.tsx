import React from 'react';

interface MarqueeSectionProps {
    items?: string[];
    separator?: string;
    backgroundColor?: string;
    textColor?: string;
    speed?: number; // seconds for one complete scroll
    fontSize?: string;
    fontWeight?: string | number;
    letterSpacing?: string;
    textTransform?: 'uppercase' | 'lowercase' | 'capitalize' | 'none';
}

export const MarqueeSection: React.FC<MarqueeSectionProps> = ({
    items = [
        'INNOVATION',
        'CREATIVITY',
        'EXCELLENCE',
        'DESIGN',
        'DEVELOPMENT',
        'STRATEGY',
        'GROWTH',
        'SUCCESS'
    ],
    separator = '•',
    backgroundColor = '#000000',
    textColor = '#ffffff',
    speed = 20,
    fontSize = 'clamp(1.5rem, 3vw, 2.5rem)',
    fontWeight = 700,
    letterSpacing = '0.1em',
    textTransform = 'uppercase'
}) => {
    // Create content string with separators
    const createMarqueeContent = () => {
        return items.map(item => `${item} ${separator}`).join(' ');
    };

    const marqueeContent = createMarqueeContent();

    return (
        <section
            className="marquee-section"
            style={{
                width: '100%',
                backgroundColor,
                color: textColor,
                overflow: 'hidden',
                position: 'relative',
                padding: '40px 0',
                minHeight: '120px',
                display: 'flex',
                alignItems: 'center'
            }}
        >
            <div
                className="marquee-container"
                style={{
                    display: 'flex',
                    width: '100%',
                    whiteSpace: 'nowrap',
                    position: 'relative'
                }}
            >
                {/* First marquee track */}
                <div
                    className="marquee-track"
                    style={{
                        display: 'inline-block',
                        paddingRight: '50px',
                        animation: `scroll ${speed}s linear infinite`,
                        fontSize,
                        fontWeight,
                        letterSpacing,
                        textTransform
                    }}
                >
                    {marqueeContent}
                </div>

                {/* Second marquee track (duplicate for seamless loop) */}
                <div
                    className="marquee-track"
                    style={{
                        display: 'inline-block',
                        paddingRight: '50px',
                        animation: `scroll ${speed}s linear infinite`,
                        fontSize,
                        fontWeight,
                        letterSpacing,
                        textTransform
                    }}
                >
                    {marqueeContent}
                </div>

                {/* Third marquee track (extra for safety) */}
                <div
                    className="marquee-track"
                    style={{
                        display: 'inline-block',
                        paddingRight: '50px',
                        animation: `scroll ${speed}s linear infinite`,
                        fontSize,
                        fontWeight,
                        letterSpacing,
                        textTransform
                    }}
                >
                    {marqueeContent}
                </div>
            </div>

            {/* CSS Animation */}
            <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        .marquee-section {
          user-select: none;
        }

        .marquee-container {
          will-change: transform;
        }

        .marquee-track {
          will-change: transform;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .marquee-section {
            padding: 30px 0 !important;
            min-height: 100px !important;
          }
        }

        @media (max-width: 480px) {
          .marquee-section {
            padding: 20px 0 !important;
            min-height: 80px !important;
          }
        }

        /* Ensure smooth animation on all devices */
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation-duration: ${speed * 2}s !important;
          }
        }
      `}</style>
        </section>
    );
};

export default MarqueeSection;

import React from 'react';

interface ProfessionalSectionProps {
    heading?: string;
    subheading?: string;
    content?: string;
    buttonText?: string;
    buttonLink?: string;
    backgroundColor?: string;
    textColor?: string;
}

export const ProfessionalSection: React.FC<ProfessionalSectionProps> = ({
    heading = "Transform Your Vision Into Reality",
    subheading = "Professional Solutions for Modern Challenges",
    content = "We deliver exceptional results through innovative approaches and dedicated expertise. Our team combines years of experience with cutting-edge technology to provide solutions that exceed expectations. Whether you're looking to scale your business, enhance your digital presence, or streamline operations, we're here to help you achieve your goals with precision and professionalism.",
    buttonText = "Get Started",
    buttonLink = "#contact",
    backgroundColor = "#ffffff",
    textColor = "#1a202c"
}) => {
    return (
        <section
            className="professional-section"
            style={{
                backgroundColor,
                color: textColor,
                width: '100%',
                padding: '80px 20px',
                minHeight: '500px'
            }}
        >
            {/* Centered Content Container */}
            <div
                className="content-container"
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '0 40px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: '32px'
                }}
            >
                {/* Main Heading */}
                <h2
                    className="section-heading"
                    style={{
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        fontWeight: '700',
                        lineHeight: '1.2',
                        margin: '0',
                        letterSpacing: '-0.02em',
                        maxWidth: '900px'
                    }}
                >
                    {heading}
                </h2>

                {/* Subheading */}
                <h4
                    className="section-subheading"
                    style={{
                        fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
                        fontWeight: '500',
                        lineHeight: '1.4',
                        margin: '0',
                        color: textColor === '#1a202c' ? '#4a5568' : 'rgba(255,255,255,0.85)',
                        maxWidth: '800px'
                    }}
                >
                    {subheading}
                </h4>

                {/* Content Paragraph */}
                <p
                    className="section-content"
                    style={{
                        fontSize: 'clamp(1rem, 2vw, 1.125rem)',
                        lineHeight: '1.8',
                        margin: '0',
                        color: textColor === '#1a202c' ? '#718096' : 'rgba(255,255,255,0.75)',
                        maxWidth: '750px',
                        textAlign: 'center'
                    }}
                >
                    {content}
                </p>

                {/* Call-to-Action Button */}
                {buttonText && (
                    <a
                        href={buttonLink}
                        className="section-button"
                        style={{
                            display: 'inline-block',
                            padding: '16px 48px',
                            fontSize: '1.125rem',
                            fontWeight: '600',
                            color: '#ffffff',
                            backgroundColor: '#3b82f6',
                            border: 'none',
                            borderRadius: '8px',
                            textDecoration: 'none',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer',
                            marginTop: '16px',
                            boxShadow: '0 4px 6px rgba(59, 130, 246, 0.2)'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#2563eb';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 12px rgba(59, 130, 246, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#3b82f6';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 6px rgba(59, 130, 246, 0.2)';
                        }}
                    >
                        {buttonText}
                    </a>
                )}
            </div>

            {/* Responsive Styles */}
            <style>{`
        @media (max-width: 768px) {
          .professional-section {
            padding: 60px 16px !important;
          }
          .content-container {
            padding: 0 20px !important;
            gap: 24px !important;
          }
          .section-button {
            width: 100%;
            max-width: 300px;
            text-align: center;
          }
        }

        @media (max-width: 480px) {
          .professional-section {
            padding: 40px 12px !important;
          }
          .content-container {
            padding: 0 12px !important;
            gap: 20px !important;
          }
        }

        /* Smooth transitions */
        .section-heading,
        .section-subheading,
        .section-content {
          transition: all 0.3s ease;
        }

        /* Ensure text is selectable */
        .professional-section * {
          user-select: text;
        }
      `}</style>
        </section>
    );
};

export default ProfessionalSection;

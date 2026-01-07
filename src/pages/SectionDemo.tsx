import React from 'react';
import { ProfessionalSection } from '@/components/sections';

/**
 * Demo page showcasing the Professional Section component
 * This demonstrates how to use the Wix-style section in different configurations
 */
const SectionDemo: React.FC = () => {
    return (
        <div className="section-demo-page">
            {/* Light Theme Section */}
            <ProfessionalSection
                heading="Transform Your Vision Into Reality"
                subheading="Professional Solutions for Modern Challenges"
                content="We deliver exceptional results through innovative approaches and dedicated expertise. Our team combines years of experience with cutting-edge technology to provide solutions that exceed expectations. Whether you're looking to scale your business, enhance your digital presence, or streamline operations, we're here to help you achieve your goals with precision and professionalism."
                buttonText="Get Started"
                buttonLink="#contact"
                backgroundColor="#ffffff"
                textColor="#1a202c"
            />

            {/* Dark Theme Section */}
            <ProfessionalSection
                heading="Elevate Your Digital Presence"
                subheading="Innovative Strategies for Growth"
                content="In today's fast-paced digital landscape, standing out requires more than just a great product. It demands strategic thinking, creative execution, and unwavering commitment to excellence. Our comprehensive approach ensures that every aspect of your digital presence is optimized for success, from user experience to conversion optimization, helping you build lasting relationships with your audience."
                buttonText="Learn More"
                buttonLink="#services"
                backgroundColor="#1e293b"
                textColor="#ffffff"
            />

            {/* Blue Accent Section */}
            <ProfessionalSection
                heading="Build Something Extraordinary"
                subheading="Where Innovation Meets Excellence"
                content="Success in the modern marketplace requires a partner who understands both the technical complexities and the human elements of digital transformation. We bring together the best of both worlds, combining robust technical solutions with intuitive design and user-centric thinking. Our proven methodology has helped countless organizations achieve their most ambitious goals and unlock new opportunities for growth."
                buttonText="Start Your Journey"
                buttonLink="#about"
                backgroundColor="#eff6ff"
                textColor="#1e3a8a"
            />

            {/* Minimal Section (No Button) */}
            <ProfessionalSection
                heading="Our Commitment to Excellence"
                subheading="Quality, Integrity, Results"
                content="Every project we undertake is guided by our core values of quality, integrity, and results. We believe in building long-term partnerships based on trust and mutual success. Our team is dedicated to understanding your unique challenges and crafting solutions that not only meet but exceed your expectations. With a track record of successful projects across diverse industries, we bring proven expertise to every engagement."
                buttonText=""
                backgroundColor="#f8fafc"
                textColor="#334155"
            />
        </div>
    );
};

export default SectionDemo;

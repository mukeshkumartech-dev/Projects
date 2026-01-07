/**
 * Landing Page
 * 
 * The main marketing page that showcases:
 * - Hero section with profession-focused messaging
 * - Categories section highlighting 4 professional categories
 * - Key features and benefits
 * - Comparison with traditional resumes
 * - Template showcase
 * - Call-to-action buttons
 */

import { Navigation } from "@/components/layout/Navigation";
import { HeroSection } from "@/components/landing/HeroSection";
import { CategoriesSection } from "@/components/landing/CategoriesSection";
import { ComparisonSection } from "@/components/landing/ComparisonSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { AboutSection } from "@/components/landing/AboutSection";

const Landing = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <CategoriesSection />
      <FeaturesSection />
      <ComparisonSection />
      <AboutSection />

      <footer className="bg-secondary/50 py-8 sm:py-12 border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-sm text-muted-foreground">
              © 2024 PortfolioBuilder. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
